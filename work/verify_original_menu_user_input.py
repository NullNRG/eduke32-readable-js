"""Check original menu input state transitions against a native C++ oracle."""
import argparse
import json
import re
import subprocess
import tempfile

from verify_original_demo_snapshot_heap import ROOT, PROFILE, run_browser_probe


def declaration(text, name):
    end = text.index('} ' + name + ';') + len('} ' + name + ';')
    return text[text.rfind('typedef ', 0, end):end]


SOURCE = ROOT / PROFILE['prepared_source_root'] / 'source'
BUTTON_UP, BUTTON_DOWN, BUTTON_RIGHT = 1 << 11, 1 << 12, 1 << 14
BUTTON_ACTIONS = (1 << 0) | (1 << 1) | (1 << 6)
KEY_CODES = [0x48, 0xc8, 0x50, 0xd0, 0x4b, 0xcb, 0x4d, 0xcd, 0x1c, 0x9c, 0x01]
# tick, dpad/buttons, x digital/analog, y digital/analog, keys, mouse, clear.
# Optional gate mask: app active, mouse enabled, mouse inside, game controller.
CASES = [
    [0, 0, 0, 0, 0, 0, [], 0, 0],
    [1, BUTTON_UP | BUTTON_DOWN, 0, 0, 0, 0, [], 0, 1],
    [60, BUTTON_UP, 0, 0, 0, 0, [], 0, 1],
    [61, BUTTON_UP, 0, 0, 0, 0, [], 0, 1],
    [67, BUTTON_UP, 0, 0, 0, 0, [], 0, 1],
    [68, BUTTON_UP, 0, 0, 0, 0, [], 0, 1],
    [68, 0, 0, 0, 0, 0, [], 0, 0],
    [69, BUTTON_RIGHT, 0, 0, 0, 0, [0xcb, 0x48], 0, 1],
    [130, 0, -1, -32767, 0, 0, [], 0, 1],
    [131, 0, -1, -20000, 0, 0, [], 0, 1],
    [132, 0, 1, 32767, -1, -32767, [], 0, 1],
    [193, 0, 1, 32767, 0, 0, [], 0, 1],
    [255, 0, 0, 0, 1, 32767, [0xcd], 0, 1],
    [256, BUTTON_ACTIONS, 0, 0, 0, 0, [], 0, 1],
    [257, BUTTON_ACTIONS, 0, 0, 0, 0, [], 0, 1],
    [258, 0, 0, 0, 0, 0, [], 0, 0],
    [259, BUTTON_ACTIONS, 0, 0, 0, 0, [], 0, 1],
    [260, 0, 0, 0, 0, 0, [], 0, 0],
    [261, 0, 0, 0, 0, 0, [0x1c, 0x9c, 0x01], 3, 1],
    [262, 0, 0, 0, 0, 0, [], 0, 0],
    [263, 0, 0, 0, 0, 0, [], 3, 1],
    [264, 0, 0, 0, 0, 0, [], 0, 0],
    [265, 0, 0, 0, 0, 0, [0x50, 0x4d], 0, 1],
    [266, BUTTON_ACTIONS, 0, 0, 0, 0, [], 3, 0, 14],
    [267, 0, 0, 0, 0, 0, [], 3, 0, 13],
    [268, 0, 0, 0, 0, 0, [], 3, 0, 11],
    [269, BUTTON_ACTIONS, 0, 0, 0, 0, [], 0, 0, 7],
]


def native_oracle():
    control = (SOURCE / 'mact/src/control.cpp').read_text()
    header = (SOURCE / 'mact/include/control.h').read_text()
    records = (SOURCE / 'mact/include/_control.h').read_text()
    declarations = [declaration(header, name) for name in ('direction', 'UserInput')]
    declarations += [re.search(r'enum ' + name + r'\s*:[^{}]+\{[^{}]+\};', header)[0]
                     for name in ('GameControllerButton', 'GameControllerAxis')]
    declarations += [declaration(records, name) for name in
                     ('ControllerAxisMap_t', 'ControllerAxisState_t', 'ControllerAxis_t', 'UserInputState_t')]
    keyboard = (SOURCE / 'mact/include/keyboard.h').read_text()
    keyboard_defines = keyboard[keyboard.index('#define KB_KeyPressed'):keyboard.index('#define KB_UnBoundKeyPressed')]
    mouse = (SOURCE / 'mact/include/mouse.h').read_text()
    mouse_defines = '\n'.join(line for line in mouse.splitlines()
                            if 'MOUSE_GetButtons(void)' in line or 'MOUSE_ClearButton(int32_t b)' in line)
    base = (SOURCE/'build/src/baselayer.cpp').read_text()
    joystick = (SOURCE/'mact/src/joystick.cpp').read_text()
    from verify_original_vm_array_access import function
    readers = '\n'.join([function(base, 'int32_t mouseReadButtons(void)'),
                         function(base, 'void joyReadButtons(int32_t *pResult)'),
                         function(joystick, 'int32_t JOYSTICK_GetControllerButtons(void)')])
    cases = []
    for tick, buttons, dx, ax, dy, ay, keys, mouse_bits, clear, *gates in CASES:
        cases.append('{%d,%d,%d,%d,%d,%d,%d,%d,%d,{%s}}' %
                     (tick, buttons, dx, ax, dy, ay, mouse_bits, clear, gates[0] if gates else 15,
                      ','.join(map(str, keys + [0]))))
    bodies = control[control.index('#define SCALEAXIS(x)'):control.index(
        '    inputchecked = 1;', control.index('void CONTROL_ClearUserInput(UserInput * info)'))]
    bodies += '    inputchecked = 1;\n}\n'
    native = '\n'.join(['#include <cstdint>', '#include <cstdio>', '#include <cstring>',
                        '#include "scancodes.h"', *declarations, r'''
#define FALSE 0
#define KB_KeyDown keystatus
char keystatus[256];
int32_t g_mouseBits, inputchecked, currentTime;
bool g_mouseEnabled, appactive, g_mouseInsideWindow;
struct { bool isGameController; int32_t bits; } joystick;
struct Osd { int flags; } *osd=nullptr;
enum { OSD_CAPTURE=1 };
enum {M_LEFTBUTTON=1, M_RIGHTBUTTON=2};
static ControllerAxis_t joyAxes[9];
static UserInputState_t userInput;
static int32_t tick(){return currentTime;}
static int32_t (*ExtGetTime)(void)=tick;
static int32_t ticrate=120;
''', readers, keyboard_defines, mouse_defines,
        '\n'.join(re.findall(r'(?m)^#define USERINPUT(?:FAST)?DELAY [^\n]+', control)),
        bodies, r'''
struct Case{int tick, buttons, dx, ax, dy, ay, mouse, clear, gates, keys[12];};
Case cases[]={'''+',\n'.join(cases)+r'''};
int main(){
    joyAxes[0].saturation=joyAxes[1].saturation=7500;
    for(auto c:cases){
        currentTime=c.tick; joystick.bits=c.buttons;
        appactive=c.gates&1; g_mouseEnabled=c.gates&2;
        g_mouseInsideWindow=c.gates&4; joystick.isGameController=c.gates&8;
        joyAxes[0].axis.digital=c.dx; joyAxes[0].axis.analog=c.ax;
        joyAxes[1].axis.digital=c.dy; joyAxes[1].axis.analog=c.ay;
        memset(keystatus,0,sizeof(keystatus)); for(auto k:c.keys) if(k) keystatus[k]=1;
        g_mouseBits=c.mouse; inputchecked=0;
        UserInput *info=CONTROL_GetUserInput(nullptr);
        printf("%d,%d,%d,%d,%d",info==&userInput.local,info->dir,info->b_advance,info->b_return,info->b_escape);
        if(c.clear)CONTROL_ClearUserInput(nullptr);
        printf(",%d,%d",userInput.clock,userInput.repeat);
        for(auto b:userInput.buttonCleared)printf(",%d",b);
        printf(",%d,%d",g_mouseBits,inputchecked);
        for(auto k:{72,200,80,208,75,203,77,205,28,156,1})printf(",%d",keystatus[k]);
        puts("");
    }
}
'''])
    native = native.replace('#include <cstdio>', '#include <cstdio>\n#include <initializer_list>')
    with tempfile.TemporaryDirectory(prefix='original-menu-input-') as folder:
        from pathlib import Path
        folder = Path(folder)
        unit, exe = folder / 'oracle.cpp', folder / 'oracle.exe'
        unit.write_text(native, encoding='utf-8')
        build = subprocess.run(['clang++', '-std=c++14', '-I'+str(SOURCE/'build/include'),
                                str(unit), '-o', str(exe)], capture_output=True, text=True)
        if build.returncode:
            raise RuntimeError(build.stderr)
        return [[int(v) for v in row.split(',')] for row in subprocess.check_output([str(exe)], text=True).splitlines()]


def cells(source):
    path = ROOT / PROFILE['boot_module_root'] / (source + '.manifest.json')
    rows = json.loads(path.read_text(encoding='utf-8'))['definitions']
    return {row['name']: (row.get('global_storage') or row['private_storage'])['binding']
            for row in rows if row.get('global_storage') or row.get('private_storage')}


def browser_probe():
    probe = r'''async base=>{
    const {NativeRuntime}=await import('/runtime/index.mjs');
    const r=new NativeRuntime({renderer:'canvas2d',memoryBytes:16<<20});
    r.bindSourceMemory();
    const release=(await import(base+'/browser-abi/libc_provider.mjs')).bindBrowserC(r);
    try{
        const b=await import(base+'/source/build/src/baselayer.cpp.mjs');
        const s=await import(base+'/source/build/src/sdlayer.cpp.mjs');
        const c=await import(base+'/source/mact/src/control.cpp.mjs');
        const bc=__BASE__,sc=__SDL__,cc=__CONTROL__,cases=__CASES__,codes=__KEYS__;
        const set=(module,cells,name,value)=>{module[cells[name]]().value=value;};
        const get=(module,cells,name)=>cells[name]?module[cells[name]]().value:module[name];
        b.engineSetupAllocator();
        set(b,bc,'g_mouseEnabled',true);set(b,bc,'g_mouseInsideWindow',true);
        set(s,sc,'appactive',1);
        const joystick=get(b,bc,'joystick'),keys=b.keystatus;
        joystick.__cxx_anonymous_12.__cxx_anonymous_1.isGameController=true;
        const state=get(c,cc,'userInput'),axes=get(c,cc,'joyAxes');
        axes[0].saturation=axes[1].saturation=7500;
        let time=0;
        set(c,cc,'ExtGetTime',()=>time);set(c,cc,'ticrate',120);
        const number=value=>Number(value),bool=value=>Number(Boolean(value));
        const rows=[];
        const address=globalThis[Symbol.for('source-lp64-addresses/2')];
        for(const [tick,buttons,dx,ax,dy,ay,keyCodes,mouse,clear,gates=15] of cases){
            time=tick;joystick.bits=buttons;
            set(s,sc,'appactive',Number(Boolean(gates&1)));
            set(b,bc,'g_mouseEnabled',Boolean(gates&2));set(b,bc,'g_mouseInsideWindow',Boolean(gates&4));
            joystick.__cxx_anonymous_12.__cxx_anonymous_1.isGameController=Boolean(gates&8);
            axes[0].axis.digital=dx;axes[0].axis.analog=ax;
            axes[1].axis.digital=dy;axes[1].axis.analog=ay;
            for(const code of codes)keys[code]=0;for(const code of keyCodes)keys[code]=1;
            set(b,bc,'g_mouseBits',mouse);set(s,sc,'inputchecked',0);
            const info=c.CONTROL_GetUserInput(null);
            const local=state.local;
            const row=[bool(address.encode(info)===address.encode(local)),number(local.dir),
                bool(local.__cxx_anonymous_0.b_advance),bool(local.__cxx_anonymous_1.b_return),
                bool(local.__cxx_anonymous_2.b_escape)];
            if(clear)c.CONTROL_ClearUserInput(null);
            row.push(number(state.clock),number(state.repeat));
            for(let i=0;i<4;i++)row.push(bool(state.buttonCleared[i]));
            row.push(number(get(b,bc,'g_mouseBits')),number(get(s,sc,'inputchecked')));
            for(const code of codes)row.push(number(keys[code]));
            rows.push(row);
        }
        return {rows};
    }finally{release();r.close();}
}'''
    substitutions = {
        '__BASE__': cells('source/build/src/baselayer.cpp'),
        '__SDL__': cells('source/build/src/sdlayer.cpp'),
        '__CONTROL__': cells('source/mact/src/control.cpp'),
        '__CASES__': CASES,
        '__KEYS__': KEY_CODES,
    }
    for key, value in substitutions.items():
        probe = probe.replace(key, json.dumps(value))
    return run_browser_probe(probe)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--native-only', action='store_true')
    args = parser.parse_args()
    expected = native_oracle()
    if args.native_only:
        print(json.dumps({'native_cases': len(expected), 'rows': expected}))
        return
    from original_probe_evidence import current_inputs, unchanged_inputs
    inputs = current_inputs()
    actual = browser_probe()
    if actual['rows'] != expected:
        for index, (native, browser) in enumerate(zip(expected, actual['rows'])):
            if native != browser:
                raise AssertionError(f'case {index}: native {native}, Chromium {browser}')
        raise AssertionError('Input case count differs')
    report = {'verified': True, 'native_chromium_cases': len(expected),
              'native_chromium_values': sum(map(len, expected)),
              'functions': ['CONTROL_GetUserInput', 'CONTROL_ClearUserInput'],
              'chromium_version': actual['chromium_version'],
              'source_owned_storage': True, 'browser_event_to_game_loop_verified': False,
              'gameplay_verified': False}
    report.update(unchanged_inputs(inputs))
    (ROOT / 'reports/dec22-original-menu-user-input.json').write_text(json.dumps(report, indent=2)+'\n')
    print('PASS', len(expected), 'original menu input native/Chromium cases')


if __name__ == '__main__':
    main()
