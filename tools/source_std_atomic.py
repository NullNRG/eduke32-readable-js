"""Lower GNU std::atomic<int> and std::atomic<unsigned int> over native storage."""
import hashlib
from pathlib import Path

from source_std_unordered import standard_file


ABI = 'source-std-atomic-i32/1'
ATOMIC_TYPES = {'int': 'Int32Array', 'unsigned int': 'Uint32Array'}
ATOMIC_SCALARS = {'std::atomic<' + scalar + '>': scalar for scalar in ATOMIC_TYPES}
OPERATIONS = {'load': ('load', 1), 'store': ('store', 2), 'exchange': ('exchange', 2),
              **{'fetch_' + op: (op + ':old', 2) for op in ('add', 'sub', 'and', 'or', 'xor')}}
WRAPPERS = {'ImplicitCastExpr', 'ParenExpr'}


def children(node):
    return [child for child in node.get('inner', []) if child]


def spelling(node):
    types = node.get('type', {})
    return types.get('desugaredQualType') or types.get('qualType', '')


def unqualified(text):
    return text.removeprefix('const ')


def scalar_for(text):
    return ATOMIC_SCALARS.get(unqualified(text))


def base_name(scalar):
    return 'std::__atomic_base<' + scalar + '>'


def recover(declarations):
    """Recover exact libstdc++ specializations from the selected Clang TU."""
    proofs = {}
    for declaration in declarations:
        if (declaration.get('kind') != 'ClassTemplateSpecializationDecl'
                or declaration.get('name') != 'atomic' or not declaration.get('completeDefinition')):
            continue
        header = declaration.get('loc', {}).get('file')
        if not header or Path(header).name != 'atomic' or not standard_file(header):
            continue
        args = [spelling(arg) for arg in children(declaration) if arg.get('kind') == 'TemplateArgument']
        if len(args) != 1 or args[0] not in ATOMIC_TYPES:
            continue
        scalar = args[0]
        bases = declaration.get('bases', [])
        traits = declaration.get('definitionData', {})
        if (len(bases) != 1 or bases[0].get('access') != 'public' or bases[0].get('isVirtual')
                or spelling(bases[0]) != base_name(scalar)
                or any(child.get('kind') == 'FieldDecl' for child in children(declaration))
                or not traits.get('defaultCtor', {}).get('trivial')
                or not traits.get('dtor', {}).get('trivial')):
            continue
        typedef = next((child for child in children(declaration) if child.get('name') == '__base_type'), {})
        if spelling(typedef) != base_name(scalar):
            continue
        proofs[scalar] = {'abi': ABI, 'source_header': 'atomic',
                          'source_header_sha256': hashlib.sha256(Path(header).read_bytes()).hexdigest(),
                          'original_type': 'std::atomic<' + scalar + '>', 'native_scalar': scalar}
    return proofs


def contract(em, scalar):
    proof = getattr(em, 'std_atomic_proofs', {}).get(scalar)
    if not proof:
        return None
    name = proof['original_type']
    base = base_name(scalar)
    outer = em.record_layouts.get(name)
    inner = em.record_layouts.get(base)
    if not outer or not inner:
        raise em.std_unsupported('sizeof/alignof record layout: ' + name)
    if (outer['size'] != 4 or outer['align'] != 4 or outer['fields']
            or outer.get('bases') != [{'offset': 0, 'type': 'struct ' + base, 'virtual': False}]
            or inner['size'] != 4 or inner['align'] != 4 or inner.get('bases')
            or inner['fields'] != [{'offset': 0, 'declaration': '__int_type _M_i'}]):
        raise em.std_unsupported('unsupported original libstdc++ atomic layout: ' + name)
    return {**proof, 'size': 4, 'align': 4, 'scalar_offset': 0}


def mark(em, node, proof):
    em.used_std_atomic = getattr(em, 'used_std_atomic', {})
    em.used_std_atomic[proof['native_scalar']] = proof
    em.library_service_nodes = getattr(em, 'library_service_nodes', set()) | {id(node)}


def initializer(em, node, cast, static=False):
    if node.get('kind') != 'CXXConstructExpr' or node.get('constructionKind') != 'complete':
        return None
    scalar = scalar_for(spelling(node))
    if not scalar or not getattr(em, 'std_atomic_proofs', {}).get(scalar):
        return None
    proof = contract(em, scalar)
    ctor = node.get('ctorType', {}).get('qualType')
    args = children(node)
    typed = ATOMIC_TYPES[scalar]
    if static and not args and ctor in ('void ()', 'void () noexcept'):
        value = 'new ' + typed + '(1)'
    elif len(args) == 1 and ctor in ('void (__integral_type) noexcept', 'void (' + scalar + ') noexcept') and spelling(args[0]) == scalar:
        value = 'new ' + typed + '([' + cast(em.expr(args[0]), scalar) + '])'
    else:
        raise em.std_unsupported('std::atomic initialization requires exact original scalar constructor: ' + str(ctor))
    mark(em, node, proof)
    return value


def assignment(node):
    call = children(node)
    if len(call) != 3:
        return None
    callee = call[0]
    while callee.get('kind') in WRAPPERS and len(children(callee)) == 1:
        callee = children(callee)[0]
    decl = callee.get('referencedDecl', {})
    if (callee.get('kind') == 'DeclRefExpr' and decl.get('kind') == 'CXXMethodDecl'
            and decl.get('name') == 'operator=' and decl.get('id')
            and spelling(decl) == '__int_type (__int_type) noexcept'):
        return call[1], 'assign', call[2:], 1
    return None


def method(node):
    call = children(node)
    if not call or call[0].get('kind') != 'MemberExpr':
        return None
    member = call[0]
    receivers = children(member)
    selected = OPERATIONS.get(member.get('name'))
    if not selected or len(receivers) != 1 or member.get('isArrow') or not member.get('referencedMemberDecl'):
        return None
    return receivers[0], selected[0], call[1:], selected[1]


def expression(em, node, cast):
    k = node.get('kind')
    if k == 'CXXOperatorCallExpr':
        selected = assignment(node)
    elif k == 'CXXMemberCallExpr':
        selected = method(node)
    else:
        return None
    if not selected:
        return None
    base, operation, args, count = selected
    operands = children(base)
    if (base.get('kind') != 'ImplicitCastExpr' or base.get('castKind') not in ('DerivedToBase', 'UncheckedDerivedToBase')
            or len(operands) != 1 or base.get('path') != [{'name': '__atomic_base'}]):
        return None
    receiver = operands[0]
    scalar = scalar_for(spelling(receiver))
    if not scalar or unqualified(spelling(base)) != base_name(scalar):
        return None
    proof = contract(em, scalar)
    if not proof:
        return None
    while receiver.get('kind') in WRAPPERS and len(children(receiver)) == 1:
        receiver = children(receiver)[0]
    if (receiver.get('kind') != 'DeclRefExpr' or receiver.get('referencedDecl', {}).get('kind') != 'VarDecl'
            or scalar_for(spelling(receiver.get('referencedDecl', {}))) != scalar):
        raise em.std_unsupported('std::atomic operations require original declared scalar storage')
    result = 'void' if operation == 'store' else scalar
    if len(args) != count or spelling(node) != result:
        raise em.std_unsupported('selected std::atomic method differs from its verified scalar overload')
    if operation != 'load' and spelling(args[0]) != scalar:
        raise em.std_unsupported('selected std::atomic method requires an original scalar argument')
    order = '5'  # std::memory_order_seq_cst, selected by libstdc++ scalar assignment/default.
    if operation != 'assign':
        if spelling(args[-1]) not in ('std::memory_order', 'memory_order', 'enum memory_order'):
            raise em.std_unsupported('selected std::atomic method requires original memory-order enum')
        order_node = args[-1]
        if order_node.get('kind') == 'CXXDefaultArgExpr':
            defaults = children(order_node)
            if len(defaults) != 1 or defaults[0].get('referencedDecl', {}).get('name') != 'memory_order_seq_cst':
                raise em.std_unsupported('std::atomic default order requires the original sequentially consistent argument')
            order_node = defaults[0]
        order = em.expr(order_node)
    values = [em.expr(receiver), ATOMIC_TYPES[scalar], '"' + operation + '"', order]
    if operation != 'load':
        values.append(cast(em.expr(args[0]), scalar))
    mark(em, node, proof)
    call = 'cAtomic(' + ', '.join(values) + ')'
    return call if result == 'void' else cast(call, result)
