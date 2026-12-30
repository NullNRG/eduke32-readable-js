import {sourceByteView} from '../runtime/source_bytes.mjs';

// One Web Audio output for the browser's Apogee PCM driver.
let context, master, channels, limit, nextHandle = 1, callback;
const voices = new Map();
let failure = '';
export function bindPCM(output) {
  if (master) throw new Error('Shut down PCM before rebinding');
  context = output;
}
export function FX_ErrorString(code) {
  return new TextEncoder().encode((code === 0 ? 'FX_Ok' : failure || 'FX_Error') + '\0');
}
export function FX_Init(count, width, rate, initdata) {
  if (master) FX_Shutdown();
  try {
    if (!context || context.state === 'closed' || initdata || !(rate > 0) ||
        !Number.isInteger(count) || count < 1 || ![1,2].includes(width))
      throw new Error('Unsupported browser PCM configuration');
    const node = context.createGain();
    node.channelCountMode = 'explicit';
    node.channelCount = width;
    node.connect(context.destination);
    master = node;
    channels = width;
    limit = count;
    failure = '';
    return 0;
  } catch (error) { failure = error.message; return -1; }
}
export function MV_SetVolume(level) {
  if (!master) throw new Error('PCM output is closed');
  master.gain.value = level * 257 / 65536;
}
export const FX_SetVolume = MV_SetVolume;
export function MV_SetCallBack(fn) { callback = fn; }
export const FX_SetCallBack = MV_SetCallBack;
function release(handle, stop, notify) {
  const voice = voices.get(handle);
  if (!voice) return;
  voices.delete(handle);
  voice.node.onended = null;
  if (stop) voice.node.stop();
  voice.node.disconnect();
  if (notify && callback && voice.token !== undefined) callback(voice.token);
}
export function FX_StopAllSounds(notify = true) {
  if (!master) return -1;
  for (const [handle,voice] of [...voices].reverse())
    if (voice.priority !== 2147483647) release(handle,true,notify);
  return 0;
}
export const MV_KillAllVoices = FX_StopAllSounds;
export function FX_Shutdown() {
  for (const handle of [...voices.keys()]) release(handle,true,true);
  master?.disconnect();
  master = callback = null;
  return 0;
}
export function FX_PlayRaw(ptr,length,rate,pitch,vol,left,right,priority,volume,token) {
  const bytes = sourceByteView(ptr);
  if (!master || !bytes || !Number.isSafeInteger(length) || length <= 0 ||
      length > bytes.length || !(rate > 0)) {
    failure = 'Invalid raw PCM buffer or device';
    return -2;
  }
  return playPCM(bytes.subarray(0,length),rate,pitch,vol,left,right,priority,volume,token,false);
}
function playPCM(bytes,rate,pitch,vol,left,right,priority,volume,token,loop) {
  const length=bytes.length;
  if (voices.size >= limit) {
    let victim;
    for (const [id,voice] of voices)
      if (voice.priority <= priority && (!victim || voice.priority < victim.priority))
        victim = {id,priority:voice.priority};
    if (!victim) { failure = 'No free voice'; return -2; }
    release(victim.id,true,true);
  }
  const buffer = context.createBuffer(channels,length,context.sampleRate);
  for (let c = 0; c < channels; ++c) {
    const scale = (volume / 65536) * (channels === 1 ? vol : c ? right : left) / (255 * 128);
    const output = buffer.getChannelData(c);
    if (bytes instanceof Int16Array) {
      for (let i = 0; i < length; ++i) output[i] = bytes[i] * scale / 256;
    } else {
      for (let i = 0; i < length; ++i) output[i] = (bytes[i] - 128) * scale;
    }
  }
  const node = context.createBufferSource();
  node.buffer = buffer;
  node.loop = loop;
  node.playbackRate.value = rate / context.sampleRate * 2 ** (pitch / 1200);
  node.connect(master);
  const handle = nextHandle++;
  voices.set(handle,{node,priority,token});
  node.onended = () => release(handle,false,true);
  node.start();
  return handle;
}

// Original formats.cpp VOC block types present in Duke3D's archive.
export function decodeVOC(bytes) {
  if (!bytes || bytes.length<26 || new TextDecoder().decode(bytes.subarray(0,20))!=='Creative Voice File\x1a')
    throw Error('Invalid VOC header');
  const data = new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
  let pos = data.getUint16(20,true), rate, depth, length=0;
  if (pos < 26) throw RangeError('Invalid VOC data offset');
  const blocks = [];
  while (pos<bytes.length && bytes[pos]) {
    if (pos+4>bytes.length) throw RangeError('Short VOC header');
    const type = bytes[pos++];
    const end = pos+3+bytes[pos]+256*bytes[pos+1]+65536*bytes[pos+2];
    pos+=3;
    if (end>bytes.length) throw RangeError('VOC block exceeds file bounds');
    if (type===4 || type===5) { pos=end; continue; }
    let hz=rate, bits=depth;
    if (type===1) {
      if (pos+2>end || bytes[pos+1]!==0) throw Error('Invalid packed VOC');
      hz=Math.floor(1000000/(256-bytes[pos]));
      bits=8;
      pos+=2;
    } else if (type===9) {
      if (pos+12>end || bytes[pos+5]!==1) throw Error('Expected mono VOC');
      hz=data.getUint32(pos,true);
      bits=bytes[pos+4];
      const format=data.getUint16(pos+6,true);
      if (!((bits===8 && format===0) || (bits===16 && format===4))) throw Error('Unknown VOC encoding');
      pos+=12;
    } else if (type!==2 || !rate) throw Error('Unsupported VOC block '+type);
    if (!hz || (rate && (rate!==hz || depth!==bits))) throw Error('Inconsistent VOC sample rate or width');
    rate=hz;
    depth=bits;
    blocks.push(bytes.subarray(pos,end));
    length+=end-pos;
    pos=end;
  }
  if (!length || (depth===16 && length%2)) throw Error('Invalid VOC sample count');
  const joined=new Uint8Array(length);
  let offset=0;
  for (const block of blocks) { joined.set(block,offset); offset+=block.length; }
  return {rate,samples:depth===16 ? new Int16Array(joined.buffer) : joined};
}

export function FX_Play(ptr,length,loopstart,loopend,pitch,vol,left,right,priority,volume,token) {
  try {
    const bytes=sourceByteView(ptr);
    if (!master || !bytes || !Number.isSafeInteger(length) || length<0 || length>bytes.length)
      throw RangeError('Invalid VOC pointer or length');
    const {samples,rate}=decodeVOC(bytes.subarray(0,length));
    if (loopstart>=0 && loopend>0 && (loopstart!==0 || loopend!==samples.length-1))
      throw Error('Partial VOC loops are unsupported');
    return playPCM(samples,rate,pitch,vol,left,right,priority,volume,token,loopstart>=0);
  } catch (err) { failure=err.message; return -2; }
}

// multivoc.cpp MV_CalcPanTable with integer truncation and original write order.
const pan=Array.from({length:128},(_,distance)=>{
  const level=Math.floor(255*(127-distance)/127), table=[];
  for (let a=0;a<=32;a++) {
    const ramp=level-Math.floor(level*a/32);
    table[a]=table[64-a]=[ramp,level];
    table[64+a]=table[127-a]=[level,ramp];
  }
  return table;
});
export function FX_Play3D(ptr,length,loop,pitch,angle,distance,priority,volume,token) {
  if (distance<0) { distance=-distance; angle+=64; }
  const [left,right]=pan[Math.min(distance,255)>>1][angle&127];
  return FX_Play(ptr,length,loop,-1,pitch,Math.max(0,255-distance),left,right,priority,volume,token);
}

export function MV_VoicePlaying(handle) {
  return Number(voices.has(handle));
}
export function FX_StopSound(handle) {
  if (!voices.has(handle)) return -1;
  release(handle,true,true);
  return 0;
}
export function playIntroCue(bytes,length,pitch,priority,volume) {
  return FX_Play3D(bytes,length,-1,pitch,0,255-111,priority,volume,undefined);
}

// The classic player starts a new level with dry audio.
export function FX_SetReverb(level) {
  if (!master) throw Error('PCM output is closed');
  if (level!==0) throw Error('Nonzero reverb requires a mixer delay line');
  master.disconnect();
  master.connect(context.destination);
}
