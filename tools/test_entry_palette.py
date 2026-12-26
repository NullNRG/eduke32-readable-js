"""Compare original and optimized cache hits using the emitted Build module."""
import base64
import re
import subprocess
from test_browser_entry import MODULES, direct_palette_reads, cache_scalar_dispatch


def test_cache():
    module = MODULES / 'source/build/src/colmatch.cpp.mjs'
    source = module.read_text(encoding='utf8')
    optimized = direct_palette_reads(source)
    assert optimized != source
    optimized = cache_scalar_dispatch(optimized)
    assert "cDeref.scalarAccess" in optimized
    optimized = re.sub(r"""from (['"])(\.[^'"]+)\1""",
                       lambda m: 'from "' + (module.parent / m[2]).resolve().as_uri() + '"', optimized)
    program = f"""
import assert from 'node:assert/strict';
const original = await import('{module.as_uri()}');
const optimized = await import('data:text/javascript;base64,{base64.b64encode(optimized.encode()).decode()}');
""" + """
let comparisons = 0;
for (const n of [1, 2, 3, 4, 5, 7, 9, 4095, 4096, 4097, 8195]) {
  for (const i of new Set([0, 1, 2, 3, 4, Math.min(n,4096)-2, (n-1)&4095])) {
    if (i < 0 || i >= n) continue;
    for (const m of [original, optimized]) {
      m.__cxx_private_cell_1ccdc8ce92aa56ebbfd64dcc().value = n;
      m.colmatchresults.fill(0);
      m.colmatchresults[i] = 0xc7030201;
      if (i+1 < Math.min(n,4096)) m.colmatchresults[i+1] = 0x81030201;
    }
    const read = m => m.paletteGetClosestColorWithBlacklist(1,2,3,255,null);
    const expected = read(original);
    assert.ok([199,129].includes(expected));
    assert.equal(read(optimized),expected);
    comparisons++;
  }
}
console.log(comparisons,'Build color cache comparisons passed');
"""
    subprocess.run(['node', '--input-type=module'], input=program, text=True, check=True)


if __name__ == '__main__':
    test_cache()
