from browser_fifo_compile import normalize


def call(name, shape='input_t[2][16]'):
    array=dict(kind='DeclRefExpr',referencedDecl=dict(name='inputfifo'),type=dict(qualType=shape))
    dest=dict(kind='UnaryOperator',opcode='&',inner=[array])
    node=dict(kind='CallExpr',inner=[dict(kind='DeclRefExpr',referencedDecl=dict(name=name)),
                                     dest,dict(kind='IntegerLiteral'),dict(kind='UnaryExprOrTypeTraitExpr')])
    return node,dest,array


def test_fifo():
    for name in ('memset','__builtin_memset','outside'):
        node,dest,array=call(name)
        normalize(node)
        assert dest['inner'][0] is array
        assert (dest.get('castKind')=='ArrayToPointerDecay') == (name!='outside')
    try:
        normalize(call('memset','input_t *')[0])
    except ValueError:
        return
    raise AssertionError('Unexpected shape accepted')


if __name__=='__main__':
    test_fifo()
