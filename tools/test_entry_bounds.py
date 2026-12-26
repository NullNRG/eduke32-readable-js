"""Compare address validation before and after browser packaging."""
import subprocess
from test_browser_entry import ROOT, specialize_bounds


def test_pointer_lifetime():
    source = (ROOT / 'tools/source_address_runtime.mjs').read_text(encoding='utf8')
    specialized = specialize_bounds(source)
    assert specialized != source
    exercise = """
const heap = {buffer:new ArrayBuffer(4096), allocations:new Map()};
cSourceAddresses.registerHeap(heap);
const outcomes = [];
function probe() {
  for (let pointer = 0; pointer < 270; ++pointer) {
    for (const width of [0, 1, 4, 16, 64]) {
      try {
        cSourceAddresses.assert(heap.buffer, pointer, width);
        outcomes.push(1);
      } catch (error) {
        if (!(error instanceof RangeError)) throw error;
        outcomes.push(0);
      }
    }
  }
}
heap.allocations.set(16, 160);
heap.allocations.set(176, 16);
probe();
heap.allocations.set(16, 32);
probe();
heap.allocations.delete(16);
probe();
heap.allocations.set(32, 64);
probe();
heap.allocations.set(16, 16);
probe();
heap.allocations.set(300, 1024);
const refs = Array.from({length:512}, (_,i) => new Uint8Array(heap.buffer, 300+i, 1));
for (const ref of refs) cSourceAddresses.encode(ref);
cSourceAddresses.forgetHeap(366, 24);
for (let i=0;i<refs.length;i++) {
  const address = i+300;
  const retained = cSourceAddresses.decode(BigInt(address)) === refs[i];
  if (retained !== (address < 366 || address > 390)) throw Error('invalid lifetime at '+address);
  outcomes.push(+retained);
}
console.log(outcomes.join(''));
"""
    def check(code):
        return subprocess.check_output(['node', '--input-type=module'],
                                       input=code + exercise, text=True).strip()
    expected = check(source)
    assert '0' in expected and '1' in expected and expected == check(specialized)
    print(len(expected), 'allocation boundary and lifetime comparisons passed')


if __name__ == '__main__':
    test_pointer_lifetime()
