"""Recover game.cpp integer template constants at the emitted expression sites."""
import re
from pathlib import Path


def specialize_views(body):
    src=(Path(__file__).resolve().parents[1]/'factory-output/source-tree/eduke32-master/source/duke3d/src/game.cpp').read_text(encoding='utf8')
    source=src.split('void G_DoSpriteAnimations(int32_t ourx,',1)[1].split('\n}',1)[0]
    family=r'\b(getofs_viewtype(?:_mirrored)?|viewtype_mirror)'
    sites=re.findall(family+r'<(\d+)>\(',source)
    if not sites or re.findall(family+r'\(',body)!=[fn for fn,_ in sites]:
        raise ValueError('View specialization sequence differs from game.cpp')
    sequence=iter(sites)
    def lower(match):
        fn,count=next(sequence)
        return f'{fn}({count},'
    return re.sub(family+r'\(',lower,body)
