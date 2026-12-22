"""Compare original extracted Loguru context methods with compiled browser scopes."""
from pathlib import Path
import json
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory

from verify_original_demo_snapshot_heap import PROFILE, ROOT, run_browser_probe

UNIT = """#include "source/build/include/loguru.hpp"
extern "C" void observe(int phase);
extern "C" int scope(const char *text, int value) {
 ERROR_CONTEXT("context label", text);
 observe(0);
 { ERROR_CONTEXT("int value", value); observe(1); if(value < 0) return 9; }
 observe(2);
 return 3;
}
"""

def native_driver(source):
    def extract(begin, end):
        start = source.index(begin)
        return source[start:source.index(end,start)]
    declarations = """#include "source/build/include/loguru.hpp"
#include <algorithm>
#include <vector>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <cassert>
#undef LOGURU_FREE
#undef LOGURU_MALLOC
#undef STRDUP
#define LOGURU_FREE free
#define LOGURU_MALLOC malloc
#define STRDUP strdup
#undef CHECK_F
#define CHECK_F(cond,...) assert(cond)
namespace loguru {
"""
    return declarations + ''.join([
        extract('Text::~Text()', '// Overloaded for variadic template matching.'),
        extract('const char* filename(const char* path)', '// ------------------------------------------------------------------------------'),
        extract('struct StringStream\n', '#if defined(_WIN32) || (defined(__APPLE__) && !TARGET_OS_IPHONE)'),
        extract('static LOGURU_THREAD_LOCAL ECPtr thread_ec_ptr', '#else // !thread_local').replace('LOGURU_THREAD_LOCAL','thread_local'),
        extract('Text get_error_context()', 'Text ec_to_text(char c)'),
        extract('#define DEFINE_EC(Type)', '#undef DEFINE_EC'),
    ]) + r"""
}
extern "C" int scope(const char*,int);
extern "C" void observe(int phase){printf("%d\n%s\n",phase,loguru::get_error_context().c_str());}
int main(){printf("return=%d\n",scope("event",2));observe(3);printf("return=%d\n",scope("event",-2));observe(4);}
"""

PROVIDER = r"""import { loguru_error_context_text } from '../runtime/browser_loguru.mjs';
export { loguru_error_context_enter } from '../runtime/browser_loguru.mjs';
export const rows=[];
export function observe(phase){rows.push(phase+'\n'+loguru_error_context_text());}
"""
RUN = r"""import { ABIHeap } from './runtime/abi.mjs';
import {bindLoguruHeap, loguru_error_context_text} from './runtime/browser_loguru.mjs';
import {scope} from './unit.cpp.mjs';
import {observe,rows} from './browser-abi/loguru_provider.mjs';
export default function run(){
 const release=bindLoguruHeap(new ABIHeap(1<<20));
 try {
   rows.length=0;const text=new TextEncoder().encode('event\0');
   rows.push('return='+scope(text,2));observe(3);
   rows.push('return='+scope(text,-2));observe(4);
   if(loguru_error_context_text()!=='')throw Error('Context leak');
   return rows.join('\n')+'\n';
 } finally {release();}
}
"""


def main():
    source = ROOT / PROFILE['prepared_source_root']
    with TemporaryDirectory(prefix='loguru-context-', dir=ROOT/'work') as directory:
        folder = Path(directory)
        for name in ('source/build/include/loguru.hpp','source/build/src/loguru.cpp'):
            destination = folder/name
            destination.parent.mkdir(parents=True,exist_ok=True)
            shutil.copyfile(source/name,destination)
        (folder/'unit.cpp').write_text(UNIT,encoding='utf-8')
        (folder/'native.cpp').write_text(native_driver((folder/'source/build/src/loguru.cpp').read_text(encoding='utf-8')),encoding='utf-8')
        executable = folder/('native.exe' if sys.platform=='win32' else 'native')
        subprocess.run(['clang++','-std=c++14','unit.cpp','native.cpp','-o',str(executable)],cwd=folder,check=True)
        expected = subprocess.check_output([str(executable)],text=True)
        symbols=folder/'symbols.json'
        symbols.write_text(json.dumps({'loguru_error_context_enter':'browser-abi/loguru_provider','observe':'browser-abi/loguru_provider'}),encoding='utf-8')
        output=folder/'output'
        subprocess.run([sys.executable,str(ROOT/'tools/source_ast_to_js.py'),'--root',str(folder),'--source','unit.cpp','--filter','scope','--exact-filter','--out-dir',str(output),'--project-symbols',str(symbols)],cwd=ROOT,check=True)
        imports=output/'browser-abi';imports.mkdir()
        # Copy the actual project runtime, sharing its heap and logger identity.
        shutil.copytree(ROOT/'runtime',output/'runtime')
        shutil.copytree(ROOT/'tools',output/'tools',ignore=shutil.ignore_patterns('__pycache__'))
        (imports/'loguru_provider.mjs').write_text(PROVIDER,encoding='utf-8')
        (output/'run.mjs').write_text(RUN,encoding='utf-8')
        node=subprocess.check_output(['node','--input-type=module','-e',
            'import run from '+json.dumps((output/'run.mjs').as_uri())+';process.stdout.write(run());'],text=True)
        assert node==expected,(node,expected)
        route='/'+(output/'run.mjs').relative_to(ROOT).as_posix()
        result=run_browser_probe('async () => ({text:(await import('+json.dumps(route)+')).default()})')
        assert result['text']==expected,(result,expected)
        print('PASS exact native/Node/Chromium Loguru context text and nested early-return cleanup')


if __name__=='__main__':
    main()
