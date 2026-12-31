"""Read the switch cases and tile IDs from the selected EDuke32 source."""
from pathlib import Path
import re


def switch_table(src):
    text=(src/'actors.cpp').read_text(encoding='utf8')
    func=text.split('int A_CheckSwitchTile(int spriteNum)\n{',1)[1].split('\n}',1)[0]
    labels=re.findall(r'case (\w+__):',func)
    values=dict(re.findall(r'constexpr int16_t (\w+__)\s*=\s*(\d+);',(src/'dnames.h').read_text()))
    if len(labels)!=18 or len(set(labels))!=18:
        raise ValueError('A_CheckSwitchTile changed, review both switch states')
    return [int(values[k]) for k in labels],func
