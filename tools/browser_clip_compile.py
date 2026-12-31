"""Move the if(0) clip-map entry to its only incoming edge."""
import copy
from source_control_flow import children, descendants, kind


def normalize(body):
    seq=children(body)
    restarts=[i for i,n in enumerate(seq) if kind(n)=='LabelStmt' and n.get('name')=='restart_grand']
    if not restarts:
        return None
    index,=restarts
    gate=seq[index-1]
    if kind(gate)!='IfStmt' or gate.get('hasElse'):
        return None
    condition, branch=children(gate)
    while kind(condition) in ('ImplicitCastExpr','ParenExpr'):
        condition,=children(condition)
    if kind(condition)!='IntegerLiteral' or str(condition.get('value'))!='0':
        raise ValueError('Clip map entry must be unreachable by fallthrough')
    label,assign=children(branch)
    if label.get('name')!='beginagain' or kind(assign)!='BinaryOperator':
        raise ValueError('Unexpected clip-map entry')
    switch,=children(label)
    if kind(switch)!='CallExpr' or assign.get('opcode')!='=':
        raise ValueError('Expected map swap and sector counter assignment')
    updated=copy.deepcopy(body)
    updated['inner'].pop(index-1)
    jump,=[n for n in descendants(updated) if n.get('targetLabelDeclId')==label['declId']]
    retry=dict(jump,targetLabelDeclId=seq[index]['declId'])
    jump.clear()
    jump.update(kind='CompoundStmt',inner=[switch,assign,retry])
    # Clang attaches documentation nodes to local declarations too.
    for n in descendants(updated):
        if 'inner' in n:
            n['inner']=[c for c in n['inner'] if not c or kind(c)!='FullComment']
    return updated


if __name__=='__main__':
    import source_ast_to_js as compiler
    original=compiler.recover_loop_terminal_jumps

    def recover(body,*args):
        updated=normalize(body)
        if updated is None:
            return original(body,*args)
        return original(updated,*args) or {'body':updated,'strategy':'clip-map-retry-edge'}

    compiler.recover_loop_terminal_jumps=recover
    compiler.main()
