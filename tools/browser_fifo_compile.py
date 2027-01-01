"""Normalize the original byte clear of an array, preserving its base address."""
from source_control_flow import descendants, children, kind


def normalize(body):
    for call in descendants(body):
        if kind(call) != 'CallExpr' or len(children(call)) != 4:
            continue
        fn, dst, _, _ = children(call)
        if not any(n.get('referencedDecl', {}).get('name') in ('memset', '__builtin_memset')
                   for n in descendants(fn)):
            continue
        while kind(dst) in ('ImplicitCastExpr','ParenExpr'):
            dst, = children(dst)
        if kind(dst) != 'UnaryOperator' or dst.get('opcode') != '&':
            continue
        array, = children(dst)
        if array.get('referencedDecl', {}).get('name') != 'inputfifo':
            continue
        if array['type']['qualType'] != 'input_t[2][16]':
            raise ValueError('Unexpected input FIFO shape')
        # &array and the decayed array address the same first byte for memset.
        # Retain the DeclRefExpr so normal global storage resolution still runs.
        dst.clear()
        dst.update(kind='ImplicitCastExpr', castKind='ArrayToPointerDecay',
                   type={'qualType':'input_t (*)[16]'}, inner=[array])


if __name__=='__main__':
    import source_ast_to_js as compiler
    original=compiler.recover_loop_terminal_jumps

    def recover(body,*args):
        normalize(body)
        return original(body,*args)

    compiler.recover_loop_terminal_jumps=recover
    compiler.main()
