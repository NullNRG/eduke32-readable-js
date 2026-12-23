"""Check the packaged slicing-by-eight loop with zlib and the original JS fallback."""
import json
import subprocess
import zlib

from test_browser_entry import MODULES, specialize_crc


def test_slices():
    owner = MODULES / 'source/build/src/crc32.cpp.mjs'
    fragment, = [f for f in owner.parent.glob('*crc32*.mjs')
                 if 'export function Bcrc32(' in f.read_text(encoding='utf8')]
    source = specialize_crc(fragment.read_text(encoding='utf8'))
    source = source.replace('"./crc32.cpp.mjs"', json.dumps(owner.as_uri()))
    data = bytes((i * 29 + 17) % 256 for i in range(520))
    cases = [[offset, length, seed, zlib.crc32(data[offset:offset+length], seed)]
             for offset in range(4) for length in [*range(34), 255, 256, 511]
             for seed in [0, 0x87291bcd]]
    program = source + f"""
import {{ initcrc32table }} from {json.dumps(owner.as_uri())};
initcrc32table();
const bytes = Uint8Array.from({list(data)});
for (const [offset, size, seed, expected] of {json.dumps(cases)}) {{
    const actual = Bcrc32(bytes.subarray(offset, offset + size), size, seed);
    if (actual !== expected) throw Error([offset, size, seed, expected, actual].join(', '));
}}
"""
    subprocess.run(['node', '--input-type=module'], input=program, text=True, check=True)
    print(len(cases), 'CRC comparisons passed')


if __name__ == '__main__':
    test_slices()
