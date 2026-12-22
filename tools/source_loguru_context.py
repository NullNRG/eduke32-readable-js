"""Recover the original Loguru ERROR_CONTEXT macro for scoped browser logging."""
import hashlib
from functools import lru_cache
from pathlib import Path
import re

SERVICE = 'loguru_error_context_enter'
DESTROY = '__sourceLoguruContextDestroy'
FILES = {
    'source/build/include/loguru.hpp': 'a15f418ecd96ff533e2761af501eecf4e71e77c4cb5b73b58db43a93c7edf97c',
    'source/build/src/loguru.cpp': 'c2e77cde8d97faa7b1db6394d29a3be9f404afdc6ee67af4db5ae3e2bfe6955e',
}


@lru_cache(maxsize=8)
def source_proven(root):
    if not root:
        return False
    for relative, digest in FILES.items():
        path = Path(root) / relative
        if not path.is_file() or hashlib.sha256(path.read_bytes().replace(b'\r\n', b'\n')).hexdigest() != digest:
            return False
    return True


def children(node):
    return [child for child in node.get('inner', []) if child]


def type_of(node):
    info = node.get('type', {})
    return info.get('desugaredQualType') or info.get('qualType')


def recover(node):
    if node.get('kind') != 'VarDecl' or not re.fullmatch(r'error_context_scope_\d+', node.get('name', '')):
        return None
    # Clang retains both expansion and original declaration spelling for this
    # macro. A similar user-defined class or constructor is never intercepted.
    loc = node.get('loc', {}).get('expansionLoc', {})
    spelling = node.get('range', {}).get('begin', {}).get('spellingLoc', {})
    if (not loc or not spelling.get('file', '').replace('\\', '/').endswith('source/build/include/loguru.hpp')
            or spelling.get('line') != 959 or node.get('storageClass') or node.get('init') != 'call'):
        return None
    match = re.fullmatch(r'const loguru::EcEntryData<(const char \*|int|unsigned int)>', type_of(node) or '')
    if not match:
        return None
    value_type = match[1]
    initializer = node
    for expected in ('ExprWithCleanups', 'CXXConstructExpr'):
        args = children(initializer)
        if len(args) != 1 or args[0].get('kind') != expected:
            return None
        initializer = args[0]
    args = children(initializer)
    signature = f'void (const char *, unsigned int, const char *, {value_type}, Printer &&)'
    if (len(args) != 5 or initializer.get('constructionKind') != 'complete'
            or initializer.get('ctorType', {}).get('qualType') != signature
            or [type_of(arg) for arg in args[:4]] != ['const char *', 'unsigned int', 'const char *', value_type]):
        return None
    printer = args[-1]
    for expected in ('MaterializeTemporaryExpr', 'CXXStaticCastExpr', 'ImplicitCastExpr'):
        if printer.get('kind') != expected or len(children(printer)) != 1:
            return None
        printer = children(printer)[0]
    decl = printer.get('referencedDecl', {})
    if (printer.get('kind') != 'DeclRefExpr' or decl.get('kind') != 'FunctionDecl'
            or decl.get('name') != 'ec_to_text'
            or type_of(decl) != f'Text ({value_type})'):
        return None
    return initializer, args[:4], printer, value_type
