"""Exercise cross-module identity and rejection of divergent timer layouts."""
from pathlib import Path
from tempfile import TemporaryDirectory
import re
import subprocess
from browser_clock_link import unify_clock_ticks

base = Path(__file__).resolve().parents[1]
source = (base/'factory-output/source-first/browser-classic/browser-modules/source/build/src/osd.cpp.mjs').read_text(encoding='utf8')
factory = re.search(r'^export function ClockTicks\(\) \{.*?^\}$',source,re.M|re.S).group()
copy = re.search(r'^function cCopyTrivialClass\(.*?^\}',source,re.M|re.S).group()
with TemporaryDirectory() as temp:
    owner = Path(temp)/'build/src/osd.cpp.mjs'
    owner.parent.mkdir(parents=True)
    other = Path(temp)/'screens.mjs'
    a,b = owner.as_uri(),other.as_uri()
    try:
        unify_clock_ticks({a:factory,b:factory.replace('VALUE_MASK','OTHER_MASK')})
    except ValueError:
        pass
    else:
        raise AssertionError('Divergent factory accepted')
    modules = {a:factory,b:factory}
    unify_clock_ticks(modules)
    owner.write_text('const u64=BigInt;\n'+modules[a])
    other.write_text(modules[b]+'\nexport '+copy)
    subprocess.run(['node','--input-type=module','-'],input=f"""
import {{ ClockTicks }} from '{a}';
import {{ ClockTicks as Other, cCopyTrivialClass }} from '{b}';
import assert from 'node:assert/strict';
assert.equal(ClockTicks(),Other());
const fields=['wholeTicks','ticksS32'];
const t=Object.assign(Object.create(ClockTicks().prototype),{{wholeTicks:42,ticksS32:12n}});
const result=cCopyTrivialClass(t,Other(),fields);
assert.deepEqual(result,t);
assert.notEqual(result,t);
assert.throws(()=>cCopyTrivialClass({{}},Other(),fields),TypeError);
console.log('Shared ClockTicks identity and copy guard passed');
""",text=True,check=True)
