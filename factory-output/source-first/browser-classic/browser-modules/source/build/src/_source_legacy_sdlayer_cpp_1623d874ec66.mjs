// Source-first C/C++ -> JavaScript (original identifiers/structured statements).
// Original translation unit: source/build/src/sdlayer.cpp
// Status: partial STRICT semantic conversion, not a full engine module.
// Narrowing helpers preserve C integer widths; no CPU/opcode interpreter.
import { Alloc__cxx_static_e0036cfb06bcfe42 } from "./smmalloc_generic.cpp.mjs";
import { Bstrtoken } from "./compat.cpp.mjs";
import { Destroy__cxx_static_777d0ae31c789182 } from "./smmalloc_generic.cpp.mjs";
import { Free__cxx_static_0dfd3f42f0dc2c05 } from "./smmalloc_generic.cpp.mjs";
import { OSD_HandleChar } from "./osd.cpp.mjs";
import { OSD_HandleClipboard } from "./osd.cpp.mjs";
import { OSD_HandleScanCode } from "./osd.cpp.mjs";
import { OSD_HandleWheel } from "./osd.cpp.mjs";
import { OSD_OSDKey } from "./osd.cpp.mjs";
import { SDL_CreateRGBSurfaceFrom } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_CreateWindow } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_DestroyWindow } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_FlushEvent } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_FreeSurface } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GameControllerAddMappingsFromRW } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GameControllerClose } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GameControllerGetSerial } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GameControllerGetStringForAxis } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GameControllerGetStringForButton } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GameControllerHasAxis } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GameControllerHasButton } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GameControllerHasRumble } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GameControllerName } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GameControllerNameForIndex } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GameControllerOpen } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GameControllerRumble } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetClipboardText } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetClosestDisplayMode } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetCurrentVideoDriver } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetDesktopDisplayMode } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetDisplayMode } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetDisplayName } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetError } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetKeyName } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetNumDisplayModes } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetNumVideoDisplays } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetRevision } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetVersion } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetWindowDisplayIndex } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetWindowGammaRamp } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_GetWindowSurface } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_HasClipboardText } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_InitSubSystem } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_IsGameController } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_IsTextInputActive } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_JoystickClose } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_JoystickEventState } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_JoystickHasRumble } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_JoystickNameForIndex } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_JoystickNumAxes } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_JoystickNumBalls } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_JoystickNumButtons } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_JoystickNumHats } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_JoystickOpen } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_JoystickRumble } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_LockSurface } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_NumJoysticks } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_PeepEvents } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_PollEvent } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_PumpEvents } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_Quit } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_RWFromConstMem } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_SetHint } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_SetRelativeMouseMode } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_SetThreadPriority } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_SetWindowBordered } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_SetWindowDisplayMode } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_SetWindowFullscreen } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_SetWindowGammaRamp } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_SetWindowGrab } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_SetWindowIcon } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_SetWindowPosition } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_SetWindowSize } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_SetWindowTitle } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_ShowCursor } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_ShowMessageBox } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_ShowSimpleMessageBox } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_StartTextInput } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_StopTextInput } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_UnlockSurface } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_UpdateWindowSurface } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_WasInit } from "../../../browser-abi/sdl_provider.mjs";
import { SDL_free } from "../../../browser-abi/sdl_provider.mjs";
import { __cxx_record_vec2_2150e186aab2ebda } from "./clip.cpp.mjs";
import { abs } from "./engine.cpp.mjs";
import { __cxx_global_cell_026e4893be4e21af32359651 } from "./sdlayer.cpp.mjs";
import { __cxx_private_cell_feff729a4afb22c72f286a77 } from "./sdlayer.cpp.mjs";
import { apptitle } from "./engine.cpp.mjs";
import { __cxx_global_cell_b3926346e92cac557f00175c } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_56606cfee73eb8d6c7d57541 } from "./sdlayer.cpp.mjs";
import { calc_ylookup } from "./baselayer.cpp.mjs";
import { communityapiRunCallbacks } from "./communityapi.cpp.mjs";
import { __cxx_private_cell_e515be6fd81f17336a26bdc9 } from "./sdlayer.cpp.mjs";
import { curpalettefaded } from "./palette.cpp.mjs";
import { current_verbosity_cutoff } from "./loguru.cpp.mjs";
import { __cxx_global_cell_f0c9c3446e396d6353338d7e } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_b58ae57ccd52d0f91d0874d6 } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_a784f64073c8e6317721f5a6 } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_98c8686ca508db9a2275a6f8 } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_d0cb64ef22766dce0c3d933d } from "./baselayer.cpp.mjs";
import { g_defaultVideoModes__header_global_a19ca09ee2b13510 } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_1593acb7552d6b6c91fb2a4b } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_aaf60fd1c42f81465bb8841b } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_ee6f4502eccd328f27b46fb8 } from "./baselayer.cpp.mjs";
import { g_keyAsciiFIFO } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_a6fc8c10b0aec7fd31285ec6 } from "./baselayer.cpp.mjs";
import { g_keyAsciiTable__header_global_e0315c00aee82342 } from "./sdlayer.cpp.mjs";
import { g_keyNameTable } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_c9714796681e8c5a7f827938 } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_1e0923736d676262c5e9d588 } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_1cf0029028a3e73171a1adee } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_e05bfe76ea6b9140ad7ed9e7 } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_489f4a2f5e930aaf72c81254 } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_98758ea3e7ef83f477f7ff1f } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_80f8e5fd148b9081d92a796f } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_f2b488870f755876d24f149d } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_52921ad2f7df0862590c48b4 } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_9fad9f5c6a95d4e89a1de80a } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_11016d3c7177543e564ab46c } from "./compat.cpp.mjs";
import { __cxx_global_cell_eb7ec64efb5dec6e758a65c7 } from "./engine.cpp.mjs";
import { __cxx_global_cell_92f6ec0c3a993b574f308abb } from "./engine.cpp.mjs";
import { __cxx_global_cell_b9268bcd54dec167c4a7cf60 } from "./engine.cpp.mjs";
import { __cxx_global_cell_e262794d9997adc8dcfb5b2d } from "./engine.cpp.mjs";
import { __cxx_private_cell_458e8b34185fcfefb7603898 } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_a8e62b4a4ba82cd2a9215fe2 } from "./palette.cpp.mjs";
import { handle_memerr } from "./compat.cpp.mjs";
import { initprintf } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_9541123d8c6d2c52896ac26a } from "./engine.cpp.mjs";
import { __cxx_global_cell_442ee18d0bd3b7af452b37d9 } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_816e78cbc24a2eb6f3b7a4ee } from "./baselayer.cpp.mjs";
import { __cxx_private_cell_9bcc038ce6382964e70f2374 } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_39a39d1bfab5e142a4f76536 } from "./baselayer.cpp.mjs";
import { kclose } from "./vfs.cpp.mjs";
import { keyFlushChars } from "./baselayer.cpp.mjs";
import { keyFlushScans } from "./baselayer.cpp.mjs";
import { keyGetState } from "./baselayer.cpp.mjs";
import { keySetState } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_77d14caa4bb6e2cb2f6b3f8f } from "./baselayer.cpp.mjs";
import { keytranslation__header_global_2a81fca88473fd62 } from "./sdlayer.cpp.mjs";
import { kfilelength } from "./vfs.cpp.mjs";
import { kopen4load } from "./vfs.cpp.mjs";
import { kread } from "./vfs.cpp.mjs";
import { __cxx_private_cell_b7667aed095ebace4c73b0ae } from "./sdlayer.cpp.mjs";
import { __cxx_private_cell_b3a946a86164333a07ed9373 } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_82b1d07c07b2d44b437f8e68 } from "./sdlayer.cpp.mjs";
import { loguru_log } from "../../../browser-abi/loguru_provider.mjs";
import { __cxx_private_cell_9d6af81b93470456d23952cd } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_bbb4a9ec7fb6f0c4ded01621 } from "./sdlayer.cpp.mjs";
import { memcmp } from "../../../browser-abi/libc_provider.mjs";
import { memcpy } from "../../../browser-abi/libc_provider.mjs";
import { memset } from "../../../browser-abi/libc_provider.mjs";
import { __cxx_global_cell_96cc27380f17556df4ccc300 } from "./engine.cpp.mjs";
import { __cxx_global_cell_1fc8813e2419d4023365727f } from "./sdlayer.cpp.mjs";
import { __cxx_private_cell_3c52322206130a3fcc904774 } from "./sdlayer.cpp.mjs";
import { mutex_init } from "./mutex.cpp.mjs";
import { __cxx_global_cell_468c46341ac515257fedfe76 } from "./sdlayer.cpp.mjs";
import { __cxx_private_cell_358ef267a617a1927024295f } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_e7587e075f0e1bcf83dd9001 } from "./engine.cpp.mjs";
import { __cxx_global_cell_93d7c17084d3a8832fd9f6c6 } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_5a97be12fac9e104b96ea90d } from "./osd.cpp.mjs";
import { __cxx_global_cell_fba044f5949b228db52cb0a4 } from "./palette.cpp.mjs";
import { __cxx_global_cell_226fe25bac1ac7d5f7db4e7a } from "./palette.cpp.mjs";
import { __cxx_global_cell_6fba320e7d23de23519fe332 } from "./engine.cpp.mjs";
import { qsort } from "../../../browser-abi/libc_provider.mjs";
import { __cxx_global_cell_2eb868e64aeb8bef352d4729 } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_67da6fc124c3ab1d5da4a606 } from "./engine.cpp.mjs";
import { __cxx_global_cell_a69b3d47547d48eac82bcf95 } from "./engine.cpp.mjs";
import { __cxx_global_cell_84c518e352f66f31d8eaf74c } from "./sdlayer.cpp.mjs";
import { __cxx_private_cell_113e1d18026c11b638a523cd } from "./sdlayer.cpp.mjs";
import { __cxx_private_cell_6767ac62baba5bd380c8777b } from "./sdlayer.cpp.mjs";
import { __cxx_private_cell_36c1ac07e31aed8d3265cb02 } from "./sdlayer.cpp.mjs";
import { __cxx_private_cell_1807b37dcb1d3a7c8be4b656 } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_2089c0bc3ad32484ac117017 } from "./sdlayer.cpp.mjs";
import { snprintf } from "../../../browser-abi/libc_provider.mjs";
import { softsurface_blitBuffer } from "./softsurface.cpp.mjs";
import { softsurface_destroy } from "./softsurface.cpp.mjs";
import { softsurface_getBuffer } from "./softsurface.cpp.mjs";
import { softsurface_setPalette } from "./softsurface.cpp.mjs";
import { sprintf } from "../../../browser-abi/libc_provider.mjs";
import { strcpy } from "../../../browser-abi/libc_provider.mjs";
import { strlen } from "../../../browser-abi/libc_provider.mjs";
import { sysReadCPUID } from "../../../browser-abi/libc_provider.mjs";
import { __cxx_private_cell_23e29cf0928ef78b6f37ee25 } from "./sdlayer.cpp.mjs";
import { timerInit } from "./timer.cpp.mjs";
import { timerUpdateClock } from "./timer.cpp.mjs";
import { __cxx_global_cell_46fbe924187022a575efe0a8 } from "./engine.cpp.mjs";
import { validmode } from "./engine.cpp.mjs";
import { __cxx_global_cell_959ecb0f89b58217d69a30a7 } from "./engine.cpp.mjs";
import { videoFadePalette } from "./palette.cpp.mjs";
import { videoSet2dMode } from "./engine.cpp.mjs";
import { videoSetGameMode } from "./engine.cpp.mjs";
import { __cxx_global_cell_be076cccfa4a217ba3cad38e } from "./sdlayer.cpp.mjs";
import { vsnprintf } from "../../../browser-abi/libc_provider.mjs";
import { __cxx_global_cell_f60600beda8cdf07cf996425 } from "./baselayer.cpp.mjs";
import { __cxx_private_cell_4aa781b00af78a297342921a } from "./sdlayer.cpp.mjs";
import { __cxx_private_cell_0cb7862380d719c241f6375a } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_22f848239c12c0d9f2b6f9e3 } from "./engine.cpp.mjs";
import { __cxx_global_cell_56bd65d018548900199db93f } from "./sdlayer.cpp.mjs";
import { __cxx_global_cell_ce636929c03d679219ea2982 } from "./engine.cpp.mjs";
import { __cxx_global_cell_18fd7bea782d2fdc86805764 } from "./sdlayer.cpp.mjs";

// LP64 source object addresses over native JavaScript storage. No instructions
// or virtual machine are executed. Pointer slots and uintptr_t use these SAME
// bits; arithmetic remains ordinary generated JavaScript/BigInt arithmetic.
const cSourceAddresses = (() => {
  const abi='source-lp64-addresses/2', abiKey=Symbol.for('source-first.native-pointer-abi');
  if(globalThis[abiKey] && globalThis[abiKey]!==abi)
    throw new TypeError('Incompatible source pointer representation');
  if(globalThis[Symbol.for('source-first.byte-record-pointer-identities/1')])
    throw new TypeError('Legacy pointer tokens cannot share LP64 address storage');
  globalThis[abiKey]=abi;
  const key=Symbol.for(abi);
  if(globalThis[key])return globalThis[key];
  const byBuffer=new WeakMap(),regions=[],opaque=new WeakMap(),byBits=new Map(),functionAddresses=new Map();
  let nextRegion=0x10000000000n,nextOpaque=0xffff000000000000n;
  const heapKey=Symbol.for('source-first.native-C-heap/2');
  const heap=()=>globalThis[heapKey];
  const regionFor=buffer=>{
    if(!(buffer instanceof ArrayBuffer))throw new TypeError('C address requires original byte storage');
    let region=byBuffer.get(buffer);
    if(!region){
      if(buffer.byteLength>0x100000000)throw new RangeError('C address region exceeds 4 GiB');
      const native=heap();
      region={buffer,base:native?.buffer===buffer?0n:nextRegion};
      if(region.base!==0n){nextRegion+=0x200000000n;if(nextRegion>=nextOpaque)throw new RangeError('LP64 source address capacity exceeded');}
      regions.push(region);byBuffer.set(buffer,region);
    }
    if(region.base===0n&&heap()?.buffer!==buffer)throw new TypeError('Original C heap identity changed');
    return region;
  };
  const liveBounds=(buffer,offset,width=0)=>{
    if(!Number.isSafeInteger(offset)||!Number.isSafeInteger(width)||offset<0||width<0)
      throw new RangeError('Invalid original C pointer bounds');
    const cpp=globalThis[Symbol.for('source-first.cpp-heap/1')]?.buffers.get(buffer);
    if(cpp&&!cpp.live)throw new RangeError('C pointer addresses deleted C++ storage');
    const native=heap();
    if(native?.buffer===buffer){
      // An address can be both one-past one allocation and the beginning
      // of its neighbour. A raw malloc address must select its live owner.
      if(native.allocations.has(offset)){
        const size=native.allocations.get(offset);
        if(width<=size)return {lower:offset,upper:offset+size};
      }
      for(const [base,size] of native.allocations){
        if(offset>=base&&offset+width<=base+size)return {lower:base,upper:base+size};
      }
      throw new RangeError('C pointer addresses freed or unallocated heap storage');
    }
    if(!Number.isSafeInteger(offset)||offset<0||offset+width>buffer.byteLength)
      throw new RangeError('C pointer address escapes original byte storage');
    return {lower:0,upper:buffer.byteLength};
  };
  const canonical=value=>{
    if(value?.__cDeferredPointer===true||value?.__cDeferredReference===true)return canonical(value.resolve());
    const bytes=value?.[Symbol.for('source-first.original-byte-record-storage/1')]?.bytes||
      value?.[Symbol.for('source-first.clang-byte-record-array/1')];
    if(bytes)return {buffer:bytes.buffer,offset:bytes.byteOffset};
    if(ArrayBuffer.isView(value))return {buffer:value.buffer,offset:value.byteOffset};
    if(value?.__cPointer===true){
      const arrayBytes=value.array&&value.buffer?.[Symbol.for('source-first.clang-byte-record-array/1')];
      if(arrayBytes)return {buffer:arrayBytes.buffer,offset:arrayBytes.byteOffset+value.offset};
      if(!value.array)return {buffer:value.buffer,offset:value.offset};
      // Managed non-byte C++ objects retain identity but do not acquire an
      // invented byte layout. Integer arithmetic on opaque addresses fails.
      if(value.offset===0&&globalThis[Symbol.for('source-first.cpp-heap/1')]?.objects.get(value.buffer?.[0]))
        return {owner:value.buffer[0],value:value.buffer[0]};
      throw new TypeError('C integer address requires proven contiguous byte storage');
    }
    if(value?.__cReference===true){
      // A Clang-proven scalar lvalue owns its address even before the backing
      // static value initializes. Address formation must not read that value.
      if(value[Symbol.for('source-first.scalar-lvalue-io/1')]?.abi==='source-scalar-lvalue-io/1')
        return {owner:value,value};
      if(value.value?.[Symbol.for('source-first.original-byte-record-storage/1')])return canonical(value.value);
      return {owner:value,value};
    }
    if(typeof value==='function'||Array.isArray(value)||globalThis[Symbol.for('source-first.cpp-heap/1')]?.objects.get(value))
      return {owner:value,value};
    throw new TypeError('C address requires original storage, lvalue or callable');
  };
  const api={abi,
    encode(value){
      const seen=new Set();
      while(value?.__cDeferredPointer===true||value?.__cDeferredReference===true){
        if(seen.has(value))throw new TypeError('Cyclic original static pointer relocation');
        seen.add(value);value=value.resolve();
      }
      if(value===null)return 0n;
      if(value?.__cFunctionAddress===true&&functionAddresses.get(value.bits)===value)return value.bits;
      const item=canonical(value);
      if(item.buffer){
        const region=regionFor(item.buffer);liveBounds(item.buffer,item.offset);
        const bits=region.base+BigInt(item.offset);
        if(!byBits.has(bits))byBits.set(bits,value);
        return bits;
      }
      if(!opaque.has(item.owner)){
        if(nextOpaque>0xfffffffffffffff8n)throw new RangeError('C opaque address capacity exceeded');
        opaque.set(item.owner,nextOpaque);byBits.set(nextOpaque,item.value);nextOpaque+=8n;
      }
      return opaque.get(item.owner);
    },
    decode(value){
      if(typeof value!=='bigint'&&!(typeof value==='number'&&Number.isSafeInteger(value)))
        throw new TypeError('C integer address must be exactly representable');
      const bits=BigInt.asUintN(64,BigInt(value));
      if(bits===0n)return null;
      // The browser may bind its heap before the first compiled module loads.
      // Register that real address region before decoding a malloc result.
      const native=heap();if(native)regionFor(native.buffer);
      if(byBits.has(bits)){
        const value=byBits.get(bits),allocation=globalThis[Symbol.for('source-first.cpp-heap/1')]?.objects.get(value);
        if(allocation&&!allocation.live)throw new RangeError('C address refers to a destroyed C++ object');
        const item=canonical(value);if(item.buffer)liveBounds(item.buffer,item.offset);
        return value;
      }
      for(const region of regions){
        const offset=bits-region.base;
        if(offset<0n||offset>BigInt(region.buffer.byteLength))continue;
        const at=Number(offset);let bounds;
        try{bounds=liveBounds(region.buffer,at);}
        catch(error){if(functionAddresses.has(bits))return functionAddresses.get(bits);throw error;}
        return {__cPointer:true,buffer:region.buffer,offset:at,array:false,...bounds};
      }
      if(functionAddresses.has(bits))return functionAddresses.get(bits);
      throw new TypeError('Unknown original C pointer address');
    },
    functionFromInteger(value){
      if(typeof value!=='bigint'&&!(typeof value==='number'&&Number.isSafeInteger(value)))
        throw new TypeError('Function address must be exactly representable');
      const bits=BigInt.asUintN(64,BigInt(value));
      if(bits===0n)return null;
      if(typeof byBits.get(bits)==='function')return byBits.get(bits);
      // Source-defined sentinel bits are values, not executable callbacks or
      // allocations. They can be stored/compared/round-tripped, never invoked.
      if(!functionAddresses.has(bits))functionAddresses.set(bits,Object.freeze({__cFunctionAddress:true,bits}));
      return functionAddresses.get(bits);
    },
    assert(buffer,offset,width=0){liveBounds(buffer,offset,width);},
    forgetHeap(base,size){
      const start=BigInt(base),end=start+BigInt(size);
      for(const bits of byBits.keys())if(bits>=start&&bits<=end)byBits.delete(bits);
    },
    forgetAllocation(value){
      if(value===undefined)return;
      const item=canonical(value);
      if(item.buffer){
        const region=byBuffer.get(item.buffer);
        if(region&&region.base!==0n){
          const end=region.base+BigInt(region.buffer.byteLength);
          for(const bits of byBits.keys())if(bits>=region.base&&bits<=end)byBits.delete(bits);
          regions.splice(regions.indexOf(region),1);byBuffer.delete(item.buffer);
        }
      }else if(opaque.has(item.owner)){
        byBits.delete(opaque.get(item.owner));opaque.delete(item.owner);
      }
    },
    registerHeap(native){
      if(heap()&&heap()!==native)throw new TypeError('Cannot replace the original source C heap');
      if(byBuffer.has(native.buffer)&&byBuffer.get(native.buffer).base!==0n)
        throw new TypeError('C heap was previously registered as foreign storage');
      globalThis[heapKey]=native;regionFor(native.buffer);
    }
  };
  globalThis[key]=api;return api;
})();



const cStackAlloc = amount => {
  if (typeof amount !== 'number' && typeof amount !== 'bigint')
    throw new TypeError('C stack allocation needs an integral byte count');
  const count=Number(amount);
  if (!Number.isSafeInteger(count) || count<0 || count>8388608)
    throw new RangeError('C stack allocation outside bounded byte extent');
  return new Uint8Array(count || 1);
};
// Bounded source-language pointer aliases over native JS typed buffers/arrays.
// Embedded in generated ES modules; never a CPU, ISA or opcode interpreter.
function cPointer(source,addressOnly=false) {
  if(source?.__cFunctionAddress===true)throw new TypeError('Function address has no readable data storage');
  if(typeof source==='number'||typeof source==='bigint')return cPointer(cSourceAddresses.decode(source));
  if (source?.__cDeferredPointer === true) return cPointer(addressOnly&&source.resolveAddress?source.resolveAddress():source.resolve(),addressOnly);
  if (source && source.__cPointer === true) {
    if(!source.array)globalThis[Symbol.for('source-lp64-addresses/2')]?.assert(source.buffer,source.__cAddressOnly?source.lower:source.offset);
    return source;
  }
  if(source?.__cReference===true&&source.value?.[Symbol.for('source-first.original-byte-record-storage/1')])
    return cPointer(source.value);
  const record=source?.[Symbol.for('source-first.original-byte-record-storage/1')];
  if(record)return cPointer(record.bytes);
  const allocation=source&&globalThis[Symbol.for('source-first.cpp-heap/1')]?.objects.get(source);
  if(allocation&&!allocation.live)throw new RangeError('C pointer addresses a destroyed C++ object');
  if (allocation) return {__cPointer:true,buffer:allocation.slots,lower:0,
    upper:allocation.extent,offset:0,array:true,stride:allocation.extent};
  if (Array.isArray(source)) {
    const bytes=source[Symbol.for('source-first.clang-byte-record-array/1')];
    return { __cPointer:true, buffer:source, lower:0, upper:bytes?bytes.length:source.length,
      offset:0,array:true,stride:bytes&&source.length?bytes.length/source.length:1 };
  }
  if (!ArrayBuffer.isView(source) || source instanceof DataView)
    throw new TypeError('C pointer requires bounded array storage');
  globalThis[Symbol.for('source-lp64-addresses/2')]?.assert(source.buffer,source.byteOffset,source.byteLength);
  return { __cPointer:true, buffer:source.buffer, lower:source.byteOffset,
    upper:source.byteOffset+source.byteLength, offset:source.byteOffset, array:false };
}
// A static C array address is a link-time relocation. Resolve its proven
// source owner on use, after module initialization; do not read an ESM binding
// early while merely constructing a forward/static pointer initializer.
const cStaticPointer = (resolve,resolveAddress) => ({__cDeferredPointer:true, resolve, ...(resolveAddress?{resolveAddress}:{})});
// A GNU trailing char[1] keeps its declared array size. Only pointer decay
// may borrow the remaining ORIGINAL complete heap allocation, as Clang's
// configured flexible-array mode allows; ordinary member arrays stay bounded.
const cArrayDecay = source => source?.[Symbol.for('source-first.clang-byte-tail-pointer/1')] || source;
const cPointerElementRef = (source,index) => {
  if (source?.__cDeferredPointer===true || source?.__cDeferredReference===true)
    return cPointerElementRef(source.resolve(),index);
  // C++ native_t is pointer-sized (64-bit on this build) and lowers to
  // BigInt. Convert only when the index is representable exactly in JS.
  if (typeof index === 'bigint') {
    if (index < -BigInt(Number.MAX_SAFE_INTEGER) || index > BigInt(Number.MAX_SAFE_INTEGER))
      throw new RangeError('C pointer index exceeds exactly representable bounds');
    index = Number(index);
  }
  if (!Number.isSafeInteger(index)) throw new TypeError('C pointer index requires an integer');
  if (source?.__cReference===true) {
    // An original field/element lvalue already implements its zero-offset
    // dereference, including packed pointer fields without a pointer-array
    // registration. Other indices still require actual bounded array storage.
    if (index===0) return source;
    if (source.__cPointer!==true) throw new RangeError('C single-object pointer escapes original storage');
  }
  const pointer=cPointer(source);
  if(pointer.__cRecordPointer===true){
    const api=globalThis[Symbol.for('source-first.record-pointer-views/1')];
    if(!api)throw new TypeError('Original record-pointer view provider missing');
    return api.element(pointer,index);
  }
  if (!pointer.array) {
    const allocation=globalThis[Symbol.for('source-first.pointer-array-allocations/1')]?.get(pointer.buffer)||
      (globalThis[Symbol.for('source-lp64-addresses/2')]?{
        lower:pointer.lower,upper:pointer.upper,
        read:offset=>globalThis[Symbol.for('source-lp64-addresses/2')].decode(new DataView(pointer.buffer).getBigUint64(offset,true)),
        write:(offset,value)=>new DataView(pointer.buffer).setBigUint64(offset,globalThis[Symbol.for('source-lp64-addresses/2')].encode(value),true)
      }:null);
    const offset=pointer.offset+index*8;
    if(!allocation)throw new TypeError('C aggregate/pointer slot requires a proven source array');
    if(!Number.isSafeInteger(offset)||offset%8||offset<pointer.lower||offset+8>pointer.upper||
        offset<allocation.lower||offset+8>allocation.upper)throw new RangeError('Pointer slot escapes original LP64 allocation');
    return {...pointer,__cReference:true,offset,get value(){return allocation.read(offset);},set value(value){allocation.write(offset,value);}};
  }
  const stride=pointer.stride || 1;
  const offset=pointer.offset+index*stride;
  if (!Number.isSafeInteger(offset) || offset<pointer.lower || offset>=pointer.upper || offset%stride)
    throw new RangeError('C aggregate/pointer array index escapes original bounds');
  const slot=offset/stride;
  return {...pointer,__cReference:true,offset,get value(){return pointer.buffer[slot];},set value(next){pointer.buffer[slot]=next;}};
};
const cTypedPointer = (source, Type) => {
  if (!Type || !Number.isSafeInteger(Type.BYTES_PER_ELEMENT)) throw new TypeError('Unsupported pointer element type');
  if (source===null||source===0||source===0n) return null;
  const pointerBytes=source?.[Symbol.for('source-first.clang-byte-record-array/1')];
  if(pointerBytes)return cPointer(pointerBytes);
  if (Array.isArray(source)) return { ...cPointer(source), upper:source.length*Type.BYTES_PER_ELEMENT, stride:Type.BYTES_PER_ELEMENT };
  const pointer=cPointer(source);
  if(pointer.__cRecordPointer===true){
    const {__cRecordPointer,recordSchema,recordPrototypes,...raw}=pointer;
    return raw;
  }
  return pointer;
};
function cPointerOffset(source, delta, stride=1, addressOnly=false) {
  if(source?.__cDeferredReference===true)source=source.resolve();
  if(source?.__cReference===true&&source.__cPointer!==true&&
      !source.value?.[Symbol.for('source-first.original-byte-record-storage/1')]){
    if((delta===0||delta===0n)&&Number.isSafeInteger(stride)&&stride>0)return source;
    throw new RangeError('C scalar reference arithmetic requires original byte storage');
  }
  // Native record/row arrays expose readable JS indices over one existing
  // byte allocation. Address arithmetic must retain that allocation and its
  // actual subarray offset, rather than turn it into detached object slots.
  const arrayBytes=source?.[Symbol.for('source-first.clang-byte-record-array/1')];
  const initial=cPointer(arrayBytes||source,addressOnly);
  const p=Array.isArray(source)&&!arrayBytes ? {...initial, upper:source.length*stride, stride} : initial;
  if (p.array && p.stride!==stride) throw new TypeError('Cannot reinterpret JS numeric-array element widths');
  const change=Number(delta)*stride, next=p.offset+change;
  const outside=next<p.lower||next>p.upper;
  // The selected GNU ABI lets a strided field loop form its final raw byte
  // address after the last field. Dereference still checks the original
  // array's upper bound and rejects that address.
  const stridedEnd=outside && !p.__cAddressOnly && next===p.upper+p.stridedFieldOffset &&
      change===p.stridedFieldStride;
  if (!Number.isSafeInteger(change) || !Number.isSafeInteger(next) || outside&&!addressOnly&&!stridedEnd)
    throw new RangeError('C pointer escapes original array bounds');
  if(p.__cPointer===true&&p.__cReference===true){
    if(next===p.offset)return p;
    return {__cPointer:true,buffer:p.buffer,array:p.array,lower:p.lower,upper:p.upper,offset:next,
      ...(p.array?{stride:p.stride}: {}),...(outside?{__cAddressOnly:true}: {})};
  }
  const result={...p,offset:next,__cAddressOnly:outside};
  return result;
}
function cDeref(source, Type) {
  if (source && !ArrayBuffer.isView(source) && source.__cPointer !== true &&
      typeof source==='object' && 'value' in source) return source;
  const p=cPointer(source);
  if (p.array) {
    if (p.offset<p.lower||p.offset>=p.upper) throw new RangeError('C array pointer dereferences outside its original bounds');
    if (Type.BYTES_PER_ELEMENT!==p.stride || p.offset%p.stride!==0)
      throw new TypeError('Array element type does not match original pointer stride');
    const index=p.offset/p.stride;
    return {get value(){return p.buffer[index];}, set value(value){p.buffer[index]=value;}};
  }
  const width=Type?.BYTES_PER_ELEMENT;
  if (!Number.isSafeInteger(width) || width<=0 || p.offset<p.lower || p.offset+width>p.upper)
    throw new RangeError('C typed pointer dereference out of bounds');
  const access=new Map([
    [Uint8Array,['getUint8','setUint8']], [Int8Array,['getInt8','setInt8']],
    [Uint16Array,['getUint16','setUint16']], [Int16Array,['getInt16','setInt16']],
    [Uint32Array,['getUint32','setUint32']], [Int32Array,['getInt32','setInt32']],
    [Float32Array,['getFloat32','setFloat32']], [Float64Array,['getFloat64','setFloat64']],
    [BigInt64Array,['getBigInt64','setBigInt64']], [BigUint64Array,['getBigUint64','setBigUint64']]
  ]).get(Type);
  if (!access) throw new TypeError('Unsupported C pointer scalar type');
  const view=new DataView(p.buffer,p.offset,width);
  return {get value(){return view[access[0]](0,true);},
          set value(next){view[access[1]](0,next,true);}};
}
// An address-reinterpreted scalar has one native byte allocation. Reads via
// its source identifier and all typed/byte aliases share the same DataView.
// A host I/O boundary can marshal an explicitly typed scalar lvalue while
// preserving its original identity and committing writes through its setter.
// This does not grant the lvalue malloc ownership or invent a native buffer.
function cScalarLValueIO(reference, Type) {
  const types=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,BigInt64Array,BigUint64Array,Float32Array,Float64Array];
  if(reference?.__cReference!==true || !types.includes(Type))throw new TypeError('Source scalar I/O requires a typed original lvalue');
  const key=Symbol.for('source-first.scalar-lvalue-io/1'),old=reference[key];
  if(old && (old.abi!=='source-scalar-lvalue-io/1'||old.Type!==Type))throw new TypeError('Conflicting scalar lvalue I/O type');
  if(!old)Object.defineProperty(reference,key,{value:Object.freeze({abi:'source-scalar-lvalue-io/1',Type})});
  return reference;
}
const cScalarStorage = (Type, initial) => {
  // An output-only automatic object owns bytes before its original callee
  // writes them. Omitting initial does not emit a C/C++ zero initializer.
  const array=initial===undefined?new Type(1):new Type([initial]),pointer=cPointer(array),reference=cDeref(pointer,Type);
  return {...pointer,__cReference:true,
    get value(){return reference.value;},set value(value){reference.value=value;}};
};
const cPointerCompare = (left,right,op) => {
  if(left===0||left===0n)left=null;
  if(right===0||right===0n)right=null;
  if (left?.__cDeferredReference===true) left=left.resolve();
  if (right?.__cDeferredReference===true) right=right.resolve();
  if(left?.__cReference===true&&left.__cPointer!==true&&left.value?.[Symbol.for('source-first.original-byte-record-storage/1')])left=left.value;
  if(right?.__cReference===true&&right.__cPointer!==true&&right.value?.[Symbol.for('source-first.original-byte-record-storage/1')])right=right.value;
  if(left?.__cFunctionAddress===true||right?.__cFunctionAddress===true){
    if(op!=='=='&&op!=='!=')throw new TypeError('Cannot order integer-derived function addresses');
    const equal=cSourceAddresses.encode(left)===cSourceAddresses.encode(right);
    return op==='=='?equal:!equal;
  }
  if (left===null || right===null) {
    if (op==='==' || op==='!=') return op==='==' ? left===right : left!==right;
    throw new TypeError('Cannot order a null C pointer');
  }
  if(typeof left==='function'||typeof right==='function'){
    if(op==='=='||op==='!=')return op==='=='?left===right:left!==right;
    throw new TypeError('Cannot order original function pointers');
  }
  const opaqueRecord=value=>value?.[Symbol.for('source-first.original-record-storage/1')]===true&&
    !value[Symbol.for('source-first.original-byte-record-storage/1')];
  if(opaqueRecord(left)||opaqueRecord(right)){
    if(op==='=='||op==='!=')return op==='=='?left===right:left!==right;
    throw new TypeError('Cannot order nonbyte original record pointers');
  }
  // Scalar global addresses are stable owner-created reference objects, not
  // array-buffer addresses. Equality is legal; ordering unrelated scalar
  // objects is deliberately rejected rather than guessed.
  if (left?.__cReference===true&&left.__cPointer!==true || right?.__cReference===true&&right.__cPointer!==true) {
    if (op==='==' || op==='!=') return op==='==' ? left===right : left!==right;
    throw new TypeError('Cannot order scalar reference pointers');
  }
  const pointerAddress=value=>cPointer(value?.[Symbol.for('source-first.original-byte-record-storage/1')]?.bytes||value,true);
  const a=Array.isArray(left) && right?.__cPointer && right.array
    ? {...cPointer(left),upper:left.length*right.stride,stride:right.stride} : pointerAddress(left);
  const b=Array.isArray(right) && a.array
    ? {...cPointer(right),upper:right.length*a.stride,stride:a.stride} : pointerAddress(right);
  const address=p=>{const bytes=p.array&&p.buffer[Symbol.for('source-first.clang-byte-record-array/1')];
    return bytes?{buffer:bytes.buffer,offset:bytes.byteOffset+p.offset,lower:bytes.byteOffset+p.lower,upper:bytes.byteOffset+p.upper}:p;};
  const addressA=address(a),addressB=address(b);
  const equal=addressA.buffer===addressB.buffer && addressA.offset===addressB.offset;
  if (op==='==') return equal;
  if (op==='!=') return !equal;
  if (addressA.buffer!==addressB.buffer || addressA.lower!==addressB.lower || addressA.upper!==addressB.upper)
    throw new TypeError('Cannot order pointers to different source array bounds');
  switch(op){case '<':return addressA.offset<addressB.offset;case '<=':return addressA.offset<=addressB.offset;
    case '>':return addressA.offset>addressB.offset;case '>=':return addressA.offset>=addressB.offset;}
  throw new TypeError('Invalid C pointer comparison');
};
const cPointerDiff = (left,right,stride) => {
  const address=value=>{
    const p=Array.isArray(value)?{...cPointer(value,true),upper:value.length*stride,stride}:cPointer(value,true);
    const bytes=p.array&&p.buffer[Symbol.for('source-first.clang-byte-record-array/1')];
    return bytes?{buffer:bytes.buffer,lower:bytes.byteOffset+p.lower,upper:bytes.byteOffset+p.upper,offset:bytes.byteOffset+p.offset}:p;
  };
  const a=address(left),b=address(right);
  if (a.buffer!==b.buffer || a.lower!==b.lower || a.upper!==b.upper)
    throw new TypeError('Cannot subtract pointers to different source arrays');
  const delta=(a.offset-b.offset)/stride;
  if (!Number.isSafeInteger(delta)) throw new RangeError('Misaligned C pointer difference');
  return delta;
};

// Standalone source-array allocations have an abstract aligned base. Aliases
// retain the same buffer and offset; no copying or fabricated integer address.
// Only zero-offset, complete, typed allocations may establish this guarantee.
const cAlignedStorage = (storage, alignment) => {
  if (!Number.isSafeInteger(alignment) || alignment<1 || alignment>1048576 ||
      (alignment & (alignment-1)) || !ArrayBuffer.isView(storage) ||
      storage instanceof DataView || storage.byteOffset!==0 ||
      storage.byteLength!==storage.buffer.byteLength)
    throw new TypeError('Explicit source alignment needs a complete typed allocation');
  const key=Symbol.for('source-first.allocation-alignment/1');
  const registry=globalThis[key] ||= new WeakMap();
  registry.set(storage.buffer,Math.max(alignment,storage.BYTES_PER_ELEMENT,registry.get(storage.buffer)||1));
  return storage;
};

const cRecordObject = source => {
  if (source?.__cDeferredPointer === true || source?.__cDeferredReference === true) return cRecordObject(source.resolve());
  if (source?.__cReference === true) return source.value;
  if (Array.isArray(source)) { if (!source.length) throw new RangeError("C record pointer dereferences empty array"); return source[0]; }
  if (source?.__cRecordPointer === true) return globalThis[Symbol.for("source-first.record-pointer-views/1")].deref(source);
  if (source?.__cPointer === true) {
    if (!source.array) throw new TypeError("C record pointer requires source-backed object slots");
    return cPointerElementRef(source,0).value;
  }
  return source;
};
const cStaticReference = resolve => ({ __cReference:true, __cDeferredReference:true, resolve, get value() { return resolve().value; }, set value(value) { resolve().value=value; } });
function cObjectFieldRef(owner, field) { const storage=owner?.[Symbol.for("source-first.original-byte-record-storage/1")]; if(storage)return globalThis[Symbol.for("source-first.record-pointer-views/1")].fieldReference(owner,field); const key=Symbol.for("source-object-field-references/1"); if (!Object.hasOwn(owner,key)) Object.defineProperty(owner,key,{value:new Map()}); const refs=owner[key]; if (!refs.has(field)) refs.set(field,{__cReference:true,get value(){return owner[field];},set value(value){owner[field]=value;}}); return refs.get(field); }
function cRef(read, write) { return ({ __cReference:true, get value() { return read(); }, set value(v) { write(v); } }); }
function cArrayRef(array, index) { return cRef(() => array[index], v => { array[index] = v; }); }
// Numeric POD records use original Clang field offsets and shared byte storage.
// Overlapping union alternatives are views of the SAME bytes, never independent
// JS properties. This target's ABI has verified little-endian object storage.
const cAggregateRecordTag = Symbol.for('source-first.original-record-storage/1');
const cMarkAggregate = value => { Object.defineProperty(value,cAggregateRecordTag,{value:true}); return value; };
// Evaluate source values in declaration order. Resolve only their verified
// static address relocations after the neighboring storage bindings exist.
const cStaticInitializerValues = values => () => values;
// Independently generated ES modules must recognize the SAME original
// provider-owned byte storage. Symbol metadata is non-enumerable and cannot
// collide with original fields; schema equality remains mandatory for copy.
const cByteRecordStorageTag = Symbol.for('source-first.original-byte-record-storage/1');
const cByteRecordStorage = {
  get:value => value && typeof value==='object' && Object.hasOwn(value,cByteRecordStorageTag)
    ? value[cByteRecordStorageTag] : undefined,
  set:(value,storage) => Object.defineProperty(value,cByteRecordStorageTag,
    {value:Object.freeze(storage)})
};
const cByteRecordNative = {
  Uint8Array:[Uint8Array,'Uint8'], Int8Array:[Int8Array,'Int8'],
  Uint16Array:[Uint16Array,'Uint16'], Int16Array:[Int16Array,'Int16'],
  Uint32Array:[Uint32Array,'Uint32'], Int32Array:[Int32Array,'Int32'],
  Float32Array:[Float32Array,'Float32'], Float64Array:[Float64Array,'Float64'],
  BigInt64Array:[BigInt64Array,'BigInt64'], BigUint64Array:[BigUint64Array,'BigUint64']
};
// A native multidimensional array has ONE allocation. Each readable JS row
// is a typed view into that allocation, so host byte operations and row
// pointers observe exactly the same C storage and original row strides.
const cNativeArray = (type,dims,initializers=[]) => {
  const C=cByteRecordNative[type]?.[0];
  if(!C||!Array.isArray(dims)||!dims.length||dims.length>8||
      dims.some(n=>!Number.isSafeInteger(n)||n<0||n>1000000)||
      dims.reduce((a,b)=>a*b,1)>1000000)
    throw new TypeError('Native C array requires verified dimensions and scalar width');
  const bytes=new Uint8Array(dims.reduce((a,b)=>a*b,1)*C.BYTES_PER_ELEMENT);
  let offset=0;
  const build=(depth,values)=>{
    const length=dims[depth],start=offset;
    if(!(Array.isArray(values)||depth===dims.length-1&&values instanceof C)||values.length>length)
      throw new TypeError('Native C array initializer differs from original dimensions');
    if(depth===dims.length-1){
      const row=new C(bytes.buffer,offset,length);row.set(values);offset+=row.byteLength;return row;
    }
    const rows=Array.from({length},(_,i)=>build(depth+1,values[i]??[]));
    Object.defineProperty(rows,Symbol.for('source-first.clang-byte-record-array/1'),
      {value:bytes.subarray(start,offset)});
    Object.defineProperty(rows,Symbol.for('source-first.native-array-layout/1'),
      {value:JSON.stringify({array:type,dims:dims.slice(depth)})});
    return rows;
  };
  return build(0,initializers);
};
// Pointer fields and uintptr_t share the verified LP64 source address space.
const cByteRecordPointers = cSourceAddresses;
// Contiguous LP64 slots preserve pointer identity and native byte copies.
const cPointerArray = (count, values=[], storage=null) => {
  if(!Number.isSafeInteger(count)||count<0||count>1000000||
      (typeof values!=='function'&&(!Array.isArray(values)||values.length>count)))
    throw new RangeError('Invalid original pointer-array extent');
  const bytes=storage||new Uint8Array(count*8);
  if(!(bytes instanceof Uint8Array)||bytes.length!==count*8||bytes.byteOffset%8)
    throw new TypeError('Pointer array backing store differs from original LP64 extent');
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.length),slots=new Array(count).fill(null);
  // Original static pointer relocations can refer to storage exported by a
  // cyclic ES module. Allocate slots now, resolve their proven addresses on
  // first access, before either slot operations or a raw byte copy can see them.
  let pending=values,initializing=false;
  const initialize=()=>{
    if(pending===null)return;
    if(initializing)throw new TypeError('Recursive static pointer-array initialization');
    initializing=true;
    try{
      const initial=typeof pending==='function'?pending():pending;
      if(!Array.isArray(initial)||initial.length>count)throw new TypeError('Invalid static pointer-array relocation list');
      const encoded=initial.map(value=>cByteRecordPointers.encode(value));
      for(let i=0;i<encoded.length;i++)view.setBigUint64(i*8,encoded[i],true);
      pending=null;
    }finally{initializing=false;}
  };
  const allocationView=new DataView(bytes.buffer);
  const allocationKey=Symbol.for('source-first.pointer-array-allocations/1');
  const allocations=globalThis[allocationKey]||(globalThis[allocationKey]=new WeakMap());
  allocations.set(bytes.buffer,{lower:0,upper:bytes.buffer.byteLength,
    read:offset=>{initialize();return cByteRecordPointers.decode(allocationView.getBigUint64(offset,true));},
    write:(offset,value)=>{initialize();allocationView.setBigUint64(offset,cByteRecordPointers.encode(value),true);}});
  Object.defineProperty(slots,Symbol.for('source-first.clang-byte-record-array/1'),{get(){initialize();return bytes;}});
  Object.defineProperty(slots,Symbol.for('source-first.clang-pointer-array/1'),{value:true});
  const indexOf=key=>typeof key==='string'&&/^(0|[1-9][0-9]*)$/.test(key)?Number(key):-1;
  const result=new Proxy(slots,{
    get(target,key,receiver){const i=indexOf(key);if(i>=0){if(i>=count)throw new RangeError('C pointer-array read exceeds extent');initialize();return cByteRecordPointers.decode(view.getBigUint64(i*8,true));}return Reflect.get(target,key,receiver);},
    set(target,key,value,receiver){const i=indexOf(key);if(i>=0){if(i>=count)throw new RangeError('C pointer-array write exceeds extent');initialize();view.setBigUint64(i*8,cByteRecordPointers.encode(value),true);return true;}if(key==='length')throw new TypeError('Cannot resize original C pointer array');return Reflect.set(target,key,value,receiver);}
  });
  if(typeof values!=='function')initialize();
  return result;
};
// Array subobjects are views over their enclosing original allocation.
const cByteArrayMember = (field,bytes,prototypes,values=[]) => {
  const dims=field.dims;
  if(!Array.isArray(dims)||!dims.length||dims.length>8||dims.some(d=>!Number.isSafeInteger(d)||d<1)||
      !Array.isArray(values)||values.length>dims[0])throw new TypeError('Invalid Clang member-array dimensions');
  const count=dims.reduce((a,b)=>a*b,1);
  if(field.recordArray){
    if(field.recordArray.size*count!==bytes.length)throw new TypeError('Record member-array extent mismatch');
    return cByteRecordNDArray(field.recordArray,dims,prototypes,values,bytes);
  }
  const C=field.nativeArray&&cByteRecordNative[field.nativeArray]?.[0],width=field.pointerArray?8:C?.BYTES_PER_ELEMENT;
  if(!width||width*count!==bytes.length)throw new TypeError('Member-array extent mismatch');
  if(dims.length===1){
    if(field.pointerArray)return cPointerArray(dims[0],values,bytes);
    const array=new C(bytes.buffer,bytes.byteOffset,dims[0]);array.set(values);return array;
  }
  const stride=bytes.length/dims[0];
  const rows=Array.from({length:dims[0]},(_,i)=>cByteArrayMember({...field,dims:dims.slice(1)},
    bytes.subarray(i*stride,(i+1)*stride),prototypes,values[i]||[]));
  Object.defineProperty(rows,Symbol.for('source-first.clang-byte-record-array/1'),{value:bytes});
  return rows;
};
const cInitByteRecord = (schema, values={}, storage=null, prototypes={}, allocation=null) => {
  if(schema.pointerEncoding && (schema.pointerEncoding!=='source-lp64-addresses/2' ||
      globalThis[Symbol.for('source-first.native-pointer-abi')]!==schema.pointerEncoding))
    throw new TypeError('Overlapping pointer union requires the verified source address ABI');
  const borrowedClass=schema.borrowedClass==='source-existing-scalar-class/1' && schema.projection===true &&
    typeof schema.prototype==='string' && /^[A-Za-z_]\w*$/.test(schema.prototype) &&
    !schema.union && !schema.overlaps && Object.keys(schema.fields||{}).length>0 &&
    Object.values(schema.fields).every(field=>Object.keys(field).every(key=>['native','offset','size'].includes(key)) &&
      ['Int8Array','Uint8Array','Int16Array','Uint16Array','Int32Array','Uint32Array','BigInt64Array','BigUint64Array','Float32Array','Float64Array'].includes(field.native) &&
      field.size===globalThis[field.native].BYTES_PER_ELEMENT);
  if(schema.projection && (!(storage instanceof Uint8Array) || typeof values==='function' ||
      !values || Object.keys(values).length || schema.prototype && !borrowedClass))
    throw new TypeError('Nontrivial C++ field view requires existing storage without initialization');
  const sizeLimit=schema.projection && schema.fieldView ? 268435456 : 1048576;
  if (!Number.isSafeInteger(schema.size) || schema.size<1 || schema.size>sizeLimit ||
      !schema.fields || typeof schema.fields!=='object')
    throw new TypeError('Unverified Clang byte-record schema');
  const bytes=storage || new Uint8Array(schema.size);
  if (!(bytes instanceof Uint8Array) || bytes.byteLength!==schema.size)
    throw new TypeError('Byte record extent differs from Clang ABI');
  let prototype=Object.prototype;
  if (schema.prototype) {
    if (!Object.hasOwn(prototypes,schema.prototype) || typeof prototypes[schema.prototype]!=='function')
      throw new TypeError('Missing original byte-record class provider: '+schema.prototype);
    prototype=prototypes[schema.prototype]();
    if (!prototype || typeof prototype!=='object') throw new TypeError('Invalid original byte-record prototype');
  }
  let pending=typeof values==='function'?values:null,initializing=false;
  const initialize=()=>{
    if(!pending||initializing)return;
    initializing=true;
    try{apply(pending());pending=null;}finally{initializing=false;}
  };
  const target=cMarkAggregate(Object.create(prototype));
  const result=pending?new Proxy(target,{
    get:(object,key,receiver)=>{if(key!==cByteRecordStorageTag&&key!==cAggregateRecordTag)initialize();return Reflect.get(object,key,receiver);},
    set:(object,key,value,receiver)=>{initialize();return Reflect.set(object,key,value,receiver);}
  }):target;
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  cByteRecordStorage.set(result,{get bytes(){initialize();return bytes;},schema:JSON.stringify(schema),prototypes});
  for (const [name,field] of Object.entries(schema.fields)) {
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name) ||
        ['__proto__','constructor','prototype'].includes(name) ||
        !Number.isSafeInteger(field.offset) || field.offset<0)
      throw new TypeError('Unverified byte-record field');
    if(field.bitfield){
      const bits=field.bitfield;
      if(!Number.isSafeInteger(bits.start)||bits.start<0||bits.start>7||
          !Number.isSafeInteger(bits.width)||bits.width<1||bits.width>64||
          field.size!==Math.ceil((bits.start+bits.width)/8)||field.offset+field.size>bytes.length)
        throw new TypeError('Invalid target-Clang bitfield range');
      const read=()=>{let raw=0n;for(let i=0;i<field.size;i++)raw|=BigInt(bytes[field.offset+i])<<BigInt(i*8);return raw;};
      const mask=((1n<<BigInt(bits.width))-1n)<<BigInt(bits.start);
      Object.defineProperty(result,name,{enumerable:true,get:()=>{
        let value=BigInt.asUintN(bits.width,read()>>BigInt(bits.start));
        if(bits.signed)value=BigInt.asIntN(bits.width,value);
        return bits.boolean?value!==0n:bits.wide?value:Number(value);
      },set:value=>{
        const next=(read()&~mask)|(BigInt.asUintN(bits.width,BigInt(value))<<BigInt(bits.start));
        for(let i=0;i<field.size;i++)bytes[field.offset+i]=Number((next>>BigInt(i*8))&255n);
      }});
    } else if (field.reference) {
      if(field.reference!==true || field.size!==8 || field.offset+8>bytes.length)
        throw new TypeError('Reference field differs from verified LP64 ABI');
      Object.defineProperty(result,name,{enumerable:true,get:()=>{
        const reference=cByteRecordPointers.decode(view.getBigUint64(field.offset,true));
        if(reference?.__cReference!==true)throw new TypeError('Uninitialized original C++ reference member');
        return reference;
      },set:reference=>{
        if(reference?.__cReference!==true)throw new TypeError('C++ reference member requires original lvalue storage');
        view.setBigUint64(field.offset,cByteRecordPointers.encode(reference),true);
      }});
    } else if (field.pointer) {
      if (field.pointer!==true || field.size!==8 || field.offset+8>bytes.length)
        throw new TypeError('Pointer field differs from verified LP64 ABI');
      Object.defineProperty(result,name,{enumerable:true,
        get:()=>cByteRecordPointers.decode(view.getBigUint64(field.offset,true)),
        set:value=>view.setBigUint64(field.offset,cByteRecordPointers.encode(value),true)});
    } else if (field.recordArray||field.pointerArray||field.nativeArray) {
      if(!Number.isSafeInteger(field.size)||field.offset+field.size>bytes.length)
        throw new TypeError('Member array exceeds original record');
      const array=cByteArrayMember(field,bytes.subarray(field.offset,field.offset+field.size),prototypes);
      Object.defineProperty(result,name,{value:array,enumerable:true});
    } else if (field.byteRecord) {
      const extent=field.byteRecord.size;
      if (field.offset+extent>bytes.length) throw new RangeError('Nested record exceeds Clang ABI');
      const child=cInitByteRecord(field.byteRecord,{},bytes.subarray(field.offset,field.offset+extent),prototypes);
      Object.defineProperty(result,name,{value:child,enumerable:true});
    } else {
      const [C,suffix]=cByteRecordNative[field.native] || [];
      if (!C || !Number.isSafeInteger(field.size) || field.size<1 ||
          field.offset+field.size>bytes.length) throw new TypeError('Invalid Clang scalar field');
      if (Object.hasOwn(field,'length')) {
        if (!Number.isSafeInteger(field.length) || field.length<1 ||
            field.length*C.BYTES_PER_ELEMENT!==field.size ||
            (bytes.byteOffset+field.offset)%C.BYTES_PER_ELEMENT)
          throw new TypeError('Unaligned or invalid native array field');
        const array=new C(bytes.buffer,bytes.byteOffset+field.offset,field.length);
        if(field.oneByteTailArray==='clang-flex-arrays-0-or-1/1' && field.length===1 && C.BYTES_PER_ELEMENT===1 && allocation){
          const heap=globalThis[Symbol.for('source-first.native-C-heap/2')];
          // Original allocators can return a payload after their own header.
          // Retain that one live allocation's bounds rather than requiring
          // the source object to start at the raw host malloc address.
          const complete=heap?.buffer===bytes.buffer && [...heap.allocations].find(([base,size])=>
            base<=bytes.byteOffset && allocation.lower>=base && allocation.upper<=base+size);
          if(complete && allocation.offset===bytes.byteOffset &&
              allocation.upper>=bytes.byteOffset+schema.size && allocation.upper>=bytes.byteOffset+field.offset+field.size)
            Object.defineProperty(array,Symbol.for('source-first.clang-byte-tail-pointer/1'),{value:{
              __cPointer:true,array:false,buffer:bytes.buffer,lower:bytes.byteOffset+field.offset,
              offset:bytes.byteOffset+field.offset,upper:allocation.upper}});
        }
        Object.defineProperty(result,name,{value:array,enumerable:true});
      } else {
        if (field.size!==C.BYTES_PER_ELEMENT) throw new TypeError('Native scalar width differs from Clang');
        Object.defineProperty(result,name,{enumerable:true,
          get:()=>view['get'+suffix](field.offset,true),
          set:value=>view['set'+suffix](field.offset,
            suffix.startsWith('Big')?BigInt(value):Number(value),true)});
      }
    }
  }
  function apply(initialValues){
  for (const [name,value] of Object.entries(initialValues)) {
    const field=schema.fields[name];
    if (!field) throw new TypeError('Initializer is not a Clang record field');
    if(field.recordArray||field.pointerArray||field.nativeArray){
      const dest=result[name][Symbol.for('source-first.clang-byte-record-array/1')];
      if(field.recordArray){
        const source=value?.[Symbol.for('source-first.clang-byte-record-array/1')];
        if(!source||source.length!==field.size||value[Symbol.for('source-first.byte-record-array-layout/1')]!==
            JSON.stringify({schema:field.recordArray,dims:field.dims}))throw new TypeError('Member record-array initializer differs from Clang schema');
        dest.set(source);
      }else if(field.pointerArray){
        const populate=(array,dims,items)=>{
          if(!Array.isArray(items)||items.length>dims[0])throw RangeError('Pointer member initializer exceeds original extent');
          for(let i=0;i<items.length;i++)if(dims.length===1)array[i]=items[i];else populate(array[i],dims.slice(1),items[i]);
        };
        populate(result[name],field.dims,value);
      }else cByteArrayMember(field,bytes.subarray(field.offset,field.offset+field.size),prototypes,value);
    } else if (field.byteRecord) {
      const source=cByteRecordStorage.get(value),dest=cByteRecordStorage.get(result[name]);
      if (!source || source.schema!==dest.schema) throw new TypeError('Nested byte-record initializer type mismatch');
      dest.bytes.set(source.bytes);
    } else if (Object.hasOwn(field,'length')) {
      const [C]=cByteRecordNative[field.native];
      if (!(value instanceof C) || value.length>field.length)
        throw new TypeError('Byte-record array initializer mismatch');
      result[name].set(value);
    } else result[name]=value;
  }
  }
  if(!pending)apply(values);
  return result;
};

// One allocation for a C array of Clang-proven trivially-constructed byte
// records. Numeric indices are stable, lazy views over the SAME byte store.
// Unlike Array.from(... cInitByteRecord()), this preserves memcpy, pointer
// strides, and overlapping-union aliasing between consecutive C records.
const cByteRecordArrayStorage = Symbol.for('source-first.clang-byte-record-array/1');
const cRecordArrayByteAddress = (array, count, stride, fieldOffset, fieldSize) => {
  const bytes = array?.[cByteRecordArrayStorage];
  if (!(bytes instanceof Uint8Array) || array.length !== count || bytes.length !== count * stride ||
      !Number.isSafeInteger(fieldOffset) || fieldOffset < 0 || fieldSize < 1 ||
      fieldOffset + fieldSize > stride)
    throw new TypeError('Strided field address requires the complete original byte array');
  const pointer = cPointerOffset(bytes, fieldOffset, 1);
  return {...pointer, stridedFieldOffset:fieldOffset, stridedFieldStride:stride};
};
const cByteRecordArray = (schema, count, prototypes={}, initializers=[], storage=null) => {
  if(schema?.projection && (!(storage instanceof Uint8Array)||typeof initializers==='function'||initializers.length))
    throw new TypeError('Nontrivial C++ array view cannot construct objects');
  if (!Number.isSafeInteger(count) || count < 1 || count > 1000000 ||
      !Number.isSafeInteger(schema?.size) || schema.size < 1 ||
      schema.size > 1048576 || count * schema.size > 268435456)
    throw new RangeError('C record array exceeds proven bounded storage');
  if(typeof initializers!=='function'&&(!Array.isArray(initializers)||initializers.length>count))throw new RangeError('C record initializer exceeds array extent');
  const bytes = storage || new Uint8Array(count * schema.size);
  if(!(bytes instanceof Uint8Array)||bytes.length!==count*schema.size)
    throw new TypeError('C record array backing store differs from Clang extent');
  const records = new Array(count).fill(null), signature = JSON.stringify(schema);
  let pending=typeof initializers==='function'?initializers:null,initializing=false;
  const initialize=()=>{
    if(!pending||initializing)return;
    initializing=true;
    try{
      const values=pending();
      if(!Array.isArray(values)||values.length>count)throw RangeError('C record initializer exceeds array extent');
      for(let i=0;i<values.length;i++)result[i]=values[i];
      pending=null;
    }finally{initializing=false;}
  };
  const indexOf = key => {
    if (typeof key !== 'string' || !/^(0|[1-9][0-9]*)$/.test(key)) return -1;
    const i = Number(key);
    return Number.isSafeInteger(i) && i < count ? i : -1;
  };
  const getRecord = i => {
    if (records[i] === null)
      records[i] = cInitByteRecord(schema, {}, bytes.subarray(i * schema.size, (i+1) * schema.size),prototypes);
    return records[i];
  };
  Object.defineProperty(records,Symbol.for('source-first.byte-record-array-layout/1'),
    {value:JSON.stringify({schema,dims:[count]})});
  Object.defineProperty(records,Symbol.for('source-first.byte-record-array-prototypes/1'),{value:prototypes});
  const result=new Proxy(records, {
    get(target, key, receiver) {
      initialize();
      if (key === cByteRecordArrayStorage) return bytes;
      const i = indexOf(key);
      if (i >= 0) return getRecord(i);
      return Reflect.get(target, key, receiver);
    },
    set(target, key, value) {
      initialize();
      const i = indexOf(key);
      if (i < 0) throw new RangeError('C record array index outside original extent');
      if(schema.projection)throw new TypeError('Nontrivial C++ array assignment requires original operator');
      const source = cByteRecordStorage.get(value);
      if (!source || source.schema !== signature)
        throw new TypeError('C record array assignment requires identical Clang byte layout');
      bytes.set(source.bytes, i * schema.size);
      return true;
    }
  });
  if(!pending)for(let i=0;i<initializers.length;i++)result[i]=initializers[i];
  return result;
};

// Every row and element in a multidimensional C array shares one allocation.
const cByteRecordNDArray = (schema,dims,prototypes={},initializers=[],storage=null) => {
  if(schema?.projection && (!(storage instanceof Uint8Array)||typeof initializers==='function'||initializers.length))
    throw new TypeError('Nontrivial C++ array view cannot construct objects');
  if(!Array.isArray(dims)||dims.length<1||dims.length>8||
      dims.some(n=>!Number.isSafeInteger(n)||n<1||n>1000000)||
      !Number.isSafeInteger(schema?.size)||schema.size<1||
      dims.reduce((a,b)=>a*b,1)*schema.size>268435456)
    throw new RangeError('Invalid Clang record array dimensions');
  if(dims.length===1)return cByteRecordArray(schema,dims[0],prototypes,initializers,storage);
  if(typeof initializers!=='function'&&(!Array.isArray(initializers)||initializers.length>dims[0]))throw new RangeError('C record row initializer exceeds extent');
  const stride=dims.slice(1).reduce((a,b)=>a*b,1)*schema.size;
  const bytes=storage||new Uint8Array(dims[0]*stride);
  if(!(bytes instanceof Uint8Array)||bytes.length!==dims[0]*stride)throw new TypeError('Invalid record row storage');
  let resolved=null;
  const values=()=>{
    if(resolved===null){
      resolved=initializers();
      if(!Array.isArray(resolved)||resolved.length>dims[0])throw RangeError('C record row initializer exceeds extent');
    }
    return resolved;
  };
  const rows=Array.from({length:dims[0]},(_,i)=>cByteRecordNDArray(schema,dims.slice(1),prototypes,
    typeof initializers==='function'?()=>values()[i]||[]:initializers[i]||[],bytes.subarray(i*stride,(i+1)*stride)));
  let resolving=false;
  Object.defineProperty(rows,cByteRecordArrayStorage,{get(){
    if(!resolving){resolving=true;try{for(const row of rows)row[cByteRecordArrayStorage];}finally{resolving=false;}}
    return bytes;
  }});
  Object.defineProperty(rows,Symbol.for('source-first.byte-record-array-layout/1'),{value:JSON.stringify({schema,dims})});
  Object.defineProperty(rows,Symbol.for('source-first.byte-record-array-prototypes/1'),{value:prototypes});
  return rows;
};

// A consuming TU can instantiate additional authored methods on a trivial
// record. Attach its prototypes to a view while keeping the owner's bytes.
const cBorrowedRecordArrays = new WeakMap();
const cBorrowRecordArray = (owner, schema, dims, prototypes) => {
  const key=JSON.stringify({schema,dims});
  let views=cBorrowedRecordArrays.get(owner);
  if(views?.has(key))return views.get(key);
  const original=owner?.[Symbol.for('source-first.byte-record-array-layout/1')];
  if(!original)throw new TypeError('Record array method view requires original Clang storage');
  const storage=JSON.parse(original);
  const native=record=>{
    if(record.projection)throw new TypeError('Record array method view cannot replace a nontrivial object');
    const {prototype,fields,...layout}=record;
    return {...layout,fields:Object.fromEntries(Object.entries(fields).map(([name,field])=>{
      const {byteRecord,recordArray,...shape}=field;
      if(byteRecord)shape.byteRecord=native(byteRecord);
      if(recordArray)shape.recordArray=native(recordArray);
      return [name,shape];
    }))};
  };
  if(JSON.stringify(storage.dims)!==JSON.stringify(dims)||
     JSON.stringify(native(storage.schema))!==JSON.stringify(native(schema)))
    throw new TypeError('Record array method view differs from its original Clang layout');
  const view=cByteRecordNDArray(schema,dims,prototypes,[],owner[cByteRecordArrayStorage]);
  if(!views){views=new Map();cBorrowedRecordArrays.set(owner,views);}
  views.set(key,view);
  return view;
};

// Typed casts create views over original bytes, never detached struct copies.
const cRecordPointerViews = (()=>{
  const key=Symbol.for('source-first.record-pointer-views/1');
  if(globalThis[key])return globalThis[key];
  const buffers=new WeakMap(),fieldReferences=new WeakMap();
  const api={
    protocol:'source-record-pointer-views/2',
    fieldReference(owner,name){
      const storage=cByteRecordStorage.get(owner),field=storage&&JSON.parse(storage.schema).fields[name];
      if(!field)throw new TypeError('Field address requires original Clang storage');
      let fields=fieldReferences.get(owner);if(!fields){fields=new Map();fieldReferences.set(owner,fields);}
      if(!fields.has(name)){
        const reference={__cReference:true,get value(){return owner[name];},set value(next){owner[name]=next;}};
        Object.defineProperty(reference,Symbol.for('source-first.record-field-owner/1'),{value:owner});
        if(!field.byteRecord&&!field.recordArray&&!field.pointerArray&&!field.nativeArray&&!field.bitfield&&!Object.hasOwn(field,'length'))Object.assign(reference,{
          __cPointer:true,buffer:storage.bytes.buffer,array:false,
          lower:storage.bytes.byteOffset+field.offset,offset:storage.bytes.byteOffset+field.offset,
          upper:storage.bytes.byteOffset+field.offset+field.size});
        fields.set(name,reference);
      }
      return fields.get(name);
    },
    deref(pointer){
      const p=pointer,schema=p.recordSchema;
      if(p.__cPointer!==true||p.__cRecordPointer!==true||p.array||!schema||p.offset<p.lower||p.offset+schema.size>p.upper)
        throw new RangeError('C record dereference escapes original byte allocation');
      const tail=Object.values(schema.fields).some(field=>field.oneByteTailArray);
      const identity=p.offset+':'+JSON.stringify(schema)+(tail?':'+p.lower+':'+p.upper:'');
      let views=buffers.get(p.buffer);if(!views){views=new Map();buffers.set(p.buffer,views);}
      if(!views.has(identity))views.set(identity,cInitByteRecord(schema,{},new Uint8Array(p.buffer,p.offset,schema.size),p.recordPrototypes,p));
      return views.get(identity);
    },
    element(pointer,index){
      const offset=pointer.offset+Number(index)*pointer.recordSchema.size;
      if(!Number.isSafeInteger(offset))throw new RangeError('Record-pointer index is not exactly representable');
      const item={...pointer,offset},record=api.deref(item);
      return {get value(){return record;},set value(next){
        if(pointer.recordSchema.projection)throw new TypeError('Nontrivial C++ record assignment requires original operator');
        const source=cByteRecordStorage.get(next),destination=cByteRecordStorage.get(record);
        if(!source||source.schema!==destination.schema)throw new TypeError('Record-pointer assignment requires identical Clang layout');
        destination.bytes.set(source.bytes);
      }};
    }
  };
  Object.defineProperty(globalThis,key,{value:api});return api;
})();
const cRecordPointer = (source,schema,prototypes={}) => {
  if(!Number.isSafeInteger(schema?.size)||schema.size<1||!schema.fields||
      !Number.isSafeInteger(schema.align)||schema.align<1)
    throw new TypeError('Record pointer requires an original Clang schema');
  if(source===null||source===0||source===0n)return null;
  if(source?.__cDeferredPointer||source?.__cDeferredReference)return cRecordPointer(source.resolve(),schema,prototypes);
  if(source?.__cReference&&source.__cPointer!==true)return cRecordPointer(source.value,schema,prototypes);
  const owner=source?.[Symbol.for('source-first.record-field-owner/1')],owned=owner&&cByteRecordStorage.get(owner);
  if(owned&&source.offset===owned.bytes.byteOffset&&JSON.stringify(schema)===owned.schema)
    return cRecordPointer(owner,schema,prototypes);
  const bytes=cByteRecordStorage.get(source)?.bytes||source?.[cByteRecordArrayStorage];
  // A host may borrow a flat readable record for field-only C APIs (for
  // example libdivide). Preserve the SAME object rather than serialize a
  // detached copy. Byte casts/copies and pointer arithmetic still require
  // native storage; this facade never acquires a fabricated heap address.
  if(!schema.projection && !bytes && source && typeof source==='object' &&
      (Object.getPrototypeOf(source)===Object.prototype||Object.getPrototypeOf(source)===null) &&
      source.__cPointer!==true && !schema.union &&
      Object.entries(schema.fields).every(([name,field])=>
        (field.pointer||field.native&&!Object.hasOwn(field,'length')) &&
        Object.hasOwn(Object.getOwnPropertyDescriptor(source,name)||{},'value')))
    return {__cReference:true,get value(){return source;}};
  const pointer=cPointer(bytes||source);
  // Source arrays can retain object slots instead of a serialized POD layout.
  // Keep that original owner and stride; do not reinterpret those slots as
  // heap bytes or detach their fields by constructing a new record view.
  if(pointer.array){
    if(schema.projection)throw new TypeError('Nontrivial C++ field view requires original byte storage');
    const owned=Array.isArray(source)
      ? {...pointer,upper:source.length*schema.size,stride:schema.size} : pointer;
    if(owned.stride!==schema.size || owned.lower%owned.stride || owned.offset%owned.stride ||
        owned.upper%owned.stride || !Array.isArray(owned.buffer))
      throw new TypeError('Record pointer differs from original object-array stride');
    if(owned.offset<owned.lower || owned.offset>=owned.upper)
      throw new RangeError('Record pointer dereferences outside original object slots');
    const value=owned.buffer[owned.offset/owned.stride];
    if(value===null || typeof value!=='object' || ArrayBuffer.isView(value))
      throw new TypeError('Record pointer requires original record object slots');
    return owned;
  }
  if(pointer.array||!Number.isSafeInteger(schema?.size)||schema.size<1||
      !Number.isSafeInteger(schema.align)||schema.align<1||pointer.offset%schema.align)
    throw new TypeError('Record pointer requires aligned Clang-proven original bytes');
  return {...pointer,__cRecordPointer:true,recordSchema:schema,recordPrototypes:prototypes};
};

// Copy the authored pointer union through the same LP64 slot used by its
// native nested record. Each union has one write even though it has aliases.
const cEncodePointerUnionRecord = (value, schema) => {
  const {record,placements}=schema.pointerUnionBytes;
  if(cByteRecordStorage.get(value))return cCopyAggregate(value,{byteRecord:record});
  const original=cCopyAggregate(value,schema);
  const result=cInitByteRecord(record);
  const names=new Set(Object.keys(schema.record));
  for(const aliases of schema.pointerAliases)
    for(const alias of aliases.slice(1))names.delete(alias);
  for(const name of names){
    const [field,member]=placements[name];
    if(member===undefined)result[field]=original[name];
    else result[field][member]=original[name];
  }
  return result;
};

// Readable JS representation of Clang-proven C/C++ POD copies.
// Fail closed if external storage has not been materialized in the agreed type.
const cCopyAggregate = (value, schema) => {
  if(schema.byteRecord?.projection || schema.recordArray?.projection)
    throw new TypeError('Nontrivial C++ copy requires original constructor');
  if(schema.recordArray){
    const bytes=value?.[cByteRecordArrayStorage];
    if(!bytes||value[Symbol.for('source-first.byte-record-array-layout/1')]!==JSON.stringify({schema:schema.recordArray,dims:schema.dims}))
      throw new TypeError('C record-array copy requires identical Clang storage');
    return cByteRecordNDArray(schema.recordArray,schema.dims,value[Symbol.for('source-first.byte-record-array-prototypes/1')]||{},[],bytes.slice());
  }
  if(Object.hasOwn(schema,'pointerArray')){
    if(schema.stride!==8||!Array.isArray(value)||value.length!==schema.pointerArray||
        !value[Symbol.for('source-first.clang-pointer-array/1')])throw new TypeError('Pointer-array copy requires exact original storage');
    return cPointerArray(schema.pointerArray,Array.from(value));
  }
  if (Object.hasOwn(schema,'pointer')) {
    if (schema.pointer!==true || !(value===null || typeof value==='function' ||
        value&&globalThis[Symbol.for('source-first.cpp-heap/1')]?.objects.has(value) ||
        ArrayBuffer.isView(value) || Array.isArray(value) || value?.__cReference===true ||
        value?.__cPointer===true || value?.__cDeferredPointer===true ||
        value?.__cDeferredReference===true || value?.[cAggregateRecordTag]===true))
      throw new TypeError('Borrowed pointer copy requires original proven storage');
    return value;
  }
  if (Object.hasOwn(schema,'byteRecord')) {
    const source=cByteRecordStorage.get(value);
    if (!source || source.schema!==JSON.stringify(schema.byteRecord))
      throw new TypeError('Byte-record copy requires exact original Clang type');
    return cInitByteRecord(schema.byteRecord,{},new Uint8Array(source.bytes),source.prototypes);
  }
  if (Object.hasOwn(schema, 'bytes')) {
    if (!(value instanceof Uint8Array) || value.length !== schema.bytes)
      throw new TypeError('C overlapping union requires exact opaque byte storage');
    return new Uint8Array(value);
  }
  if (Object.hasOwn(schema, 'record')) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('C aggregate requires a record');
    const native=cByteRecordStorage.get(value);
    if(native && schema.pointerUnionBytes){
      const {record,placements}=schema.pointerUnionBytes;
      if(native.schema!==JSON.stringify(record))throw new TypeError('Pointer union copy requires its original native layout');
      value=Object.fromEntries(Object.entries(placements).map(([name,[field,member]])=>
        [name,member===undefined?value[field]:value[field][member]]));
    }
    const result = schema.pointerAliases ? cZeroAggregate(schema) : cMarkAggregate(Object.create(Object.getPrototypeOf(value)));
    const fields = Object.keys(schema.record);
    if (Object.keys(value).length !== fields.length || fields.some(k => !Object.hasOwn(value,k)))
      throw new TypeError('C aggregate field shape does not match Clang record');
    for (const field of fields) {
      if (schema.pointerAliases?.some(group=>group.includes(field))) continue;
      result[field] = cCopyAggregate(value[field], schema.record[field]);
    }
    for (const group of schema.pointerAliases || []) result[group[0]] = cCopyAggregate(value[group[0]],{pointer:true});
    return result;
  }
  if (Object.hasOwn(schema, 'array')) {
    const ctor = ({Uint8Array,Int8Array,Uint16Array,Int16Array,Uint32Array,Int32Array,
                   BigUint64Array,BigInt64Array,Float32Array,Float64Array})[schema.array];
    if (!ctor || schema.dims.length !== 1 || !(value instanceof ctor) || value.length !== schema.dims[0])
      throw new TypeError('C array copy requires a bounded typed array of matching element type');
    return new ctor(value);
  }
  if (Object.hasOwn(schema, 'scalar')) {
    if (typeof value !== 'number' && typeof value !== 'bigint') throw new TypeError('C aggregate scalar type mismatch');
    return value;
  }
  throw new TypeError('unsupported C aggregate schema');
};

// C++ value-initialization for verified pointer-free standard-layout aggregates.
// The schema is made from Clang declarations, not inferred at JS runtime.
function cZeroAggregate(schema, prototypes={}) {
  if(schema.recordArray)return cByteRecordNDArray(schema.recordArray,schema.dims,prototypes);
  if(Object.hasOwn(schema,'pointerArray')){if(schema.stride!==8)throw new TypeError('Pointer array differs from LP64 ABI');return cPointerArray(schema.pointerArray);}
  if (Object.hasOwn(schema,'byteRecord')) return cInitByteRecord(schema.byteRecord,{},null,prototypes);
  if (Object.hasOwn(schema, 'pointer')) {
    if (schema.pointer !== true) throw new TypeError('Unverified pointer storage schema');
    return null;
  }
  if (Object.hasOwn(schema, 'scalar')) {
    const t = schema.scalar;
    if (/\b(?:long long|int64_t|uint64_t|unsigned long|size_t|uintptr_t|intptr_t)\b/.test(t)) return 0n;
    return 0;
  }
  if (Object.hasOwn(schema, 'array')) {
    const constructors = {Uint8Array,Int8Array,Uint16Array,Int16Array,Uint32Array,
                          Int32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array};
    const C = constructors[schema.array];
    if (!C || !Array.isArray(schema.dims) || schema.dims.length === 0 || schema.dims.length > 8 ||
        schema.dims.some(n => !Number.isSafeInteger(n) || n < 0 || n > 1000000) ||
        schema.dims.reduce((a,b) => a*b, 1) > 1000000)
      throw new TypeError('Unverified C aggregate zero-array extent');
    if (schema.dims.length === 1) return new C(schema.dims[0]);
    return cNativeArray(schema.array,schema.dims);
  }
  if (Object.hasOwn(schema, 'record')) {
    const result = cMarkAggregate({});
    for (const [name, field] of Object.entries(schema.record)) {
      if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name) || name === '__proto__' ||
          name === 'constructor' || name === 'prototype')
        throw new TypeError('Unsafe C record field name');
      Object.defineProperty(result, name, {value:cZeroAggregate(field), enumerable:true, writable:true, configurable:true});
    }
    if (schema.pointerAliases !== undefined) {
      if (!Array.isArray(schema.pointerAliases)) throw new TypeError('Invalid C pointer union aliases');
      const seen = new Set();
      for (const group of schema.pointerAliases) {
        if (!Array.isArray(group) || group.length < 2 || group.some(name=>
            seen.has(name) || !Object.hasOwn(schema.record,name) ||
            schema.record[name]?.pointer !== true))
          throw new TypeError('Unverified C pointer alias group');
        let slot=null;
        for (const name of group) {
          seen.add(name);
          Object.defineProperty(result,name,{enumerable:true,configurable:false,
            get:()=>slot, set:value=>{slot=value;}});
        }
      }
    }
    return result;
  }
  // Arbitrarily choosing the active member of a union would be wrong.
  throw new TypeError('C zero aggregate requires nonoverlapping proven field layout');
}

// Implicit trivial C++ assignment changes destination storage in place. Existing
// references to its fields, arrays and overlapping union views retain identity.
// cCopyAggregate validates exact Clang storage schemas and snapshots the source
// before any mutation, including self-assignment or overlapping storage.
const cAssignAggregate = (destination, source, schema, assignmentProof=null) => {
  if(assignmentProof!==null){
    // Only a same-record assignment selected by the original Clang AST may
    // take this path. A JS method prototype occupies no native object bytes.
    // Constructors, authored assignment and generic object copies stay strict.
    const p=assignmentProof,expected=schema.byteRecord;
    if(p.abi!=='source-clang-trivial-record-assignment/1'||!p.clang_method_id||
       !p.record_name||p.record_name!==p.source_record||
       !['copyAssign','moveAssign','clang-trivial-implicit-byte-copy'].includes(p.assignment_mode)||
       p.native_layout?.abi!=='source-record-field-storage/1'||!expected||expected.projection)
      throw TypeError('Trivial record assignment lacks its original Clang proof');
    const stable=value=>Array.isArray(value)?value.map(stable):value&&typeof value==='object'?
      Object.fromEntries(Object.keys(value).sort().map(k=>[k,stable(value[k])])):value;
    const native=value=>JSON.stringify(stable(Object.fromEntries(Object.entries(value).filter(([k])=>k!=='prototype'))));
    const target=cByteRecordStorage.get(destination),input=cByteRecordStorage.get(source);
    if(!target||!input||target.bytes.length!==expected.size||input.bytes.length!==expected.size||
       native(JSON.parse(target.schema))!==native(expected)||native(JSON.parse(input.schema))!==native(expected))
      throw TypeError('Trivial record assignment differs from its original native layout');
    target.bytes.set(new Uint8Array(input.bytes));
    return destination;
  }
  const snapshot = cCopyAggregate(source, schema);
  cCopyAggregate(destination, schema);
  const commit = (target, value, shape) => {
    if (shape.pointerUnionBytes && cByteRecordStorage.get(target)) {
      const original = cEncodePointerUnionRecord(value, shape);
      cByteRecordStorage.get(target).bytes.set(cByteRecordStorage.get(original).bytes);
    } else if (Object.hasOwn(shape, 'byteRecord')) {
      cByteRecordStorage.get(target).bytes.set(cByteRecordStorage.get(value).bytes);
    } else if (Object.hasOwn(shape,'pointerArray')) {
      target[Symbol.for('source-first.clang-byte-record-array/1')].set(value[Symbol.for('source-first.clang-byte-record-array/1')]);
    } else if (Object.hasOwn(shape, 'bytes') || Object.hasOwn(shape, 'array')) {
      target.set(value);
    } else if (Object.hasOwn(shape, 'record')) {
      for (const [name, field] of Object.entries(shape.record)) {
        if (Object.hasOwn(field, 'scalar') || Object.hasOwn(field, 'pointer')) target[name] = value[name];
        else commit(target[name], value[name], field);
      }
    } else throw new TypeError('C++ assignment requires original aggregate storage');
  };
  commit(destination, snapshot, schema);
  return destination;
};

// Clang x86-64 SysV va_list ABI: represented as an owned native JS cursor.
// No native stack/register emulation. The C caller has already passed the
// promoted arguments as JavaScript values. This is a function-call adapter.
const cVariadic = Object.freeze({
  empty() { return {__cVaList: true, values: null, index: 0, ended: false}; },
  check(list) {
    if (!list || list.__cVaList !== true || list.ended)
      throw new TypeError('invalid or ended C va_list');
  },
  start(list, arguments_) {
    cVariadic.check(list);
    if (list.values !== null || !Array.isArray(arguments_))
      throw new TypeError('va_start requires uninitialized cursor and original arguments');
    list.values = arguments_;
    list.index = 0;
  },
  next(list) {
    cVariadic.check(list);
    if (!Array.isArray(list.values) || list.index >= list.values.length)
      throw new RangeError('va_arg exhausted original C variadic arguments');
    return list.values[list.index++];
  },
  copy(destination, source) {
    cVariadic.check(destination);
    cVariadic.check(source);
    if (!Array.isArray(source.values)) throw new TypeError('va_copy source has no va_start');
    destination.values = source.values;
    destination.index = source.index;
  },
  end(list) {
    cVariadic.check(list);
    if (!Array.isArray(list.values))throw new TypeError('va_end without va_start');
    list.values = null;
    list.ended = true;
  }
});

function i32(value) { return typeof value === "bigint" ? Number(BigInt.asIntN(32,value)) : Number(value) | 0; }
function u32(value) { return typeof value === "bigint" ? Number(BigInt.asUintN(32,value)) : Number(value) >>> 0; }
function i64(value) { return BigInt.asIntN(64, BigInt(value)); }
function u64(value) { return BigInt.asUintN(64, BigInt(value)); }
const powf = (a,b) => Math.fround(Math.pow(Math.fround(a), Math.fround(b)));


const clz64 = value => {let v=BigInt.asUintN(64,BigInt(value));if(v===0n)return 64;let n=0;while((v&(1n<<63n))===0n){v<<=1n;n++;}return n;};
const ctz64 = (value,width) => {let v=BigInt.asUintN(width,BigInt(value));if(v===0n)return width;let n=0;while((v&1n)===0n){v>>=1n;n++;}return n;};
const popcnt = value => {let v=value,n=0;while(v){v&=v-1n;n++;}return n;};

const __builtin_unreachable = () => { throw new Error("C++ undefined behavior: reached __builtin_unreachable"); };
// C/C++ source: source/build/src/sdlayer.cpp:63
export function startwin_open() {
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:64
export function startwin_close() {
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:65
export function startwin_puts(s) {
  (s = s);
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:66
export function startwin_idle(s) {
  (s = s);
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:67
export function startwin_settitle(s) {
  (s = s);
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:68
export function startwin_run() {
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:69
export function startwin_isopen() {
  return Boolean(false);
}

// C/C++ source: source/build/src/sdlayer.cpp:162
export function wm_msgbox(name, fmt, ...__cxx_varargs) {
  let buf = cTypedPointer(cStackAlloc(u64(1536)), Uint8Array);
  let va = cVariadic.empty();
  (name = name);
  cVariadic.start(va, __cxx_varargs);
  vsnprintf(buf, u64(1536), fmt, va);
  cVariadic.end(va);
  ((cDeref(cPointerOffset(buf, i32((1536 - 1)), Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(0) & 255)) & 255));
  for (let i = u64(0); (i < u64(1536)); ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = u64((previous + 1n)); __cxx_lvalue_0.value = next; return previous; })(cRef(() => i, __cxx_lvalue_1 => { i = __cxx_lvalue_1; }))) {
    if ((i32((cDeref(cPointerOffset(buf, i, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(9))) {
      ((cDeref(cPointerOffset(buf, i, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32(32) & 255));
    }
  }
  let result = i32(SDL_ShowSimpleMessageBox(u32(64), name, buf, null));
  return i32(result);
}

// C/C++ source: source/build/src/sdlayer.cpp:209
const __cxx_literal_61bf4c3f9c9288cd6f9e = Uint8Array.from([78, 111, 0]);
const __cxx_literal_3263f591374dd5bf0c7c = Uint8Array.from([89, 101, 115, 0]);
export function wm_ynbox(name, fmt, ...__cxx_varargs) {
  let buf = cTypedPointer(cStackAlloc(u64(1536)), Uint8Array);
  let va = cVariadic.empty();
  (name = name);
  cVariadic.start(va, __cxx_varargs);
  vsnprintf(buf, u64(1536), fmt, va);
  cVariadic.end(va);
  ((cDeref(cPointerOffset(buf, i32((1536 - 1)), Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(0) & 255)) & 255));
  let r = i32((-1));
  const __cxx_lvalue_0 = cRef(() => r, __cxx_lvalue_1 => { r = i32(__cxx_lvalue_1); });
  let buttons = cByteRecordNDArray({"align": 8, "arrayAlign": 1, "fields": {"buttonid": {"native": "Int32Array", "offset": 4, "size": 4}, "flags": {"native": "Uint32Array", "offset": 0, "size": 4}, "text": {"offset": 8, "pointer": true, "size": 8}}, "overlaps": false, "size": 16, "union": false}, [2], {}, [cInitByteRecord({"align": 8, "arrayAlign": 1, "fields": {"buttonid": {"native": "Int32Array", "offset": 4, "size": 4}, "flags": {"native": "Uint32Array", "offset": 0, "size": 4}, "text": {"offset": 8, "pointer": true, "size": 8}}, "overlaps": false, "size": 16, "union": false}, {"flags": u32(2), "buttonid": 0, "text": __cxx_literal_61bf4c3f9c9288cd6f9e}, null, {}), cInitByteRecord({"align": 8, "arrayAlign": 1, "fields": {"buttonid": {"native": "Int32Array", "offset": 4, "size": 4}, "flags": {"native": "Uint32Array", "offset": 0, "size": 4}, "text": {"offset": 8, "pointer": true, "size": 8}}, "overlaps": false, "size": 16, "union": false}, {"flags": u32(1), "buttonid": 1, "text": __cxx_literal_3263f591374dd5bf0c7c}, null, {})]);
  let data = cInitByteRecord({"align": 8, "arrayAlign": 1, "fields": {"buttons": {"offset": 40, "pointer": true, "size": 8}, "colorScheme": {"offset": 48, "pointer": true, "size": 8}, "flags": {"native": "Uint32Array", "offset": 0, "size": 4}, "message": {"offset": 24, "pointer": true, "size": 8}, "numbuttons": {"native": "Int32Array", "offset": 32, "size": 4}, "title": {"offset": 16, "pointer": true, "size": 8}, "window": {"offset": 8, "pointer": true, "size": 8}}, "overlaps": false, "size": 56, "union": false}, {"flags": u32(64), "window": null, "title": name, "message": buf, "numbuttons": 2, "buttons": buttons, "colorScheme": null}, null, {});
  SDL_ShowMessageBox(data, __cxx_lvalue_0);
  return i32(r);
}

// C/C++ source: source/build/src/sdlayer.cpp:278
export function wm_setapptitle(name) {
  if (cPointerCompare(name, apptitle, "!=")) {
    Bstrncpyz__header_bcf6245401e3(apptitle, name, 256);
  }
  if ((!__cxx_private_cell_feff729a4afb22c72f286a77().value)) {
    (__cxx_private_cell_feff729a4afb22c72f286a77().value = loadappicon());
  }
  if (__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value) {
    SDL_SetWindowTitle(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value, apptitle);
    if (__cxx_private_cell_feff729a4afb22c72f286a77().value) {
      SDL_SetWindowIcon(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value, __cxx_private_cell_feff729a4afb22c72f286a77().value);
    }
  }
  startwin_settitle(apptitle);
}

// C/C++ source: source/build/src/sdlayer.cpp:334
export function attach_debugger_here() {

}

// C/C++ source: source/build/src/sdlayer.cpp:423
const __cxx_literal_238ae07392948fb97d17 = Uint8Array.from([83, 68, 76, 95, 78, 79, 95, 83, 73, 71, 78, 65, 76, 95, 72, 65, 78, 68, 76, 69, 82, 83, 0]);
const __cxx_literal_6d1c622d11195d5fc5c6 = Uint8Array.from([49, 0]);
const __cxx_literal_c28ddb9f2840ca3af667 = Uint8Array.from([83, 68, 76, 95, 86, 73, 68, 69, 79, 95, 72, 73, 71, 72, 68, 80, 73, 95, 68, 73, 83, 65, 66, 76, 69, 68, 0]);
const __cxx_literal_907bc9c5deb03c500dbf = Uint8Array.from([49, 0]);
const __cxx_literal_f8665abc3481db02e9a2 = Uint8Array.from([83, 68, 76, 95, 77, 79, 85, 83, 69, 95, 70, 79, 67, 85, 83, 95, 67, 76, 73, 67, 75, 84, 72, 82, 79, 85, 71, 72, 0]);
const __cxx_literal_f05d2d03dac597782858 = Uint8Array.from([48, 0]);
const __cxx_literal_dffc9572e9cc512d2dfd = Uint8Array.from([83, 68, 76, 95, 65, 85, 68, 73, 79, 95, 82, 69, 83, 65, 77, 80, 76, 73, 78, 71, 95, 77, 79, 68, 69, 0]);
const __cxx_literal_67ee12350f7a9e5b3c3b = Uint8Array.from([51, 0]);
const __cxx_literal_74e1cce32ce0f0d9f49a = Uint8Array.from([83, 68, 76, 95, 77, 79, 85, 83, 69, 95, 82, 69, 76, 65, 84, 73, 86, 69, 95, 83, 67, 65, 76, 73, 78, 71, 0]);
const __cxx_literal_989fc4b9be39f352c8c7 = Uint8Array.from([48, 0]);
export function sdlayer_sethints() {
  SDL_SetHint(__cxx_literal_238ae07392948fb97d17, __cxx_literal_6d1c622d11195d5fc5c6);
  SDL_SetHint(__cxx_literal_c28ddb9f2840ca3af667, __cxx_literal_907bc9c5deb03c500dbf);
  SDL_SetHint(__cxx_literal_f8665abc3481db02e9a2, __cxx_literal_f05d2d03dac597782858);
  SDL_SetHint(__cxx_literal_dffc9572e9cc512d2dfd, __cxx_literal_67ee12350f7a9e5b3c3b);
  SDL_SetHint(__cxx_literal_74e1cce32ce0f0d9f49a, __cxx_literal_989fc4b9be39f352c8c7);
}

// C/C++ source: source/build/src/sdlayer.cpp:602
const __cxx_literal_baf9b075fcd63f0f5370 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_8d0e711a92fe43fe23fd = Uint8Array.from([86, 83, 121, 110, 99, 32, 99, 111, 110, 102, 105, 103, 117, 114, 97, 116, 105, 111, 110, 32, 108, 111, 99, 107, 101, 100, 32, 98, 121, 32, 118, 105, 100, 101, 111, 32, 100, 114, 105, 118, 101, 114, 46, 0]);
const __cxx_literal_7effaeb4a0edc53783ef = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_7af125a7a2f12e5e3cb2 = Uint8Array.from([70, 97, 105, 108, 101, 100, 32, 116, 111, 32, 115, 101, 116, 32, 118, 105, 100, 101, 111, 32, 109, 111, 100, 101, 33, 0]);
export function videoSetVsync(newSync) {
  if (((newSync != 0) && Boolean(__cxx_private_cell_0cb7862380d719c241f6375a().value))) {
    ((i32(-1) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-1), __cxx_literal_baf9b075fcd63f0f5370, u32(606), __cxx_literal_8d0e711a92fe43fe23fd));
    return i32(__cxx_private_cell_4aa781b00af78a297342921a().value);
  }
  if ((__cxx_private_cell_4aa781b00af78a297342921a().value == newSync)) {
    return i32(newSync);
  }
  {
    (__cxx_private_cell_4aa781b00af78a297342921a().value = i32(newSync));
    videoResetMode();
    if (Boolean(videoSetGameMode((u32(__cxx_global_cell_b58ae57ccd52d0f91d0874d6().value) & 255), __cxx_global_cell_56bd65d018548900199db93f().value, __cxx_global_cell_18fd7bea782d2fdc86805764().value, __cxx_global_cell_b3926346e92cac557f00175c().value, __cxx_global_cell_46fbe924187022a575efe0a8().value))) {
      ((i32(-2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-2), __cxx_literal_7effaeb4a0edc53783ef, u32(644), __cxx_literal_7af125a7a2f12e5e3cb2));
    }
  }
  return i32(newSync);
}

// C/C++ source: source/build/src/sdlayer.cpp:653
const __cxx_literal_f33cbdd44905d88e83e1 = Uint8Array.from([73, 110, 105, 116, 105, 97, 108, 105, 122, 105, 110, 103, 32, 83, 68, 76, 32, 37, 100, 46, 37, 100, 46, 37, 100, 32, 40, 37, 115, 41, 0]);
const __cxx_literal_80a132e29b88713c69ee = Uint8Array.from([73, 110, 105, 116, 105, 97, 108, 105, 122, 105, 110, 103, 32, 83, 68, 76, 32, 37, 100, 46, 37, 100, 46, 37, 100, 0]);
const __cxx_literal_b5921d24fc0bf04244ea = Uint8Array.from([73, 110, 105, 116, 105, 97, 108, 105, 122, 105, 110, 103, 32, 83, 68, 76, 32, 37, 100, 46, 37, 100, 46, 37, 100, 32, 40, 98, 117, 105, 108, 116, 32, 97, 103, 97, 105, 110, 115, 116, 32, 118, 101, 114, 115, 105, 111, 110, 32, 37, 100, 46, 37, 100, 46, 37, 100, 41, 0]);
const __cxx_literal_5441d53541bf5cce768e = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_bc09e66762a0c9685f3b = Uint8Array.from([37, 115, 0]);
const __cxx_literal_521383114895adf86110 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_8bde587defccea30cafa = Uint8Array.from([89, 111, 117, 32, 110, 101, 101, 100, 32, 83, 68, 76, 32, 37, 100, 46, 37, 100, 46, 37, 100, 32, 111, 114, 32, 110, 101, 119, 101, 114, 32, 116, 111, 32, 114, 117, 110, 32, 37, 115, 46, 0]);
export function sdlayer_checkversion() {
  let compiled = cZeroAggregate({"byteRecord": {"align": 1, "arrayAlign": 1, "fields": {"major": {"native": "Uint8Array", "offset": 0, "size": 1}, "minor": {"native": "Uint8Array", "offset": 1, "size": 1}, "patch": {"native": "Uint8Array", "offset": 2, "size": 1}}, "overlaps": false, "size": 3, "union": false}}, {});
  let str = cTypedPointer(cStackAlloc(u64(256)), Uint8Array);
  ((cDeref(cPointerOffset(str, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(0) & 255)) & 255));
  SDL_GetVersion(__cxx_private_cell_b3a946a86164333a07ed9373().value);
  let rev;
  if (((rev = SDL_GetRevision()) && (strlen(rev) > u64(0)))) {
    snprintf(str, u64(256), __cxx_literal_f33cbdd44905d88e83e1, i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major), i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor), i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.patch), rev);
  } else {
    {
      (cRecordObject(cRecordPointer(compiled, {"align": 1, "arrayAlign": 1, "fields": {"major": {"native": "Uint8Array", "offset": 0, "size": 1}, "minor": {"native": "Uint8Array", "offset": 1, "size": 1}, "patch": {"native": "Uint8Array", "offset": 2, "size": 1}}, "overlaps": false, "size": 3, "union": false}, {})).major = (u32((u32(2) & 255)) & 255));
      (cRecordObject(cRecordPointer(compiled, {"align": 1, "arrayAlign": 1, "fields": {"major": {"native": "Uint8Array", "offset": 0, "size": 1}, "minor": {"native": "Uint8Array", "offset": 1, "size": 1}, "patch": {"native": "Uint8Array", "offset": 2, "size": 1}}, "overlaps": false, "size": 3, "union": false}, {})).minor = (u32((u32(30) & 255)) & 255));
      (cRecordObject(cRecordPointer(compiled, {"align": 1, "arrayAlign": 1, "fields": {"major": {"native": "Uint8Array", "offset": 0, "size": 1}, "minor": {"native": "Uint8Array", "offset": 1, "size": 1}, "patch": {"native": "Uint8Array", "offset": 2, "size": 1}}, "overlaps": false, "size": 3, "union": false}, {})).patch = (u32((u32(10) & 255)) & 255));
    }
    ;
    if ((!Boolean(memcmp(compiled, __cxx_private_cell_b3a946a86164333a07ed9373().value, 3)))) {
      snprintf(str, u64(256), __cxx_literal_80a132e29b88713c69ee, i32(compiled.major), i32(compiled.minor), i32(compiled.patch));
    } else {
      snprintf(str, u64(256), __cxx_literal_b5921d24fc0bf04244ea, i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major), i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor), i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.patch), i32(compiled.major), i32(compiled.minor), i32(compiled.patch));
    }
  }
  ((i32(0) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(0), __cxx_literal_5441d53541bf5cce768e, u32(679), __cxx_literal_bc09e66762a0c9685f3b, str));
  if ((i32((i32((i32(Math.imul(i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major), 1000)) + i32(Math.imul(i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor), 100)))) + i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.patch))) < i32((i32((i32(Math.imul(2, 1000)) + i32(Math.imul(0, 100)))) + 5)))) {
    ((i32(-2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-2), __cxx_literal_521383114895adf86110, u32(684), __cxx_literal_8bde587defccea30cafa, 2, 0, 5, apptitle));
    return i32((-1));
  }
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:694
const __cxx_literal_bd84bbb56c8b4af19ca3 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_cb3edd89f5e2088c2584 = Uint8Array.from([83, 68, 76, 32, 105, 110, 105, 116, 105, 97, 108, 105, 122, 97, 116, 105, 111, 110, 32, 102, 97, 105, 108, 101, 100, 58, 32, 37, 115, 46, 0]);
const __cxx_literal_b8001583333515508c1d = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_dd0843ce9c6d068c22ac = Uint8Array.from([78, 111, 110, 45, 105, 110, 116, 101, 114, 97, 99, 116, 105, 118, 101, 32, 109, 111, 100, 101, 32, 101, 110, 97, 98, 108, 101, 100, 59, 32, 116, 104, 105, 115, 32, 105, 115, 32, 112, 114, 111, 98, 97, 98, 108, 121, 32, 110, 111, 116, 32, 119, 104, 97, 116, 32, 121, 111, 117, 32, 119, 97, 110, 116, 46, 0]);
const __cxx_literal_020516e2c10996557a52 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_8ad90e45d84a56706875 = Uint8Array.from([86, 105, 100, 101, 111, 32, 111, 117, 116, 112, 117, 116, 32, 100, 105, 115, 97, 98, 108, 101, 100, 46, 0]);
const __cxx_literal_a012b9eb22f6f007c1fd = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_7f4b6e96e8536fbe6aec = Uint8Array.from([85, 115, 105, 110, 103, 32, 39, 37, 115, 39, 32, 118, 105, 100, 101, 111, 32, 100, 114, 105, 118, 101, 114, 46, 0]);
export function initsystem() {
  mutex_init(cScalarLValueIO(__cxx_private_cell_9d6af81b93470456d23952cd(), Int32Array));
  sysReadCPUID();
  if (Boolean(sdlayer_checkversion())) {
    return i32((-1));
  }
  let err = i32(0);
  if ((SDL_WasInit(32) != 32)) {
    (err = i32(SDL_InitSubSystem(32)));
  }
  if (Boolean(err)) {
    ((i32(-2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-2), __cxx_literal_bd84bbb56c8b4af19ca3, u32(713), __cxx_literal_cb3edd89f5e2088c2584, SDL_GetError()));
    ((i32(-1) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-1), __cxx_literal_b8001583333515508c1d, u32(714), __cxx_literal_dd0843ce9c6d068c22ac));
    ((i32(2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(2), __cxx_literal_020516e2c10996557a52, u32(715), __cxx_literal_8ad90e45d84a56706875));
    (__cxx_global_cell_468c46341ac515257fedfe76().value = (u32((u32(1) & 255)) & 255));
  }
  SDL_StopTextInput();
  SDL_SetThreadPriority(2);
  timerInit(120);
  (__cxx_global_cell_f0c9c3446e396d6353338d7e().value = i64(0));
  (__cxx_global_cell_82b1d07c07b2d44b437f8e68().value = i32(0));
  if ((!Boolean(__cxx_global_cell_468c46341ac515257fedfe76().value))) {
    let drvname = SDL_GetCurrentVideoDriver();
    if (drvname) {
      ((i32(0) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(0), __cxx_literal_a012b9eb22f6f007c1fd, u32(747), __cxx_literal_7f4b6e96e8536fbe6aec, drvname));
    }
    wm_setapptitle(apptitle);
    (__cxx_global_cell_9fad9f5c6a95d4e89a1de80a().value = i32(SDL_GetNumVideoDisplays()));
  }
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:761
export function uninitsystem() {
  uninitinput();
  ;
  if (__cxx_private_cell_feff729a4afb22c72f286a77().value) {
    SDL_FreeSurface(__cxx_private_cell_feff729a4afb22c72f286a77().value);
    (__cxx_private_cell_feff729a4afb22c72f286a77().value = null);
  }
  SDL_Quit();
}

// C/C++ source: source/build/src/sdlayer.cpp:788
export function system_getcvars() {
  (__cxx_global_cell_f60600beda8cdf07cf996425().value = i32(videoSetVsync(__cxx_global_cell_f60600beda8cdf07cf996425().value)));
}

// C/C++ source: source/build/src/sdlayer.cpp:800
export function debugprintf(f, ...__cxx_varargs) {
  (f = f);
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:832
const __cxx_literal_7e497948eac02bcbaa70 = Uint8Array.from([103, 97, 109, 101, 99, 111, 110, 116, 114, 111, 108, 108, 101, 114, 100, 98, 46, 116, 120, 116, 0]);
const __cxx_literal_1a47a1ce2fdccfbe1a0d = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_1cd461edbad32892512c = Uint8Array.from([70, 97, 105, 108, 101, 100, 32, 108, 111, 97, 100, 105, 110, 103, 32, 103, 97, 109, 101, 32, 99, 111, 110, 116, 114, 111, 108, 108, 101, 114, 32, 100, 97, 116, 97, 98, 97, 115, 101, 58, 32, 37, 115, 46, 0]);
const __cxx_literal_5c67eae96d49e5a184e4 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_dd863e49256ff84e7c40 = Uint8Array.from([76, 111, 97, 100, 101, 100, 32, 103, 97, 109, 101, 32, 99, 111, 110, 116, 114, 111, 108, 108, 101, 114, 32, 100, 97, 116, 97, 98, 97, 115, 101, 46, 0]);
export function LoadSDLControllerDB() {
  let fh, flen, dbuf, rwops, i;
  if (__cxx_private_cell_458e8b34185fcfefb7603898().value) {
    return;
  }
  fh = i32(kopen4load(__cxx_literal_7e497948eac02bcbaa70, (u32(0) & 255)));
  if ((fh == (-1))) {
    return;
  }
  flen = i32(kfilelength(fh));
  if ((flen <= 0)) {
    kclose(fh);
    return;
  }
  dbuf = cTypedPointer(xaligned_alloc__header_a6ee02102c42(u64(16), u64(i32((flen + 1)))), Uint8Array);
  if ((!dbuf)) {
    kclose(fh);
    return;
  }
  if ((kread(fh, dbuf, flen) != i32(flen))) {
    xaligned_free__header_8fde0869932d(dbuf);
    kclose(fh);
    return;
  }
  ((cDeref(cPointerOffset(dbuf, flen, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32(0) & 255));
  kclose(fh);
  rwops = SDL_RWFromConstMem(dbuf, flen);
  if ((!rwops)) {
    ((i32(-2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-2), __cxx_literal_1a47a1ce2fdccfbe1a0d, u32(869), __cxx_literal_1cd461edbad32892512c, SDL_GetError()));
    xaligned_free__header_8fde0869932d(dbuf);
    return;
  }
  i = i32(SDL_GameControllerAddMappingsFromRW(rwops, 1));
  if ((i == (-1))) {
    ((i32(-2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-2), __cxx_literal_1a47a1ce2fdccfbe1a0d, u32(869), __cxx_literal_1cd461edbad32892512c, SDL_GetError()));
    xaligned_free__header_8fde0869932d(dbuf);
    return;
  } else {
    ((i32(5) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(5), __cxx_literal_5c67eae96d49e5a184e4, u32(879), __cxx_literal_dd863e49256ff84e7c40));
  }
  xaligned_free__header_8fde0869932d(dbuf);
  (__cxx_private_cell_458e8b34185fcfefb7603898().value = Boolean(true));
}

// C/C++ source: source/build/src/sdlayer.cpp:889
const __cxx_literal_ae9eccc44ecc4c487961 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_0af8f9201e1e32fad163 = Uint8Array.from([78, 111, 32, 103, 97, 109, 101, 32, 99, 111, 110, 116, 114, 111, 108, 108, 101, 114, 115, 32, 102, 111, 117, 110, 100, 46, 0]);
const __cxx_literal_5beca5e1e59a3274c71d = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_26b24860a80b2bbbac75 = Uint8Array.from([71, 97, 109, 101, 32, 99, 111, 110, 116, 114, 111, 108, 108, 101, 114, 115, 58, 0]);
const __cxx_literal_cc73ec061da0d3e10149 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_3ac9397ad3791bcd8866 = Uint8Array.from([32, 32, 37, 100, 46, 32, 37, 115, 0]);
const __cxx_literal_5e93b2a5d9905bb753c1 = Uint8Array.from([37, 115, 32, 91, 37, 115, 93, 0]);
const __cxx_literal_44e99caceb52ceb98526 = Uint8Array.from([37, 115, 0]);
const __cxx_literal_8bc8f7f6f4b7b2c664ed = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_5c587273bf605cc8c868 = Uint8Array.from([85, 115, 105, 110, 103, 32, 99, 111, 110, 116, 114, 111, 108, 108, 101, 114, 58, 32, 37, 115, 46, 0]);
const __cxx_literal_5a5b2e3e71961ac5a885 = Uint8Array.from([67, 111, 117, 108, 100, 110, 39, 116, 32, 105, 110, 105, 116, 32, 99, 111, 110, 116, 114, 111, 108, 108, 101, 114, 32, 114, 117, 109, 98, 108, 101, 58, 32, 37, 115, 46, 0]);
const __cxx_literal_b463c62ffbd8be161196 = Uint8Array.from([67, 111, 117, 108, 100, 110, 39, 116, 32, 105, 110, 105, 116, 32, 99, 111, 110, 116, 114, 111, 108, 108, 101, 114, 32, 114, 117, 109, 98, 108, 101, 58, 32, 37, 115, 46, 0]);
const __cxx_literal_b0b5accaeaa6a6b0a0cf = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_f0514bdcf6b93a76afee = Uint8Array.from([85, 115, 105, 110, 103, 32, 106, 111, 121, 115, 116, 105, 99, 107, 58, 32, 37, 115, 0]);
const __cxx_literal_f40663973b1ad8ae2501 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_c439a46db96616673622 = Uint8Array.from([74, 111, 121, 115, 116, 105, 99, 107, 32, 37, 100, 32, 104, 97, 115, 32, 37, 100, 32, 97, 120, 101, 115, 44, 32, 37, 100, 32, 98, 117, 116, 116, 111, 110, 115, 44, 32, 37, 100, 32, 104, 97, 116, 115, 44, 32, 97, 110, 100, 32, 37, 100, 32, 98, 97, 108, 108, 115, 46, 0]);
const __cxx_literal_d7cf0713238d917d9119 = Uint8Array.from([67, 111, 117, 108, 100, 110, 39, 116, 32, 105, 110, 105, 116, 32, 106, 111, 121, 115, 116, 105, 99, 107, 32, 114, 117, 109, 98, 108, 101, 58, 32, 37, 115, 46, 0]);
const __cxx_literal_412d8da910df7679c528 = Uint8Array.from([67, 111, 117, 108, 100, 110, 39, 116, 32, 105, 110, 105, 116, 32, 106, 111, 121, 115, 116, 105, 99, 107, 32, 114, 117, 109, 98, 108, 101, 58, 32, 37, 115, 46, 0]);
const __cxx_literal_9bb307d14b6b88cab485 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_7567de9f904c625848d3 = Uint8Array.from([78, 111, 32, 99, 111, 110, 116, 114, 111, 108, 108, 101, 114, 115, 32, 97, 114, 101, 32, 117, 115, 97, 98, 108, 101, 46, 0]);
export function joyScanDevices() {
  (__cxx_global_cell_816e78cbc24a2eb6f3b7a4ee().value = (u32((__cxx_global_cell_816e78cbc24a2eb6f3b7a4ee().value & (~4))) & 255));
  if (__cxx_private_cell_e515be6fd81f17336a26bdc9().value) {
    SDL_GameControllerClose(__cxx_private_cell_e515be6fd81f17336a26bdc9().value);
    (__cxx_private_cell_e515be6fd81f17336a26bdc9().value = null);
  }
  if (__cxx_private_cell_9bcc038ce6382964e70f2374().value) {
    SDL_JoystickClose(__cxx_private_cell_9bcc038ce6382964e70f2374().value);
    (__cxx_private_cell_9bcc038ce6382964e70f2374().value = null);
  }
  (__cxx_private_cell_358ef267a617a1927024295f().value = i32(SDL_NumJoysticks()));
  if ((__cxx_private_cell_358ef267a617a1927024295f().value < 1)) {
    ((i32(5) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(5), __cxx_literal_ae9eccc44ecc4c487961, u32(909), __cxx_literal_0af8f9201e1e32fad163));
  } else {
    ((i32(5) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(5), __cxx_literal_5beca5e1e59a3274c71d, u32(912), __cxx_literal_26b24860a80b2bbbac75));
    let name = cZeroAggregate({"array": "Uint8Array", "dims": [128]});
    for (let i = i32(0); (i < __cxx_private_cell_358ef267a617a1927024295f().value); ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = i32((previous + 1)); __cxx_lvalue_0.value = next; return previous; })(cRef(() => i, __cxx_lvalue_1 => { i = __cxx_lvalue_1; }))) {
      if (Boolean(SDL_IsGameController(i))) {
        Bstrncpyz__header_bcf6245401e3(name, SDL_GameControllerNameForIndex(i), 128);
      } else {
        Bstrncpyz__header_bcf6245401e3(name, SDL_JoystickNameForIndex(i), 128);
      }
      ((i32(5) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(5), __cxx_literal_cc73ec061da0d3e10149, u32(925), __cxx_literal_3ac9397ad3791bcd8866, i32((i + 1)), name));
    }
    for (let i = i32(0); (i < __cxx_private_cell_358ef267a617a1927024295f().value); ((__cxx_lvalue_2) => { const previous = __cxx_lvalue_2.value; const next = i32((previous + 1)); __cxx_lvalue_2.value = next; return previous; })(cRef(() => i, __cxx_lvalue_3 => { i = __cxx_lvalue_3; }))) {
      if ((__cxx_private_cell_e515be6fd81f17336a26bdc9().value = SDL_GameControllerOpen(i))) {
        if (((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major) > 2) || ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major) == 2) && ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor) > 0) || ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor) == 0) && (i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.patch) >= 14)))))) {
          snprintf(name, 128, __cxx_literal_5e93b2a5d9905bb753c1, SDL_GameControllerName(__cxx_private_cell_e515be6fd81f17336a26bdc9().value), SDL_GameControllerGetSerial(__cxx_private_cell_e515be6fd81f17336a26bdc9().value));
        } else {
          snprintf(name, 128, __cxx_literal_44e99caceb52ceb98526, SDL_GameControllerName(__cxx_private_cell_e515be6fd81f17336a26bdc9().value));
        }
        ((i32(5) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(5), __cxx_literal_8bc8f7f6f4b7b2c664ed, u32(939), __cxx_literal_5c587273bf605cc8c868, name));
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.__cxx_anonymous_12.flags = (u32((u32(0) & 255)) & 255));
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numBalls = i32(0));
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numHats = i32(0));
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numAxes = i32(6));
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numButtons = i32(21));
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.validButtons = u32(4294967295));
        if (((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major) > 2) || ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major) == 2) && ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor) > 0) || ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor) == 0) && (i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.patch) >= 14)))))) {
          (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numAxes = i32(0));
          for (let j = i32(0); (j < i32(6)); ((__cxx_lvalue_4) => { const previous = __cxx_lvalue_4.value; const next = i32((previous + 1)); __cxx_lvalue_4.value = next; return next; })(cRef(() => j, __cxx_lvalue_5 => { j = __cxx_lvalue_5; }))) {
            if (Boolean(SDL_GameControllerHasAxis(__cxx_private_cell_e515be6fd81f17336a26bdc9().value, j))) {
              (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numAxes = i32((j + 1)));
            }
          }
          (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.validButtons = u32(0));
          (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numButtons = i32(0));
          for (let j = i32(0); (j < i32(21)); ((__cxx_lvalue_6) => { const previous = __cxx_lvalue_6.value; const next = i32((previous + 1)); __cxx_lvalue_6.value = next; return next; })(cRef(() => j, __cxx_lvalue_7 => { j = __cxx_lvalue_7; }))) {
            if (Boolean(SDL_GameControllerHasButton(__cxx_private_cell_e515be6fd81f17336a26bdc9().value, j))) {
              (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numButtons = i32((j + 1)));
              ((__cxx_lvalue_8) => (__cxx_lvalue_8.value = u32((__cxx_lvalue_8.value | u32(i32((1 << j)))))))(cObjectFieldRef(__cxx_global_cell_39a39d1bfab5e142a4f76536().value, "validButtons"));
            }
          }
        }
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.__cxx_anonymous_12.__cxx_anonymous_1.isGameController = u32(1));
        if ((i32(__cxx_private_cell_458e8b34185fcfefb7603898().value) == i32(false))) {
          LoadSDLControllerDB();
        }
        xfree__header_8455ed0a4ad7(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.pAxis);
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.pAxis = cTypedPointer(xcalloc__header_fb596e059141(u64(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numAxes), 4), Int32Array));
        do {
          xfree__header_8455ed0a4ad7(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.pHat);
          (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.pHat = null);
        } while (Boolean(0));
        (__cxx_global_cell_816e78cbc24a2eb6f3b7a4ee().value = (u32((__cxx_global_cell_816e78cbc24a2eb6f3b7a4ee().value | 4)) & 255));
        if (((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major) > 2) || ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major) == 2) && ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor) > 0) || ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor) == 0) && (i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.patch) >= 18)))))) {
          if (Boolean(SDL_GameControllerHasRumble(__cxx_private_cell_e515be6fd81f17336a26bdc9().value))) {
            (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.__cxx_anonymous_12.__cxx_anonymous_1.hasRumble = u32(1));
          } else {
            do {
              SILENCE_UNUSED__header_07304f9ee8ae(__cxx_literal_5a5b2e3e71961ac5a885, ((__cxx_lvalue_9) => cRef(() => __cxx_lvalue_9, () => { throw new TypeError("const C++ reference write"); }))(SDL_GetError()));
            } while (Boolean(0));
          }
        } else {
          if (((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major) > 2) || ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major) == 2) && ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor) > 0) || ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor) == 0) && (i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.patch) >= 9)))))) {
            if ((!Boolean(SDL_GameControllerRumble(__cxx_private_cell_e515be6fd81f17336a26bdc9().value, (u32(1) & 65535), (u32(1) & 65535), u32(1))))) {
              (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.__cxx_anonymous_12.__cxx_anonymous_1.hasRumble = u32(1));
            } else {
              do {
                SILENCE_UNUSED__header_07304f9ee8ae(__cxx_literal_b463c62ffbd8be161196, ((__cxx_lvalue_10) => cRef(() => __cxx_lvalue_10, () => { throw new TypeError("const C++ reference write"); }))(SDL_GetError()));
              } while (Boolean(0));
            }
          }
        }
        return;
      }
    }
    for (let i = i32(0); (i < __cxx_private_cell_358ef267a617a1927024295f().value); ((__cxx_lvalue_11) => { const previous = __cxx_lvalue_11.value; const next = i32((previous + 1)); __cxx_lvalue_11.value = next; return previous; })(cRef(() => i, __cxx_lvalue_12 => { i = __cxx_lvalue_12; }))) {
      if ((__cxx_private_cell_9bcc038ce6382964e70f2374().value = SDL_JoystickOpen(i))) {
        ((i32(5) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(5), __cxx_literal_b0b5accaeaa6a6b0a0cf, u32(1003), __cxx_literal_f0514bdcf6b93a76afee, SDL_JoystickNameForIndex(i)));
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.__cxx_anonymous_12.flags = (u32((u32(0) & 255)) & 255));
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numAxes = i32((min__template_774131ccff66371d(((__cxx_lvalue_13) => cRef(() => __cxx_lvalue_13, () => { throw new TypeError("const C++ reference write"); }))(9), ((__cxx_lvalue_14) => cRef(() => __cxx_lvalue_14, () => { throw new TypeError("const C++ reference write"); }))(SDL_JoystickNumAxes(__cxx_private_cell_9bcc038ce6382964e70f2374().value)))).value));
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numBalls = i32(SDL_JoystickNumBalls(__cxx_private_cell_9bcc038ce6382964e70f2374().value)));
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numButtons = i32((min__template_774131ccff66371d(((__cxx_lvalue_15) => cRef(() => __cxx_lvalue_15, () => { throw new TypeError("const C++ reference write"); }))(32), ((__cxx_lvalue_16) => cRef(() => __cxx_lvalue_16, () => { throw new TypeError("const C++ reference write"); }))(SDL_JoystickNumButtons(__cxx_private_cell_9bcc038ce6382964e70f2374().value)))).value));
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numHats = i32((min__template_774131ccff66371d(((__cxx_lvalue_17) => cRef(() => __cxx_lvalue_17, () => { throw new TypeError("const C++ reference write"); }))(Math.trunc(i32((36 - __cxx_global_cell_39a39d1bfab5e142a4f76536().value.numButtons)) / 4)), ((__cxx_lvalue_18) => cRef(() => __cxx_lvalue_18, () => { throw new TypeError("const C++ reference write"); }))(SDL_JoystickNumHats(__cxx_private_cell_9bcc038ce6382964e70f2374().value)))).value));
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.validButtons = u32(4294967295));
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.__cxx_anonymous_12.__cxx_anonymous_1.isGameController = u32(0));
        ((i32(5) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(5), __cxx_literal_f40663973b1ad8ae2501, u32(1015), __cxx_literal_c439a46db96616673622, i32((i + 1)), __cxx_global_cell_39a39d1bfab5e142a4f76536().value.numAxes, __cxx_global_cell_39a39d1bfab5e142a4f76536().value.numButtons, __cxx_global_cell_39a39d1bfab5e142a4f76536().value.numHats, __cxx_global_cell_39a39d1bfab5e142a4f76536().value.numBalls));
        xfree__header_8455ed0a4ad7(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.pAxis);
        (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.pAxis = cTypedPointer(xcalloc__header_fb596e059141(u64(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numAxes), 4), Int32Array));
        xfree__header_8455ed0a4ad7(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.pHat);
        if (Boolean(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numHats)) {
          (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.pHat = cTypedPointer(xcalloc__header_fb596e059141(u64(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numHats), 4), Int32Array));
        } else {
          (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.pHat = null);
        }
        for (let j = i32(0); (j < __cxx_global_cell_39a39d1bfab5e142a4f76536().value.numHats); ((__cxx_lvalue_19) => { const previous = __cxx_lvalue_19.value; const next = i32((previous + 1)); __cxx_lvalue_19.value = next; return previous; })(cRef(() => j, __cxx_lvalue_20 => { j = __cxx_lvalue_20; }))) {
          ((cDeref(cPointerOffset(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.pHat, j, Int32Array.BYTES_PER_ELEMENT), Int32Array).value) = i32((-1)));
        }
        SDL_JoystickEventState(1);
        (__cxx_global_cell_816e78cbc24a2eb6f3b7a4ee().value = (u32((__cxx_global_cell_816e78cbc24a2eb6f3b7a4ee().value | 4)) & 255));
        if (((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major) > 2) || ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major) == 2) && ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor) > 0) || ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor) == 0) && (i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.patch) >= 18)))))) {
          if (Boolean(SDL_JoystickHasRumble(__cxx_private_cell_9bcc038ce6382964e70f2374().value))) {
            (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.__cxx_anonymous_12.__cxx_anonymous_1.hasRumble = u32(1));
          } else {
            do {
              SILENCE_UNUSED__header_25eb5216ac4d(__cxx_literal_d7cf0713238d917d9119, ((__cxx_lvalue_21) => cRef(() => __cxx_lvalue_21, () => { throw new TypeError("const C++ reference write"); }))(SDL_GetError()));
            } while (Boolean(0));
          }
        } else {
          if (((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major) > 2) || ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major) == 2) && ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor) > 0) || ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor) == 0) && (i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.patch) >= 9)))))) {
            if ((!Boolean(SDL_JoystickRumble(__cxx_private_cell_9bcc038ce6382964e70f2374().value, (u32(1) & 65535), (u32(1) & 65535), u32(1))))) {
              (__cxx_global_cell_39a39d1bfab5e142a4f76536().value.__cxx_anonymous_12.__cxx_anonymous_1.hasRumble = u32(1));
            } else {
              do {
                SILENCE_UNUSED__header_25eb5216ac4d(__cxx_literal_412d8da910df7679c528, ((__cxx_lvalue_22) => cRef(() => __cxx_lvalue_22, () => { throw new TypeError("const C++ reference write"); }))(SDL_GetError()));
              } while (Boolean(0));
            }
          }
        }
        return;
      }
    }
    ((i32(5) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(5), __cxx_literal_9bb307d14b6b88cab485, u32(1053), __cxx_literal_7567de9f904c625848d3));
  }
}

// C/C++ source: source/build/src/sdlayer.cpp:1060
const __cxx_literal_738fd3adc78747f97bdb = Uint8Array.from([83, 68, 76, 95, 68, 73, 82, 69, 67, 84, 73, 78, 80, 85, 84, 95, 69, 78, 65, 66, 76, 69, 68, 0]);
const __cxx_literal_7273077d8e3a88962c53 = Uint8Array.from([48, 0]);
const __cxx_literal_96eaebad0d8ca16ab1d3 = Uint8Array.from([83, 68, 76, 95, 88, 73, 78, 80, 85, 84, 95, 69, 78, 65, 66, 76, 69, 68, 0]);
const __cxx_literal_72411ded89a708541973 = Uint8Array.from([48, 0]);
const __cxx_literal_aab12a8ed417998b9bc4 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_b359facc543b76c43f2f = Uint8Array.from([67, 111, 110, 116, 114, 111, 108, 108, 101, 114, 32, 115, 117, 112, 112, 111, 114, 116, 115, 32, 114, 117, 109, 98, 108, 101, 46, 0]);
export function initinput(hotplugCallback) {
  let i;
  if (hotplugCallback) {
    (__cxx_global_cell_98c8686ca508db9a2275a6f8().value = hotplugCallback);
  }
  (__cxx_global_cell_816e78cbc24a2eb6f3b7a4ee().value = (u32((u32(i32((1 | 2))) & 255)) & 255));
  (__cxx_global_cell_98758ea3e7ef83f477f7ff1f().value = Boolean(false));
  memset(g_keyNameTable, 0, 6144);
  for ((i = i32((i32(512) - 1))); (i >= 0); ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = i32((previous - 1)); __cxx_lvalue_0.value = next; return previous; })(cRef(() => i, __cxx_lvalue_1 => { i = __cxx_lvalue_1; }))) {
    if ((!Boolean((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, i, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)))) {
      continue;
    }
    Bstrncpyz__header_bcf6245401e3((cPointerElementRef(g_keyNameTable, (cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, i, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)).value), SDL_GetKeyName(i32((i | i32((1 << 30))))), 24);
  }
  if ((i32((i32(__cxx_global_cell_d0cb64ef22766dce0c3d933d().value) & i32(1))) == 0)) {
    if (Boolean(i32((i32(__cxx_global_cell_d0cb64ef22766dce0c3d933d().value) & i32(2))))) {
      SDL_SetHint(__cxx_literal_738fd3adc78747f97bdb, __cxx_literal_7273077d8e3a88962c53);
    }
    if (Boolean(i32((i32(__cxx_global_cell_d0cb64ef22766dce0c3d933d().value) & i32(4))))) {
      SDL_SetHint(__cxx_literal_96eaebad0d8ca16ab1d3, __cxx_literal_72411ded89a708541973);
    }
    if ((!Boolean(SDL_InitSubSystem(8192)))) {
      joyScanDevices();
    }
    if (((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major) > 2) || ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.major) == 2) && ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor) > 0) || ((i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.minor) == 0) && (i32(__cxx_private_cell_b3a946a86164333a07ed9373().value.patch) >= 9)))))) {
      if (Boolean(i32((i32(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.__cxx_anonymous_12.flags) & i32(2))))) {
        switch (i32((i32(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.__cxx_anonymous_12.flags) & i32(2)))) {
          case i32(2): {
            ((i32(5) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(5), __cxx_literal_aab12a8ed417998b9bc4, u32(1126), __cxx_literal_b359facc543b76c43f2f));
          }
          break;
        }
      }
    }
  }
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:1140
export function uninitinput() {
  mouseUninit();
  if (__cxx_private_cell_e515be6fd81f17336a26bdc9().value) {
    SDL_GameControllerClose(__cxx_private_cell_e515be6fd81f17336a26bdc9().value);
    (__cxx_private_cell_e515be6fd81f17336a26bdc9().value = null);
  }
  if (__cxx_private_cell_9bcc038ce6382964e70f2374().value) {
    SDL_JoystickClose(__cxx_private_cell_9bcc038ce6382964e70f2374().value);
    (__cxx_private_cell_9bcc038ce6382964e70f2374().value = null);
  }
}

// C/C++ source: source/build/src/sdlayer.cpp:1160
let __static_joyGetName_tmp = new Uint8Array(64);
let __static_joyGetName_axisStrings = cPointerArray(7, () => [Uint8Array.from([76, 101, 102, 116, 32, 83, 116, 105, 99, 107, 32, 88, 45, 65, 120, 105, 115, 0]), Uint8Array.from([76, 101, 102, 116, 32, 83, 116, 105, 99, 107, 32, 89, 45, 65, 120, 105, 115, 0]), Uint8Array.from([82, 105, 103, 104, 116, 32, 83, 116, 105, 99, 107, 32, 88, 45, 65, 120, 105, 115, 0]), Uint8Array.from([82, 105, 103, 104, 116, 32, 83, 116, 105, 99, 107, 32, 89, 45, 65, 120, 105, 115, 0]), Uint8Array.from([76, 101, 102, 116, 32, 84, 114, 105, 103, 103, 101, 114, 0]), Uint8Array.from([82, 105, 103, 104, 116, 32, 84, 114, 105, 103, 103, 101, 114, 0]), null]);
const __cxx_literal_c25d09637ccebdbdc628 = Uint8Array.from([65, 120, 105, 115, 32, 37, 100, 0]);
let __static_joyGetName_buttonStrings = cPointerArray(22, () => [Uint8Array.from([65, 0]), Uint8Array.from([66, 0]), Uint8Array.from([88, 0]), Uint8Array.from([89, 0]), Uint8Array.from([66, 97, 99, 107, 0]), Uint8Array.from([71, 117, 105, 100, 101, 0]), Uint8Array.from([83, 116, 97, 114, 116, 0]), Uint8Array.from([76, 101, 102, 116, 32, 83, 116, 105, 99, 107, 0]), Uint8Array.from([82, 105, 103, 104, 116, 32, 83, 116, 105, 99, 107, 0]), Uint8Array.from([76, 101, 102, 116, 32, 83, 104, 111, 117, 108, 100, 101, 114, 0]), Uint8Array.from([82, 105, 103, 104, 116, 32, 83, 104, 111, 117, 108, 100, 101, 114, 0]), Uint8Array.from([68, 45, 80, 97, 100, 32, 85, 112, 0]), Uint8Array.from([68, 45, 80, 97, 100, 32, 68, 111, 119, 110, 0]), Uint8Array.from([68, 45, 80, 97, 100, 32, 76, 101, 102, 116, 0]), Uint8Array.from([68, 45, 80, 97, 100, 32, 82, 105, 103, 104, 116, 0]), Uint8Array.from([77, 105, 115, 99, 0]), Uint8Array.from([80, 97, 100, 100, 108, 101, 32, 49, 0]), Uint8Array.from([80, 97, 100, 100, 108, 101, 32, 50, 0]), Uint8Array.from([80, 97, 100, 100, 108, 101, 32, 51, 0]), Uint8Array.from([80, 97, 100, 100, 108, 101, 32, 52, 0]), Uint8Array.from([84, 111, 117, 99, 104, 112, 97, 100, 0]), null]);
const __cxx_literal_bbc18e9f30a81be7f0fc = Uint8Array.from([66, 117, 116, 116, 111, 110, 32, 37, 100, 0]);
const __cxx_literal_a75fd996874337a78d20 = Uint8Array.from([72, 97, 116, 32, 37, 100, 0]);
export function joyGetName(what, num) {

  switch (i32(what)) {
    case i32(0): {
      if ((u32(num) > u32(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numAxes))) {
        return null;
      }
    }
    if (__cxx_private_cell_e515be6fd81f17336a26bdc9().value) {

      return ((i64(num) < i64((BigInt(i64(ARRAY_SIZE__header_a7771eb202e2(__static_joyGetName_axisStrings))) - BigInt(i64(1))))) ? (cPointerElementRef(__static_joyGetName_axisStrings, num).value) : SDL_GameControllerGetStringForAxis(num));
    }
    sprintf(__static_joyGetName_tmp, __cxx_literal_c25d09637ccebdbdc628, num);
    return cTypedPointer(__static_joyGetName_tmp, Uint8Array);
    case i32(1): {
      if ((u32(num) > u32(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numButtons))) {
        return null;
      }
    }
    if (__cxx_private_cell_e515be6fd81f17336a26bdc9().value) {

      return ((i64(num) < i64((BigInt(i64(ARRAY_SIZE__header_c8618bd4f297(__static_joyGetName_buttonStrings))) - BigInt(i64(1))))) ? (cPointerElementRef(__static_joyGetName_buttonStrings, num).value) : SDL_GameControllerGetStringForButton(num));
    }
    sprintf(__static_joyGetName_tmp, __cxx_literal_bbc18e9f30a81be7f0fc, num);
    return cTypedPointer(__static_joyGetName_tmp, Uint8Array);
    case i32(2): {
      if ((u32(num) > u32(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.numHats))) {
        return null;
      }
    }
    sprintf(__static_joyGetName_tmp, __cxx_literal_a75fd996874337a78d20, num);
    return cTypedPointer(__static_joyGetName_tmp, Uint8Array);
    default: {
      return null;
    }
  }
}

// C/C++ source: source/build/src/sdlayer.cpp:1246
export function mouseInit() {
  mouseGrabInput((__cxx_global_cell_489f4a2f5e930aaf72c81254().value = Boolean(__cxx_global_cell_f2b488870f755876d24f149d().value)));
}

// C/C++ source: source/build/src/sdlayer.cpp:1254
export function mouseUninit() {
  mouseGrabInput(Boolean(0));
  (__cxx_global_cell_489f4a2f5e930aaf72c81254().value = Boolean(Boolean(0)));
}

// C/C++ source: source/build/src/sdlayer.cpp:1277
export function grabmouse_low(a) {
  if (__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value) {
    SDL_SetWindowGrab(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value, (Boolean(a) ? 1 : 0));
  }
  return (u32((u32(SDL_SetRelativeMouseMode((Boolean(a) ? 1 : 0))) & 255)) & 255);
}

// C/C++ source: source/build/src/sdlayer.cpp:1296
export function mouseGrabInput(grab) {
  if ((i32(grab) != i32(__cxx_global_cell_98758ea3e7ef83f477f7ff1f().value))) {
    (__cxx_global_cell_52921ad2f7df0862590c48b4().value.x = i32((__cxx_global_cell_52921ad2f7df0862590c48b4().value.y = i32(0))));
  }
  if ((Boolean(__cxx_global_cell_026e4893be4e21af32359651().value) && __cxx_global_cell_489f4a2f5e930aaf72c81254().value)) {
    if (((i32(grab) != i32(__cxx_global_cell_98758ea3e7ef83f477f7ff1f().value)) && (!Boolean(grabmouse_low((u32(grab) & 255)))))) {
      (__cxx_global_cell_98758ea3e7ef83f477f7ff1f().value = Boolean(grab));
    }
  } else {
    (__cxx_global_cell_98758ea3e7ef83f477f7ff1f().value = Boolean(grab));
  }
}

// C/C++ source: source/build/src/sdlayer.cpp:1313
export function mouseLockToWindow(a) {
  if ((!Boolean(i32((i32(a) & 2))))) {
    mouseGrabInput(Boolean(a));
    (__cxx_global_cell_f2b488870f755876d24f149d().value = Boolean(__cxx_global_cell_98758ea3e7ef83f477f7ff1f().value));
  }
  let newstate = i32(((__cxx_global_cell_5a97be12fac9e104b96ea90d().value && (Boolean(u32((cRecordObject(cRecordPointer(__cxx_global_cell_5a97be12fac9e104b96ea90d().value, {"align": 8, "arrayAlign": 8, "fields": {"cb": {"offset": 6384, "pointer": true, "size": 8}, "cvars": {"offset": 2256, "pointer": true, "size": 8}, "draw": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"cols": {"native": "Int32Array", "offset": 56, "size": 4}, "editpal": {"native": "Int32Array", "offset": 36, "size": 4}, "editshade": {"native": "Int32Array", "offset": 32, "size": 4}, "errfmtlen": {"native": "Int32Array", "offset": 64, "size": 4}, "errorfmt": {"offset": 0, "pointer": true, "size": 8}, "head": {"native": "Uint16Array", "offset": 60, "size": 2}, "highlight": {"offset": 16, "pointer": true, "size": 8}, "mode": {"native": "Int32Array", "offset": 48, "size": 4}, "promptpal": {"native": "Int32Array", "offset": 28, "size": 4}, "promptshade": {"native": "Int32Array", "offset": 24, "size": 4}, "rows": {"native": "Int32Array", "offset": 52, "size": 4}, "scrolling": {"native": "Int8Array", "offset": 62, "size": 1}, "textpal": {"native": "Int32Array", "offset": 44, "size": 4}, "textshade": {"native": "Int32Array", "offset": 40, "size": 4}, "warnfmt": {"offset": 8, "pointer": true, "size": 8}, "warnfmtlen": {"native": "Int32Array", "offset": 68, "size": 4}}, "overlaps": false, "projection": true, "size": 72, "union": false}, "offset": 2160}, "editor": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"buf": {"offset": 0, "pointer": true, "size": 8}, "end": {"native": "Int16Array", "offset": 22, "size": 2}, "len": {"native": "Int16Array", "offset": 16, "size": 2}, "pos": {"native": "Int16Array", "offset": 18, "size": 2}, "start": {"native": "Int16Array", "offset": 20, "size": 2}, "tmp": {"offset": 8, "pointer": true, "size": 8}}, "overlaps": false, "projection": true, "size": 24, "union": false}, "offset": 64}, "execdepth": {"native": "Int32Array", "offset": 6372, "size": 4}, "flags": {"native": "Uint32Array", "offset": 2248, "size": 4}, "history": {"byteRecord": {"align": 8, "arrayAlign": 8, "fields": {"buf": {"dims": [256], "offset": 0, "pointerArray": true, "size": 2048}, "exec": {"native": "Int32Array", "offset": 2064, "size": 4}, "lines": {"native": "Int32Array", "offset": 2056, "size": 4}, "maxlines": {"native": "Int32Array", "offset": 2048, "size": 4}, "pos": {"native": "Int32Array", "offset": 2052, "size": 4}, "total": {"native": "Int32Array", "offset": 2060, "size": 4}}, "overlaps": false, "projection": true, "size": 2072, "union": false}, "offset": 88}, "keycode": {"native": "Int32Array", "offset": 6376, "size": 4}, "log": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"m_lineidx": {"native": "Uint32Array", "offset": 20, "size": 4}, "m_lines": {"offset": 0, "pointer": true, "size": 8}, "m_pending": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"m_head": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"_M_b": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"_M_p": {"offset": 0, "pointer": true, "size": 8}}, "overlaps": false, "projection": true, "size": 8, "union": false}, "offset": 0}}, "overlaps": false, "projection": true, "size": 8, "union": false}, "offset": 0}}, "overlaps": false, "projection": true, "size": 8, "union": false}, "offset": 8}, "maxerrors": {"native": "Int32Array", "offset": 24, "size": 4}, "mutex": {"native": "Int32Array", "offset": 16, "size": 4}}, "overlaps": false, "projection": true, "size": 32, "union": false}, "offset": 0}, "numcvars": {"native": "Int32Array", "offset": 2252, "size": 4}, "numsymbols": {"native": "Int32Array", "offset": 6368, "size": 4}, "symbols": {"offset": 2264, "pointer": true, "size": 8}, "symbptrs": {"dims": [512], "offset": 2272, "pointerArray": true, "size": 4096}, "text": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"buf": {"offset": 0, "pointer": true, "size": 8}, "fmt": {"offset": 8, "pointer": true, "size": 8}, "lines": {"native": "Int32Array", "offset": 20, "size": 4}, "maxlines": {"native": "Int32Array", "offset": 24, "size": 4}, "pos": {"native": "Int32Array", "offset": 16, "size": 4}, "useclipboard": {"native": "Int32Array", "offset": 28, "size": 4}}, "overlaps": false, "projection": true, "size": 32, "union": false}, "offset": 32}, "version": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"buf": {"offset": 0, "pointer": true, "size": 8}, "len": {"native": "Uint8Array", "offset": 8, "size": 1}, "pal": {"native": "Uint8Array", "offset": 10, "size": 1}, "shade": {"native": "Uint8Array", "offset": 9, "size": 1}}, "overlaps": false, "projection": true, "size": 16, "union": false}, "offset": 2232}}, "overlaps": false, "projection": true, "size": 6392, "union": false})).flags & u32(4)))) || Boolean(i32((i32(__cxx_global_cell_a784f64073c8e6317721f5a6().value) & 2))))) ? 1 : 0));
  SDL_ShowCursor(newstate);
}

// C/C++ source: source/build/src/sdlayer.cpp:1355
export function sortmodes(a_, b_) {
  let a = cRecordPointer(b_, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {});
  let b = cRecordPointer(a_, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {});
  let x;
  if (((x = i32((i32(cRecordObject(cRecordPointer(a, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {})).fs) - i32(cRecordObject(cRecordPointer(b, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {})).fs)))) != 0)) {
    return i32(x);
  }
  if (((x = i32((i32(cRecordObject(cRecordPointer(a, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {})).bpp) - i32(cRecordObject(cRecordPointer(b, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {})).bpp)))) != 0)) {
    return i32(x);
  }
  if (((x = i32((cRecordObject(cRecordPointer(a, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {})).xdim - cRecordObject(cRecordPointer(b, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {})).xdim))) != 0)) {
    return i32(x);
  }
  if (((x = i32((cRecordObject(cRecordPointer(a, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {})).ydim - cRecordObject(cRecordPointer(b, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {})).ydim))) != 0)) {
    return i32(x);
  }
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:1373
const __cxx_literal_e41d716de7a58f788c09 = Uint8Array.from([40, 0]);
const __cxx_literal_2f30f67661a73c702d4a = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_d6009c6444b66df24d02 = Uint8Array.from([68, 101, 116, 101, 99, 116, 105, 110, 103, 32, 118, 105, 100, 101, 111, 32, 109, 111, 100, 101, 115, 32, 102, 111, 114, 32, 100, 105, 115, 112, 108, 97, 121, 32, 37, 100, 32, 40, 37, 115, 41, 46, 46, 46, 0]);
const __cxx_literal_0b31369aec098629c767 = Uint8Array.from([78, 111, 32, 102, 117, 108, 108, 115, 99, 114, 101, 101, 110, 32, 109, 111, 100, 101, 115, 32, 97, 118, 97, 105, 108, 97, 98, 108, 101, 33, 10, 0]);
export function videoGetModes(display) {
  let dummy = null;
  const __cxx_lvalue_0 = cRef(() => dummy, __cxx_lvalue_1 => { dummy = __cxx_lvalue_1; });
  let i;
  let maxx = i32(0);
  let maxy = i32(0);
  let dispmode = cZeroAggregate({"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"driverdata": {"offset": 16, "pointer": true, "size": 8}, "format": {"native": "Uint32Array", "offset": 0, "size": 4}, "h": {"native": "Int32Array", "offset": 8, "size": 4}, "refresh_rate": {"native": "Int32Array", "offset": 12, "size": 4}, "w": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 24, "union": false}}, {});
  if (((display < 0) || (display >= __cxx_global_cell_9fad9f5c6a95d4e89a1de80a().value))) {
    (display = i32(((__cxx_global_cell_a69b3d47547d48eac82bcf95().value < SDL_GetNumVideoDisplays()) ? __cxx_global_cell_a69b3d47547d48eac82bcf95().value : 0)));
  }
  if ((Boolean(__cxx_private_cell_3c52322206130a3fcc904774().value) || Boolean(__cxx_global_cell_468c46341ac515257fedfe76().value))) {
    return;
  } else {
    let name = xstrdup__header_96c3f6dd42f5(videoGetDisplayName(display));
    let shortened = Bstrtoken(name, __cxx_literal_e41d716de7a58f788c09, __cxx_lvalue_0, 1);
    if ((!shortened)) {
      (shortened = name);
    }
    ((i32(2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(2), __cxx_literal_2f30f67661a73c702d4a, u32(1388), __cxx_literal_d6009c6444b66df24d02, display, shortened));
    do {
      xfree__header_8455ed0a4ad7(name);
      (name = null);
    } while (Boolean(0));
  }
  (__cxx_global_cell_959ecb0f89b58217d69a30a7().value = i32(0));
  for ((i = i32(0)); (i < SDL_GetNumDisplayModes(display)); ((__cxx_lvalue_2) => { const previous = __cxx_lvalue_2.value; const next = i32((previous + 1)); __cxx_lvalue_2.value = next; return previous; })(cRef(() => i, __cxx_lvalue_3 => { i = __cxx_lvalue_3; }))) {
    SDL_GetDisplayMode(display, i, dispmode);
    if (((!(((((dispmode.w < 10240) && (dispmode.h < 4320)) && (dispmode.w >= 640)) && (dispmode.h >= 480)) && (Math.fround((Math.fround(Math.fround(dispmode.w)) / Math.fround(Math.fround(dispmode.h)))) >= Math.fround(1.20000005)))) || (Boolean(__cxx_global_cell_bbb4a9ec7fb6f0c4ded01621().value) && (dispmode.refresh_rate > __cxx_global_cell_bbb4a9ec7fb6f0c4ded01621().value)))) {
      continue;
    }
    {
      let fullscreen;
      for ((fullscreen = i32(1)); (fullscreen >= 0); ((__cxx_lvalue_4) => { const previous = __cxx_lvalue_4.value; const next = i32((previous - 1)); __cxx_lvalue_4.value = next; return next; })(cRef(() => fullscreen, __cxx_lvalue_5 => { fullscreen = __cxx_lvalue_5; }))) {
        if ((__cxx_global_cell_959ecb0f89b58217d69a30a7().value < 256)) {
          let mn;
          for ((mn = i32(0)); (mn < __cxx_global_cell_959ecb0f89b58217d69a30a7().value); ((__cxx_lvalue_6) => { const previous = __cxx_lvalue_6.value; const next = i32((previous + 1)); __cxx_lvalue_6.value = next; return previous; })(cRef(() => mn, __cxx_lvalue_7 => { mn = __cxx_lvalue_7; }))) {
            if ((((((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), mn).value).xdim == dispmode.w) && ((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), mn).value).ydim == dispmode.h)) && (i32((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), mn).value).bpp) == 8)) && (i32((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), mn).value).fs) == fullscreen))) {
              break;
            }
          }
          if ((mn == __cxx_global_cell_959ecb0f89b58217d69a30a7().value)) {
            ((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), __cxx_global_cell_959ecb0f89b58217d69a30a7().value).value).xdim = i32(dispmode.w));
            ((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), __cxx_global_cell_959ecb0f89b58217d69a30a7().value).value).ydim = i32(dispmode.h));
            ((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), __cxx_global_cell_959ecb0f89b58217d69a30a7().value).value).bpp = (u32((u32(8) & 255)) & 255));
            ((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), __cxx_global_cell_959ecb0f89b58217d69a30a7().value).value).fs = (u32((u32(fullscreen) & 255)) & 255));
            ((__cxx_lvalue_8) => { const previous = __cxx_lvalue_8.value; const next = i32((previous + 1)); __cxx_lvalue_8.value = next; return previous; })(__cxx_global_cell_959ecb0f89b58217d69a30a7());
          }
        }
      }
    }
    ;
    if (((dispmode.w > maxx) || (dispmode.h > maxy))) {
      (maxx = i32(dispmode.w));
      (maxy = i32(dispmode.h));
    }
  }
  if (((maxx == 0) && (maxy == 0))) {
    initprintf(__cxx_literal_0b31369aec098629c767);
    (maxx = i32(10240));
    (maxy = i32(4320));
  }
  ;
  SDL_GetDisplayMode(display, 0, dispmode);
  for ((i = i32(0)); Boolean((cPointerElementRef(g_defaultVideoModes__header_global_a19ca09ee2b13510, i).value).x); ((__cxx_lvalue_9) => { const previous = __cxx_lvalue_9.value; const next = i32((previous + 1)); __cxx_lvalue_9.value = next; return previous; })(cRef(() => i, __cxx_lvalue_10 => { i = __cxx_lvalue_10; }))) {
    let mode = (cPointerElementRef(g_defaultVideoModes__header_global_a19ca09ee2b13510, i).value);
    if ((((mode.x > dispmode.w) || (mode.y > dispmode.h)) || (!(((((mode.x < 10240) && (mode.y < 4320)) && (mode.x >= 640)) && (mode.y >= 480)) && (Math.fround((Math.fround(Math.fround(mode.x)) / Math.fround(Math.fround(mode.y)))) >= Math.fround(1.20000005)))))) {
      continue;
    }
    {
      let fullscreen;
      for ((fullscreen = i32(0)); (fullscreen >= 0); ((__cxx_lvalue_11) => { const previous = __cxx_lvalue_11.value; const next = i32((previous - 1)); __cxx_lvalue_11.value = next; return next; })(cRef(() => fullscreen, __cxx_lvalue_12 => { fullscreen = __cxx_lvalue_12; }))) {
        if ((__cxx_global_cell_959ecb0f89b58217d69a30a7().value < 256)) {
          let mn;
          for ((mn = i32(0)); (mn < __cxx_global_cell_959ecb0f89b58217d69a30a7().value); ((__cxx_lvalue_13) => { const previous = __cxx_lvalue_13.value; const next = i32((previous + 1)); __cxx_lvalue_13.value = next; return previous; })(cRef(() => mn, __cxx_lvalue_14 => { mn = __cxx_lvalue_14; }))) {
            if ((((((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), mn).value).xdim == mode.x) && ((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), mn).value).ydim == mode.y)) && (i32((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), mn).value).bpp) == 8)) && (i32((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), mn).value).fs) == fullscreen))) {
              break;
            }
          }
          if ((mn == __cxx_global_cell_959ecb0f89b58217d69a30a7().value)) {
            ((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), __cxx_global_cell_959ecb0f89b58217d69a30a7().value).value).xdim = i32(mode.x));
            ((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), __cxx_global_cell_959ecb0f89b58217d69a30a7().value).value).ydim = i32(mode.y));
            ((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), __cxx_global_cell_959ecb0f89b58217d69a30a7().value).value).bpp = (u32((u32(8) & 255)) & 255));
            ((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), __cxx_global_cell_959ecb0f89b58217d69a30a7().value).value).fs = (u32((u32(fullscreen) & 255)) & 255));
            ((__cxx_lvalue_15) => { const previous = __cxx_lvalue_15.value; const next = i32((previous + 1)); __cxx_lvalue_15.value = next; return previous; })(__cxx_global_cell_959ecb0f89b58217d69a30a7());
          }
        }
      }
    }
    ;
  }
  qsort(validmode, u64(__cxx_global_cell_959ecb0f89b58217d69a30a7().value), 16, sortmodes);
  (__cxx_private_cell_3c52322206130a3fcc904774().value = (u32((u32(1) & 255)) & 255));
}

// C/C++ source: source/build/src/sdlayer.cpp:1450
export function videoCheckMode(x, y, c, fs, forced) {
  let i;
  let nearest = i32((-1));
  let dx;
  let dy;
  let odx = i32(9999);
  let ody = i32(9999);
  videoGetModes((-1));
  if ((c > 8)) {
    return i32((-1));
  }
  ((cDeref(x, Int32Array).value) = i32(clamp__header_3b54a66910be(i32(((cDeref(x, Int32Array).value) & (~1))), 320, 10240)));
  ((cDeref(y, Int32Array).value) = i32(clamp__header_3b54a66910be(i32(((cDeref(y, Int32Array).value) & (~1))), 200, 4320)));
  for ((i = i32(0)); (i < __cxx_global_cell_959ecb0f89b58217d69a30a7().value); ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = i32((previous + 1)); __cxx_lvalue_0.value = next; return previous; })(cRef(() => i, __cxx_lvalue_1 => { i = __cxx_lvalue_1; }))) {
    if (((i32((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), i).value).bpp) != c) || (i32((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), i).value).fs) != fs))) {
      continue;
    }
    (dx = i32(klabs__header_915012986000(i32(((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), i).value).xdim - (cDeref(x, Int32Array).value))))));
    (dy = i32(klabs__header_915012986000(i32(((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), i).value).ydim - (cDeref(y, Int32Array).value))))));
    if ((!Boolean(i32((dx | dy))))) {
      (nearest = i32(i));
      break;
    }
    if (((dx <= odx) && (dy <= ody))) {
      (nearest = i32(i));
      (odx = i32(dx));
      (ody = i32(dy));
    }
  }
  if ((((!Boolean(forced)) && (i32((fs & 1)) == 0)) && ((nearest < 0) || (((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), nearest).value).xdim != (cDeref(x, Int32Array).value)) || ((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), nearest).value).ydim != (cDeref(y, Int32Array).value)))))) {
    return i32(2147483647n);
  }
  if ((nearest < 0)) {
    return i32((-1));
  }
  ((cDeref(x, Int32Array).value) = i32((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), nearest).value).xdim));
  ((cDeref(y, Int32Array).value) = i32((cPointerElementRef(cRecordPointer(validmode, {"align": 4, "arrayAlign": 1, "fields": {"bpp": {"native": "Uint8Array", "offset": 8, "size": 1}, "extra": {"native": "Int32Array", "offset": 12, "size": 4}, "filler": {"length": 2, "native": "Uint8Array", "offset": 10, "size": 2}, "fs": {"native": "Uint8Array", "offset": 9, "size": 1}, "xdim": {"native": "Int32Array", "offset": 0, "size": 4}, "ydim": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), nearest).value).ydim));
  return i32(nearest);
}

// C/C++ source: source/build/src/sdlayer.cpp:1504
export function videoGetDisplayName(display) {
  return SDL_GetDisplayName(display);
}

// C/C++ source: source/build/src/sdlayer.cpp:1514
export function destroy_window_resources() {
  if (__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value) {
    SDL_DestroyWindow(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value);
  }
  (__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value = null);
}

// C/C++ source: source/build/src/sdlayer.cpp:1571
export function engineBeginImGuiInput() {
  keyFlushChars();
  keyFlushScans();
  SDL_StartTextInput();
}

// C/C++ source: source/build/src/sdlayer.cpp:1627
export function setvideomode_sdlcommon(x, y, c, fs, regrab) {
  if (((((((__cxx_global_cell_a69b3d47547d48eac82bcf95().value == __cxx_global_cell_1593acb7552d6b6c91fb2a4b().value) && (fs == __cxx_global_cell_b58ae57ccd52d0f91d0874d6().value)) && ((cDeref(x, Int32Array).value) == __cxx_global_cell_56bd65d018548900199db93f().value)) && ((cDeref(y, Int32Array).value) == __cxx_global_cell_18fd7bea782d2fdc86805764().value)) && (c == __cxx_global_cell_b3926346e92cac557f00175c().value)) && (!Boolean(__cxx_global_cell_be076cccfa4a217ba3cad38e().value)))) {
    return i32(0);
  }
  if ((videoCheckMode(x, y, c, fs, 0) < 0)) {
    return i32((-1));
  }
  startwin_close();
  if (__cxx_global_cell_98758ea3e7ef83f477f7ff1f().value) {
    ((cDeref(regrab, Int32Array).value) = i32(1));
    mouseGrabInput(Boolean(0));
  }
  while (Boolean(__cxx_global_cell_82b1d07c07b2d44b437f8e68().value)) {
    videoEndDrawing();
  }
  {
    softsurface_destroy();
  }
  ((cDeref(cPointerOffset(__cxx_private_cell_b7667aed095ebace4c73b0ae().value, 0, Float32Array.BYTES_PER_ELEMENT), Float32Array).value) = Math.fround(((cDeref(cPointerOffset(__cxx_private_cell_b7667aed095ebace4c73b0ae().value, 1, Float32Array.BYTES_PER_ELEMENT), Float32Array).value) = Math.fround(Math.fround(0)))));
  return i32(1);
}

// C/C++ source: source/build/src/sdlayer.cpp:1675
const __cxx_literal_59880ec0c59e70c60c6b = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_b30cba01f151b7d172fe = Uint8Array.from([85, 110, 97, 98, 108, 101, 32, 116, 111, 32, 113, 117, 101, 114, 121, 32, 100, 101, 115, 107, 116, 111, 112, 32, 100, 105, 115, 112, 108, 97, 121, 32, 109, 111, 100, 101, 58, 32, 37, 115, 46, 0]);
const __cxx_literal_b4489acba69576cef72b = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_38752f05808f90f72fd6 = Uint8Array.from([85, 110, 97, 98, 108, 101, 32, 116, 111, 32, 102, 105, 110, 100, 32, 97, 32, 102, 117, 108, 108, 115, 99, 114, 101, 101, 110, 32, 118, 105, 100, 101, 111, 32, 109, 111, 100, 101, 32, 115, 117, 105, 116, 97, 98, 108, 101, 32, 102, 111, 114, 32, 111, 114, 32, 115, 105, 109, 105, 108, 97, 114, 32, 116, 111, 32, 37, 100, 120, 37, 100, 32, 97, 116, 32, 37, 100, 72, 122, 58, 32, 37, 115, 46, 0]);
const __cxx_literal_0d2ebdaf825dbf914b1d = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_353b69e127f30321ca39 = Uint8Array.from([85, 110, 97, 98, 108, 101, 32, 116, 111, 32, 115, 101, 116, 32, 118, 105, 100, 101, 111, 32, 109, 111, 100, 101, 58, 32, 37, 115, 46, 0]);
let __static_setvideomode_sdlcommonpost_lastrefreshfreq = 0;
const __cxx_literal_797f45375b30255e8adf = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_fea2e0512ba611cd008d = Uint8Array.from([82, 101, 102, 114, 101, 115, 104, 32, 114, 97, 116, 101, 58, 32, 37, 46, 50, 102, 72, 122, 46, 0]);
const __cxx_literal_bf9b0afe7a56b576273d = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_912e067cd68c74a6183f = Uint8Array.from([85, 110, 97, 98, 108, 101, 32, 116, 111, 32, 115, 101, 116, 32, 119, 105, 110, 100, 111, 119, 32, 102, 117, 108, 108, 115, 99, 114, 101, 101, 110, 58, 32, 37, 115, 46, 0]);
const __cxx_literal_9823c8a5b83b890844bb = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_238ce1566e1f95c606e0 = Uint8Array.from([85, 110, 97, 98, 108, 101, 32, 116, 111, 32, 115, 101, 116, 32, 119, 105, 110, 100, 111, 119, 101, 100, 32, 109, 111, 100, 101, 58, 32, 37, 115, 46, 0]);
export function setvideomode_sdlcommonpost(x, y, c, fs, regrab) {
  wm_setapptitle(apptitle);
  (__cxx_global_cell_56bd65d018548900199db93f().value = i32(x));
  (__cxx_global_cell_18fd7bea782d2fdc86805764().value = i32(y));
  (__cxx_global_cell_b3926346e92cac557f00175c().value = i32(c));
  (__cxx_global_cell_b58ae57ccd52d0f91d0874d6().value = i32(fs));
  (__cxx_global_cell_e7587e075f0e1bcf83dd9001().value = i32(((c > 8) ? 2 : 1)));
  (__cxx_global_cell_f0c9c3446e396d6353338d7e().value = i64(0));
  (__cxx_global_cell_82b1d07c07b2d44b437f8e68().value = i32(0));
  (__cxx_global_cell_1fc8813e2419d4023365727f().value = (u32((u32(1) & 255)) & 255));
  (__cxx_global_cell_be076cccfa4a217ba3cad38e().value = (u32((u32(0) & 255)) & 255));
  if ((!Boolean(__cxx_global_cell_a8e62b4a4ba82cd2a9215fe2().value))) {
    if (Boolean(1)) {
      if ((SDL_GetWindowGammaRamp(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value, (cPointerElementRef(__cxx_private_cell_23e29cf0928ef78b6f37ee25().value, 0).value), (cPointerElementRef(__cxx_private_cell_23e29cf0928ef78b6f37ee25().value, 1).value), (cPointerElementRef(__cxx_private_cell_23e29cf0928ef78b6f37ee25().value, 2).value)) == 0)) {
        (__cxx_global_cell_a8e62b4a4ba82cd2a9215fe2().value = i32(1));
      }
      if ((Boolean(__cxx_global_cell_a8e62b4a4ba82cd2a9215fe2().value) && (videoSetGamma() < 0))) {
        (__cxx_global_cell_a8e62b4a4ba82cd2a9215fe2().value = i32(0));
      }
    } else {
      (__cxx_global_cell_a8e62b4a4ba82cd2a9215fe2().value = i32(1));
    }
  }
  let displayindex = i32(SDL_GetWindowDisplayIndex(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value));
  let newdisplayindex = i32(((__cxx_global_cell_a69b3d47547d48eac82bcf95().value < SDL_GetNumVideoDisplays()) ? __cxx_global_cell_a69b3d47547d48eac82bcf95().value : displayindex));
  let desktopmode = cZeroAggregate({"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"driverdata": {"offset": 16, "pointer": true, "size": 8}, "format": {"native": "Uint32Array", "offset": 0, "size": 4}, "h": {"native": "Int32Array", "offset": 8, "size": 4}, "refresh_rate": {"native": "Int32Array", "offset": 12, "size": 4}, "w": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 24, "union": false}}, {});
  if (Boolean(SDL_GetDesktopDisplayMode(newdisplayindex, desktopmode))) {
    ((i32(-2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-2), __cxx_literal_59880ec0c59e70c60c6b, u32(1723), __cxx_literal_b30cba01f151b7d172fe, SDL_GetError()));
    return i32((-1));
  }
  if ((((((displayindex != newdisplayindex) || (i32((__cxx_global_cell_b9268bcd54dec167c4a7cf60().value.x + x)) < 0)) || (i32((__cxx_global_cell_b9268bcd54dec167c4a7cf60().value.y + y)) < 0)) || (__cxx_global_cell_b9268bcd54dec167c4a7cf60().value.x > desktopmode.w)) || (__cxx_global_cell_b9268bcd54dec167c4a7cf60().value.y > desktopmode.h))) {
    (__cxx_global_cell_e262794d9997adc8dcfb5b2d().value = Boolean(false));
  }
  (__cxx_global_cell_84c518e352f66f31d8eaf74c().value = desktopmode.refresh_rate);
  let matchedResolution = i32(((desktopmode.w == x) && (desktopmode.h == y)));
  let borderless = i32((((__cxx_global_cell_67da6fc124c3ab1d5da4a606().value == 1) || ((__cxx_global_cell_67da6fc124c3ab1d5da4a606().value == 2) && Boolean(matchedResolution))) ? i32(16) : 0));
  if (Boolean(fs)) {
    let dispmode = cInitByteRecord({"align": 8, "arrayAlign": 1, "fields": {"driverdata": {"offset": 16, "pointer": true, "size": 8}, "format": {"native": "Uint32Array", "offset": 0, "size": 4}, "h": {"native": "Int32Array", "offset": 8, "size": 4}, "refresh_rate": {"native": "Int32Array", "offset": 12, "size": 4}, "w": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 24, "union": false}, {"format": u32(0), "w": x, "h": y, "refresh_rate": __cxx_global_cell_bbb4a9ec7fb6f0c4ded01621().value, "driverdata": null}, null, {});
    let newmode = cZeroAggregate({"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"driverdata": {"offset": 16, "pointer": true, "size": 8}, "format": {"native": "Uint32Array", "offset": 0, "size": 4}, "h": {"native": "Int32Array", "offset": 8, "size": 4}, "refresh_rate": {"native": "Int32Array", "offset": 12, "size": 4}, "w": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 24, "union": false}}, {});
    if (cPointerCompare(SDL_GetClosestDisplayMode(newdisplayindex, dispmode, newmode), null, "==")) {
      ((i32(-2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-2), __cxx_literal_b4489acba69576cef72b, u32(1746), __cxx_literal_38752f05808f90f72fd6, x, y, __cxx_global_cell_bbb4a9ec7fb6f0c4ded01621().value, SDL_GetError()));
      return i32((-1));
    } else {
      if (Boolean(SDL_SetWindowDisplayMode(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value, newmode))) {
        ((i32(-2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-2), __cxx_literal_0d2ebdaf825dbf914b1d, u32(1753), __cxx_literal_353b69e127f30321ca39, SDL_GetError()));
        return i32((-1));
      } else {
        (__cxx_global_cell_84c518e352f66f31d8eaf74c().value = newmode.refresh_rate);
      }
    }
  }

  if ((__cxx_global_cell_84c518e352f66f31d8eaf74c().value != __static_setvideomode_sdlcommonpost_lastrefreshfreq)) {
    ((i32(2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(2), __cxx_literal_797f45375b30255e8adf, u32(1765), __cxx_literal_fea2e0512ba611cd008d, __cxx_global_cell_84c518e352f66f31d8eaf74c().value));
    (__static_setvideomode_sdlcommonpost_lastrefreshfreq = __cxx_global_cell_84c518e352f66f31d8eaf74c().value);
  }
  SDL_SetWindowSize(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value, x, y);
  if (Boolean(fs)) {
    if (Boolean(SDL_SetWindowFullscreen(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value, u32(1)))) {
      ((i32(-2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-2), __cxx_literal_bf9b0afe7a56b576273d, u32(1775), __cxx_literal_912e067cd68c74a6183f, SDL_GetError()));
      return i32((-1));
    } else {
      SDL_SetWindowPosition(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value, i32(u32((536805376 | u32(newdisplayindex)))), i32(u32((536805376 | u32(newdisplayindex)))));
    }
  } else {
    if (Boolean(SDL_SetWindowFullscreen(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value, u32(0)))) {
      ((i32(-2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-2), __cxx_literal_9823c8a5b83b890844bb, u32(1784), __cxx_literal_238ce1566e1f95c606e0, SDL_GetError()));
      return i32((-1));
    } else {
      SDL_SetWindowBordered(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value, (Boolean(borderless) ? 0 : 1));
      SDL_SetWindowPosition(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value, (__cxx_global_cell_e262794d9997adc8dcfb5b2d().value ? __cxx_global_cell_b9268bcd54dec167c4a7cf60().value.x : i32(u32((805240832 | u32(newdisplayindex))))), (__cxx_global_cell_e262794d9997adc8dcfb5b2d().value ? __cxx_global_cell_b9268bcd54dec167c4a7cf60().value.y : i32(u32((805240832 | u32(newdisplayindex))))));
    }
  }
  SDL_FlushEvent(u32(512));
  videoFadePalette((u32(__cxx_global_cell_226fe25bac1ac7d5f7db4e7a().value.r) & 255), (u32(__cxx_global_cell_226fe25bac1ac7d5f7db4e7a().value.g) & 255), (u32(__cxx_global_cell_226fe25bac1ac7d5f7db4e7a().value.b) & 255), (u32(__cxx_global_cell_fba044f5949b228db52cb0a4().value) & 255));
  if (Boolean(regrab)) {
    mouseGrabInput(__cxx_global_cell_f2b488870f755876d24f149d().value);
  }
  (__cxx_global_cell_1593acb7552d6b6c91fb2a4b().value = i32(newdisplayindex));
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:1811
const __cxx_literal_cbef817a684c6119f614 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_725f71f40613e0cb4221 = Uint8Array.from([83, 101, 116, 116, 105, 110, 103, 32, 118, 105, 100, 101, 111, 32, 109, 111, 100, 101, 32, 37, 100, 120, 37, 100, 32, 40, 37, 100, 45, 98, 112, 112, 32, 37, 115, 41, 46, 0]);
const __cxx_literal_c78070ea494d1a2a965e = Uint8Array.from([102, 117, 108, 108, 115, 99, 114, 101, 101, 110, 0]);
const __cxx_literal_130ec6f1fdfa5cf90e3c = Uint8Array.from([119, 105, 110, 100, 111, 119, 101, 100, 0]);
const __cxx_literal_6163806d1168baa4c2ee = Uint8Array.from([0]);
const __cxx_literal_c93437ef0e925bd56bdd = Uint8Array.from([85, 110, 97, 98, 108, 101, 32, 116, 111, 32, 115, 101, 116, 32, 118, 105, 100, 101, 111, 32, 109, 111, 100, 101, 58, 32, 83, 68, 76, 95, 67, 114, 101, 97, 116, 101, 87, 105, 110, 100, 111, 119, 32, 102, 97, 105, 108, 101, 100, 58, 32, 37, 115, 10, 0]);
const __cxx_literal_46d3b7f13f5f04bd464e = Uint8Array.from([85, 110, 97, 98, 108, 101, 32, 116, 111, 32, 115, 101, 116, 32, 118, 105, 100, 101, 111, 32, 109, 111, 100, 101, 58, 32, 83, 68, 76, 95, 71, 101, 116, 87, 105, 110, 100, 111, 119, 83, 117, 114, 102, 97, 99, 101, 32, 102, 97, 105, 108, 101, 100, 58, 32, 37, 115, 10, 0]);
export function videoSetMode(x, y, c, fs) {
  const __cxx_lvalue_0 = cRef(() => x, __cxx_lvalue_4 => { x = i32(__cxx_lvalue_4); });
  const __cxx_lvalue_1 = cRef(() => y, __cxx_lvalue_5 => { y = i32(__cxx_lvalue_5); });
  let regrab = i32(0);
  const __cxx_lvalue_2 = cRef(() => regrab, __cxx_lvalue_3 => { regrab = i32(__cxx_lvalue_3); });
  let ret;
  (ret = i32(setvideomode_sdlcommon(__cxx_lvalue_0, __cxx_lvalue_1, c, fs, __cxx_lvalue_2)));
  if ((ret != 1)) {
    if ((ret == 0)) {
      if (Boolean(setvideomode_sdlcommonpost(x, y, c, fs, regrab))) {
        return i32((-1));
      }
    }
    return i32(ret);
  }
  ((i32(2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(2), __cxx_literal_cbef817a684c6119f614, u32(1827), __cxx_literal_725f71f40613e0cb4221, x, y, c, (Boolean(i32((fs & 1))) ? __cxx_literal_c78070ea494d1a2a965e : __cxx_literal_130ec6f1fdfa5cf90e3c)));
  if (__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value) {
    return i32(setvideomode_sdlcommonpost(x, y, c, fs, regrab));
  }
  let display = i32(((__cxx_global_cell_a69b3d47547d48eac82bcf95().value < SDL_GetNumVideoDisplays()) ? __cxx_global_cell_a69b3d47547d48eac82bcf95().value : 0));
  let desktopmode = cZeroAggregate({"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"driverdata": {"offset": 16, "pointer": true, "size": 8}, "format": {"native": "Uint32Array", "offset": 0, "size": 4}, "h": {"native": "Int32Array", "offset": 8, "size": 4}, "refresh_rate": {"native": "Int32Array", "offset": 12, "size": 4}, "w": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 24, "union": false}}, {});
  SDL_GetDesktopDisplayMode(display, desktopmode);
  let matchedResolution = i32(((desktopmode.w == x) && (desktopmode.h == y)));
  let borderless = i32((((__cxx_global_cell_67da6fc124c3ab1d5da4a606().value == 1) || ((__cxx_global_cell_67da6fc124c3ab1d5da4a606().value == 2) && Boolean(matchedResolution))) ? i32(16) : 0));
  {
    (__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value = SDL_CreateWindow(__cxx_literal_6163806d1168baa4c2ee, (__cxx_global_cell_e262794d9997adc8dcfb5b2d().value ? __cxx_global_cell_b9268bcd54dec167c4a7cf60().value.x : i32(u32((805240832 | u32(display))))), (__cxx_global_cell_e262794d9997adc8dcfb5b2d().value ? __cxx_global_cell_b9268bcd54dec167c4a7cf60().value.y : i32(u32((805240832 | u32(display))))), x, y, u32(i32((i32(32) | borderless)))));
    if ((!__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value)) {
      initprintf(__cxx_literal_c93437ef0e925bd56bdd, SDL_GetError());
      destroy_window_resources();
      return i32((-1));
    }
    ;
    (__cxx_private_cell_36c1ac07e31aed8d3265cb02().value = SDL_GetWindowSurface(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value));
    if ((!__cxx_private_cell_36c1ac07e31aed8d3265cb02().value)) {
      initprintf(__cxx_literal_46d3b7f13f5f04bd464e, SDL_GetError());
      destroy_window_resources();
      return i32((-1));
    }
    ;
  }
  setvideomode_sdlcommonpost(x, y, c, fs, regrab);
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:1942
export function videoResetMode() {
  (__cxx_global_cell_be076cccfa4a217ba3cad38e().value = (u32((u32(1) & 255)) & 255));
  (__cxx_private_cell_3c52322206130a3fcc904774().value = (u32((u32(0) & 255)) & 255));
}

// C/C++ source: source/build/src/sdlayer.cpp:1957
let __static_videoBeginDrawing_backupFrameplace = i64(0);
export function videoBeginDrawing() {
  if ((__cxx_global_cell_b3926346e92cac557f00175c().value > 8)) {
    if (Boolean(__cxx_global_cell_93d7c17084d3a8832fd9f6c6().value)) {
      return;
    }
    (__cxx_global_cell_f0c9c3446e396d6353338d7e().value = i64(0));
    (__cxx_global_cell_56606cfee73eb8d6c7d57541().value = i32(0));
    (__cxx_global_cell_1fc8813e2419d4023365727f().value = (u32((u32(0) & 255)) & 255));
    return;
  }
  if ((((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = i32((previous + 1)); __cxx_lvalue_0.value = next; return previous; })(__cxx_global_cell_82b1d07c07b2d44b437f8e68()) > 0)) {
    return;
  }

  if (Boolean(__cxx_global_cell_9541123d8c6d2c52896ac26a().value)) {
    if (Boolean(__cxx_global_cell_93d7c17084d3a8832fd9f6c6().value)) {
      if ((!Boolean(__static_videoBeginDrawing_backupFrameplace))) {
        (__static_videoBeginDrawing_backupFrameplace = i64(__cxx_global_cell_f0c9c3446e396d6353338d7e().value));
      } else {
        if (((__cxx_global_cell_f0c9c3446e396d6353338d7e().value != i64(cSourceAddresses.encode(__cxx_global_cell_96cc27380f17556df4ccc300().value))) && (__cxx_global_cell_f0c9c3446e396d6353338d7e().value != __static_videoBeginDrawing_backupFrameplace))) {
          return;
        }
      }
    }
    (__cxx_global_cell_f0c9c3446e396d6353338d7e().value = i64(cSourceAddresses.encode(__cxx_global_cell_96cc27380f17556df4ccc300().value)));
    if (Boolean(__cxx_global_cell_93d7c17084d3a8832fd9f6c6().value)) {
      return;
    }
  } else {
    if (Boolean(__cxx_global_cell_93d7c17084d3a8832fd9f6c6().value)) {
      if (Boolean(__static_videoBeginDrawing_backupFrameplace)) {
        (__cxx_global_cell_f0c9c3446e396d6353338d7e().value = i64(__static_videoBeginDrawing_backupFrameplace));
        (__static_videoBeginDrawing_backupFrameplace = i64(0));
      }
      return;
    } else {
      (__cxx_global_cell_f0c9c3446e396d6353338d7e().value = i64(cSourceAddresses.encode(softsurface_getBuffer())));
    }
  }
  if (Boolean(__cxx_global_cell_1fc8813e2419d4023365727f().value)) {
    (__cxx_global_cell_56606cfee73eb8d6c7d57541().value = i32(__cxx_global_cell_22f848239c12c0d9f2b6f9e3().value));
    calc_ylookup(__cxx_global_cell_56606cfee73eb8d6c7d57541().value, __cxx_global_cell_ce636929c03d679219ea2982().value);
    (__cxx_global_cell_1fc8813e2419d4023365727f().value = (u32((u32(0) & 255)) & 255));
  }
}

// C/C++ source: source/build/src/sdlayer.cpp:2029
export function videoEndDrawing() {
  if ((__cxx_global_cell_b3926346e92cac557f00175c().value > 8)) {
    if ((!Boolean(__cxx_global_cell_93d7c17084d3a8832fd9f6c6().value))) {
      (__cxx_global_cell_f0c9c3446e396d6353338d7e().value = i64(0));
    }
    return;
  }
  if ((!Boolean(__cxx_global_cell_f0c9c3446e396d6353338d7e().value))) {
    return;
  }
  if ((__cxx_global_cell_82b1d07c07b2d44b437f8e68().value > 1)) {
    ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = i32((previous - 1)); __cxx_lvalue_0.value = next; return previous; })(__cxx_global_cell_82b1d07c07b2d44b437f8e68());
    return;
  }
  if ((!Boolean(__cxx_global_cell_93d7c17084d3a8832fd9f6c6().value))) {
    (__cxx_global_cell_f0c9c3446e396d6353338d7e().value = i64(0));
  }
  if ((__cxx_global_cell_82b1d07c07b2d44b437f8e68().value == 0)) {
    return;
  }
  (__cxx_global_cell_82b1d07c07b2d44b437f8e68().value = i32(0));
}

// C/C++ source: source/build/src/sdlayer.cpp:2051
const __cxx_literal_f57b900bd06879a1a92b = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 115, 100, 108, 97, 121, 101, 114, 46, 99, 112, 112, 0]);
const __cxx_literal_f851fc6835f13fe44cb7 = Uint8Array.from([70, 114, 97, 109, 101, 32, 119, 97, 115, 32, 115, 116, 105, 108, 108, 32, 108, 111, 99, 107, 101, 100, 32, 97, 116, 32, 97, 32, 100, 101, 112, 116, 104, 32, 111, 102, 32, 37, 100, 32, 119, 104, 101, 110, 32, 118, 105, 100, 101, 111, 83, 104, 111, 119, 70, 114, 97, 109, 101, 40, 41, 32, 119, 97, 115, 32, 99, 97, 108, 108, 101, 100, 33, 0]);
export function videoShowFrame(w) {
  (w = i32(w));
  if ((Boolean(__cxx_private_cell_6767ac62baba5bd380c8777b().value.x) || Boolean(__cxx_private_cell_113e1d18026c11b638a523cd().value))) {
    return;
  }
  if (Boolean(__cxx_global_cell_93d7c17084d3a8832fd9f6c6().value)) {
    return;
  }
  if (Boolean(__cxx_global_cell_82b1d07c07b2d44b437f8e68().value)) {
    ((i32(-1) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-1), __cxx_literal_f57b900bd06879a1a92b, u32(2181), __cxx_literal_f851fc6835f13fe44cb7, __cxx_global_cell_82b1d07c07b2d44b437f8e68().value));
    while (Boolean(__cxx_global_cell_82b1d07c07b2d44b437f8e68().value)) {
      videoEndDrawing();
    }
  }
  if ((u32((cRecordObject(cRecordPointer(__cxx_private_cell_36c1ac07e31aed8d3265cb02().value, {"align": 8, "arrayAlign": 1, "fields": {"clip_rect": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"h": {"native": "Int32Array", "offset": 12, "size": 4}, "w": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 64}, "flags": {"native": "Uint32Array", "offset": 0, "size": 4}, "format": {"offset": 8, "pointer": true, "size": 8}, "h": {"native": "Int32Array", "offset": 20, "size": 4}, "list_blitmap": {"offset": 56, "pointer": true, "size": 8}, "locked": {"native": "Int32Array", "offset": 48, "size": 4}, "map": {"offset": 80, "pointer": true, "size": 8}, "pitch": {"native": "Int32Array", "offset": 24, "size": 4}, "pixels": {"offset": 32, "pointer": true, "size": 8}, "refcount": {"native": "Int32Array", "offset": 88, "size": 4}, "userdata": {"offset": 40, "pointer": true, "size": 8}, "w": {"native": "Int32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 96, "union": false}, {})).flags & u32(2))) != u32(0))) {
    SDL_LockSurface(__cxx_private_cell_36c1ac07e31aed8d3265cb02().value);
  }
  softsurface_blitBuffer(cTypedPointer(cRecordObject(cRecordPointer(__cxx_private_cell_36c1ac07e31aed8d3265cb02().value, {"align": 8, "arrayAlign": 1, "fields": {"clip_rect": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"h": {"native": "Int32Array", "offset": 12, "size": 4}, "w": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 64}, "flags": {"native": "Uint32Array", "offset": 0, "size": 4}, "format": {"offset": 8, "pointer": true, "size": 8}, "h": {"native": "Int32Array", "offset": 20, "size": 4}, "list_blitmap": {"offset": 56, "pointer": true, "size": 8}, "locked": {"native": "Int32Array", "offset": 48, "size": 4}, "map": {"offset": 80, "pointer": true, "size": 8}, "pitch": {"native": "Int32Array", "offset": 24, "size": 4}, "pixels": {"offset": 32, "pointer": true, "size": 8}, "refcount": {"native": "Int32Array", "offset": 88, "size": 4}, "userdata": {"offset": 40, "pointer": true, "size": 8}, "w": {"native": "Int32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 96, "union": false}, {})).pixels, Uint32Array), u32(cRecordObject(cRecordPointer(cRecordObject(cRecordPointer(__cxx_private_cell_36c1ac07e31aed8d3265cb02().value, {"align": 8, "arrayAlign": 1, "fields": {"clip_rect": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"h": {"native": "Int32Array", "offset": 12, "size": 4}, "w": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 64}, "flags": {"native": "Uint32Array", "offset": 0, "size": 4}, "format": {"offset": 8, "pointer": true, "size": 8}, "h": {"native": "Int32Array", "offset": 20, "size": 4}, "list_blitmap": {"offset": 56, "pointer": true, "size": 8}, "locked": {"native": "Int32Array", "offset": 48, "size": 4}, "map": {"offset": 80, "pointer": true, "size": 8}, "pitch": {"native": "Int32Array", "offset": 24, "size": 4}, "pixels": {"offset": 32, "pointer": true, "size": 8}, "refcount": {"native": "Int32Array", "offset": 88, "size": 4}, "userdata": {"offset": 40, "pointer": true, "size": 8}, "w": {"native": "Int32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 96, "union": false}, {})).format, {"align": 8, "arrayAlign": 1, "fields": {"Aloss": {"native": "Uint8Array", "offset": 39, "size": 1}, "Amask": {"native": "Uint32Array", "offset": 32, "size": 4}, "Ashift": {"native": "Uint8Array", "offset": 43, "size": 1}, "BitsPerPixel": {"native": "Uint8Array", "offset": 16, "size": 1}, "Bloss": {"native": "Uint8Array", "offset": 38, "size": 1}, "Bmask": {"native": "Uint32Array", "offset": 28, "size": 4}, "Bshift": {"native": "Uint8Array", "offset": 42, "size": 1}, "BytesPerPixel": {"native": "Uint8Array", "offset": 17, "size": 1}, "Gloss": {"native": "Uint8Array", "offset": 37, "size": 1}, "Gmask": {"native": "Uint32Array", "offset": 24, "size": 4}, "Gshift": {"native": "Uint8Array", "offset": 41, "size": 1}, "Rloss": {"native": "Uint8Array", "offset": 36, "size": 1}, "Rmask": {"native": "Uint32Array", "offset": 20, "size": 4}, "Rshift": {"native": "Uint8Array", "offset": 40, "size": 1}, "format": {"native": "Uint32Array", "offset": 0, "size": 4}, "next": {"offset": 48, "pointer": true, "size": 8}, "padding": {"length": 2, "native": "Uint8Array", "offset": 18, "size": 2}, "palette": {"offset": 8, "pointer": true, "size": 8}, "refcount": {"native": "Int32Array", "offset": 44, "size": 4}}, "overlaps": false, "size": 56, "union": false}, {})).BitsPerPixel));
  if ((u32((cRecordObject(cRecordPointer(__cxx_private_cell_36c1ac07e31aed8d3265cb02().value, {"align": 8, "arrayAlign": 1, "fields": {"clip_rect": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"h": {"native": "Int32Array", "offset": 12, "size": 4}, "w": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 64}, "flags": {"native": "Uint32Array", "offset": 0, "size": 4}, "format": {"offset": 8, "pointer": true, "size": 8}, "h": {"native": "Int32Array", "offset": 20, "size": 4}, "list_blitmap": {"offset": 56, "pointer": true, "size": 8}, "locked": {"native": "Int32Array", "offset": 48, "size": 4}, "map": {"offset": 80, "pointer": true, "size": 8}, "pitch": {"native": "Int32Array", "offset": 24, "size": 4}, "pixels": {"offset": 32, "pointer": true, "size": 8}, "refcount": {"native": "Int32Array", "offset": 88, "size": 4}, "userdata": {"offset": 40, "pointer": true, "size": 8}, "w": {"native": "Int32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 96, "union": false}, {})).flags & u32(2))) != u32(0))) {
    SDL_UnlockSurface(__cxx_private_cell_36c1ac07e31aed8d3265cb02().value);
  }
  if (Boolean(SDL_UpdateWindowSurface(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value))) {
    (__cxx_private_cell_36c1ac07e31aed8d3265cb02().value = SDL_GetWindowSurface(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value));
    SDL_UpdateWindowSurface(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value);
  }
  do {

  } while (Boolean(0));
}

// C/C++ source: source/build/src/sdlayer.cpp:2205
export function videoUpdatePalette(start, num) {
  (start = i32(start));
  (num = i32(num));
  if ((__cxx_global_cell_b3926346e92cac557f00175c().value > 8)) {
    return i32(0);
  }
  {
    if (__cxx_private_cell_36c1ac07e31aed8d3265cb02().value) {
      softsurface_setPalette(curpalettefaded, cRecordObject(cRecordPointer(cRecordObject(cRecordPointer(__cxx_private_cell_36c1ac07e31aed8d3265cb02().value, {"align": 8, "arrayAlign": 1, "fields": {"clip_rect": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"h": {"native": "Int32Array", "offset": 12, "size": 4}, "w": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 64}, "flags": {"native": "Uint32Array", "offset": 0, "size": 4}, "format": {"offset": 8, "pointer": true, "size": 8}, "h": {"native": "Int32Array", "offset": 20, "size": 4}, "list_blitmap": {"offset": 56, "pointer": true, "size": 8}, "locked": {"native": "Int32Array", "offset": 48, "size": 4}, "map": {"offset": 80, "pointer": true, "size": 8}, "pitch": {"native": "Int32Array", "offset": 24, "size": 4}, "pixels": {"offset": 32, "pointer": true, "size": 8}, "refcount": {"native": "Int32Array", "offset": 88, "size": 4}, "userdata": {"offset": 40, "pointer": true, "size": 8}, "w": {"native": "Int32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 96, "union": false}, {})).format, {"align": 8, "arrayAlign": 1, "fields": {"Aloss": {"native": "Uint8Array", "offset": 39, "size": 1}, "Amask": {"native": "Uint32Array", "offset": 32, "size": 4}, "Ashift": {"native": "Uint8Array", "offset": 43, "size": 1}, "BitsPerPixel": {"native": "Uint8Array", "offset": 16, "size": 1}, "Bloss": {"native": "Uint8Array", "offset": 38, "size": 1}, "Bmask": {"native": "Uint32Array", "offset": 28, "size": 4}, "Bshift": {"native": "Uint8Array", "offset": 42, "size": 1}, "BytesPerPixel": {"native": "Uint8Array", "offset": 17, "size": 1}, "Gloss": {"native": "Uint8Array", "offset": 37, "size": 1}, "Gmask": {"native": "Uint32Array", "offset": 24, "size": 4}, "Gshift": {"native": "Uint8Array", "offset": 41, "size": 1}, "Rloss": {"native": "Uint8Array", "offset": 36, "size": 1}, "Rmask": {"native": "Uint32Array", "offset": 20, "size": 4}, "Rshift": {"native": "Uint8Array", "offset": 40, "size": 1}, "format": {"native": "Uint32Array", "offset": 0, "size": 4}, "next": {"offset": 48, "pointer": true, "size": 8}, "padding": {"length": 2, "native": "Uint8Array", "offset": 18, "size": 2}, "palette": {"offset": 8, "pointer": true, "size": 8}, "refcount": {"native": "Int32Array", "offset": 44, "size": 4}}, "overlaps": false, "size": 56, "union": false}, {})).Rmask, cRecordObject(cRecordPointer(cRecordObject(cRecordPointer(__cxx_private_cell_36c1ac07e31aed8d3265cb02().value, {"align": 8, "arrayAlign": 1, "fields": {"clip_rect": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"h": {"native": "Int32Array", "offset": 12, "size": 4}, "w": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 64}, "flags": {"native": "Uint32Array", "offset": 0, "size": 4}, "format": {"offset": 8, "pointer": true, "size": 8}, "h": {"native": "Int32Array", "offset": 20, "size": 4}, "list_blitmap": {"offset": 56, "pointer": true, "size": 8}, "locked": {"native": "Int32Array", "offset": 48, "size": 4}, "map": {"offset": 80, "pointer": true, "size": 8}, "pitch": {"native": "Int32Array", "offset": 24, "size": 4}, "pixels": {"offset": 32, "pointer": true, "size": 8}, "refcount": {"native": "Int32Array", "offset": 88, "size": 4}, "userdata": {"offset": 40, "pointer": true, "size": 8}, "w": {"native": "Int32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 96, "union": false}, {})).format, {"align": 8, "arrayAlign": 1, "fields": {"Aloss": {"native": "Uint8Array", "offset": 39, "size": 1}, "Amask": {"native": "Uint32Array", "offset": 32, "size": 4}, "Ashift": {"native": "Uint8Array", "offset": 43, "size": 1}, "BitsPerPixel": {"native": "Uint8Array", "offset": 16, "size": 1}, "Bloss": {"native": "Uint8Array", "offset": 38, "size": 1}, "Bmask": {"native": "Uint32Array", "offset": 28, "size": 4}, "Bshift": {"native": "Uint8Array", "offset": 42, "size": 1}, "BytesPerPixel": {"native": "Uint8Array", "offset": 17, "size": 1}, "Gloss": {"native": "Uint8Array", "offset": 37, "size": 1}, "Gmask": {"native": "Uint32Array", "offset": 24, "size": 4}, "Gshift": {"native": "Uint8Array", "offset": 41, "size": 1}, "Rloss": {"native": "Uint8Array", "offset": 36, "size": 1}, "Rmask": {"native": "Uint32Array", "offset": 20, "size": 4}, "Rshift": {"native": "Uint8Array", "offset": 40, "size": 1}, "format": {"native": "Uint32Array", "offset": 0, "size": 4}, "next": {"offset": 48, "pointer": true, "size": 8}, "padding": {"length": 2, "native": "Uint8Array", "offset": 18, "size": 2}, "palette": {"offset": 8, "pointer": true, "size": 8}, "refcount": {"native": "Int32Array", "offset": 44, "size": 4}}, "overlaps": false, "size": 56, "union": false}, {})).Gmask, cRecordObject(cRecordPointer(cRecordObject(cRecordPointer(__cxx_private_cell_36c1ac07e31aed8d3265cb02().value, {"align": 8, "arrayAlign": 1, "fields": {"clip_rect": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"h": {"native": "Int32Array", "offset": 12, "size": 4}, "w": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 64}, "flags": {"native": "Uint32Array", "offset": 0, "size": 4}, "format": {"offset": 8, "pointer": true, "size": 8}, "h": {"native": "Int32Array", "offset": 20, "size": 4}, "list_blitmap": {"offset": 56, "pointer": true, "size": 8}, "locked": {"native": "Int32Array", "offset": 48, "size": 4}, "map": {"offset": 80, "pointer": true, "size": 8}, "pitch": {"native": "Int32Array", "offset": 24, "size": 4}, "pixels": {"offset": 32, "pointer": true, "size": 8}, "refcount": {"native": "Int32Array", "offset": 88, "size": 4}, "userdata": {"offset": 40, "pointer": true, "size": 8}, "w": {"native": "Int32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 96, "union": false}, {})).format, {"align": 8, "arrayAlign": 1, "fields": {"Aloss": {"native": "Uint8Array", "offset": 39, "size": 1}, "Amask": {"native": "Uint32Array", "offset": 32, "size": 4}, "Ashift": {"native": "Uint8Array", "offset": 43, "size": 1}, "BitsPerPixel": {"native": "Uint8Array", "offset": 16, "size": 1}, "Bloss": {"native": "Uint8Array", "offset": 38, "size": 1}, "Bmask": {"native": "Uint32Array", "offset": 28, "size": 4}, "Bshift": {"native": "Uint8Array", "offset": 42, "size": 1}, "BytesPerPixel": {"native": "Uint8Array", "offset": 17, "size": 1}, "Gloss": {"native": "Uint8Array", "offset": 37, "size": 1}, "Gmask": {"native": "Uint32Array", "offset": 24, "size": 4}, "Gshift": {"native": "Uint8Array", "offset": 41, "size": 1}, "Rloss": {"native": "Uint8Array", "offset": 36, "size": 1}, "Rmask": {"native": "Uint32Array", "offset": 20, "size": 4}, "Rshift": {"native": "Uint8Array", "offset": 40, "size": 1}, "format": {"native": "Uint32Array", "offset": 0, "size": 4}, "next": {"offset": 48, "pointer": true, "size": 8}, "padding": {"length": 2, "native": "Uint8Array", "offset": 18, "size": 2}, "palette": {"offset": 8, "pointer": true, "size": 8}, "refcount": {"native": "Int32Array", "offset": 44, "size": 4}}, "overlaps": false, "size": 56, "union": false}, {})).Bmask);
    }
  }
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:2232
const __cxx_literal_c6b040c26cf45c3b0dd6 = Uint8Array.from([70, 97, 105, 108, 101, 100, 32, 115, 101, 116, 116, 105, 110, 103, 32, 119, 105, 110, 100, 111, 119, 32, 103, 97, 109, 109, 97, 32, 114, 97, 109, 112, 58, 32, 37, 115, 46, 0]);
export function videoSetGamma() {
  if (Boolean(__cxx_global_cell_468c46341ac515257fedfe76().value)) {
    return i32(0);
  }
  let i;
  let gammaTable = cZeroAggregate({"array": "Uint16Array", "dims": [768]});
  let gamma = Math.fround((max__template_9f711f2400ba566e(((__cxx_lvalue_0) => cRef(() => __cxx_lvalue_0, () => { throw new TypeError("const C++ reference write"); }))(Math.fround(0.75)), min__template_d0e4358054a560bb(((__cxx_lvalue_1) => cRef(() => __cxx_lvalue_1, () => { throw new TypeError("const C++ reference write"); }))(Math.fround(1.25)), __cxx_global_cell_92f6ec0c3a993b574f308abb()))).value);
  let contrast = Math.fround((max__template_9f711f2400ba566e(((__cxx_lvalue_2) => cRef(() => __cxx_lvalue_2, () => { throw new TypeError("const C++ reference write"); }))(Math.fround(0.5)), min__template_d0e4358054a560bb(((__cxx_lvalue_3) => cRef(() => __cxx_lvalue_3, () => { throw new TypeError("const C++ reference write"); }))(Math.fround(1.5)), __cxx_global_cell_eb7ec64efb5dec6e758a65c7()))).value);
  let invgamma = Math.fround(Math.fround((Math.fround(1) / gamma)));
  let norm = Math.fround(powf(Math.fround(255), Math.fround((invgamma - Math.fround(1)))));
  if ((((cDeref(cPointerOffset(__cxx_private_cell_b7667aed095ebace4c73b0ae().value, 0, Float32Array.BYTES_PER_ELEMENT), Float32Array).value) == gamma) && ((cDeref(cPointerOffset(__cxx_private_cell_b7667aed095ebace4c73b0ae().value, 1, Float32Array.BYTES_PER_ELEMENT), Float32Array).value) == contrast))) {
    return i32(0);
  }
  for ((i = i32(0)); (i < 256); ((__cxx_lvalue_4) => { const previous = __cxx_lvalue_4.value; const next = i32((previous + 1)); __cxx_lvalue_4.value = next; return previous; })(cRef(() => i, __cxx_lvalue_5 => { i = __cxx_lvalue_5; }))) {
    let val = Math.fround((max__template_9f711f2400ba566e(((__cxx_lvalue_6) => cRef(() => __cxx_lvalue_6, () => { throw new TypeError("const C++ reference write"); }))(Math.fround(0)), ((__cxx_lvalue_7) => cRef(() => __cxx_lvalue_7, () => { throw new TypeError("const C++ reference write"); }))(Math.fround((Math.fround((Math.fround(i) * contrast)) - Math.fround((Math.fround((contrast - Math.fround(1))) * Math.fround(127)))))))).value);
    if ((gamma != Math.fround(1))) {
      (val = Math.fround(Math.fround((powf(val, invgamma) / norm))));
    }
    ((cDeref(cPointerOffset(gammaTable, i, Uint16Array.BYTES_PER_ELEMENT), Uint16Array).value) = (u32(((cDeref(cPointerOffset(gammaTable, i32((i + 256)), Uint16Array.BYTES_PER_ELEMENT), Uint16Array).value) = (u32(((cDeref(cPointerOffset(gammaTable, i32((i + 512)), Uint16Array.BYTES_PER_ELEMENT), Uint16Array).value) = (u32((u32((u32((max__template_9f711f2400ba566e(((__cxx_lvalue_8) => cRef(() => __cxx_lvalue_8, () => { throw new TypeError("const C++ reference write"); }))(Math.fround(0)), min__template_d0e4358054a560bb(((__cxx_lvalue_9) => cRef(() => __cxx_lvalue_9, () => { throw new TypeError("const C++ reference write"); }))(Math.fround(65535)), ((__cxx_lvalue_10) => cRef(() => __cxx_lvalue_10, () => { throw new TypeError("const C++ reference write"); }))(Math.fround((val * Math.fround(256))))))).value) & 65535)) & 65535)) & 65535))) & 65535))) & 65535));
  }
  (i = i32(((-2147483647) - 1)));
  if (__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value) {
    (i = i32(SDL_SetWindowGammaRamp(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value, cPointerOffset(gammaTable, 0, Uint16Array.BYTES_PER_ELEMENT), cPointerOffset(gammaTable, 256, Uint16Array.BYTES_PER_ELEMENT), cPointerOffset(gammaTable, 512, Uint16Array.BYTES_PER_ELEMENT))));
  }
  if ((i < 0)) {
    if ((i != i32(((-2147483647) - 1)))) {
      do {
        SILENCE_UNUSED__header_6c4dd990742e(__cxx_literal_c6b040c26cf45c3b0dd6, ((__cxx_lvalue_11) => cRef(() => __cxx_lvalue_11, () => { throw new TypeError("const C++ reference write"); }))(SDL_GetError()));
      } while (Boolean(0));
    }
    (__cxx_global_cell_a8e62b4a4ba82cd2a9215fe2().value = i32(0));
  } else {
    ((cDeref(cPointerOffset(__cxx_private_cell_b7667aed095ebace4c73b0ae().value, 0, Float32Array.BYTES_PER_ELEMENT), Float32Array).value) = Math.fround(gamma));
    ((cDeref(cPointerOffset(__cxx_private_cell_b7667aed095ebace4c73b0ae().value, 1, Float32Array.BYTES_PER_ELEMENT), Float32Array).value) = Math.fround(contrast));
    (__cxx_global_cell_a8e62b4a4ba82cd2a9215fe2().value = i32(1));
  }
  return i32(i);
}

// C/C++ source: source/build/src/sdlayer.cpp:2300
export function loadappicon() {
  let surf = SDL_CreateRGBSurfaceFrom(__cxx_global_cell_2089c0bc3ad32484ac117017().value.pixels, __cxx_global_cell_2089c0bc3ad32484ac117017().value.width, __cxx_global_cell_2089c0bc3ad32484ac117017().value.height, 32, i32(Math.imul(__cxx_global_cell_2089c0bc3ad32484ac117017().value.width, 4)), u32(255n), u32(65280n), u32(16711680n), u32(4278190080n));
  return surf;
}

// C/C++ source: source/build/src/sdlayer.cpp:2318
export function handleevents_peekkeys() {
  SDL_PumpEvents();
  return i32(SDL_PeepEvents(null, 1, 1, u32(768), u32(768)));
}

// C/C++ source: source/build/src/sdlayer.cpp:2329
export function handleevents_updatemousestate(state) {
  (__cxx_global_cell_e05bfe76ea6b9140ad7ed9e7().value = (u32((u32(((i32(state) == 0) ? 3 : 1)) & 255)) & 255));
}

// C/C++ source: source/build/src/sdlayer.cpp:2340
export function handleevents_sdlcommon(ev) {
  switch (u32(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).type)) {
    case u32(1024): {
      (__cxx_global_cell_c9714796681e8c5a7f827938().value.x = i32(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).motion.x));
    }
    (__cxx_global_cell_c9714796681e8c5a7f827938().value.y = i32(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).motion.y));
    ;
    case u32(1537): {
      if ((Boolean(__cxx_global_cell_026e4893be4e21af32359651().value) && __cxx_global_cell_98758ea3e7ef83f477f7ff1f().value)) {
        {
          ((__cxx_lvalue_0) => (__cxx_lvalue_0.value = i32((Number(__cxx_lvalue_0.value) + Number(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).motion.xrel)))))(cObjectFieldRef(__cxx_global_cell_52921ad2f7df0862590c48b4().value, "x"));
          ((__cxx_lvalue_1) => (__cxx_lvalue_1.value = i32((Number(__cxx_lvalue_1.value) + Number(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).motion.yrel)))))(cObjectFieldRef(__cxx_global_cell_52921ad2f7df0862590c48b4().value, "y"));
        }
      }
    }
    break;
    case u32(1025):
    case u32(1026): {
      let j;
      switch (i32(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).button.button)) {
        default: {
          (j = i32((-1)));
        }
        break;
        case i32(1): {
          (j = i32(0));
        }
        handleevents_updatemousestate(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).button.state);
        break;
        case i32(3): {
          (j = i32(1));
        }
        break;
        case i32(2): {
          (j = i32(2));
        }
        break;
        case i32(4): {
          (j = i32(3));
        }
        break;
        case i32(5): {
          (j = i32(6));
        }
        break;
      }
      if ((j < 0)) {
        break;
      }
      if ((i32(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).button.state) == 1)) {
        (__cxx_global_cell_1e0923736d676262c5e9d588().value = i32((__cxx_global_cell_1e0923736d676262c5e9d588().value | i32((1 << j)))));
      } else {
        (__cxx_global_cell_1e0923736d676262c5e9d588().value = i32((__cxx_global_cell_1e0923736d676262c5e9d588().value & (~i32((1 << j))))));
      }
      if (__cxx_global_cell_1cf0029028a3e73171a1adee().value) {
        __cxx_global_cell_1cf0029028a3e73171a1adee().value(i32((j + 1)), i32((i32(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).button.state) == 1)));
      }
      break;
    }
    case u32(1619):
    case u32(1620): {
      if ((__cxx_global_cell_98c8686ca508db9a2275a6f8().value && (SDL_NumJoysticks() != __cxx_private_cell_358ef267a617a1927024295f().value))) {
        __cxx_global_cell_98c8686ca508db9a2275a6f8().value();
      }
    }
    break;
    case u32(1536): {
      if (Boolean(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.__cxx_anonymous_12.__cxx_anonymous_1.isGameController)) {
        break;
      }
    }
    ;
    case u32(1616): {
      if ((Boolean(__cxx_global_cell_026e4893be4e21af32359651().value) && (i32(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).jaxis.axis) < __cxx_global_cell_39a39d1bfab5e142a4f76536().value.numAxes))) {
        ((cDeref(cPointerOffset(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.pAxis, cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).jaxis.axis, Int32Array.BYTES_PER_ELEMENT), Int32Array).value) = i32(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).jaxis.value));
      }
    }
    break;
    case u32(1538): {
      let hatvals = new Int32Array([(-1), 0, 9000, 4500, 18000, (-1), 13500, (-1), 27000, 27500, (-1), (-1), 22500, (-1), (-1), (-1)]);
      if ((Boolean(__cxx_global_cell_026e4893be4e21af32359651().value) && (i32(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).jhat.hat) < __cxx_global_cell_39a39d1bfab5e142a4f76536().value.numHats))) {
        ((cDeref(cPointerOffset(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.pHat, cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).jhat.hat, Int32Array.BYTES_PER_ELEMENT), Int32Array).value) = i32((cDeref(cPointerOffset(hatvals, i32((i32(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).jhat.value) & 15)), Int32Array.BYTES_PER_ELEMENT), Int32Array).value)));
      }
      break;
    }
    case u32(1539):
    case u32(1540): {
      if (Boolean(__cxx_global_cell_39a39d1bfab5e142a4f76536().value.__cxx_anonymous_12.__cxx_anonymous_1.isGameController)) {
        break;
      }
    }
    ;
    case u32(1617):
    case u32(1618): {
      if ((Boolean(__cxx_global_cell_026e4893be4e21af32359651().value) && (i32(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).jbutton.button) < __cxx_global_cell_39a39d1bfab5e142a4f76536().value.numButtons))) {
        if ((i32(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).jbutton.state) == 1)) {
          ((__cxx_lvalue_2) => (__cxx_lvalue_2.value = i32((__cxx_lvalue_2.value | i32((1 << i32(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).jbutton.button)))))))(cObjectFieldRef(__cxx_global_cell_39a39d1bfab5e142a4f76536().value, "bits"));
        } else {
          ((__cxx_lvalue_3) => (__cxx_lvalue_3.value = i32((__cxx_lvalue_3.value & (~i32((1 << i32(cRecordObject(cRecordPointer(ev, {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}, {})).jbutton.button))))))))(cObjectFieldRef(__cxx_global_cell_39a39d1bfab5e142a4f76536().value, "bits"));
        }
      }
    }
    break;
    case u32(256): {
      (__cxx_global_cell_2eb868e64aeb8bef352d4729().value = (u32((u32(1) & 255)) & 255));
    }
    return i32((-1));
  }
  return i32(0);
}

// C/C++ source: source/build/src/sdlayer.cpp:2512
let __static_handleevents_pollsdl_MODIFIERS = i32((i32((i32((i32((i32((i32((i32((i32(1) | i32(2))) | i32(64))) | i32(128))) | i32(256))) | i32(512))) | i32(1024))) | i32(2048)));
export function handleevents_pollsdl() {
  let code;
  let rv = i32(0);
  let j;
  let ev = cZeroAggregate({"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"adevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"iscapture": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "button": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 16, "size": 1}, "clicks": {"native": "Uint8Array", "offset": 18, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 19, "size": 1}, "state": {"native": "Uint8Array", "offset": 17, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 28, "union": false}, "offset": 0}, "caxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "cbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "cdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "common": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "csensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 3, "native": "Float32Array", "offset": 16, "size": 12}, "sensor": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 32, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "ctouchpad": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"finger": {"native": "Int32Array", "offset": 16, "size": 4}, "pressure": {"native": "Float32Array", "offset": 28, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchpad": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "x": {"native": "Float32Array", "offset": 20, "size": 4}, "y": {"native": "Float32Array", "offset": 24, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "dgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"error": {"native": "Float32Array", "offset": 28, "size": 4}, "gestureId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "numFingers": {"native": "Uint32Array", "offset": 24, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 32, "size": 4}, "y": {"native": "Float32Array", "offset": 36, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "display": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "display": {"native": "Uint32Array", "offset": 8, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "drop": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"file": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 16, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}, "edit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 48, "size": 4}, "start": {"native": "Int32Array", "offset": 44, "size": 4}, "text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 52, "union": false}, "offset": 0}, "editExt": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"length": {"native": "Int32Array", "offset": 28, "size": 4}, "start": {"native": "Int32Array", "offset": 24, "size": 4}, "text": {"offset": 16, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "jaxis": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"axis": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "padding4": {"native": "Uint16Array", "offset": 18, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Int16Array", "offset": 16, "size": 2}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jball": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"ball": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}, "xrel": {"native": "Int16Array", "offset": 16, "size": 2}, "yrel": {"native": "Int16Array", "offset": 18, "size": 2}}, "overlaps": false, "size": 20, "union": false}, "offset": 0}, "jbattery": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"level": {"native": "Int32Array", "offset": 12, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jbutton": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"button": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "state": {"native": "Uint8Array", "offset": 13, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "jdevice": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "jhat": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"hat": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "value": {"native": "Uint8Array", "offset": 13, "size": 1}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "key": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"keysym": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"mod": {"native": "Uint16Array", "offset": 8, "size": 2}, "scancode": {"native": "Uint32Array", "offset": 0, "size": 4}, "sym": {"native": "Int32Array", "offset": 4, "size": 4}, "unused": {"native": "Uint32Array", "offset": 12, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 16}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "repeat": {"native": "Uint8Array", "offset": 13, "size": 1}, "state": {"native": "Uint8Array", "offset": 12, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "mgesture": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dDist": {"native": "Float32Array", "offset": 20, "size": 4}, "dTheta": {"native": "Float32Array", "offset": 16, "size": 4}, "numFingers": {"native": "Uint16Array", "offset": 32, "size": 2}, "padding": {"native": "Uint16Array", "offset": 34, "size": 2}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 40, "union": false}, "offset": 0}, "motion": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"state": {"native": "Uint32Array", "offset": 16, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 20, "size": 4}, "xrel": {"native": "Int32Array", "offset": 28, "size": 4}, "y": {"native": "Int32Array", "offset": 24, "size": 4}, "yrel": {"native": "Int32Array", "offset": 32, "size": 4}}, "overlaps": false, "size": 36, "union": false}, "offset": 0}, "padding": {"length": 56, "native": "Uint8Array", "offset": 0, "size": 56}, "quit": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}, "sensor": {"byteRecord": {"align": 8, "arrayAlign": 4, "fields": {"data": {"length": 6, "native": "Float32Array", "offset": 12, "size": 24}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "timestamp_us": {"native": "BigUint64Array", "offset": 40, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "syswm": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"msg": {"offset": 8, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}}, "overlaps": false, "size": 16, "union": false}, "offset": 0}, "text": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"text": {"length": 32, "native": "Uint8Array", "offset": 12, "size": 32}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "tfinger": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"dx": {"native": "Float32Array", "offset": 32, "size": 4}, "dy": {"native": "Float32Array", "offset": 36, "size": 4}, "fingerId": {"native": "BigInt64Array", "offset": 16, "size": 8}, "pressure": {"native": "Float32Array", "offset": 40, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "touchId": {"native": "BigInt64Array", "offset": 8, "size": 8}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 44, "size": 4}, "x": {"native": "Float32Array", "offset": 24, "size": 4}, "y": {"native": "Float32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 48, "union": false}, "offset": 0}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "user": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"code": {"native": "Int32Array", "offset": 12, "size": 4}, "data1": {"offset": 16, "pointer": true, "size": 8}, "data2": {"offset": 24, "pointer": true, "size": 8}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 32, "union": false}, "offset": 0}, "wheel": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"direction": {"native": "Uint32Array", "offset": 24, "size": 4}, "mouseX": {"native": "Int32Array", "offset": 36, "size": 4}, "mouseY": {"native": "Int32Array", "offset": 40, "size": 4}, "preciseX": {"native": "Float32Array", "offset": 28, "size": 4}, "preciseY": {"native": "Float32Array", "offset": 32, "size": 4}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "which": {"native": "Uint32Array", "offset": 12, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}, "x": {"native": "Int32Array", "offset": 16, "size": 4}, "y": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 44, "union": false}, "offset": 0}, "window": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"data1": {"native": "Int32Array", "offset": 16, "size": 4}, "data2": {"native": "Int32Array", "offset": 20, "size": 4}, "event": {"native": "Uint8Array", "offset": 12, "size": 1}, "padding1": {"native": "Uint8Array", "offset": 13, "size": 1}, "padding2": {"native": "Uint8Array", "offset": 14, "size": 1}, "padding3": {"native": "Uint8Array", "offset": 15, "size": 1}, "timestamp": {"native": "Uint32Array", "offset": 4, "size": 4}, "type": {"native": "Uint32Array", "offset": 0, "size": 4}, "windowID": {"native": "Uint32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 24, "union": false}, "offset": 0}}, "overlaps": true, "pointerEncoding": "source-lp64-addresses/2", "size": 56, "union": true}}, {});
  (__cxx_global_cell_a784f64073c8e6317721f5a6().value = (u32((u32(0) & 255)) & 255));
  while (Boolean(SDL_PollEvent(ev))) {
    switch (u32(ev.type)) {
      case u32(4096): {
        if ((__cxx_global_cell_aaf60fd1c42f81465bb8841b().value && (ev.drop.type == u32(4096)))) {
          __cxx_global_cell_aaf60fd1c42f81465bb8841b().value(ev.drop.file);
        }
      }
      SDL_free(ev.drop.file);
      break;
      case u32(771): {
        (j = i32(0));
      }
      do {
        (code = i32((cDeref(cPointerOffset(ev.text.text, j, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)));
        if (((code != i32((cDeref(cPointerOffset(g_keyAsciiTable__header_global_e0315c00aee82342, OSD_OSDKey(), Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value))) && (!Boolean(keyBufferFull__header_2416764f7b64())))) {
          if (Boolean(OSD_HandleChar((u32(code) & 255)))) {
            keyBufferInsert__header_d7a503e0bd19((u32(code) & 255));
          }
        }
      } while (((j < i32((32 - 1))) && Boolean((cDeref(cPointerOffset(ev.text.text, ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = i32((previous + 1)); __cxx_lvalue_0.value = next; return next; })(cRef(() => j, __cxx_lvalue_1 => { j = __cxx_lvalue_1; })), Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value))));
      break;
      case u32(768):
      case u32(769): {
        let sc = ev.key.keysym.scancode;
        (code = i32((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, sc, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)));

        if ((((ev.key.type == u32(768)) && (!Boolean(keyBufferFull__header_2416764f7b64()))) && ((((((i32(sc) == i32(40)) || (i32(sc) == i32(88))) || (i32(sc) == i32(41))) || (i32(sc) == i32(42))) || (i32(sc) == i32(43))) || ((i32((i32(ev.key.keysym.mod) & __static_handleevents_pollsdl_MODIFIERS)) == i32(64)) && ((i32(sc) >= i32(4)) && (i32(sc) <= i32(29))))))) {
          let keyvalue;
          switch (i32(sc)) {
            case i32(40):
            case i32(88): {
              (keyvalue = (u32(13) & 255));
            }
            break;
            case i32(41): {
              (keyvalue = (u32((u32(27) & 255)) & 255));
            }
            break;
            case i32(42): {
              (keyvalue = (u32(8) & 255));
            }
            break;
            case i32(43): {
              (keyvalue = (u32(9) & 255));
            }
            break;
            default: {
              (keyvalue = (u32((u32(i32((i32((i32(sc) - i32(4))) + 1))) & 255)) & 255));
            }
            break;
          }
          if (Boolean(OSD_HandleChar(keyvalue))) {
            keyBufferInsert__header_d7a503e0bd19(keyvalue);
          }
        } else {
          if (((((ev.key.type == u32(768)) && (ev.key.keysym.sym != i32((cDeref(cPointerOffset(g_keyAsciiTable__header_global_e0315c00aee82342, OSD_OSDKey(), Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)))) && (!Boolean(keyBufferFull__header_2416764f7b64()))) && (!Boolean(SDL_IsTextInputActive())))) {
            let keyvalue = i32(ev.key.keysym.sym);
            if (((i32(97) <= keyvalue) && (keyvalue <= i32(122)))) {
              if (Boolean(i32((i32((!(!Boolean(i32((i32(ev.key.keysym.mod) & i32(3))))))) ^ i32((!(!Boolean(i32((i32(ev.key.keysym.mod) & i32(8192))))))))))) {
                (keyvalue = i32((Number(keyvalue) - Number(i32((i32(97) - i32(65)))))));
              }
            } else {
              if (Boolean(i32((i32(ev.key.keysym.mod) & i32(3))))) {
                switch (i32(keyvalue)) {
                  case i32(39): {
                    (keyvalue = i32(34));
                  }
                  break;
                  case i32(44): {
                    (keyvalue = i32(60));
                  }
                  break;
                  case i32(45): {
                    (keyvalue = i32(95));
                  }
                  break;
                  case i32(46): {
                    (keyvalue = i32(62));
                  }
                  break;
                  case i32(47): {
                    (keyvalue = i32(63));
                  }
                  break;
                  case i32(48): {
                    (keyvalue = i32(41));
                  }
                  break;
                  case i32(49): {
                    (keyvalue = i32(33));
                  }
                  break;
                  case i32(50): {
                    (keyvalue = i32(64));
                  }
                  break;
                  case i32(51): {
                    (keyvalue = i32(35));
                  }
                  break;
                  case i32(52): {
                    (keyvalue = i32(36));
                  }
                  break;
                  case i32(53): {
                    (keyvalue = i32(37));
                  }
                  break;
                  case i32(54): {
                    (keyvalue = i32(94));
                  }
                  break;
                  case i32(55): {
                    (keyvalue = i32(38));
                  }
                  break;
                  case i32(56): {
                    (keyvalue = i32(42));
                  }
                  break;
                  case i32(57): {
                    (keyvalue = i32(40));
                  }
                  break;
                  case i32(59): {
                    (keyvalue = i32(58));
                  }
                  break;
                  case i32(61): {
                    (keyvalue = i32(43));
                  }
                  break;
                  case i32(91): {
                    (keyvalue = i32(123));
                  }
                  break;
                  case i32(92): {
                    (keyvalue = i32(124));
                  }
                  break;
                  case i32(93): {
                    (keyvalue = i32(125));
                  }
                  break;
                  case i32(96): {
                    (keyvalue = i32(126));
                  }
                  break;
                }
              } else {
                if (Boolean(i32((i32(ev.key.keysym.mod) & i32(4096))))) {
                  switch (i32(keyvalue)) {
                    case i32(1073741913): {
                      (keyvalue = i32(49));
                    }
                    break;
                    case i32(1073741914): {
                      (keyvalue = i32(50));
                    }
                    break;
                    case i32(1073741915): {
                      (keyvalue = i32(51));
                    }
                    break;
                    case i32(1073741916): {
                      (keyvalue = i32(52));
                    }
                    break;
                    case i32(1073741917): {
                      (keyvalue = i32(53));
                    }
                    break;
                    case i32(1073741918): {
                      (keyvalue = i32(54));
                    }
                    break;
                    case i32(1073741919): {
                      (keyvalue = i32(55));
                    }
                    break;
                    case i32(1073741920): {
                      (keyvalue = i32(56));
                    }
                    break;
                    case i32(1073741921): {
                      (keyvalue = i32(57));
                    }
                    break;
                    case i32(1073741922): {
                      (keyvalue = i32(48));
                    }
                    break;
                    case i32(1073741923): {
                      (keyvalue = i32(46));
                    }
                    break;
                    case i32(1073741957): {
                      (keyvalue = i32(44));
                    }
                    break;
                  }
                }
              }
            }
            switch (i32(keyvalue)) {
              case i32(1073741908): {
                (keyvalue = i32(47));
              }
              break;
              case i32(1073741909): {
                (keyvalue = i32(42));
              }
              break;
              case i32(1073741910): {
                (keyvalue = i32(45));
              }
              break;
              case i32(1073741911): {
                (keyvalue = i32(43));
              }
              break;
            }
            if ((u32(keyvalue) <= 127)) {
              if (Boolean(OSD_HandleChar((u32(keyvalue) & 255)))) {
                keyBufferInsert__header_d7a503e0bd19((u32(keyvalue) & 255));
              }
            }
          }
        }
        if (((j = i32(OSD_HandleScanCode((u32(code) & 255), i32((ev.key.type == u32(768)))))) <= 0)) {
          if ((j == (-1))) {
            for ((j = i32(0)); (j < 256); ((__cxx_lvalue_2) => { const previous = __cxx_lvalue_2.value; const next = i32((previous + 1)); __cxx_lvalue_2.value = next; return next; })(cRef(() => j, __cxx_lvalue_3 => { j = __cxx_lvalue_3; }))) {
              if (Boolean(keyGetState(j))) {
                if (__cxx_global_cell_77d14caa4bb6e2cb2f6b3f8f().value) {
                  __cxx_global_cell_77d14caa4bb6e2cb2f6b3f8f().value(j, 0);
                }
              }
              keySetState(j, 0);
            }
          }
          break;
        }
        if ((ev.key.type == u32(768))) {
          if ((!Boolean(keyGetState(code)))) {
            if (__cxx_global_cell_77d14caa4bb6e2cb2f6b3f8f().value) {
              __cxx_global_cell_77d14caa4bb6e2cb2f6b3f8f().value(code, 1);
            }
          }
          keySetState(code, 1);
        } else {
          if ((code == 89)) {
            break;
          }
          keySetState(code, 0);
          if (__cxx_global_cell_77d14caa4bb6e2cb2f6b3f8f().value) {
            __cxx_global_cell_77d14caa4bb6e2cb2f6b3f8f().value(code, 0);
          }
        }
        break;
      }
      case u32(1027): {
        if ((ev.wheel.y > 0)) {
          (__cxx_global_cell_1e0923736d676262c5e9d588().value = i32((__cxx_global_cell_1e0923736d676262c5e9d588().value | 16)));
          if (__cxx_global_cell_1cf0029028a3e73171a1adee().value) {
            __cxx_global_cell_1cf0029028a3e73171a1adee().value(5, 1);
          }
        }
      }
      if ((ev.wheel.y < 0)) {
        (__cxx_global_cell_1e0923736d676262c5e9d588().value = i32((__cxx_global_cell_1e0923736d676262c5e9d588().value | 32)));
        if (__cxx_global_cell_1cf0029028a3e73171a1adee().value) {
          __cxx_global_cell_1cf0029028a3e73171a1adee().value(6, 1);
        }
      }
      break;
      case u32(512): {
        switch (i32(ev.window.event)) {
          case i32(7): {
            (__cxx_private_cell_113e1d18026c11b638a523cd().value = i32(true));
          }
          break;
          case i32(9):
          case i32(8): {
            (__cxx_private_cell_113e1d18026c11b638a523cd().value = i32(false));
          }
          break;
          case i32(12):
          case i32(13): {
            (__cxx_global_cell_026e4893be4e21af32359651().value = (u32((u32((i32(ev.window.event) == i32(12))) & 255)) & 255));
          }
          if ((__cxx_global_cell_98758ea3e7ef83f477f7ff1f().value && __cxx_global_cell_489f4a2f5e930aaf72c81254().value)) {
            grabmouse_low(__cxx_global_cell_026e4893be4e21af32359651().value);
          }
          break;
          case i32(4): {
            if (Boolean(__cxx_global_cell_b58ae57ccd52d0f91d0874d6().value)) {
              break;
            }
            cAssignAggregate(__cxx_global_cell_b9268bcd54dec167c4a7cf60().value, cInitByteRecord({"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "prototype": "__cxx_record_vec2_2150e186aab2ebda", "size": 8, "union": false}, {"x": ev.window.data1, "y": ev.window.data2}, null, {"__cxx_record_vec2_2150e186aab2ebda": () => __cxx_record_vec2_2150e186aab2ebda().prototype}), {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "prototype": "__cxx_record_vec2_2150e186aab2ebda", "size": 8, "union": false}}, {"abi": "source-clang-trivial-record-assignment/1", "assignment_mode": "moveAssign", "clang_assignment_signature": "vec2<int> &(vec2<int> &&) noexcept", "clang_method_id": "0x18cd39e26e0", "native_layout": {"abi": "source-record-field-storage/1", "sha256": "be8e7ec9f94d97a848715fdb533b628ffa751dae128850ad4ebc96ac6ae4e01d"}, "record_name": "__cxx_record_vec2_2150e186aab2ebda", "source_record": "__cxx_record_vec2_2150e186aab2ebda"});
            (__cxx_global_cell_e262794d9997adc8dcfb5b2d().value = Boolean(true));
            let displayindex = i32(SDL_GetWindowDisplayIndex(__cxx_private_cell_1807b37dcb1d3a7c8be4b656().value));
            if (((__cxx_global_cell_a69b3d47547d48eac82bcf95().value != displayindex) || (!Boolean(__cxx_private_cell_3c52322206130a3fcc904774().value)))) {
              (__cxx_global_cell_a69b3d47547d48eac82bcf95().value = i32(displayindex));
              (__cxx_private_cell_3c52322206130a3fcc904774().value = (u32((u32(0) & 255)) & 255));
              videoGetModes((-1));
            }
            break;
          }
          case i32(5): {
            if (Boolean(__cxx_global_cell_b58ae57ccd52d0f91d0874d6().value)) {
              break;
            }
          }
          cAssignAggregate(__cxx_private_cell_6767ac62baba5bd380c8777b().value, cInitByteRecord({"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "prototype": "__cxx_record_vec2_2150e186aab2ebda", "size": 8, "union": false}, {"x": i32((ev.window.data1 & (~1))), "y": i32((ev.window.data2 & (~1)))}, null, {"__cxx_record_vec2_2150e186aab2ebda": () => __cxx_record_vec2_2150e186aab2ebda().prototype}), {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "prototype": "__cxx_record_vec2_2150e186aab2ebda", "size": 8, "union": false}}, {"abi": "source-clang-trivial-record-assignment/1", "assignment_mode": "moveAssign", "clang_assignment_signature": "vec2<int> &(vec2<int> &&) noexcept", "clang_method_id": "0x18cd39e26e0", "native_layout": {"abi": "source-record-field-storage/1", "sha256": "be8e7ec9f94d97a848715fdb533b628ffa751dae128850ad4ebc96ac6ae4e01d"}, "record_name": "__cxx_record_vec2_2150e186aab2ebda", "source_record": "__cxx_record_vec2_2150e186aab2ebda"});
          break;
          case i32(10):
          case i32(11): {
            (__cxx_global_cell_80f8e5fd148b9081d92a796f().value = Boolean((i32(ev.window.event) == i32(10))));
          }
          break;
        }
      }
      break;
      default: {
        (rv = i32(handleevents_sdlcommon(ev)));
      }
      break;
    }
  }
  return i32(rv);
}

// C/C++ source: source/build/src/sdlayer.cpp:2801
export function handleevents() {
  let rv;
  if (((Boolean(i32((__cxx_global_cell_1e0923736d676262c5e9d588().value & 2))) && Boolean(u32((cRecordObject(cRecordPointer(__cxx_global_cell_5a97be12fac9e104b96ea90d().value, {"align": 8, "arrayAlign": 8, "fields": {"cb": {"offset": 6384, "pointer": true, "size": 8}, "cvars": {"offset": 2256, "pointer": true, "size": 8}, "draw": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"cols": {"native": "Int32Array", "offset": 56, "size": 4}, "editpal": {"native": "Int32Array", "offset": 36, "size": 4}, "editshade": {"native": "Int32Array", "offset": 32, "size": 4}, "errfmtlen": {"native": "Int32Array", "offset": 64, "size": 4}, "errorfmt": {"offset": 0, "pointer": true, "size": 8}, "head": {"native": "Uint16Array", "offset": 60, "size": 2}, "highlight": {"offset": 16, "pointer": true, "size": 8}, "mode": {"native": "Int32Array", "offset": 48, "size": 4}, "promptpal": {"native": "Int32Array", "offset": 28, "size": 4}, "promptshade": {"native": "Int32Array", "offset": 24, "size": 4}, "rows": {"native": "Int32Array", "offset": 52, "size": 4}, "scrolling": {"native": "Int8Array", "offset": 62, "size": 1}, "textpal": {"native": "Int32Array", "offset": 44, "size": 4}, "textshade": {"native": "Int32Array", "offset": 40, "size": 4}, "warnfmt": {"offset": 8, "pointer": true, "size": 8}, "warnfmtlen": {"native": "Int32Array", "offset": 68, "size": 4}}, "overlaps": false, "projection": true, "size": 72, "union": false}, "offset": 2160}, "editor": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"buf": {"offset": 0, "pointer": true, "size": 8}, "end": {"native": "Int16Array", "offset": 22, "size": 2}, "len": {"native": "Int16Array", "offset": 16, "size": 2}, "pos": {"native": "Int16Array", "offset": 18, "size": 2}, "start": {"native": "Int16Array", "offset": 20, "size": 2}, "tmp": {"offset": 8, "pointer": true, "size": 8}}, "overlaps": false, "projection": true, "size": 24, "union": false}, "offset": 64}, "execdepth": {"native": "Int32Array", "offset": 6372, "size": 4}, "flags": {"native": "Uint32Array", "offset": 2248, "size": 4}, "history": {"byteRecord": {"align": 8, "arrayAlign": 8, "fields": {"buf": {"dims": [256], "offset": 0, "pointerArray": true, "size": 2048}, "exec": {"native": "Int32Array", "offset": 2064, "size": 4}, "lines": {"native": "Int32Array", "offset": 2056, "size": 4}, "maxlines": {"native": "Int32Array", "offset": 2048, "size": 4}, "pos": {"native": "Int32Array", "offset": 2052, "size": 4}, "total": {"native": "Int32Array", "offset": 2060, "size": 4}}, "overlaps": false, "projection": true, "size": 2072, "union": false}, "offset": 88}, "keycode": {"native": "Int32Array", "offset": 6376, "size": 4}, "log": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"m_lineidx": {"native": "Uint32Array", "offset": 20, "size": 4}, "m_lines": {"offset": 0, "pointer": true, "size": 8}, "m_pending": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"m_head": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"_M_b": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"_M_p": {"offset": 0, "pointer": true, "size": 8}}, "overlaps": false, "projection": true, "size": 8, "union": false}, "offset": 0}}, "overlaps": false, "projection": true, "size": 8, "union": false}, "offset": 0}}, "overlaps": false, "projection": true, "size": 8, "union": false}, "offset": 8}, "maxerrors": {"native": "Int32Array", "offset": 24, "size": 4}, "mutex": {"native": "Int32Array", "offset": 16, "size": 4}}, "overlaps": false, "projection": true, "size": 32, "union": false}, "offset": 0}, "numcvars": {"native": "Int32Array", "offset": 2252, "size": 4}, "numsymbols": {"native": "Int32Array", "offset": 6368, "size": 4}, "symbols": {"offset": 2264, "pointer": true, "size": 8}, "symbptrs": {"dims": [512], "offset": 2272, "pointerArray": true, "size": 4096}, "text": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"buf": {"offset": 0, "pointer": true, "size": 8}, "fmt": {"offset": 8, "pointer": true, "size": 8}, "lines": {"native": "Int32Array", "offset": 20, "size": 4}, "maxlines": {"native": "Int32Array", "offset": 24, "size": 4}, "pos": {"native": "Int32Array", "offset": 16, "size": 4}, "useclipboard": {"native": "Int32Array", "offset": 28, "size": 4}}, "overlaps": false, "projection": true, "size": 32, "union": false}, "offset": 32}, "version": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"buf": {"offset": 0, "pointer": true, "size": 8}, "len": {"native": "Uint8Array", "offset": 8, "size": 1}, "pal": {"native": "Uint8Array", "offset": 10, "size": 1}, "shade": {"native": "Uint8Array", "offset": 9, "size": 1}}, "overlaps": false, "projection": true, "size": 16, "union": false}, "offset": 2232}}, "overlaps": false, "projection": true, "size": 6392, "union": false})).flags & u32(4))))) && Boolean(SDL_HasClipboardText()))) {
    let text = SDL_GetClipboardText();
    OSD_HandleClipboard(text);
    SDL_free(text);
  }
  if ((Boolean(__cxx_global_cell_442ee18d0bd3b7af452b37d9().value) && __cxx_global_cell_489f4a2f5e930aaf72c81254().value)) {
    if (__cxx_global_cell_1cf0029028a3e73171a1adee().value) {
      if (Boolean(i32((__cxx_global_cell_1e0923736d676262c5e9d588().value & 16)))) {
        __cxx_global_cell_1cf0029028a3e73171a1adee().value(5, 0);
      }
      if (Boolean(i32((__cxx_global_cell_1e0923736d676262c5e9d588().value & 32)))) {
        __cxx_global_cell_1cf0029028a3e73171a1adee().value(6, 0);
      }
    }
    OSD_HandleWheel();
    (__cxx_global_cell_1e0923736d676262c5e9d588().value = i32((__cxx_global_cell_1e0923736d676262c5e9d588().value & (~i32((16 | 32))))));
  }
  (rv = i32(handleevents_pollsdl()));
  (__cxx_global_cell_442ee18d0bd3b7af452b37d9().value = i32(0));
  timerUpdateClock();
  communityapiRunCallbacks();
  if (((!Boolean(__cxx_global_cell_f0c9c3446e396d6353338d7e().value)) && Boolean(__cxx_private_cell_6767ac62baba5bd380c8777b().value.x))) {
    if ((__cxx_global_cell_6fba320e7d23de23519fe332().value == 200)) {
      videoSetGameMode((u32(__cxx_global_cell_b58ae57ccd52d0f91d0874d6().value) & 255), __cxx_private_cell_6767ac62baba5bd380c8777b().value.x, __cxx_private_cell_6767ac62baba5bd380c8777b().value.y, __cxx_global_cell_b3926346e92cac557f00175c().value, __cxx_global_cell_46fbe924187022a575efe0a8().value);
    } else {
      videoSet2dMode((u32(__cxx_global_cell_b58ae57ccd52d0f91d0874d6().value) & 255), __cxx_private_cell_6767ac62baba5bd380c8777b().value.x, __cxx_private_cell_6767ac62baba5bd380c8777b().value.y, __cxx_global_cell_46fbe924187022a575efe0a8().value);
    }
    cAssignAggregate(__cxx_private_cell_6767ac62baba5bd380c8777b().value, cInitByteRecord({"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "prototype": "__cxx_record_vec2_2150e186aab2ebda", "size": 8, "union": false}, {}, null, {"__cxx_record_vec2_2150e186aab2ebda": () => __cxx_record_vec2_2150e186aab2ebda().prototype}), {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "prototype": "__cxx_record_vec2_2150e186aab2ebda", "size": 8, "union": false}}, {"abi": "source-clang-trivial-record-assignment/1", "assignment_mode": "moveAssign", "clang_assignment_signature": "vec2<int> &(vec2<int> &&) noexcept", "clang_method_id": "0x18cd39e26e0", "native_layout": {"abi": "source-record-field-storage/1", "sha256": "be8e7ec9f94d97a848715fdb533b628ffa751dae128850ad4ebc96ac6ae4e01d"}, "record_name": "__cxx_record_vec2_2150e186aab2ebda", "source_record": "__cxx_record_vec2_2150e186aab2ebda"});
  }
  startwin_idle(null);
  return i32(rv);
}

// C/C++ source: source/build/include/compat.h:1235
export function Bstrncpyz__header_bcf6245401e3(dst, src, n) {
  if ((n > u64(0))) {
    memcpy(dst, src, (min__template_c237f4424e2bda8a(((__cxx_lvalue_0) => cRef(() => __cxx_lvalue_0, () => { throw new TypeError("const C++ reference write"); }))(u64((BigInt(strlen(src)) + BigInt(u64(1))))), ((__cxx_lvalue_1) => cRef(() => __cxx_lvalue_1, () => { throw new TypeError("const C++ reference write"); }))(u64((BigInt(n) - BigInt(u64(1))))))).value);
    ((cDeref(cPointerOffset(dst, u64((BigInt(n) - BigInt(u64(1)))), Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32(0) & 255));
  }
  return dst;
}

export function ARRAY_SIZE__header_0e5dad7260e0(arg0) {
  return u64(32n);
}

// C/C++ source: source/build/include/compat.h:1367
export function engineDestroyAllocator__header_912759590fbb() {
  Destroy__cxx_static_777d0ae31c789182(__cxx_global_cell_11016d3c7177543e564ab46c().value);
}

// C/C++ source: source/build/src/sdlkeytrans.cpp:144
export function buildkeytranslationtable__header_0624c58d148e() {
  memset(keytranslation__header_global_2a81fca88473fd62, 0, 512);
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 42, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(14) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 43, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(15) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 40, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(28) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 72, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(89) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 41, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(1) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 44, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(57) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 54, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(51) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 100, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(86) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 45, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(12) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 55, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(52) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 56, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(53) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 39, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(11) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 30, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(2) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 31, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(3) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 32, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(4) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 33, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(5) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 34, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(6) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 35, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(7) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 36, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(8) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 37, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(9) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 38, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(10) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 51, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(39) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 52, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(40) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 46, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(13) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 47, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(26) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 49, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(43) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 48, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(27) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 4, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(30) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 5, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(48) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 6, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(46) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 7, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(32) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 8, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(18) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 9, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(33) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 10, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(34) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 11, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(35) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 12, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(23) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 13, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(36) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 14, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(37) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 15, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(38) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 16, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(50) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 17, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(49) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 18, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(24) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 19, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(25) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 20, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(16) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 21, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(19) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 22, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(31) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 23, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(20) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 24, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(22) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 25, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(47) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 26, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(17) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 27, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(45) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 28, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(21) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 29, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(44) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 76, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(211) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 98, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(82) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 89, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(79) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 90, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(80) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 91, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(81) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 92, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(75) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 93, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(76) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 216, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(76) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 156, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(76) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 94, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(77) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 95, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(71) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 96, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(72) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 97, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(73) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 99, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(83) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 84, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(181) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 85, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(55) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 86, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(74) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 87, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(78) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 88, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(156) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 82, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(200) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 81, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(208) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 79, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(205) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 80, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(203) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 73, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(210) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 74, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(199) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 77, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(207) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 75, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(201) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 78, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(209) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 58, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(59) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 59, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(60) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 60, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(61) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 61, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(62) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 62, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(63) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 63, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(64) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 64, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(65) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 65, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(66) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 66, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(67) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 67, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(68) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 68, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(87) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 69, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(88) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 83, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(69) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 57, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(58) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 71, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(70) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 229, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(54) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 225, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(42) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 228, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(157) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 224, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(29) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 230, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(184) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 226, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(56) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 227, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(219) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 231, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(220) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 154, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(84) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 118, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(221) & 255)) & 255));
  ((cDeref(cPointerOffset(keytranslation__header_global_2a81fca88473fd62, 53, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(41) & 255)) & 255));
  return i32(0);
}

// C/C++ source: source/build/include/compat.h:1428
export function xaligned_alloc__header_a6ee02102c42(alignment, size) {
  let ptr = Alloc__cxx_static_e0036cfb06bcfe42(__cxx_global_cell_11016d3c7177543e564ab46c().value, size, alignment);
  if (cPointerCompare(ptr, null, "!=")) {
    return ptr;
  }
  handle_memerr(i32(size));
  __builtin_unreachable();
}

// C/C++ source: source/build/include/compat.h:1450
export function xaligned_free__header_8fde0869932d(ptr) {
  Free__cxx_static_0dfd3f42f0dc2c05(__cxx_global_cell_11016d3c7177543e564ab46c().value, ptr);
}

// C/C++ source: source/build/include/compat.h:1449
export function xfree__header_8455ed0a4ad7(ptr) {
  Free__cxx_static_0dfd3f42f0dc2c05(__cxx_global_cell_11016d3c7177543e564ab46c().value, ptr);
}

// C/C++ source: source/build/include/compat.h:1400
export function xcalloc__header_fb596e059141(nmemb, size) {
  let siz = u64((BigInt(nmemb) * BigInt(size)));
  let ptr = Alloc__cxx_static_e0036cfb06bcfe42(__cxx_global_cell_11016d3c7177543e564ab46c().value, siz, u64(16));
  if (cPointerCompare(ptr, null, "!=")) {
    memset(ptr, 0, siz);
    return ptr;
  }
  handle_memerr(i32(size));
  __builtin_unreachable();
}

export function SILENCE_UNUSED__header_07304f9ee8ae(arg0, arg1) {

}

// C/C++ source: @sysroot/usr/include/c++/12/bits/stl_algobase.h:230
export function min__template_774131ccff66371d(__a, __b) {
  if ((__b.value < __a.value)) {
    return __b;
  }
  return __a;
}

export function SILENCE_UNUSED__header_25eb5216ac4d(arg0, arg1) {

}

export function ARRAY_SIZE__header_a7771eb202e2(arg0) {
  return u64(7n);
}

export function ARRAY_SIZE__header_c8618bd4f297(arg0) {
  return u64(22n);
}

// C/C++ source: source/build/include/compat.h:1378
export function xstrdup__header_96c3f6dd42f5(s) {
  let len = i32(u64((BigInt(strlen(s)) + BigInt(u64(1)))));
  let ptr = cTypedPointer(Alloc__cxx_static_e0036cfb06bcfe42(__cxx_global_cell_11016d3c7177543e564ab46c().value, u64(len), u64(16)), Uint8Array);
  if (cPointerCompare(ptr, null, "!=")) {
    strcpy(ptr, s);
    ((cDeref(cPointerOffset(ptr, i32((len - 1)), Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32(0) & 255));
    return ptr;
  }
  handle_memerr(len);
  __builtin_unreachable();
}

export function clamp__header_3b54a66910be(__cxx_in, min, max) {
  return i32(((__cxx_in <= i32(min)) ? i32(min) : ((__cxx_in >= i32(max)) ? i32(max) : __cxx_in)));
}

// C/C++ source: source/build/include/pragmas.h:321
export function klabs__header_915012986000(a) {
  return i32(abs(a));
}

// C/C++ source: @sysroot/usr/include/c++/12/bits/stl_algobase.h:254
export function max__template_9f711f2400ba566e(__a, __b) {
  if ((__a.value < __b.value)) {
    return __b;
  }
  return __a;
}

// C/C++ source: @sysroot/usr/include/c++/12/bits/stl_algobase.h:230
export function min__template_d0e4358054a560bb(__a, __b) {
  if ((__b.value < __a.value)) {
    return __b;
  }
  return __a;
}

export function SILENCE_UNUSED__header_6c4dd990742e(arg0, arg1) {

}

// C/C++ source: source/build/include/baselayer.h:311
export function keyBufferFull__header_2416764f7b64() {
  return i32((i32((i32((i32(__cxx_global_cell_ee6f4502eccd328f27b46fb8().value) + 1)) & i32((64 - 1)))) == i32(__cxx_global_cell_a6fc8c10b0aec7fd31285ec6().value)));
}

// C/C++ source: source/build/include/baselayer.h:316
export function keyBufferInsert__header_d7a503e0bd19(code) {
  ((cDeref(cPointerOffset(g_keyAsciiFIFO, __cxx_global_cell_ee6f4502eccd328f27b46fb8().value, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32(code) & 255));
  (__cxx_global_cell_ee6f4502eccd328f27b46fb8().value = (u32((u32(i32((i32((i32(__cxx_global_cell_ee6f4502eccd328f27b46fb8().value) + 1)) & i32((64 - 1))))) & 255)) & 255));
}

// C/C++ source: @sysroot/usr/include/c++/12/bits/stl_algobase.h:230
export function min__template_c237f4424e2bda8a(__a, __b) {
  if ((__b.value < __a.value)) {
    return __b;
  }
  return __a;
}
