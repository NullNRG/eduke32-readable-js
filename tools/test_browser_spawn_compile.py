"""Check spawn tail duplication and rejection of branch-local reads."""
from browser_spawn_compile import normalize
from source_control_flow import descendants, kind


def jump(target):
    return dict(kind='GotoStmt', targetLabelDeclId=target)


def block(*items):
    return dict(kind='CompoundStmt', inner=list(items))


def label(name, child):
    return dict(kind='LabelStmt', name=name, declId=name, inner=[child])


def test_spawn_tail():
    end = 'SPAWN_END'
    a, b = 'zero_puke', 'zero_footprint'
    assignment = dict(kind='BinaryOperator', inner=[dict(kind='DeclRefExpr', referencedDecl={'id':'p'})])
    body = block(dict(kind='DeclStmt', inner=[dict(kind='VarDecl', id='p')]),
                 jump(a), jump(a), block(label(a, assignment), dict(kind='CallExpr'), jump(end)),
                 jump(b), block(label(b, assignment), jump(end)), label(end, dict(kind='ReturnStmt')))
    result = normalize(body)
    nodes = list(descendants(result))
    assert [n['targetLabelDeclId'] for n in nodes if kind(n)=='GotoStmt'] == [end]*5
    assert sum(kind(n)=='CallExpr' for n in nodes) == 3
    assert sum(kind(n)=='BinaryOperator' for n in nodes) == 5
    assert normalize(result) is None
    body['inner'][0] = block(body['inner'][0])
    try:
        normalize(body)
    except ValueError:
        return
    raise AssertionError('accepted a non-visible local')


if __name__ == '__main__':
    test_spawn_tail()
