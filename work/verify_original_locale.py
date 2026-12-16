"""Compare original locale selection and mappings with native C++."""
import argparse
import functools
import hashlib
import json
import os
from pathlib import Path
import tempfile
import threading

from verify_original_vfs import MODULES, ROOT, SOURCE, ProbeServer, Quiet, run

SOURCE_UNIT = "source/build/src/screentext.cpp"
DRIVER = r'''
#include <algorithm>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>
#include <unordered_map>
#include <vector>
using int32_t = __INT32_TYPE__;
using uint32_t = __UINT32_TYPE__;
#define Bstrcmp std::strcmp
#define Xmalloc std::malloc
struct LocalePtr_t { void* opaque; };

ORIGINAL_LOCALE_SOURCE

void status(const char* phase)
{
    int32_t count = -1;
    const char** keys = localeGetKeys(count);
    const char* current = localeGetCurrent();
    std::vector<std::string> names;
    bool identity = !current;
    for (int32_t i = 0; i < count; ++i)
    {
        names.push_back(keys[i]);
        identity |= keys[i] == current;
    }
    std::sort(names.begin(), names.end());
    const char* missing = "missing";
    printf("%s|%s|%d|%d|%d|%s|%s", phase, current ? current : "-", count,
           identity, localeLookup(missing) == missing, localeLookup("Start"),
           localeLookup("start"));
    for (const auto& name : names) printf("|%s", name.c_str());
    puts("");
    free(keys);
}

int main()
{
    status("initial");
    localeSetCurrent("EN");
    status("unknown");
    localeSetCurrent("en");
    const auto english = localeGetPtr("en");
    localeDefineMapping(english, "Start", "Start game");
    auto french = localeGetPtr("fr");
    if (localeGetPtr("fr").opaque != french.opaque) return 2;
    char text[] = "Lancer";
    localeDefineMapping(french, "Start", text);
    memset(text, 'x', sizeof(text) - 1);
    localeMaybeDefineMapping(french, "Start", "ignored");
    localeMaybeDefineMapping(french, "start", "démarrer");
    localeSetCurrent("fr");
    status("first");
    const char* selected = localeGetCurrent();
    for (int i = 0; i < 31; ++i) {
        const std::string name = "extra" + std::to_string(i);
        localeGetPtr(name.c_str());
    }
    if (localeGetCurrent() != selected) return 3;
    localeDefineMapping(french, "Start", "Jouer");
    localeSetCurrent("invalid");
    status("overwritten");
    localeSetCurrent("en");
    status("restored");
}
'''

BROWSER = r'''async base => {
  const root = base + '/MODULES';
  const { NativeRuntime } = await import(base + '/runtime/index.mjs');
  const { sourceCString, sourceHeapAddress } = await import(base + '/runtime/source_bytes.mjs');
  const runtime = new NativeRuntime();
  runtime.bindSourceMemory();
  const release = (await import(root + '/browser-abi/libc_provider.mjs')).bindBrowserC(runtime);
  try {
    (await import(root + '/source/build/src/baselayer.cpp.mjs')).engineSetupAllocator();
    const { xfree } = await import(root + '/source/build/src/compat.cpp.mjs');
    const lang = await import(root + '/source/build/src/screentext.cpp.mjs');
    const encode = value => Uint8Array.from([...new TextEncoder().encode(value), 0]);
    const string = value => sourceCString(value, runtime.heap);
    const address = value => sourceHeapAddress(value, runtime.heap);
    const lines = [];
    function status(phase) {
      const count = {__cReference: true, value: -1};
      const keyList = lang.localeGetKeys(count);
      const keys = address(keyList);
      const current = lang.localeGetCurrent();
      let identity = !current;
      const names = [];
      for (let i = 0; i < count.value; ++i) {
        const key = runtime.heap.read(keys + 8 * i, 'u64');
        identity ||= current && Number(key) === address(current);
        names.push(string(key));
      }
      names.sort();
      const missing = encode('missing');
      const result = lang.localeLookup(missing);
      const sameMissing = missing === result || result?.buffer === missing.buffer;
      lines.push([phase, current ? string(current) : '-', count.value, +identity,
                  +sameMissing, string(lang.localeLookup(encode('Start'))),
                  string(lang.localeLookup(encode('start'))), ...names].join('|'));
      if (keyList) xfree(keyList);
    }
    status('initial');
    lang.localeSetCurrent(encode('EN'));
    status('unknown');
    lang.localeSetCurrent(encode('en'));
    const english = lang.localeGetPtr(encode('en'));
    lang.localeDefineMapping(english, encode('Start'), encode('Start game'));
    const french = lang.localeGetPtr(encode('fr'));
    if (lang.localeGetPtr(encode('fr')).opaque !== french.opaque)
      throw Error('An existing locale address changed');
    const text = encode('Lancer');
    lang.localeDefineMapping(french, encode('Start'), text);
    text.fill(120, 0, text.length - 1);
    lang.localeMaybeDefineMapping(french, encode('Start'), encode('ignored'));
    lang.localeMaybeDefineMapping(french, encode('start'), encode('démarrer'));
    lang.localeSetCurrent(encode('fr'));
    status('first');
    const selected = address(lang.localeGetCurrent());
    for (let i = 0; i < 31; ++i) lang.localeGetPtr(encode('extra' + i));
    if (address(lang.localeGetCurrent()) !== selected)
      throw Error('Inserting other locales changed the selected locale address');
    lang.localeDefineMapping(french, encode('Start'), encode('Jouer'));
    lang.localeSetCurrent(encode('invalid'));
    status('overwritten');
    lang.localeSetCurrent(encode('en'));
    status('restored');
    return lines;
  } finally {
    release();
    runtime.close();
  }
}'''.replace('MODULES', MODULES.relative_to(ROOT).as_posix())


def native(folder):
    source = (SOURCE / SOURCE_UNIT).read_text(encoding="utf-8")
    body = source[source.index("struct LocaleCharWrapper_t"):]
    cpp = folder / "locale-oracle.cpp"
    cpp.write_text(DRIVER.replace("ORIGINAL_LOCALE_SOURCE", body), encoding="utf-8")
    executable = folder / "locale-oracle.exe"
    run(["clang++", "-std=c++14", "-funsigned-char", "-O2", cpp, "-o", executable])
    return run([executable]).splitlines()


def browser():
    from playwright.sync_api import sync_playwright

    server = ProbeServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    errors = []
    try:
        with sync_playwright() as playwright:
            with playwright.chromium.launch(executable_path=os.environ["EDUKE_CHROMIUM_EXECUTABLE"],
                                            headless=True) as chromium:
                page = chromium.new_page()
                page.on("pageerror", lambda error: errors.append(str(error)))
                origin = f"http://127.0.0.1:{server.server_port}"
                page.goto(origin + "/__original_vfs_probe__")
                return page.evaluate(BROWSER, origin), errors, chromium.version
    finally:
        server.shutdown()
        server.server_close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--native-only", action="store_true")
    options = parser.parse_args()
    with tempfile.TemporaryDirectory(dir=ROOT / "work", prefix="locale-parity-") as name:
        folder = Path(name)
        expected = native(folder)
        assert len(expected) == 5, expected
        if options.native_only:
            print("\n".join(expected))
            return
        runner = folder / "run.mjs"
        runner.write_text("console.log(JSON.stringify(await (" + BROWSER + ")("
                          + json.dumps(ROOT.as_uri()) + ")));", encoding="utf-8")
        assert json.loads(run(["node", runner])) == expected, expected
    actual, errors, version = browser()
    assert actual == expected and not errors, (actual, expected, errors)
    print(json.dumps({
        "passed": True,
        "source": SOURCE_UNIT,
        "native_node_chromium_rows": len(expected),
        "native_result_sha256": hashlib.sha256("\n".join(expected).encode()).hexdigest(),
        "browser_version": version,
        "page_errors": errors,
    }))


if __name__ == "__main__":
    main()
