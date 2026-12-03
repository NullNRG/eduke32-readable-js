// Source-first C/C++ -> JavaScript (original identifiers/structured statements).
// Original translation unit: source/build/src/common.cpp
// Status: partial STRICT semantic conversion, not a full engine module.
// Narrowing helpers preserve C integer widths; no CPU/opcode interpreter.
import { Alloc__cxx_static_e0036cfb06bcfe42 } from "./smmalloc_generic.cpp.mjs";
import { Free__cxx_static_0dfd3f42f0dc2c05 } from "./smmalloc_generic.cpp.mjs";
import { abs } from "./engine.cpp.mjs";
import { __cxx_global_cell_e493776e01f353d2a6806578 } from "./engine.cpp.mjs";
import { buildprint_internal____header_0d70ed0a9bc6 } from "./common.cpp.mjs";
import { __cxx_global_cell_56606cfee73eb8d6c7d57541 } from "./sdlayer.cpp.mjs";
import { clearbuf } from "./pragmas.cpp.mjs";
import { close } from "../../../browser-abi/libc_provider.mjs";
import { current_verbosity_cutoff } from "./loguru.cpp.mjs";
import { __cxx_global_cell_bb20f7f3674f33a33d515ebc } from "./engine.cpp.mjs";
import { findfrompath } from "./vfs.cpp.mjs";
import { __cxx_global_cell_f0c9c3446e396d6353338d7e } from "./sdlayer.cpp.mjs";
import { fstat } from "../../../browser-abi/libc_provider.mjs";
import { __cxx_global_cell_d0bf40931b0c2bbed6177e3e } from "./common.cpp.mjs";
import { __cxx_global_cell_9afcf601d9d7790547fa4ab2 } from "./common.cpp.mjs";
import { __cxx_global_cell_64336b74df686a41ba0b80a3 } from "./common.cpp.mjs";
import { __cxx_global_cell_11016d3c7177543e564ab46c } from "./compat.cpp.mjs";
import { __cxx_global_cell_079877be927e9ceeb785b6a6 } from "./baselayer.cpp.mjs";
import { handle_memerr } from "./compat.cpp.mjs";
import { initputs } from "./baselayer.cpp.mjs";
import { kclose } from "./vfs.cpp.mjs";
import { klistfree } from "./vfs.cpp.mjs";
import { klistpath } from "./vfs.cpp.mjs";
import { kopen4load } from "./vfs.cpp.mjs";
import { kzfindfile } from "./kplib.cpp.mjs";
import { kzfindfilestart } from "./kplib.cpp.mjs";
import { loguru_log } from "../../../browser-abi/loguru_provider.mjs";
import { memcpy } from "../../../browser-abi/libc_provider.mjs";
import { memset } from "../../../browser-abi/libc_provider.mjs";
import { open } from "../../../browser-abi/libc_provider.mjs";
import { __cxx_global_cell_787e3556986da6109d0447e0 } from "./vfs.cpp.mjs";
import { read } from "../../../browser-abi/libc_provider.mjs";
import { __cxx_global_cell_f42b7bf492951f79b8f131ab } from "./rev.cpp.mjs";
import { scriptfile_gettoken } from "./scriptfile.cpp.mjs";
import { snprintf } from "../../../browser-abi/libc_provider.mjs";
import { strcasecmp } from "../../../browser-abi/libc_provider.mjs";
import { strcat } from "../../../browser-abi/libc_provider.mjs";
import { strcpy } from "../../../browser-abi/libc_provider.mjs";
import { strlen } from "../../../browser-abi/libc_provider.mjs";
import { strncmp } from "../../../browser-abi/libc_provider.mjs";
import { __cxx_global_cell_ce636929c03d679219ea2982 } from "./engine.cpp.mjs";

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

function i32(value) { return typeof value === "bigint" ? Number(BigInt.asIntN(32,value)) : Number(value) | 0; }
function u32(value) { return typeof value === "bigint" ? Number(BigInt.asUintN(32,value)) : Number(value) >>> 0; }
function i64(value) { return BigInt.asIntN(64, BigInt(value)); }
function u64(value) { return BigInt.asUintN(64, BigInt(value)); }


const clz64 = value => {let v=BigInt.asUintN(64,BigInt(value));if(v===0n)return 64;let n=0;while((v&(1n<<63n))===0n){v<<=1n;n++;}return n;};
const ctz64 = (value,width) => {let v=BigInt.asUintN(width,BigInt(value));if(v===0n)return width;let n=0;while((v&1n)===0n){v>>=1n;n++;}return n;};
const popcnt = value => {let v=value,n=0;while(v){v&=v-1n;n++;}return n;};

const __builtin_unreachable = () => { throw new Error("C++ undefined behavior: reached __builtin_unreachable"); };
// C/C++ source: source/build/src/common.cpp:13
const __cxx_literal_6fb9e373f42bcb1fb633 = Uint8Array.from([66, 117, 105, 108, 116, 32, 0]);
const __cxx_literal_c22c382d9af82833c439 = Uint8Array.from([44, 32, 99, 108, 97, 110, 103, 32, 0]);
const __cxx_literal_e802279b57b0c3b6ff0c = Uint8Array.from([46, 0]);
const __cxx_literal_68de9048117440358334 = Uint8Array.from([46, 0]);
const __cxx_literal_91b6e6d40cd58c29519e = Uint8Array.from([44, 32, 54, 52, 45, 98, 105, 116, 0]);
export function PrintBuildInfo() {
  buildprint__template_f9afed7b2d797a38(__cxx_literal_6fb9e373f42bcb1fb633, __cxx_global_cell_f42b7bf492951f79b8f131ab().value, __cxx_literal_c22c382d9af82833c439, 23, __cxx_literal_e802279b57b0c3b6ff0c, 1, __cxx_literal_68de9048117440358334, 3, __cxx_literal_91b6e6d40cd58c29519e);
}

// C/C++ source: source/build/src/common.cpp:67
export function clearDefNamePtr() {
  xfree__header_770cdbf1bec2(__cxx_global_cell_64336b74df686a41ba0b80a3().value);
}

// C/C++ source: source/build/src/common.cpp:79
const __cxx_literal_c64a0566115c03ec8b09 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 99, 111, 109, 109, 111, 110, 46, 99, 112, 112, 0]);
const __cxx_literal_0ab15ed42e2cf8007b5e = Uint8Array.from([85, 115, 105, 110, 103, 32, 46, 100, 101, 102, 32, 102, 105, 108, 101, 32, 37, 115, 0]);
export function G_AddDef(buffer) {
  clearDefNamePtr();
  (__cxx_global_cell_64336b74df686a41ba0b80a3().value = dup_filename__header_d2093d2667d7(buffer));
  ((i32(0) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(0), __cxx_literal_c64a0566115c03ec8b09, u32(83), __cxx_literal_0ab15ed42e2cf8007b5e, __cxx_global_cell_64336b74df686a41ba0b80a3().value));
}

// C/C++ source: source/build/src/common.cpp:86
export function G_AddDefModule(buffer) {
  __cxx_global_cell_9afcf601d9d7790547fa4ab2().value.append(xstrdup__header_345670e46ed9(buffer));
}

// C/C++ source: source/build/src/common.cpp:92
export function G_AddClipMap(buffer) {
  __cxx_global_cell_d0bf40931b0c2bbed6177e3e().value.append(xstrdup__header_345670e46ed9(buffer));
}

// C/C++ source: source/build/src/common.cpp:100
export function getatoken(sf, tl, ntokens) {
  let tok;
  let i;
  if ((!sf)) {
    return i32(-1);
  }
  (tok = scriptfile_gettoken(sf));
  if ((!tok)) {
    return i32(-2);
  }
  for ((i = i32((ntokens - 1))); (i >= 0); ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = i32((previous - 1)); __cxx_lvalue_0.value = next; return previous; })(cRef(() => i, __cxx_lvalue_1 => { i = __cxx_lvalue_1; }))) {
    if ((!Boolean(strcasecmp(tok, (cPointerElementRef(cRecordPointer(tl, {"align": 8, "arrayAlign": 1, "fields": {"text": {"offset": 0, "pointer": true, "size": 8}, "tokenid": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), i).value).text)))) {
      return i32((cPointerElementRef(cRecordPointer(tl, {"align": 8, "arrayAlign": 1, "fields": {"text": {"offset": 0, "pointer": true, "size": 8}, "tokenid": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 16, "union": false}, {}), i).value).tokenid);
    }
  }
  return i32(-1);
}

// C/C++ source: source/build/src/common.cpp:119
export function G_CheckCmdSwitch(argc, argv, str) {
  let i;
  for ((i = i32(0)); (i < argc); ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = i32((previous + 1)); __cxx_lvalue_0.value = next; return previous; })(cRef(() => i, __cxx_lvalue_1 => { i = __cxx_lvalue_1; }))) {
    if ((str && (!Boolean(strcasecmp((cPointerElementRef(argv, i).value), str))))) {
      return i32(1);
    }
  }
  return i32(0);
}

// C/C++ source: source/build/src/common.cpp:132
export function testkopen(filename, searchfirst) {
  let fd = i32(kopen4load(filename, searchfirst));
  if ((fd != (-1))) {
    kclose(fd);
  }
  return i32((fd != (-1)));
}

// C/C++ source: source/build/src/common.cpp:141
const __cxx_literal_c7367463753e64265579 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 99, 111, 109, 109, 111, 110, 46, 99, 112, 112, 0]);
const __cxx_literal_796f67412156f10e70d1 = Uint8Array.from([70, 105, 108, 101, 32, 37, 115, 32, 110, 111, 116, 32, 102, 111, 117, 110, 100, 0]);
export function check_file_exist(fn) {
  let opsm = i32(__cxx_global_cell_787e3556986da6109d0447e0().value);
  let tfn;
  const __cxx_lvalue_0 = cRef(() => tfn, __cxx_lvalue_1 => { tfn = __cxx_lvalue_1; });
  (__cxx_global_cell_787e3556986da6109d0447e0().value = i32(1));
  if ((findfrompath(fn, __cxx_lvalue_0) < 0)) {
    let buf = cZeroAggregate({"array": "Uint8Array", "dims": [256]});
    strcpy(buf, fn);
    kzfindfilestart(buf);
    if ((!Boolean(kzfindfile(buf)))) {
      ((i32(-2) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-2), __cxx_literal_c7367463753e64265579, u32(158), __cxx_literal_796f67412156f10e70d1, fn));
      (__cxx_global_cell_787e3556986da6109d0447e0().value = i32(opsm));
      return i32(1);
    }
  } else {
    xfree__header_770cdbf1bec2(tfn);
  }
  (__cxx_global_cell_787e3556986da6109d0447e0().value = i32(opsm));
  return i32(0);
}

// C/C++ source: source/build/src/common.cpp:172
export function fnlist_clearnames(fnl) {
  klistfree(cRecordObject(cRecordPointer(fnl, {"align": 8, "arrayAlign": 1, "fields": {"finddirs": {"offset": 0, "pointer": true, "size": 8}, "findfiles": {"offset": 8, "pointer": true, "size": 8}, "numdirs": {"native": "Int32Array", "offset": 16, "size": 4}, "numfiles": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 24, "union": false}, {})).finddirs);
  klistfree(cRecordObject(cRecordPointer(fnl, {"align": 8, "arrayAlign": 1, "fields": {"finddirs": {"offset": 0, "pointer": true, "size": 8}, "findfiles": {"offset": 8, "pointer": true, "size": 8}, "numdirs": {"native": "Int32Array", "offset": 16, "size": 4}, "numfiles": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 24, "union": false}, {})).findfiles);
  (cRecordObject(cRecordPointer(fnl, {"align": 8, "arrayAlign": 1, "fields": {"finddirs": {"offset": 0, "pointer": true, "size": 8}, "findfiles": {"offset": 8, "pointer": true, "size": 8}, "numdirs": {"native": "Int32Array", "offset": 16, "size": 4}, "numfiles": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 24, "union": false}, {})).finddirs = (cRecordObject(cRecordPointer(fnl, {"align": 8, "arrayAlign": 1, "fields": {"finddirs": {"offset": 0, "pointer": true, "size": 8}, "findfiles": {"offset": 8, "pointer": true, "size": 8}, "numdirs": {"native": "Int32Array", "offset": 16, "size": 4}, "numfiles": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 24, "union": false}, {})).findfiles = null));
  (cRecordObject(cRecordPointer(fnl, {"align": 8, "arrayAlign": 1, "fields": {"finddirs": {"offset": 0, "pointer": true, "size": 8}, "findfiles": {"offset": 8, "pointer": true, "size": 8}, "numdirs": {"native": "Int32Array", "offset": 16, "size": 4}, "numfiles": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 24, "union": false}, {})).numfiles = i32((cRecordObject(cRecordPointer(fnl, {"align": 8, "arrayAlign": 1, "fields": {"finddirs": {"offset": 0, "pointer": true, "size": 8}, "findfiles": {"offset": 8, "pointer": true, "size": 8}, "numdirs": {"native": "Int32Array", "offset": 16, "size": 4}, "numfiles": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 24, "union": false}, {})).numdirs = i32(0))));
}

// C/C++ source: source/build/src/common.cpp:184
const __cxx_literal_9dc1469e2d33a6f75ebd = Uint8Array.from([42, 0]);
export function fnlist_getnames(fnl, dirname, pattern, dirflags, fileflags) {
  let r;
  fnlist_clearnames(fnl);
  if ((dirflags != (-1))) {
    (cRecordObject(cRecordPointer(fnl, {"align": 8, "arrayAlign": 1, "fields": {"finddirs": {"offset": 0, "pointer": true, "size": 8}, "findfiles": {"offset": 8, "pointer": true, "size": 8}, "numdirs": {"native": "Int32Array", "offset": 16, "size": 4}, "numfiles": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 24, "union": false}, {})).finddirs = klistpath(dirname, __cxx_literal_9dc1469e2d33a6f75ebd, i32((i32(2) | dirflags))));
  }
  if ((fileflags != (-1))) {
    (cRecordObject(cRecordPointer(fnl, {"align": 8, "arrayAlign": 1, "fields": {"finddirs": {"offset": 0, "pointer": true, "size": 8}, "findfiles": {"offset": 8, "pointer": true, "size": 8}, "numdirs": {"native": "Int32Array", "offset": 16, "size": 4}, "numfiles": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 24, "union": false}, {})).findfiles = klistpath(dirname, pattern, i32((i32(1) | fileflags))));
  }
  for ((r = cRecordObject(cRecordPointer(fnl, {"align": 8, "arrayAlign": 1, "fields": {"finddirs": {"offset": 0, "pointer": true, "size": 8}, "findfiles": {"offset": 8, "pointer": true, "size": 8}, "numdirs": {"native": "Int32Array", "offset": 16, "size": 4}, "numfiles": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 24, "union": false}, {})).finddirs); r; (r = cRecordObject(cRecordPointer(r, {"align": 8, "arrayAlign": 1, "fields": {"name": {"offset": 0, "pointer": true, "size": 8}, "next": {"offset": 16, "pointer": true, "size": 8}, "prev": {"offset": 24, "pointer": true, "size": 8}, "source": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Int32Array", "offset": 8, "size": 4}, "usera": {"offset": 32, "pointer": true, "size": 8}, "userb": {"offset": 40, "pointer": true, "size": 8}}, "overlaps": false, "size": 48, "union": false}, {})).next)) {
    ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = i32((previous + 1)); __cxx_lvalue_0.value = next; return previous; })(cObjectFieldRef(cRecordObject(cRecordPointer(fnl, {"align": 8, "arrayAlign": 1, "fields": {"finddirs": {"offset": 0, "pointer": true, "size": 8}, "findfiles": {"offset": 8, "pointer": true, "size": 8}, "numdirs": {"native": "Int32Array", "offset": 16, "size": 4}, "numfiles": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 24, "union": false}, {})), "numdirs"));
  }
  for ((r = cRecordObject(cRecordPointer(fnl, {"align": 8, "arrayAlign": 1, "fields": {"finddirs": {"offset": 0, "pointer": true, "size": 8}, "findfiles": {"offset": 8, "pointer": true, "size": 8}, "numdirs": {"native": "Int32Array", "offset": 16, "size": 4}, "numfiles": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 24, "union": false}, {})).findfiles); r; (r = cRecordObject(cRecordPointer(r, {"align": 8, "arrayAlign": 1, "fields": {"name": {"offset": 0, "pointer": true, "size": 8}, "next": {"offset": 16, "pointer": true, "size": 8}, "prev": {"offset": 24, "pointer": true, "size": 8}, "source": {"native": "Int32Array", "offset": 12, "size": 4}, "type": {"native": "Int32Array", "offset": 8, "size": 4}, "usera": {"offset": 32, "pointer": true, "size": 8}, "userb": {"offset": 40, "pointer": true, "size": 8}}, "overlaps": false, "size": 48, "union": false}, {})).next)) {
    ((__cxx_lvalue_1) => { const previous = __cxx_lvalue_1.value; const next = i32((previous + 1)); __cxx_lvalue_1.value = next; return previous; })(cObjectFieldRef(cRecordObject(cRecordPointer(fnl, {"align": 8, "arrayAlign": 1, "fields": {"finddirs": {"offset": 0, "pointer": true, "size": 8}, "findfiles": {"offset": 8, "pointer": true, "size": 8}, "numdirs": {"native": "Int32Array", "offset": 16, "size": 4}, "numfiles": {"native": "Int32Array", "offset": 20, "size": 4}}, "overlaps": false, "size": 24, "union": false}, {})), "numfiles"));
  }
  return i32(0);
}

// C/C++ source: source/build/src/common.cpp:210
const __cxx_literal_73a8214f4104daca14b9 = Uint8Array.from([37, 115, 37, 115, 0]);
const __cxx_literal_901b328436400eb895d8 = Uint8Array.from([0]);
export function maybe_append_ext(wbuf, wbufsiz, fn, ext) {
  let slen = i32(strlen(fn));
  let extslen = i32(strlen(ext));
  let haveext = i32(((slen >= extslen) && (strcasecmp(cPointerOffset(fn, i32((slen - extslen)), Uint8Array.BYTES_PER_ELEMENT), ext) == 0)));
  (i64(cSourceAddresses.encode(wbuf)) != i64(cSourceAddresses.encode(fn)));
  return i32((snprintf(wbuf, u64(wbufsiz), __cxx_literal_73a8214f4104daca14b9, fn, (Boolean(haveext) ? __cxx_literal_901b328436400eb895d8 : ext)) >= wbufsiz));
}

// C/C++ source: source/build/src/common.cpp:222
export function ldist(s1, s2) {
  let sp1 = cRecordPointer(s1, {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, {});
  let sp2 = cRecordPointer(s2, {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, {});
  return i32((sepldist__header_496423dea1b3(i32((cRecordObject(cRecordPointer(sp1, {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, {})).x - cRecordObject(cRecordPointer(sp2, {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, {})).x)), i32((cRecordObject(cRecordPointer(sp1, {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, {})).y - cRecordObject(cRecordPointer(sp2, {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, {})).y))) + i32((__cxx_global_cell_bb20f7f3674f33a33d515ebc().value != i32(2147483647)))));
}

// C/C++ source: source/build/src/common.cpp:230
export function dist(s1, s2) {
  let sp1 = cRecordPointer(s1, {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}, "z": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "__cxx_anonymous_1": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"d": {"native": "Int32Array", "offset": 0, "size": 4}, "u": {"native": "Int32Array", "offset": 4, "size": 4}, "v": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "xy": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}}, "overlaps": true, "size": 12, "union": true}, "offset": 0}}, "overlaps": true, "size": 12, "union": false}, {});
  let sp2 = cRecordPointer(s2, {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}, "z": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "__cxx_anonymous_1": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"d": {"native": "Int32Array", "offset": 0, "size": 4}, "u": {"native": "Int32Array", "offset": 4, "size": 4}, "v": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "xy": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}}, "overlaps": true, "size": 12, "union": true}, "offset": 0}}, "overlaps": true, "size": 12, "union": false}, {});
  return i32(sepdist__header_7a5559b1a3d7(i32((cRecordObject(cRecordPointer(sp1, {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}, "z": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "__cxx_anonymous_1": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"d": {"native": "Int32Array", "offset": 0, "size": 4}, "u": {"native": "Int32Array", "offset": 4, "size": 4}, "v": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "xy": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}}, "overlaps": true, "size": 12, "union": true}, "offset": 0}}, "overlaps": true, "size": 12, "union": false}, {})).__cxx_anonymous_0.__cxx_anonymous_0.x - cRecordObject(cRecordPointer(sp2, {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}, "z": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "__cxx_anonymous_1": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"d": {"native": "Int32Array", "offset": 0, "size": 4}, "u": {"native": "Int32Array", "offset": 4, "size": 4}, "v": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "xy": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}}, "overlaps": true, "size": 12, "union": true}, "offset": 0}}, "overlaps": true, "size": 12, "union": false}, {})).__cxx_anonymous_0.__cxx_anonymous_0.x)), i32((cRecordObject(cRecordPointer(sp1, {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}, "z": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "__cxx_anonymous_1": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"d": {"native": "Int32Array", "offset": 0, "size": 4}, "u": {"native": "Int32Array", "offset": 4, "size": 4}, "v": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "xy": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}}, "overlaps": true, "size": 12, "union": true}, "offset": 0}}, "overlaps": true, "size": 12, "union": false}, {})).__cxx_anonymous_0.__cxx_anonymous_0.y - cRecordObject(cRecordPointer(sp2, {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}, "z": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "__cxx_anonymous_1": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"d": {"native": "Int32Array", "offset": 0, "size": 4}, "u": {"native": "Int32Array", "offset": 4, "size": 4}, "v": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "xy": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}}, "overlaps": true, "size": 12, "union": true}, "offset": 0}}, "overlaps": true, "size": 12, "union": false}, {})).__cxx_anonymous_0.__cxx_anonymous_0.y)), i32((cRecordObject(cRecordPointer(sp1, {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}, "z": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "__cxx_anonymous_1": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"d": {"native": "Int32Array", "offset": 0, "size": 4}, "u": {"native": "Int32Array", "offset": 4, "size": 4}, "v": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "xy": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}}, "overlaps": true, "size": 12, "union": true}, "offset": 0}}, "overlaps": true, "size": 12, "union": false}, {})).__cxx_anonymous_0.__cxx_anonymous_0.z - cRecordObject(cRecordPointer(sp2, {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}, "z": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "__cxx_anonymous_1": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"d": {"native": "Int32Array", "offset": 0, "size": 4}, "u": {"native": "Int32Array", "offset": 4, "size": 4}, "v": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "xy": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}}, "overlaps": true, "size": 12, "union": true}, "offset": 0}}, "overlaps": true, "size": 12, "union": false}, {})).__cxx_anonymous_0.__cxx_anonymous_0.z))));
}

// C/C++ source: source/build/src/common.cpp:237
export function FindDistance2D(x, y) {
  return i32(sepldist__header_496423dea1b3(x, y));
}

// C/C++ source: source/build/src/common.cpp:242
export function FindDistance3D(x, y, z) {
  return i32(sepdist__header_7a5559b1a3d7(x, y, z));
}

// C/C++ source: source/build/src/common.cpp:249
export function COMMON_clearbackground(numcols, numrows) {
  (numcols = i32(numcols));
  clearbuf(cTypedPointer(cSourceAddresses.decode(i64((BigInt(__cxx_global_cell_f0c9c3446e396d6353338d7e().value) + BigInt(i64(i32(Math.imul(0, __cxx_global_cell_56606cfee73eb8d6c7d57541().value))))))), Uint8Array), i32((i32(Math.imul(__cxx_global_cell_56606cfee73eb8d6c7d57541().value, (min__template_774131ccff66371d(__cxx_global_cell_ce636929c03d679219ea2982(), ((__cxx_lvalue_0) => cRef(() => __cxx_lvalue_0, () => { throw new TypeError("const C++ reference write"); }))(i32((i32(Math.imul(numrows, 8)) + 8))))).value)) >> 2)), i32(Math.imul(i32(__cxx_global_cell_e493776e01f353d2a6806578().value), 16843009)));
}

// C/C++ source: source/build/src/common.cpp:315
export function KeyValues_SkipWhitespace(buf, bufend) {
  while (Boolean(1)) {
    while ((cPointerCompare(buf.value, bufend, "<") && ((((i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(32)) || (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(10))) || (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(13))) || (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(9))))) {
      ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_0.value = next; return next; })(buf);
    }
    if (((cPointerCompare(cPointerOffset(buf.value, 2, Uint8Array.BYTES_PER_ELEMENT, true), bufend, "<") && (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(47))) && (i32((cDeref(cPointerOffset(buf.value, 1, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(47)))) {
      (buf.value = cPointerOffset(buf.value, 2, Uint8Array.BYTES_PER_ELEMENT));
      while (((cPointerCompare(buf.value, bufend, "<") && (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) != i32(10))) && (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) != i32(13)))) {
        ((__cxx_lvalue_1) => { const previous = __cxx_lvalue_1.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_1.value = next; return next; })(buf);
      }
      continue;
    }
    break;
  }
}

// C/C++ source: source/build/src/common.cpp:336
export function KeyValues_SkipToEndOfNormalizedToken(buf, bufend) {
  ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_0.value = next; return next; })(buf);
  while ((cPointerCompare(buf.value, bufend, "<") && (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) != i32(0)))) {
    ((__cxx_lvalue_1) => { const previous = __cxx_lvalue_1.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_1.value = next; return next; })(buf);
  }
  while ((cPointerCompare(buf.value, bufend, "<") && (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(0)))) {
    ((__cxx_lvalue_2) => { const previous = __cxx_lvalue_2.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_2.value = next; return next; })(buf);
  }
}

// C/C++ source: source/build/src/common.cpp:344
export function KeyValues_SkipToEndOfQuotedToken(buf, bufend) {
  ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_0.value = next; return next; })(buf);
  while (cPointerCompare(buf.value, bufend, "<")) {
    if (((cPointerCompare(cPointerOffset(buf.value, 2, Uint8Array.BYTES_PER_ELEMENT, true), bufend, "<") && (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(92))) && (i32((cDeref(cPointerOffset(buf.value, 1, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(34)))) {
      (buf.value = cPointerOffset(buf.value, 2, Uint8Array.BYTES_PER_ELEMENT));
    } else {
      if ((i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(34))) {
        ((__cxx_lvalue_1) => { const previous = __cxx_lvalue_1.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_1.value = next; return next; })(buf);
        break;
      } else {
        ((__cxx_lvalue_2) => { const previous = __cxx_lvalue_2.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_2.value = next; return next; })(buf);
      }
    }
  }
}

// C/C++ source: source/build/src/common.cpp:360
export function KeyValues_SkipToEndOfUnquotedToken(buf, bufend) {
  while ((((((cPointerCompare(buf.value, bufend, "<") && (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) != i32(32))) && (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) != i32(10))) && (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) != i32(13))) && (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) != i32(9))) && (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) != i32(0)))) {
    ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_0.value = next; return next; })(buf);
  }
}

// C/C++ source: source/build/src/common.cpp:365
export function KeyValues_SkipNextWhatever(buf, bufend) {
  KeyValues_SkipWhitespace(buf, bufend);
  if (cPointerCompare(buf.value, bufend, ">=")) {
    return;
  }
  if ((i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(123))) {
    ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_0.value = next; return next; })(buf);
    do {
      KeyValues_SkipNextWhatever(buf, bufend);
    } while ((cPointerCompare(buf.value, bufend, "<") && (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) != i32(125))));
    if (cPointerCompare(buf.value, bufend, "<")) {
      ((__cxx_lvalue_1) => { const previous = __cxx_lvalue_1.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_1.value = next; return next; })(buf);
    }
  } else {
    if ((i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(0))) {
      KeyValues_SkipToEndOfNormalizedToken(buf, bufend);
    } else {
      if ((i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(34))) {
        KeyValues_SkipToEndOfQuotedToken(buf, bufend);
      } else {
        if ((i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) != i32(125))) {
          KeyValues_SkipToEndOfUnquotedToken(buf, bufend);
        }
      }
    }
  }
  KeyValues_SkipWhitespace(buf, bufend);
}

// C/C++ source: source/build/src/common.cpp:392
export function KeyValues_NormalizeToken(buf, bufend) {
  if (cPointerCompare(buf.value, bufend, ">=")) {
    return bufend;
  }
  let token = buf.value;
  if ((i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(34))) {
    ((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32(0) & 255));
    KeyValues_SkipToEndOfQuotedToken(buf, bufend);
    ((cDeref(cPointerOffset(buf.value, (-1), Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32(0) & 255));
    ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_0.value = next; return next; })(cRef(() => token, __cxx_lvalue_1 => { token = __cxx_lvalue_1; }));
    let readseeker = token;
    let writeseeker = token;
    while (cPointerCompare(readseeker, buf.value, "<")) {
      if ((i32((cDeref(cPointerOffset(readseeker, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(92))) {
        ((__cxx_lvalue_2) => { const previous = __cxx_lvalue_2.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_2.value = next; return next; })(cRef(() => readseeker, __cxx_lvalue_3 => { readseeker = __cxx_lvalue_3; }));
      }
      ((cDeref(cPointerOffset(writeseeker, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((cDeref(cPointerOffset(readseeker, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) & 255));
      ((__cxx_lvalue_4) => { const previous = __cxx_lvalue_4.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_4.value = next; return next; })(cRef(() => writeseeker, __cxx_lvalue_5 => { writeseeker = __cxx_lvalue_5; }));
      ((__cxx_lvalue_6) => { const previous = __cxx_lvalue_6.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_6.value = next; return next; })(cRef(() => readseeker, __cxx_lvalue_7 => { readseeker = __cxx_lvalue_7; }));
    }
    if (cPointerCompare(writeseeker, buf.value, "<")) {
      memset(writeseeker, i32(0), u64(cPointerDiff(buf.value, writeseeker, Uint8Array.BYTES_PER_ELEMENT)));
    }
  } else {
    if ((i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(0))) {
      KeyValues_SkipToEndOfNormalizedToken(buf, bufend);
      ((__cxx_lvalue_8) => { const previous = __cxx_lvalue_8.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_8.value = next; return next; })(cRef(() => token, __cxx_lvalue_9 => { token = __cxx_lvalue_9; }));
    } else {
      KeyValues_SkipToEndOfUnquotedToken(buf, bufend);
      ((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32(0) & 255));
    }
  }
  return token;
}

// C/C++ source: source/build/src/common.cpp:436
export function KeyValues_SeekToKey(buf, bufend, token) {
  KeyValues_SkipWhitespace(buf, bufend);
  if ((cPointerCompare(buf.value, bufend, ">=") || (i32((cDeref(cPointerOffset(buf.value, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(125)))) {
    return;
  }
  let ParentKey = KeyValues_NormalizeToken(buf, bufend);
  while ((cPointerCompare(buf.value, bufend, "<") && (strcasecmp(ParentKey, token) != 0))) {
    KeyValues_SkipNextWhatever(buf, bufend);
    (ParentKey = KeyValues_NormalizeToken(buf, bufend));
  }
  KeyValues_SkipWhitespace(buf, bufend);
}

// C/C++ source: source/build/src/common.cpp:452
export function KeyValues_GetValue(buf, bufend) {
  KeyValues_SkipWhitespace(buf, bufend);
  if (cPointerCompare(buf.value, bufend, ">=")) {
    return null;
  }
  return KeyValues_NormalizeToken(buf, bufend);
}

// C/C++ source: source/build/src/common.cpp:462
const __cxx_literal_6b99f8dae934a04bb2e5 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 99, 111, 109, 109, 111, 110, 46, 99, 112, 112, 0]);
const __cxx_literal_84ea19e46871b6c907da = Uint8Array.from([82, 101, 97, 100, 32, 37, 100, 32, 98, 121, 116, 101, 115, 32, 102, 114, 111, 109, 32, 37, 115, 44, 32, 101, 120, 112, 101, 99, 116, 101, 100, 32, 37, 100, 0]);
const __cxx_literal_75f00bc14b11e6713581 = Uint8Array.from([76, 105, 98, 114, 97, 114, 121, 70, 111, 108, 100, 101, 114, 115, 0]);
const __cxx_literal_9629342dd703587af72e = Uint8Array.from([37, 100, 0]);
const __cxx_literal_16c68a88c72ea610b5f5 = Uint8Array.from([112, 97, 116, 104, 0]);
export function Paths_ParseSteamLibraryVDF(fn, func) {
  let fd = i32(open(fn, i32((0 | 0))));
  if ((fd == (-1))) {
    return;
  }
  let size = i32(buildvfs_length__header_b214daf9535e(fd));
  if ((size <= 0)) {
    return;
  }
  let bufstart = cTypedPointer(xmalloc__header_9c1f4ceb762a(u64(i32((size + 1)))), Uint8Array);
  let buf = bufstart;
  const __cxx_lvalue_0 = cRef(() => buf, __cxx_lvalue_2 => { buf = __cxx_lvalue_2; });
  let readsize = i32(read(fd, buf, u64(size)));
  close(fd);
  if ((readsize != size)) {
    ((i32(-1) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-1), __cxx_literal_6b99f8dae934a04bb2e5, u32(477), __cxx_literal_84ea19e46871b6c907da, readsize, fn, size));
  }
  let bufend = cPointerOffset(buf, readsize, Uint8Array.BYTES_PER_ELEMENT, true);
  ((cDeref(cPointerOffset(bufend, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32(0) & 255));
  KeyValues_SeekToKey(__cxx_lvalue_0, bufend, __cxx_literal_75f00bc14b11e6713581);
  if ((cPointerCompare(buf, bufend, "<") && (i32((cDeref(cPointerOffset(buf, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(123)))) {
    ((__cxx_lvalue_3) => { const previous = __cxx_lvalue_3.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_3.value = next; return next; })(__cxx_lvalue_0);
    for (let i = i32(1); ; ((__cxx_lvalue_4) => { const previous = __cxx_lvalue_4.value; const next = i32((previous + 1)); __cxx_lvalue_4.value = next; return next; })(cRef(() => i, __cxx_lvalue_5 => { i = __cxx_lvalue_5; }))) {
      let seeker = buf;
      const __cxx_lvalue_1 = cRef(() => seeker, __cxx_lvalue_6 => { seeker = __cxx_lvalue_6; });
      let key = cZeroAggregate({"array": "Uint8Array", "dims": [24]});
      snprintf(key, ARRAY_SIZE__header_eeb4b7915737(key), __cxx_literal_9629342dd703587af72e, i);
      KeyValues_SeekToKey(__cxx_lvalue_1, bufend, key);
      if ((cPointerCompare(seeker, bufend, ">=") || (i32((cDeref(cPointerOffset(seeker, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(125)))) {
        break;
      }
      if ((i32((cDeref(cPointerOffset(seeker, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(123))) {
        ((__cxx_lvalue_7) => { const previous = __cxx_lvalue_7.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_7.value = next; return next; })(__cxx_lvalue_1);
        KeyValues_SeekToKey(__cxx_lvalue_1, bufend, __cxx_literal_16c68a88c72ea610b5f5);
        if (((cPointerCompare(seeker, bufend, ">=") || (i32((cDeref(cPointerOffset(seeker, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(125))) || (i32((cDeref(cPointerOffset(seeker, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value)) == i32(123)))) {
          break;
        }
      }
      let value = KeyValues_GetValue(__cxx_lvalue_1, bufend);
      if (cPointerCompare(value, null, "==")) {
        break;
      }
      func(value);
    }
  }
  xfree__header_770cdbf1bec2(bufstart);
}

// C/C++ source: source/build/src/common.cpp:515
const __cxx_literal_9577b59b35f6578f7a07 = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 115, 114, 99, 47, 99, 111, 109, 109, 111, 110, 46, 99, 112, 112, 0]);
const __cxx_literal_19fee287ff8a6546ab5f = Uint8Array.from([82, 101, 97, 100, 32, 37, 100, 32, 98, 121, 116, 101, 115, 32, 102, 114, 111, 109, 32, 37, 115, 44, 32, 101, 120, 112, 101, 99, 116, 101, 100, 32, 37, 100, 0]);
let __static_Paths_ParseXDGDesktopFile_s_PathEquals = (() => { const bytes = new Uint8Array(6); bytes.set([80, 97, 116, 104, 61]); return bytes; })();
export function Paths_ParseXDGDesktopFile(fn, func) {
  let fd = i32(open(fn, i32((0 | 0))));
  if ((fd == (-1))) {
    return;
  }
  let size = i32(buildvfs_length__header_b214daf9535e(fd));
  if ((size <= 0)) {
    return;
  }
  let bufstart = cTypedPointer(xmalloc__header_9c1f4ceb762a(u64(i32((size + 1)))), Uint8Array);
  let buf = bufstart;
  let readsize = i32(read(fd, buf, u64(size)));
  close(fd);
  if ((readsize != size)) {
    ((i32(-1) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(-1), __cxx_literal_9577b59b35f6578f7a07, u32(530), __cxx_literal_19fee287ff8a6546ab5f, readsize, fn, size));
  }
  let bufend = cPointerOffset(buf, readsize, Uint8Array.BYTES_PER_ELEMENT, true);
  ((cDeref(cPointerOffset(bufend, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32(0) & 255));

  while (cPointerCompare(buf, bufend, "<")) {
    if ((strncmp(buf, __static_Paths_ParseXDGDesktopFile_s_PathEquals, u64((BigInt(ARRAY_SIZE__header_5df1ec6c9d16(__static_Paths_ParseXDGDesktopFile_s_PathEquals)) - BigInt(u64(1))))) == 0)) {
      let path = (buf = cPointerOffset(buf, u64((BigInt(ARRAY_SIZE__header_5df1ec6c9d16(__static_Paths_ParseXDGDesktopFile_s_PathEquals)) - BigInt(u64(1)))), Uint8Array.BYTES_PER_ELEMENT));
      while ((cPointerCompare(buf, bufend, "<") && (i32((cDeref(buf, Uint8Array).value)) != i32(10)))) {
        ((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_0.value = next; return next; })(cRef(() => buf, __cxx_lvalue_1 => { buf = __cxx_lvalue_1; }));
      }
      ((cDeref(buf, Uint8Array).value) = (u32(0) & 255));
      func(path);
      break;
    }
    while ((cPointerCompare(buf, bufend, "<") && (i32((cDeref(((__cxx_lvalue_2) => { const previous = __cxx_lvalue_2.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_2.value = next; return previous; })(cRef(() => buf, __cxx_lvalue_3 => { buf = __cxx_lvalue_3; })), Uint8Array).value)) != i32(10)))) {

    }
  }
  xfree__header_770cdbf1bec2(bufstart);
}

// C/C++ source: source/build/src/common.cpp:558
let __static_Paths_ParseXDGDesktopFilesFromGOG_locations = cPointerArray(2, () => [Uint8Array.from([46, 108, 111, 99, 97, 108, 47, 115, 104, 97, 114, 101, 47, 97, 112, 112, 108, 105, 99, 97, 116, 105, 111, 110, 115, 0]), Uint8Array.from([68, 101, 115, 107, 116, 111, 112, 0])]);
const __cxx_literal_40ffde449c4c8552fe68 = Uint8Array.from([37, 115, 47, 37, 115, 47, 103, 111, 103, 95, 99, 111, 109, 45, 37, 115, 95, 49, 46, 100, 101, 115, 107, 116, 111, 112, 0]);
export function Paths_ParseXDGDesktopFilesFromGOG(homepath, game, func) {

  let buf = cZeroAggregate({"array": "Uint8Array", "dims": [256]});
  {
    const __cxx_range_array_0 = __static_Paths_ParseXDGDesktopFilesFromGOG_locations;
    if (__cxx_range_array_0.length !== 2) throw new RangeError("C array extent mismatch");
    if (!__cxx_range_array_0[Symbol.for("source-first.clang-pointer-array/1")]) throw new TypeError("C pointer array storage ABI missing");
    for (let __cxx_range_index_0 = 0; __cxx_range_index_0 < 2; ++__cxx_range_index_0) {
      let location = __cxx_range_array_0[__cxx_range_index_0];
      snprintf(buf, 256, __cxx_literal_40ffde449c4c8552fe68, homepath, location, game);
      Paths_ParseXDGDesktopFile(buf, func);
    }
  }
}

// C/C++ source: source/build/include/print.h:189
const __cxx_literal_3344937d702ecabd426f = Uint8Array.from([115, 111, 117, 114, 99, 101, 47, 98, 117, 105, 108, 100, 47, 105, 110, 99, 108, 117, 100, 101, 47, 112, 114, 105, 110, 116, 46, 104, 0]);
const __cxx_literal_893b8c71dacc5caac4d5 = Uint8Array.from([37, 115, 0]);
export function buildprint__template_f9afed7b2d797a38(args, __cxx_parameter_1_args, __cxx_parameter_2_args, __cxx_parameter_3_args, __cxx_parameter_4_args, __cxx_parameter_5_args, __cxx_parameter_6_args, __cxx_parameter_7_args, __cxx_parameter_8_args) {
  let buf = cTypedPointer(cStackAlloc(u64(i32((1024 + 1)))), Uint8Array);
  ((cDeref(cPointerOffset(buf, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(0) & 255)) & 255));
  let len = u64(buildprint_internal____template_d95fdda3969623ee(buf, args, __cxx_parameter_1_args, __cxx_parameter_2_args, __cxx_parameter_3_args, __cxx_parameter_4_args, __cxx_parameter_5_args, __cxx_parameter_6_args, __cxx_parameter_7_args, __cxx_parameter_8_args));
  (__cxx_global_cell_079877be927e9ceeb785b6a6().value = Boolean(false));
  ((i32(0) > current_verbosity_cutoff()) ? void 0 : loguru_log(i32(0), __cxx_literal_3344937d702ecabd426f, u32(196), __cxx_literal_893b8c71dacc5caac4d5, buf));
  (__cxx_global_cell_079877be927e9ceeb785b6a6().value = Boolean(true));
  initputs(buf);
  return u64(len);
}

// C/C++ source: source/build/include/compat.h:1449
export function xfree__header_770cdbf1bec2(ptr) {
  Free__cxx_static_0dfd3f42f0dc2c05(__cxx_global_cell_11016d3c7177543e564ab46c().value, ptr);
}

// C/C++ source: source/build/include/common.h:76
export function dup_filename__header_d2093d2667d7(fn) {
  let buf = cTypedPointer(xmalloc__header_9c1f4ceb762a(u64(256)), Uint8Array);
  return Bstrncpyz__header_ceb7d8381df2(buf, fn, u64(256));
}

// C/C++ source: source/build/include/compat.h:1378
export function xstrdup__header_345670e46ed9(s) {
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

// C/C++ source: source/build/include/common.h:107
export function sepldist__header_496423dea1b3(dx, dy) {
  let d = cInitByteRecord({"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, {"x": klabs__header_0ba227ce49b6(dx), "y": klabs__header_0ba227ce49b6(dy)}, null, {});
  if ((!Boolean(d.y))) {
    return i32(d.x);
  }
  if ((!Boolean(d.x))) {
    return i32(d.y);
  }
  if ((d.x < d.y)) {
    swap__header_1861cebaaf70(cObjectFieldRef(d, "x"), cObjectFieldRef(d, "y"));
  }
  ((__cxx_lvalue_0) => (__cxx_lvalue_0.value = i32((Number(__cxx_lvalue_0.value) + Number(i32((d.y >> 1)))))))(cObjectFieldRef(d, "y"));
  return i32((i32((i32((i32((d.x - i32((d.x >> 5)))) - i32((d.x >> 7)))) + i32((d.y >> 2)))) + i32((d.y >> 6))));
}

// C/C++ source: source/build/include/common.h:123
export function sepdist__header_7a5559b1a3d7(dx, dy, dz) {
  let d = cInitByteRecord({"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}, "z": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "__cxx_anonymous_1": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"d": {"native": "Int32Array", "offset": 0, "size": 4}, "u": {"native": "Int32Array", "offset": 4, "size": 4}, "v": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "xy": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}}, "overlaps": true, "size": 12, "union": true}, "offset": 0}}, "overlaps": true, "size": 12, "union": false}, {"__cxx_anonymous_0": cInitByteRecord({"align": 4, "arrayAlign": 1, "fields": {"__cxx_anonymous_0": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}, "z": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "__cxx_anonymous_1": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"d": {"native": "Int32Array", "offset": 0, "size": 4}, "u": {"native": "Int32Array", "offset": 4, "size": 4}, "v": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, "offset": 0}, "xy": {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, "offset": 0}}, "overlaps": true, "size": 12, "union": true}, {"__cxx_anonymous_0": cInitByteRecord({"align": 4, "arrayAlign": 1, "fields": {"x": {"native": "Int32Array", "offset": 0, "size": 4}, "y": {"native": "Int32Array", "offset": 4, "size": 4}, "z": {"native": "Int32Array", "offset": 8, "size": 4}}, "overlaps": false, "size": 12, "union": false}, {"x": klabs__header_0ba227ce49b6(dx), "y": klabs__header_0ba227ce49b6(dy), "z": klabs__header_0ba227ce49b6(i32((dz >> 4)))}, null, {})}, null, {})}, null, {});
  if ((d.__cxx_anonymous_0.__cxx_anonymous_0.x < d.__cxx_anonymous_0.__cxx_anonymous_0.y)) {
    swap__header_1861cebaaf70(cObjectFieldRef(d.__cxx_anonymous_0.__cxx_anonymous_0, "x"), cObjectFieldRef(d.__cxx_anonymous_0.__cxx_anonymous_0, "y"));
  }
  if ((d.__cxx_anonymous_0.__cxx_anonymous_0.x < d.__cxx_anonymous_0.__cxx_anonymous_0.z)) {
    swap__header_1861cebaaf70(cObjectFieldRef(d.__cxx_anonymous_0.__cxx_anonymous_0, "x"), cObjectFieldRef(d.__cxx_anonymous_0.__cxx_anonymous_0, "z"));
  }
  ((__cxx_lvalue_0) => (__cxx_lvalue_0.value = i32((Number(__cxx_lvalue_0.value) + Number(d.__cxx_anonymous_0.__cxx_anonymous_0.z)))))(cObjectFieldRef(d.__cxx_anonymous_0.__cxx_anonymous_0, "y"));
  return i32((i32((i32((d.__cxx_anonymous_0.__cxx_anonymous_0.x - i32((d.__cxx_anonymous_0.__cxx_anonymous_0.x >> 4)))) + i32((d.__cxx_anonymous_0.__cxx_anonymous_0.y >> 2)))) + i32((d.__cxx_anonymous_0.__cxx_anonymous_0.y >> 3))));
}

// C/C++ source: @sysroot/usr/include/c++/12/bits/stl_algobase.h:230
export function min__template_774131ccff66371d(__a, __b) {
  if ((__b.value < __a.value)) {
    return __b;
  }
  return __a;
}

// C/C++ source: source/build/include/vfs.h:105
export function buildvfs_length__header_b214daf9535e(fd) {
  let st = cZeroAggregate({"byteRecord": {"align": 8, "arrayAlign": 8, "fields": {"__glibc_reserved": {"length": 3, "native": "BigInt64Array", "offset": 120, "size": 24}, "__pad0": {"native": "Int32Array", "offset": 36, "size": 4}, "st_atim": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"tv_nsec": {"native": "BigInt64Array", "offset": 8, "size": 8}, "tv_sec": {"native": "BigInt64Array", "offset": 0, "size": 8}}, "overlaps": false, "size": 16, "union": false}, "offset": 72}, "st_blksize": {"native": "BigInt64Array", "offset": 56, "size": 8}, "st_blocks": {"native": "BigInt64Array", "offset": 64, "size": 8}, "st_ctim": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"tv_nsec": {"native": "BigInt64Array", "offset": 8, "size": 8}, "tv_sec": {"native": "BigInt64Array", "offset": 0, "size": 8}}, "overlaps": false, "size": 16, "union": false}, "offset": 104}, "st_dev": {"native": "BigUint64Array", "offset": 0, "size": 8}, "st_gid": {"native": "Uint32Array", "offset": 32, "size": 4}, "st_ino": {"native": "BigUint64Array", "offset": 8, "size": 8}, "st_mode": {"native": "Uint32Array", "offset": 24, "size": 4}, "st_mtim": {"byteRecord": {"align": 8, "arrayAlign": 1, "fields": {"tv_nsec": {"native": "BigInt64Array", "offset": 8, "size": 8}, "tv_sec": {"native": "BigInt64Array", "offset": 0, "size": 8}}, "overlaps": false, "size": 16, "union": false}, "offset": 88}, "st_nlink": {"native": "BigUint64Array", "offset": 16, "size": 8}, "st_rdev": {"native": "BigUint64Array", "offset": 40, "size": 8}, "st_size": {"native": "BigInt64Array", "offset": 48, "size": 8}, "st_uid": {"native": "Uint32Array", "offset": 28, "size": 4}}, "overlaps": false, "size": 144, "union": false}}, {});
  return i64(((fstat(fd, st) < 0) ? i64((-1)) : st.st_size));
}

// C/C++ source: source/build/include/compat.h:1392
export function xmalloc__header_9c1f4ceb762a(size) {
  let ptr = Alloc__cxx_static_e0036cfb06bcfe42(__cxx_global_cell_11016d3c7177543e564ab46c().value, size, u64(16));
  if (cPointerCompare(ptr, null, "!=")) {
    return ptr;
  }
  handle_memerr(i32(size));
  __builtin_unreachable();
}

export function ARRAY_SIZE__header_eeb4b7915737(arg0) {
  return u64(24n);
}

export function ARRAY_SIZE__header_5df1ec6c9d16(arg0) {
  return u64(6n);
}

// C/C++ source: source/build/include/print.h:182
export function buildprint_internal____template_d95fdda3969623ee(buf, first, args, __cxx_parameter_3_args, __cxx_parameter_4_args, __cxx_parameter_5_args, __cxx_parameter_6_args, __cxx_parameter_7_args, __cxx_parameter_8_args, __cxx_parameter_9_args) {
  let len = u64(buildprintpiece__cxx_d7482732af7d(buf, first));
  return u64((BigInt(len) + BigInt(buildprint_internal____template_54bbd2ad456bc3f9(buf, args, __cxx_parameter_3_args, __cxx_parameter_4_args, __cxx_parameter_5_args, __cxx_parameter_6_args, __cxx_parameter_7_args, __cxx_parameter_8_args, __cxx_parameter_9_args))));
}

// C/C++ source: source/build/include/compat.h:1235
export function Bstrncpyz__header_ceb7d8381df2(dst, src, n) {
  if ((n > u64(0))) {
    memcpy(dst, src, (min__template_c237f4424e2bda8a(((__cxx_lvalue_0) => cRef(() => __cxx_lvalue_0, () => { throw new TypeError("const C++ reference write"); }))(u64((BigInt(strlen(src)) + BigInt(u64(1))))), ((__cxx_lvalue_1) => cRef(() => __cxx_lvalue_1, () => { throw new TypeError("const C++ reference write"); }))(u64((BigInt(n) - BigInt(u64(1))))))).value);
    ((cDeref(cPointerOffset(dst, u64((BigInt(n) - BigInt(u64(1)))), Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32(0) & 255));
  }
  return dst;
}

// C/C++ source: source/build/include/pragmas.h:321
export function klabs__header_0ba227ce49b6(a) {
  return i32(abs(a));
}

export function swap__header_1861cebaaf70(a, b) {
  let t = i32((cDeref(a, Int32Array).value));
  ((cDeref(a, Int32Array).value) = i32((cDeref(b, Int32Array).value)));
  ((cDeref(b, Int32Array).value) = i32(t));
}

// C/C++ source: source/build/include/print.h:169
export function buildprintpiece__cxx_d7482732af7d(buf, str) {
  strcat(buf, str);
  return u64(strlen(str));
}

// C/C++ source: source/build/include/print.h:182
export function buildprint_internal____template_54bbd2ad456bc3f9(buf, first, args, __cxx_parameter_3_args, __cxx_parameter_4_args, __cxx_parameter_5_args, __cxx_parameter_6_args, __cxx_parameter_7_args, __cxx_parameter_8_args) {
  let len = u64(buildprintpiece__cxx_d7482732af7d(buf, first));
  return u64((BigInt(len) + BigInt(buildprint_internal____template_3089e5552828c6be(buf, args, __cxx_parameter_3_args, __cxx_parameter_4_args, __cxx_parameter_5_args, __cxx_parameter_6_args, __cxx_parameter_7_args, __cxx_parameter_8_args))));
}

// C/C++ source: @sysroot/usr/include/c++/12/bits/stl_algobase.h:230
export function min__template_c237f4424e2bda8a(__a, __b) {
  if ((__b.value < __a.value)) {
    return __b;
  }
  return __a;
}

// C/C++ source: source/build/include/print.h:182
export function buildprint_internal____template_3089e5552828c6be(buf, first, args, __cxx_parameter_3_args, __cxx_parameter_4_args, __cxx_parameter_5_args, __cxx_parameter_6_args, __cxx_parameter_7_args) {
  let len = u64(buildprintpiece__cxx_d7482732af7d(buf, first));
  return u64((BigInt(len) + BigInt(buildprint_internal____template_9cca4853aa0439fc(buf, args, __cxx_parameter_3_args, __cxx_parameter_4_args, __cxx_parameter_5_args, __cxx_parameter_6_args, __cxx_parameter_7_args))));
}

// C/C++ source: source/build/include/print.h:182
export function buildprint_internal____template_9cca4853aa0439fc(buf, first, args, __cxx_parameter_3_args, __cxx_parameter_4_args, __cxx_parameter_5_args, __cxx_parameter_6_args) {
  let len = u64(buildprintpiece__template_f17781d52482de20(buf, first));
  return u64((BigInt(len) + BigInt(buildprint_internal____template_39fe3f5b7ab98735(buf, args, __cxx_parameter_3_args, __cxx_parameter_4_args, __cxx_parameter_5_args, __cxx_parameter_6_args))));
}

// C/C++ source: source/build/include/print.h:60
export function buildprintpiece__template_f17781d52482de20(buf, x) {
  let numdigits = u64((BigInt(u64((BigInt(u64((BigInt(4) * BigInt(u64(8))))) + BigInt(u64(1))))) / BigInt(u64(3))));
  let str = cZeroAggregate({"array": "Uint8Array", "dims": [13]});
  let strptr = str;
  let totalChars;
  if ((x < 0)) {
    let numChars = u64(logbasenegative__template_7dfeaa46fcd63cf2(x));
    (totalChars = u64((BigInt(numChars) + BigInt(u64(1)))));
    ((cDeref(((__cxx_lvalue_0) => { const previous = __cxx_lvalue_0.value; const next = cPointerOffset(previous, 1, Uint8Array.BYTES_PER_ELEMENT); __cxx_lvalue_0.value = next; return previous; })(cRef(() => strptr, __cxx_lvalue_1 => { strptr = __cxx_lvalue_1; })), Uint8Array).value) = (u32(45) & 255));
    ((cDeref(cPointerOffset(strptr, numChars, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32(0) & 255));
    do {
      let qr = cCopyAggregate(divrhs__template_e6a545e349d7765b(x), {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"q": {"native": "Int32Array", "offset": 0, "size": 4}, "r": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}});
      (x = i32(qr.q));
      ((cDeref(cPointerOffset(strptr, u64((BigInt(numChars) - BigInt(u64(1)))), Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(i32((i32(48) - i32((u32((u32(qr.r) & 255)) & 255))))) & 255)) & 255));
    } while (Boolean(((__cxx_lvalue_2) => { const previous = __cxx_lvalue_2.value; const next = u64((previous - 1n)); __cxx_lvalue_2.value = next; return next; })(cRef(() => numChars, __cxx_lvalue_3 => { numChars = __cxx_lvalue_3; }))));
  } else {
    let numChars = u64(logbase__template_ef39ddd0b1a25155(x));
    (totalChars = u64(numChars));
    ((cDeref(cPointerOffset(strptr, numChars, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32(0) & 255));
    do {
      let qr = cCopyAggregate(divrhs__template_e6a545e349d7765b(x), {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"q": {"native": "Int32Array", "offset": 0, "size": 4}, "r": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}});
      (x = i32(qr.q));
      ((cDeref(cPointerOffset(strptr, u64((BigInt(numChars) - BigInt(u64(1)))), Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(i32((i32(48) + i32((u32((u32(qr.r) & 255)) & 255))))) & 255)) & 255));
    } while (Boolean(((__cxx_lvalue_4) => { const previous = __cxx_lvalue_4.value; const next = u64((previous - 1n)); __cxx_lvalue_4.value = next; return next; })(cRef(() => numChars, __cxx_lvalue_5 => { numChars = __cxx_lvalue_5; }))));
  }
  strcat(buf, str);
  return totalChars;
}

// C/C++ source: source/build/include/print.h:182
export function buildprint_internal____template_39fe3f5b7ab98735(buf, first, args, __cxx_parameter_3_args, __cxx_parameter_4_args, __cxx_parameter_5_args) {
  let len = u64(buildprintpiece__cxx_d7482732af7d(buf, first));
  return u64((BigInt(len) + BigInt(buildprint_internal____template_e578523b4edcf438(buf, args, __cxx_parameter_3_args, __cxx_parameter_4_args, __cxx_parameter_5_args))));
}

// C/C++ source: source/build/include/compat.h:1151
export function logbasenegative__template_7dfeaa46fcd63cf2(n) {
  return u64(((n > i32(i64((-i64(u64(10n)))))) ? u64(1) : u64((BigInt(u64(1)) + BigInt(logbase__template_ef39ddd0b1a25155(Math.trunc(n / i32(i64((-i64(u64(10n))))))))))));
}

export function divrhs__template_e6a545e349d7765b(lhs) {
  return cCopyAggregate(divide__template_ba3592ae5cd0f0c1(lhs, i32(i64(10n))), {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"q": {"native": "Int32Array", "offset": 0, "size": 4}, "r": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}});
}

// C/C++ source: source/build/include/compat.h:1145
export function logbase__template_ef39ddd0b1a25155(n) {
  return u64(((n < i32(u64(10n))) ? u64(1) : u64((BigInt(u64(1)) + BigInt(logbase__template_ef39ddd0b1a25155(Math.trunc(n / i32(u64(10n)))))))));
}

// C/C++ source: source/build/include/print.h:182
export function buildprint_internal____template_e578523b4edcf438(buf, first, args, __cxx_parameter_3_args, __cxx_parameter_4_args) {
  let len = u64(buildprintpiece__template_f17781d52482de20(buf, first));
  return u64((BigInt(len) + BigInt(buildprint_internal____template_9483e8bfa4b0f995(buf, args, __cxx_parameter_3_args, __cxx_parameter_4_args))));
}

export function divide__template_ba3592ae5cd0f0c1(lhs, rhs) {
  return cCopyAggregate(cInitByteRecord({"align": 4, "arrayAlign": 1, "fields": {"q": {"native": "Int32Array", "offset": 0, "size": 4}, "r": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}, {"q": i32(Math.trunc(lhs / rhs)), "r": i32((lhs % rhs))}, null, {}), {"byteRecord": {"align": 4, "arrayAlign": 1, "fields": {"q": {"native": "Int32Array", "offset": 0, "size": 4}, "r": {"native": "Int32Array", "offset": 4, "size": 4}}, "overlaps": false, "size": 8, "union": false}});
}

// C/C++ source: source/build/include/print.h:182
export function buildprint_internal____template_9483e8bfa4b0f995(buf, first, args, __cxx_parameter_3_args) {
  let len = u64(buildprintpiece__cxx_d7482732af7d(buf, first));
  return u64((BigInt(len) + BigInt(buildprint_internal____template_06bbc3e7aeb4237a(buf, args, __cxx_parameter_3_args))));
}

// C/C++ source: source/build/include/print.h:182
export function buildprint_internal____template_06bbc3e7aeb4237a(buf, first, args) {
  let len = u64(buildprintpiece__template_f17781d52482de20(buf, first));
  return u64((BigInt(len) + BigInt(buildprint_internal____header_0d70ed0a9bc6(buf, args))));
}
