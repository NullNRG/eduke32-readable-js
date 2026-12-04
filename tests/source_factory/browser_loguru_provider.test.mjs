import test from 'node:test';
import assert from 'node:assert/strict';
import { bindLoguruHeap, loguru_add_callback, loguru_add_file, loguru_log,
         loguru_remove_callback } from '../../runtime/browser_loguru.mjs';
import { NativeRuntime } from '../../runtime/index.mjs';
const cstr = value => Uint8Array.from(Buffer.from(value+'\0'));
test('Loguru browser provider renders original printf arguments and source provenance',()=>{
  const lines=[];const original=console.info;
  try {
    console.info=text=>lines.push(text);
    loguru_log(0,cstr('source/duke3d/src/game.cpp'),6095,cstr('%s'),cstr('COOP'));
    loguru_log(0,cstr('unit.cpp'),42,cstr('%d %u %X %%'),-7,-1,255);
  } finally { console.info=original; }
  assert.deepEqual(lines,['source/duke3d/src/game.cpp:6095 COOP','unit.cpp:42 -7 4294967295 FF %']);
});
test('Loguru rejects mismatched C formats and nonterminated strings',()=>{
  assert.throws(()=>loguru_log(0,cstr('f'),2,cstr('%s'),Uint8Array.of(65)),/Unterminated/);
  assert.throws(()=>loguru_log(0,cstr('f'),2,cstr('%Q'),15),/Unsupported/);
  assert.throws(()=>loguru_log(0,cstr('f'),2,cstr('%s')),/Missing/);
});

test('Loguru retains LP64 integers, dynamic widths and percent signs inside strings',()=>{
  const lines=[];const original=console.info;
  try {
    console.info=text=>lines.push(text);
    loguru_log(0,cstr('unit.cpp'),7,cstr('%llu %ld [%*.*s] %s'),18446744073709551615n,-9223372036854775808n,6,3,cstr('abcdef'),cstr('100% done %s'));
  } finally {console.info=original;}
  assert.deepEqual(lines,['unit.cpp:7 18446744073709551615 -9223372036854775808 [   abc] 100% done %s']);
});
test('native math log remains numerically distinct from C++ Loguru logging',()=>{
  const rt=new NativeRuntime();
  try {
    assert.equal(typeof rt.library.symbols.log,'function');
    assert.ok(Math.abs(rt.library.symbols.log(Math.E)-1)<1e-12);
    assert.notEqual(rt.library.symbols.log,loguru_log);
  } finally { rt.close(); }
});

test('Loguru callbacks share the original cutoff and VFS files honor append and truncate',()=>{
  const rt=new NativeRuntime(), consoleLines=[], events=[];
  const previous=console.info;
  let cutoff=-9;
  const release=bindLoguruHeap(rt.heap,{
    symbols:rt.library.symbols, stderrCutoff:()=>-9, writeCallbackCutoff:value=>{cutoff=value;}
  });
  try {
    console.info=message=>consoleLines.push(message);
    const read=bytes=>new TextDecoder().decode(bytes.subarray(0,bytes.indexOf(0)));
    const id=cstr('engine console'), data={};
    loguru_add_callback(id,(context,message)=>{
      assert.equal(context,data);
      assert.equal(read(message.filename),'unit.cpp');
      assert.deepEqual([message.verbosity,message.line,read(message.message)],[3,8,'value 9']);
      events.push('message');
    },data,3,()=>events.push('close'),()=>events.push('flush'));
    assert.equal(cutoff,3);
    loguru_log(4,'unit.cpp',6,'filtered');
    loguru_log(3,'unit.cpp',8,'value %d',9);
    assert.deepEqual(events,['message','flush']);
    assert.equal(loguru_remove_callback(id),true);
    assert.deepEqual(events,['message','flush','close']);
    assert.equal(cutoff,-9);

    const path='logs/session/eduke32.log';
    const text=()=>new TextDecoder().decode(rt.fs.readFile(path));
    rt.fs.writeFile(path,cstr('previous log'));
    assert.equal(loguru_add_file(path,0,2),true);
    assert.equal(cutoff,2);
    loguru_log(2,'unit.cpp',9,'original data');
    loguru_log(3,'unit.cpp',10,'outside cutoff');
    assert.match(text(),/^file:line message\n.*Started at /);
    assert.match(text(),/unit.cpp:9 original data\n$/);
    assert.equal(loguru_remove_callback(path),true);
    assert.equal(cutoff,-9);
    const previousLog=text();
    assert.equal(loguru_add_file(path,1,0),true);
    loguru_log(0,'unit.cpp',15,'later line');
    assert.ok(text().startsWith(previousLog+'\n\n\n\n\n'));
    assert.match(text(),/unit.cpp:15 later line\n$/);
    assert.deepEqual(consoleLines,[]);
  } finally {
    console.info=previous;
    release();
    rt.close();
  }
  assert.equal(cutoff,-9);
});
