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
  if (notify && callback) callback(voice.token);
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
    for (let i = 0; i < length; ++i) output[i] = (bytes[i] - 128) * scale;
  }
  const node = context.createBufferSource();
  node.buffer = buffer;
  node.playbackRate.value = rate / context.sampleRate * 2 ** (pitch / 1200);
  node.connect(master);
  const handle = nextHandle++;
  voices.set(handle,{node,priority,token});
  node.onended = () => release(handle,false,true);
  node.start();
  return handle;
}
