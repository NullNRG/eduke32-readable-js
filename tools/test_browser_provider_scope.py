from test_browser_entry import needs_provider, PRIVATE_CALLEES, SOURCE

def test_visibility():
    for name, consumers in PRIVATE_CALLEES.items():
        source = SOURCE if name in ('Yax_SetBunchInterpolation','G_SE40') else 'source/duke3d/src/premap.cpp'
        for consumer in consumers:
            proof = dict(source=source, diagnostic_entry=consumer)
            assert needs_provider(name, source, proof, {name})
            assert not needs_provider(name, source, proof, set())
            assert not needs_provider(name, source, dict(proof, source='other.cpp'), {name})
            assert not needs_provider(name, source, dict(proof, diagnostic_entry='unrelated'), {name})
    for consumer in ('G_DrawRooms','G_SE40','G_HandleMirror'):
        assert needs_provider('G_DoSpriteAnimations',SOURCE,dict(source=SOURCE,diagnostic_entry=consumer),{'G_DoSpriteAnimations'})
    proof = dict(source=SOURCE, diagnostic_entry='A_Spawn')
    assert needs_provider('A_InsertSprite', SOURCE, proof, {'A_InsertSprite'})
    assert not needs_provider('A_Spawn', SOURCE, proof, {'A_Spawn'})
    assert not needs_provider('G_GameExit', SOURCE, proof, {'G_GameExit'})

if __name__ == '__main__':
    test_visibility()
