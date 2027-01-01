"""Check browser integration edits on the actual generated diagnostic modules."""
from pathlib import Path
import subprocess
from browser_newgame_link import install
from test_browser_entry import BUILD, MODULES, ENTRY


def test_generated_modules():
    modules={}
    def include(path):
        key=path.as_posix()
        if key not in modules:
            modules[key]=path.read_text(encoding='utf8')
        return key

    names={'entry':include(ENTRY),'music':'music','pcm':'pcm','platform':'platform'}
    install(modules,names,include,MODULES,BUILD)
    for path,text in modules.items():
        if '/G_DrawRooms/' in path or '/G_EnterLevel/' in path:
            subprocess.run(['node','--input-type=module','--check'],input=text.encode(),check=True)
    level=modules[(BUILD/'G_EnterLevel/source/duke3d/src/premap.cpp.entry.mjs').as_posix()]
    assert level.index('firstDraw.geometry && firstDraw.masks') < level.index('presentWorld(0)') < level.index('window.captureWorld')
    print('Generated entry syntax and initial render capture order passed')


if __name__=='__main__':
    test_generated_modules()
