// Browser bindings for screens.cpp. All frame and sound accesses use
// the same compiled storage as enginePreInit and S_SoundStartup.
const VM_HaveEvent = logo_screen.VM_HaveEvent__header_5fd7f46a2a49;
const videoGetRenderMode = logo_screen.videoGetRenderMode__header_0d776a793682;
const yieldFrame = () => new Promise(resolve=>requestAnimationFrame(resolve));
async function gameHandleEvents() {
  await yieldFrame();
  return logo_game.gameHandleEvents();
}
async function videoNextPage() {
  const started=performance.now();
  logo_pageDriver.nextPage(logo_engine,logo_surface,logo_osd.OSD_Draw,
    logo_network.faketimerhandler,()=>logo_cache.ageBlocks__cxx_instance_be1e22cc822ed06bb0bc.call(logo_cache.g_cache),
    {head:logoCells.permhead(),tail:logoCells.permtail(),frames:logoCells.numframes(),beforeRooms:logoCells.beforedrawrooms()});
  window.entryRun.pagesPresented=logoCells.numframes().value;
  const page=window.entryRun.pagesPresented;
  if (page<=16 || (page & (page-1))===0) console.info('videoNextPage completed',page,'ms',Math.round(performance.now()-started));
  await yieldFrame();
}
function S_StopMusic() {
  logoCells.MusicPaused().value=0;
  if (logoCells.MusicIsWaveform().value && logoCells.MusicVoice().value>=0) {
    logo_pcm.FX_StopSound(logoCells.MusicVoice().value);
    logoCells.MusicVoice().value=-1;
    logoCells.MusicIsWaveform().value=0;
  }
  logo_music.MUSIC_StopSong();
  const owner=logoCells.MusicPtr();
  logo_sounds.xaligned_free__header_30d651c9afbb(owner.value);
  owner.value=null;
  logoCells.g_musicSize().value=0;
}
function readIntroFile(path) {
  const file=logo_vfs.kopen4load(path,0);
  if (file<0) return null;
  try {
    const length=Number(logo_vfs.kfilelength(file));
    if (!Number.isSafeInteger(length) || length<=0) throw RangeError('Invalid intro file size');
    const bytes=new Uint8Array(length);
    if (Number(logo_vfs.kread(file,bytes,length))!==length) throw Error('Short intro file read');
    return bytes;
  } finally { logo_vfs.kclose(file); }
}
function S_PlaySpecialMusicOrNothing(index) {
  const name=logo_globalData.g_mapInfo[index].musicfn;
  const bytes=name && readIntroFile(name);
  if (!bytes || logo_music.MUSIC_PlaySong(bytes,bytes.length,1)!==0) S_StopMusic();
  else window.entryRun.introMusic=index;
  logoCells.g_musicIndex().value=index;
}
function I_GeneralTrigger() {
  return logo_input.I_CheckAllInput();
}
function S_PlaySound(id) {
  const config=logoCells.ud().value.config;
  if (!config.SoundToggle || id<0 || id>logo_sounds.g_highestSoundIdx) return -1;
  const ptr=cPointerElementRef(logo_sounds.g_sounds,id).value;
  if (!ptr) return -1;
  const snd=cRecordObject(cRecordPointer(ptr,logoSoundSchema));
  const bytes=snd.ptr ? logo_storage.sourceByteView(snd.ptr) : snd.filename && readIntroFile(snd.filename);
  if (!bytes) return -1;
  // Cutscene voices are copied to Web Audio buffers, outside the actor voice queue.
  const voice=logo_pcm.playIntroCue(bytes,snd.len||bytes.length,snd.minpitch,snd.priority,
    Math.round(snd.volume*config.FXVolume/255));
  if (voice>0) (window.entryRun.introSounds??=[]).push(id);
  return voice;
}
async function Anim_Play(path) {
  const bytes=readIntroFile(path);
  if (!bytes) return 0;
  const filename=new TextDecoder().decode(logo_storage.sourceByteView(path).slice()).split('\0')[0];
  window.entryRun.animation=filename;
  const result=await logo_intro.playIntro(bytes,document.querySelector('canvas'),logo_game.gameHandleEvents,
    I_ClearAllInput,S_PlaySound,window.entryRun);
  console.info('Anim_Play returned',filename,window.entryRun.introFrame,result);
  return result;
}

const VM_OnEvent = logo_entry.VM_OnEvent__header_507d9c6bed4d;
const calc_smoothratio = logo_screen.calc_smoothratio__header_feb3dd756c37;

// Full viewport wrappers in build.h. Keep the HUD ID scoped to one draw.
const tracedTiles=new Set();
function rotatesprite_fs(sx,sy,z,a,pic,shade,pal,flags) {
  const first=!tracedTiles.has(pic);
  const started=first ? performance.now() : 0;
  if (first) console.info('rotatesprite_ begin',pic);
  logo_engine.rotatesprite_(sx,sy,z,a,pic,shade,pal,flags,0,0,
    0,0,logo_engine.xdim-1,logo_engine.ydim-1);
  if (first) {
    tracedTiles.add(pic);
    console.info('rotatesprite_ returned',pic,'ms',Math.round(performance.now()-started));
  }
}
function rotatesprite_fs_id(sx,sy,z,a,pic,shade,pal,flags,id) {
  const cell=logoCells.guniqhudid(), saved=cell.value;
  if (id) cell.value=id;
  try { rotatesprite_fs(sx,sy,z,a,pic,shade,pal,flags); }
  finally { cell.value=saved; }
}

// screens.cpp fadepaltile includes both palette endpoints.
async function fadepaltile(r,g,b,start,end,step,tile) {
  const user=logoCells.ud().value;
  if (!user.screenfade) return;
  if (!step || (end-start)%step || (end-start)/step<0) throw RangeError('Invalid fade step');
  videoClearScreen(0);
  do {
    if (I_GeneralTrigger()) {
      I_ClearAllInput();
      videoFadePalette(r,g,b,end);
      return;
    }
    rotatesprite_fs(160<<16,100<<16,65536,0,tile,0,0,2+8+64+(user.bgstretch?1024:0));
    await G_FadePalette(r,g,b,start);
    if (start===0 && step<0 && typeof window.captureFadeFrame==='function')
      await window.captureFadeFrame(tile,document.querySelector('canvas').toDataURL());
    start+=step;
  } while (start!==end+step);
}

// sounds.cpp S_PauseSounds and S_StopAllSounds at the initial level transition.
function S_PauseSounds(paused) {
  if (logoCells.SoundPaused().value===paused) return;
  throw Error('Pausing active actor voices requires FX_PauseVoice');
}
function S_StopAllSounds() {
  FX_StopAllSounds(true);
  logo_sounds.S_Cleanup();
  const nullVoice=logo_storage.sourceByteView(logo_sounds.nullvoice);
  for (let i=0;i<=logo_sounds.g_highestSoundIdx;i++) {
    const ptr=cPointerElementRef(logo_sounds.g_sounds,i).value;
    if (!ptr || cPointerCompare(ptr,logo_sounds.nullsound,'==')) continue;
    const snd=cRecordObject(cRecordPointer(ptr,logoSoundSchema));
    snd.playing=0;
    if (snd.voices && !cPointerCompare(snd.voices,logo_sounds.nullvoice,'==')) {
      const bytes=logo_storage.sourceByteView(snd.voices);
      for (let j=0;j<8;j++) bytes.set(nullVoice,j*nullVoice.length);
    }
    if (snd.lock!==255) snd.lock=199;
  }
  logoCells.g_dukeTalk().value=false;
}

// sounds.cpp stock GRP MIDI path. Retain playback bytes in the same aligned
// allocation owned by S_StopMusic, including when switching between levels.
function S_PlayMusic(name) {
  if (!logoCells.ud().value.config.MusicToggle) return 0;
  if (!name) return 1;
  const bytes=readIntroFile(name);
  if (!bytes) return 2;
  if (bytes.length<4) return 3;
  if (new DataView(bytes.buffer,bytes.byteOffset).getUint32(0)!==0x4d546864)
    throw Error('External waveform level music requires the FX music backend');
  const ptr=logo_sounds.xaligned_alloc__header_8d839e787e8f(16n,BigInt(bytes.length));
  if (!ptr) throw RangeError('Music allocation failed');
  logo_storage.sourceByteView(ptr).set(bytes);
  if (logo_music.MUSIC_PlaySong(bytes,bytes.length,1)!==0) {
    logo_sounds.xaligned_free__header_30d651c9afbb(ptr);
    return 5;
  }
  if (logoCells.MusicIsWaveform().value && logoCells.MusicVoice().value>=0) {
    logo_pcm.FX_StopSound(logoCells.MusicVoice().value);
    logoCells.MusicVoice().value=-1;
  }
  logoCells.MusicIsWaveform().value=0;
  const owner=logoCells.MusicPtr();
  logo_sounds.xaligned_free__header_30d651c9afbb(owner.value);
  owner.value=ptr;
  logoCells.g_musicSize().value=bytes.length;
  return 0;
}
function S_TryPlaySpecialMusic(index) {
  const name=logo_globalData.g_mapInfo[index].musicfn;
  if (!name || S_PlayMusic(name)) return 1;
  logoCells.g_musicIndex().value=index;
  const ud=logoCells.ud().value;
  ud.music_episode=index>>>6;
  ud.music_level=index&63;
  return 0;
}
