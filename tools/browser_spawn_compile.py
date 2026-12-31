"""Inline the two original A_Spawn failure tails before normal goto planning."""
import copy
from source_control_flow import children, descendants, kind


def normalize(body):
    labels = {n.get('name'): n for n in descendants(body) if kind(n) == 'LabelStmt'}
    if not {'zero_puke', 'zero_footprint', 'SPAWN_END'} <= labels.keys():
        return None
    exit_id = labels['SPAWN_END']['declId']
    tails = {}
    for block in descendants(body):
        if kind(block) != 'CompoundStmt':
            continue
        seq = children(block)
        if not seq or kind(seq[0]) != 'LabelStmt' or seq[0].get('name') not in ('zero_puke','zero_footprint'):
            continue
        tail = [*children(seq[0]), *seq[1:]]
        # Only use parameters or variables visible from the function body.
        outer = {v['id'] for s in children(body) if kind(s) == 'DeclStmt'
                 for v in children(s) if kind(v) == 'VarDecl'}
        locals_ = {v['id'] for v in descendants(body) if kind(v) == 'VarDecl'}
        if (tail[-1].get('targetLabelDeclId') != exit_id or
                any(kind(s) not in ('BinaryOperator','CallExpr') for s in tail[:-1]) or
                any(n.get('referencedDecl',{}).get('id') in locals_ - outer
                    or kind(n) in ('VarDecl','LambdaExpr','CXXBindTemporaryExpr')
                    for s in tail for n in descendants(s))):
            raise ValueError('Unexpected spawn failure scope')
        tails[seq[0]['declId']] = tail
    if len(tails) != 2:
        raise ValueError('Missing spawn failure path')

    def rewrite(n):
        if n.get('targetLabelDeclId') in tails:
            return {'kind':'CompoundStmt','inner':copy.deepcopy(tails[n['targetLabelDeclId']])}
        if kind(n) == 'LabelStmt' and n.get('declId') in tails:
            return children(n)[0]
        return dict(n, inner=[rewrite(c) if c else c for c in n['inner']]) if 'inner' in n else n

    return rewrite(body)


if __name__ == '__main__':
    import source_ast_to_js as compiler
    original = compiler.recover_loop_terminal_jumps

    def recover(body, *args):
        updated = normalize(body)
        if updated is None:
            return original(body, *args)
        return original(updated, *args) or {'body':updated, 'strategy':'inline-spawn-failure-tails'}

    compiler.recover_loop_terminal_jumps = recover
    compiler.main()
