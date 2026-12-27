import {sourceByteView} from '../runtime/source_bytes.mjs';

// Web Audio output for Apogee music requests. The bank supplies the two
// operator levels and frequency multipliers. This is not a chip emulator.
let audio, output, bank, volume = 255, failure = '', timer;
const sources = new Set();
export function bindMusic(context) { audio = context; }
export function MUSIC_Init(device) {
  if (device < -2 || device === -1 || device >= 6 || !audio || audio.state === 'closed') {
    failure = 'MIDI output unavailable';
    return -1;
  }
  if (!output) {
    output = audio.createGain();
    output.gain.value = volume / 255;
    output.connect(audio.destination);
  }
  return 0;
}
export function MIDI_GetDevice() { return output ? 2 : -2; }
export function MUSIC_ErrorString(code) {
  return new TextEncoder().encode((code === 0 ? 'MUSIC_Ok' : failure || 'MIDI error') + '\0');
}
export function MUSIC_SetVolume(level) {
  volume = Math.min(255,Math.max(0,level));
  if (output) output.gain.value = volume / 255;
}
export function MUSIC_GetVolume() { return volume; }
export function AL_RegisterTimbreBank(ptr) {
  const bytes = sourceByteView(ptr);
  if (!bytes || bytes.length < 256*13) throw RangeError('Short Apogee timbre bank');
  bank = bytes.slice(0,256*13);
}
export function MUSIC_StopSong() {
  clearTimeout(timer);
  for (const node of sources) { node.stop(); node.disconnect(); }
  sources.clear();
  return 0;
}
export function MUSIC_Shutdown() {
  MUSIC_StopSong();
  output?.disconnect();
  output = null;
  return 0;
}

function parseSMF(bytes) {
  const data = new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
  if (data.getUint32(0)!==0x4d546864 || data.getUint16(8)>1) throw Error('Expected type 0 or 1 MIDI');
  const division = data.getUint16(12);
  if (!division || division & 32768) throw Error('Expected ticks per quarter note');
  const events = [];
  let pos = 8 + data.getUint32(4), endTick = 0;
  for (let n=0;n<data.getUint16(10);n++) {
    if (data.getUint32(pos)!==0x4d54726b) throw Error('Missing track');
    const end = pos + 8 + data.getUint32(pos+4);
    if (end > bytes.length) throw RangeError('Truncated track');
    pos += 8;
    const read = () => {
      if (pos >= end) throw RangeError('Truncated event');
      return bytes[pos++];
    };
    function delta() {
      let value = 0;
      for (let i=0;i<4;i++) {
        const b=read();
        value=value*128+(b&127);
        if (b<128) return value;
      }
      throw RangeError('Invalid variable length');
    }
    let tick=0, status=0;
    while (pos<end) {
      tick+=delta();
      if (bytes[pos]>=128) status=read();
      if (status===255 || status===240 || status===247) {
        const tag=status===255 ? read() : -1;
        const size=delta();
        if (pos+size>end) throw RangeError('Truncated metadata');
        if (tag===81 && size===3) events.push({tick,tempo:bytes[pos]*65536+data.getUint16(pos+1)});
        pos+=size;
        status=0;
      } else {
        if (status<128 || status>=240) throw Error('Invalid MIDI event');
        const op=status>>4, ch=status&15, a=read(), b=op===12||op===13 ? 0 : read();
        if (a>127 || b>127) throw Error('Invalid MIDI data');
        events.push({tick,op,ch,a,b});
      }
    }
    endTick=Math.max(endTick,tick);
  }
  const notes=[], active=new Map(), program=new Uint8Array(16), levels=new Uint8Array(16).fill(100);
  let seconds=0, last=0, tempo=500000;
  for (const e of events.sort((a,b)=>a.tick-b.tick)) {
    seconds+=(e.tick-last)*tempo/(division*1e6);
    last=e.tick;
    if (e.tempo) tempo=e.tempo;
    if (e.op===12) program[e.ch]=e.a;
    if (e.op===11 && e.a===7) levels[e.ch]=e.b;
    if (e.op!==8 && e.op!==9) continue;
    const key=e.ch*128+e.a;
    if (active.has(key)) { active.get(key).end=seconds; active.delete(key); }
    if (e.op===9 && e.b) {
      const note={time:seconds,key:e.a,level:e.b*levels[e.ch]/16129,
                  instrument:e.ch===9 ? 128+e.a : program[e.ch]};
      active.set(key,note);
      notes.push(note);
    }
  }
  seconds+=(endTick-last)*tempo/(division*1e6);
  if (!notes.length || !seconds) throw Error('No timed MIDI notes');
  for (const note of active.values()) note.end=seconds;
  return {notes,seconds};
}

function schedule(note,start) {
  const offset=note.instrument*13;
  const freq=440*2**((note.key-69)/12);
  const begin=start+note.time, end=start+note.end;
  const amp=audio.createGain(), mod=audio.createGain();
  const carrier=audio.createOscillator(), driver=audio.createOscillator();
  const ratios=[0.5,1,2,3,4,5,6,7,8,9,10,10,12,12,15,15];
  carrier.frequency.value=freq*(bank ? ratios[bank[offset+1]&15] : 1);
  driver.frequency.value=freq*(bank ? ratios[bank[offset]&15] : 2);
  mod.gain.value=freq*(bank ? 2**(-(bank[offset+2]&63)/8) : .12);
  driver.connect(mod).connect(carrier.frequency);
  carrier.connect(amp).connect(output);
  const level=.09*note.level*(bank ? 2**(-(bank[offset+3]&63)/8) : 1);
  amp.gain.setValueAtTime(0,begin);
  amp.gain.linearRampToValueAtTime(level,Math.min(begin+.005,end));
  amp.gain.setValueAtTime(level,end);
  amp.gain.linearRampToValueAtTime(0,end+.04);
  for (const node of [carrier,driver]) {
    sources.add(node);
    node.onended=()=>{ sources.delete(node); node.disconnect(); };
    node.start(begin);
    node.stop(end+.04);
  }
}
export function MUSIC_PlaySong(ptr,size,loop) {
  try {
    const bytes=sourceByteView(ptr);
    if (!output || !bytes || !Number.isSafeInteger(size) || size<14 || size>bytes.length)
      throw Error('Invalid MIDI buffer or device');
    const song=parseSMF(bytes.subarray(0,size));
    MUSIC_StopSong();
    let start=audio.currentTime, index=0;
    function pump() {
      while (index<song.notes.length && start+song.notes[index].time<=audio.currentTime+1)
        schedule(song.notes[index++],start);
      if (index===song.notes.length) {
        if (!loop) return;
        start+=song.seconds;
        index=0;
      }
      timer=setTimeout(pump,100);
    }
    pump();
    return 0;
  } catch (err) { failure=err.message; return -1; }
}
