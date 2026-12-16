"""Prove opaque string-record key semantics from original Clang declarations."""
from collections import defaultdict

from source_std_unordered import spelling, walk


def children(node):
    return [child for child in node.get("inner", []) if child]


def uncast(node):
    wrappers = {"ImplicitCastExpr", "ParenExpr", "MaterializeTemporaryExpr",
                "CXXBindTemporaryExpr", "ExprWithCleanups", "CXXFunctionalCastExpr"}
    while node.get("kind") in wrappers and len(children(node)) == 1:
        node = children(node)[0]
    return node


def ref(node, declaration):
    return (node.get("kind") == "DeclRefExpr"
            and node.get("referencedDecl", {}).get("id") == declaration.get("id"))


def field(node, selected, owner):
    node = uncast(node)
    operands = children(node)
    return (node.get("kind") == "MemberExpr" and len(operands) == 1
            and node.get("referencedMemberDecl") == selected.get("id")
            and ref(uncast(operands[0]), owner))


def integer(node, value):
    node = uncast(node)
    return node.get("kind") == "IntegerLiteral" and node.get("value") == str(value)


def parameters(function):
    return [child for child in children(function) if child.get("kind") == "ParmVarDecl"]


def statements(function):
    return [child for body in children(function) if body.get("kind") == "CompoundStmt"
            for child in children(body)]


def one_trivial_string_field(record):
    traits = record.get("definitionData", {})
    fields = [child for child in children(record) if child.get("kind") == "FieldDecl"]
    members = [member for child in children(record)
               for member in (children(child) if child.get("kind") == "FunctionTemplateDecl" else [child])]
    custom_conversions = any(not member.get("isImplicit") and (
        member.get("kind") == "CXXConstructorDecl" or member.get("name") == "operator=")
        for member in members)
    if (len(fields) == 1 and spelling(fields[0]) == "const char *"
            and not fields[0].get("isBitfield") and fields[0].get("name")
            and traits.get("isAggregate") and traits.get("isStandardLayout")
            and traits.get("isTriviallyCopyable")
            and traits.get("defaultCtor", {}).get("trivial")
            and traits.get("dtor", {}).get("trivial") and not record.get("bases")
            and not custom_conversions):
        return fields[0]
    return None


def compare_strings(function, selected, record_name, declarations):
    if function.get("name") != "operator==":
        return False
    params = parameters(function)
    body = statements(function)
    if (len(params) != 2
            or any(spelling(param).removeprefix("const ") != record_name for param in params)
            or len(body) != 1 or body[0].get("kind") != "ReturnStmt"):
        return False
    values = children(body[0])
    if len(values) != 1:
        return False
    expression = uncast(values[0])
    operands = children(expression)
    if (expression.get("kind") != "BinaryOperator"
            or expression.get("opcode") != "=="
            or len(operands) != 2 or not integer(operands[1], 0)):
        return False
    call = uncast(operands[0])
    parts = children(call)
    if call.get("kind") != "CallExpr" or len(parts) != 3:
        return False
    target = uncast(parts[0]).get("referencedDecl", {})
    declaration = declarations.get(target.get("id"))
    if (target.get("name") != "strcmp" or target.get("kind") != "FunctionDecl"
            or not declaration or declaration.get("mangledName") != "strcmp"
            or any(child.get("kind") == "CompoundStmt" for child in children(declaration))
            or [spelling(param) for param in parameters(declaration)] != ["const char *"] * 2):
        return False
    return all(field(operand, selected, param) for operand, param in zip(parts[1:], params))


def hash_string(record, selected, record_name):
    if not record.get("definitionData", {}).get("isEmpty"):
        return False
    methods = [item for item in children(record) if item.get("name") == "operator()"]
    if len(methods) != 1:
        return False
    method = methods[0]
    params = parameters(method)
    body = statements(method)
    if (len(params) != 1 or spelling(params[0]) != f"const {record_name} &"
            or len(body) != 6 or [item.get("kind") for item in body]
            != ["DeclStmt"] * 4 + ["WhileStmt", "ReturnStmt"]):
        return False
    locals_ = [children(item) for item in body[:4]]
    if any(len(items) != 1 or items[0].get("kind") != "VarDecl" for items in locals_):
        return False
    digest, prime, text, index = [items[0] for items in locals_]
    if [spelling(item) for item in (digest, prime, text, index)] != [
            "unsigned int", "unsigned int", "const char *", "int"]:
        return False
    values = [children(item) for item in (digest, prime, text, index)]
    if any(len(items) != 1 for items in values):
        return False
    if (not integer(values[0][0], 0x811C9DC5) or not integer(values[1][0], 0x01000193)
            or not field(values[2][0], selected, params[0]) or not integer(values[3][0], 0)):
        return False
    loop = children(body[4])
    if len(loop) != 2 or loop[1].get("kind") != "CompoundStmt":
        return False
    condition = uncast(loop[0])
    operands = children(condition)
    if (condition.get("kind") != "ArraySubscriptExpr" or len(operands) != 2
            or not ref(uncast(operands[0]), text) or not ref(uncast(operands[1]), index)):
        return False
    assignments = children(loop[1])
    if len(assignments) != 2:
        return False
    for assignment, opcode in zip(assignments, ("^=", "*=")):
        args = children(assignment)
        if (assignment.get("kind") != "CompoundAssignOperator"
                or assignment.get("opcode") != opcode or len(args) != 2
                or not ref(uncast(args[0]), digest)):
            return False
    element = uncast(children(assignments[0])[1])
    args = children(element)
    if (element.get("kind") != "ArraySubscriptExpr" or len(args) != 2
            or not ref(uncast(args[0]), text)):
        return False
    post_inc = uncast(args[1])
    step = children(post_inc)
    result = children(body[-1])
    return (post_inc.get("kind") == "UnaryOperator" and post_inc.get("opcode") == "++"
            and post_inc.get("isPostfix") is True and len(step) == 1
            and ref(uncast(step[0]), index)
            and ref(uncast(children(assignments[1])[1]), prime)
            and len(result) == 1 and ref(uncast(result[0]), digest))


def recover_string_record_keys(ast):
    nodes = [node for tree in ast for node in walk(tree)]
    if any(node.get("mangledName") == "strcmp"
           and any(child.get("kind") == "CompoundStmt" for child in children(node))
           for node in nodes):
        return {}
    records = defaultdict(list)
    functions = []
    declarations = {node["id"]: node for node in nodes if node.get("id")}
    for node in nodes:
        if node.get("kind") == "CXXRecordDecl" and node.get("completeDefinition"):
            records[node.get("_source_record_qualified_name", node.get("name"))].append(node)
        if node.get("kind") == "FunctionDecl" and node.get("name") == "operator==":
            functions.append(node)
    result = {}
    for name, candidates in records.items():
        if len(candidates) != 1:
            continue
        selected = one_trivial_string_field(candidates[0])
        if selected and any(compare_strings(function, selected, name, declarations)
                            for function in functions):
            hashers = [hasher for hasher, instances in records.items()
                       if len(instances) == 1 and hash_string(instances[0], selected, name)]
            if hashers:
                result[name] = {"kind": "c-string-record", "name": name, "field": selected["name"],
                                "hashers": tuple(hashers)}
    return result
