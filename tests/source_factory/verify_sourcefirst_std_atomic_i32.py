"""Compare source-lowered libstdc++ scalar atomic storage to native C++."""
import functools
import json
import os
import subprocess
import sys
import tempfile
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[2]
SOURCE = r'''#include <atomic>
#include <cstdint>
static std::atomic<int> pending;
static std::atomic<uint32_t> readIndex, writeIndex;

extern "C" uint32_t queue_index() {
    return readIndex.load(std::memory_order_acquire);
}

extern "C" int queue_probe(uint32_t value, int delta, uint32_t *results) {
    results[0] = readIndex = writeIndex = value;
    results[1] = writeIndex.fetch_add(1, std::memory_order_relaxed);
    results[2] = readIndex.fetch_add(delta, std::memory_order_release);
    results[3] = readIndex.load(std::memory_order_acquire);
    results[4] = writeIndex.exchange(value, std::memory_order_acq_rel);
    pending.store(delta);
    std::atomic<int> local(delta);
    results[5] = static_cast<uint32_t>(local.fetch_sub(1));
    return pending.fetch_sub(3, std::memory_order_relaxed) + local.load();
}
'''
NATIVE_MAIN = r'''#include <cstdio>
#include <cstdint>
extern "C" int queue_probe(uint32_t, int, uint32_t *);
extern "C" uint32_t queue_index();
int main() {
    printf("%u\n", queue_index());
    for (int i=0; i<256; ++i) {
        uint32_t results[6];
        auto sum = queue_probe(UINT32_MAX - (i % 128), i - 128, results);
        printf("%u,%u,%u,%u,%u,%u,%d,%u\n", results[0], results[1], results[2], results[3],
               results[4], results[5], sum, queue_index());
    }
}
'''
CASES = r'''
const rows = [String(module.queue_index())];
for (let i = 0; i < 256; ++i) {
  const results = new Uint32Array(6);
  const sum = module.queue_probe(0xffffffff - (i % 128), i - 128, results);
  rows.push([...results, sum, module.queue_index()].join(','));
}
return rows;
'''


class QuietHandler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.mjs': 'text/javascript'}

    def log_message(self, *_args):
        pass


def run(*command):
    result = subprocess.run(command, cwd=ROOT, capture_output=True, text=True)
    assert result.returncode == 0, (command, result.stdout, result.stderr)
    return result.stdout


def main():
    with tempfile.TemporaryDirectory(prefix='source-std-atomic-i32-') as temp:
        folder = Path(temp)
        unit, main_file = folder/'unit.cpp', folder/'main.cpp'
        unit.write_text(SOURCE, encoding='utf-8')
        main_file.write_text(NATIVE_MAIN, encoding='utf-8')
        oracle = folder/('oracle.exe' if os.name == 'nt' else 'oracle')
        run('clang++', '-std=c++14', unit, main_file, '-o', oracle)
        expected = run(oracle).splitlines()
        compiler = (sys.executable, ROOT/'tools/source_ast_to_js.py', '--root', folder, '--source', unit.name,
                    '--exact-filter', '--dependency-closure', '--enum-closure', '--require-record-layouts')
        owner, fragment = folder/'owner', folder/'fragment'
        owner_names = ('queue_index', 'readIndex', 'writeIndex', 'pending')
        run(*compiler, '--out-dir', owner, '--filter', ','.join(owner_names))
        symbols = folder/'symbols.json'
        symbols.write_text(json.dumps(dict.fromkeys(owner_names, unit.name)), encoding='utf-8')
        run(*compiler, '--out-dir', fragment, '--filter', 'queue_probe', '--project-symbols', symbols,
            '--import-root', owner)
        owner_module, fragment_module = owner/'unit.cpp.mjs', fragment/'unit.cpp.mjs'
        owner_manifest = json.loads(owner_module.with_suffix('.manifest.json').read_text())
        fragment_manifest = json.loads(fragment_module.with_suffix('.manifest.json').read_text())
        assert {row['name'] for row in owner_manifest['definitions'] if row['status'] == 'source-first'} == set(owner_names)
        row = next(row for row in fragment_manifest['definitions'] if row['name'] == 'queue_probe')
        assert row['status'] == 'source-first', row
        assert fragment_manifest['source_atomic_model'] == 'single-isolate-private-storage/1'
        assert {proof['native_scalar'] for proof in row['standard_library_adapters']} == {'int', 'unsigned int'}
        assert {item['name'] for item in fragment_manifest['imports'] if item.get('atomic_scalar')} == set(owner_names[1:])
        driver = folder/'run.mjs'
        driver.write_text('import {queue_index} from "./owner/unit.cpp.mjs";\n'
                          'import {queue_probe} from "./fragment/unit.cpp.mjs";\n'
                          'const module = {queue_index, queue_probe};\nexport const values = (() => {'
                          + CASES + '})();\nif (typeof window === "undefined") console.log(JSON.stringify(values));\n',
                          encoding='utf-8')
        assert json.loads(run('node', driver)) == expected
        (folder/'index.html').write_text('<title>Source atomic parity</title>', encoding='utf-8')
        server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(QuietHandler, directory=folder))
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(executable_path=os.environ.get('EDUKE_CHROMIUM_EXECUTABLE'), headless=True)
                try:
                    page = browser.new_page()
                    page.goto(f'http://127.0.0.1:{server.server_port}/')
                    assert page.evaluate('async () => (await import("./run.mjs")).values') == expected
                finally:
                    browser.close()
        finally:
            server.shutdown()
            server.server_close()
            thread.join()
    print('PASS 257 native, Node and Chromium cases for signed and unsigned libstdc++ atomic operations')


if __name__ == '__main__':
    main()
