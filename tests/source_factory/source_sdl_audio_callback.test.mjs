import assert from 'node:assert/strict';
import test from 'node:test';
import { ABIHeap, bindSourceCHeap, createSDLBrowser } from '../../runtime/index.mjs';
import { sourceAddressSpace } from '../../tools/source_address_runtime.mjs';

test('SDL audio preserves original LP64 callback and userdata addresses', () => {
  let node;
  class TestAudioContext {
    constructor({sampleRate}) { this.sampleRate=sampleRate; this.destination={}; }
    createScriptProcessor(){
      return node={connect(){},disconnect(){this.disconnected=true;}};
    }
    resume(){return Promise.resolve();}
    close(){return Promise.resolve();}
  }
  globalThis.AudioContext=TestAudioContext;
  const heap=new ABIHeap();
  bindSourceCHeap(heap);
  const sdl=createSDLBrowser({heap}).symbols;
  assert.equal(sdl.SDL_InitSubSystem(16),0);
  const requested=new Uint8Array(32),obtained=new Uint8Array(32);
  const view=new DataView(requested.buffer);
  const userdata=new Uint8Array([99]);
  let called=0;
  const callback=(argument,buffer,size)=>{
    called++;
    assert.equal(argument,userdata);
    assert.ok(buffer instanceof Uint8Array);
    assert.equal(size,512);
    new Int16Array(buffer.buffer,buffer.byteOffset,size/2).fill(-8192);
  };
  const address=sourceAddressSpace.encode(callback);
  assert(address>BigInt(Number.MAX_SAFE_INTEGER));
  view.setInt32(0,44100,true);
  view.setUint16(4,0x8010,true);
  view.setUint8(6,1);
  view.setUint16(8,256,true);
  view.setBigUint64(16,address,true);
  view.setBigUint64(24,sourceAddressSpace.encode(userdata),true);
  const id=sdl.SDL_OpenAudioDevice(null,0,requested,obtained,0);
  assert(id>0);
  assert.equal(new DataView(obtained.buffer).getBigUint64(16,true),address);
  const samples=new Float32Array(256);
  const event={outputBuffer:{length:256,getChannelData(){return samples;}}};
  sdl.SDL_PauseAudioDevice(id,0);
  node.onaudioprocess(event);
  assert.equal(called,1);
  assert(samples.every(n=>n===-0.25));
  sdl.SDL_LockAudioDevice(id);
  node.onaudioprocess(event);
  assert.equal(called,1);
  sdl.SDL_UnlockAudioDevice(id);
  node.onaudioprocess(event);
  assert.equal(called,2);
  sdl.SDL_QuitSubSystem(16);
  assert.equal(node.onaudioprocess,null);
  assert(node.disconnected);
  delete globalThis.AudioContext;
});
