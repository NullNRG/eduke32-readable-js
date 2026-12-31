from browser_clip_compile import normalize
from source_control_flow import descendants, kind


def test_clip_retry():
    def node(tag,*seq,**kw):
        return dict(kind=tag,inner=list(seq),**kw)
    gate=node('IfStmt',node('IntegerLiteral',value='0'),
              node('CompoundStmt',node('LabelStmt',node('CallExpr'),name='beginagain',declId='swap'),
                   node('BinaryOperator',opcode='=')))
    start=node('LabelStmt',node('DoStmt',node('VarDecl',node('FullComment'))),name='restart_grand',declId='restart')
    body=node('CompoundStmt',gate,start,node('IfStmt',node('GotoStmt',targetLabelDeclId='swap')),
              node('GotoStmt',targetLabelDeclId='restart'))
    out=normalize(body)
    assert len(body['inner'])==4 and len(out['inner'])==3
    assert out['inner'][0]['declId']=='restart'
    assert not any(kind(n)=='FullComment' for n in descendants(out))
    assert any(kind(n)=='VarDecl' for n in descendants(out))
    assert [kind(n) for n in out['inner'][1]['inner'][0]['inner']]==['CallExpr','BinaryOperator','GotoStmt']
    assert [n['targetLabelDeclId'] for n in descendants(out) if kind(n)=='GotoStmt']==['restart']*2
    gate['inner'][0]['value']='1'
    try:
        normalize(body)
    except ValueError:
        return
    raise AssertionError('Removed reachable branch')


if __name__=='__main__':
    test_clip_retry()
