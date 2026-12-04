// Source-first C/C++ -> JavaScript (original identifiers/structured statements).
// Original translation unit: source/duke3d/src/cheats.cpp
// Status: partial STRICT semantic conversion, not a full engine module.
// Narrowing helpers preserve C integer widths; no CPU/opcode interpreter.
import { CheatKeys } from "./global.cpp.mjs";
import { CheatStrings } from "./cheats.cpp.mjs";
import { __cxx_global_cell_c0e288040dbf9a805036c27d } from "./common.cpp.mjs";
import { g_gametypeNames } from "./global.cpp.mjs";
import { strcpy } from "../../../browser-abi/libc_provider.mjs";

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

function i32(value) { return typeof value === "bigint" ? Number(BigInt.asIntN(32,value)) : Number(value) | 0; }
function u32(value) { return typeof value === "bigint" ? Number(BigInt.asUintN(32,value)) : Number(value) >>> 0; }

// C/C++ source: source/duke3d/src/cheats.cpp:151
const __cxx_literal_554d6b1f3e2290de5f98 = Uint8Array.from([50, 103, 111, 100, 0]);
const __cxx_literal_8e8e63efc7161c268277 = Uint8Array.from([50, 98, 108, 111, 111, 100, 0]);
const __cxx_literal_ca6be0402b71bac48c10 = Uint8Array.from([50, 108, 101, 118, 101, 108, 35, 35, 35, 0]);
const __cxx_literal_0f45bf36fe98f3c34c59 = Uint8Array.from([50, 99, 111, 111, 114, 100, 115, 0]);
const __cxx_literal_789834e0c57e96cd6672 = Uint8Array.from([50, 118, 105, 101, 119, 0]);
const __cxx_literal_1e95e595d804be642c94 = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_0bfedf9444811e5e1244 = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_faa31ac8a101df91a756 = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_c43f124877a833fa3648 = Uint8Array.from([50, 114, 97, 116, 101, 0]);
const __cxx_literal_27992219ddc3cd63f7b1 = Uint8Array.from([50, 115, 107, 105, 108, 108, 0]);
const __cxx_literal_84db841e08eccf207ec9 = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_04a473f494997d696f47 = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_e48bb50a607080b23c70 = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_839d0feb73ad9bb20dd1 = Uint8Array.from([50, 109, 97, 116, 116, 0]);
const __cxx_literal_5dbffaf66f1c02d9518e = Uint8Array.from([50, 115, 104, 111, 119, 109, 97, 112, 0]);
const __cxx_literal_992b321da30f3d8391a4 = Uint8Array.from([50, 114, 121, 97, 110, 0]);
const __cxx_literal_3e2066a6719c8a523f4d = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_42271a024a54b4a387bf = Uint8Array.from([50, 99, 108, 105, 112, 0]);
const __cxx_literal_84a2b364b047560beca0 = Uint8Array.from([50, 119, 101, 97, 112, 111, 110, 115, 0]);
const __cxx_literal_b3270c7f954a4a7599a4 = Uint8Array.from([50, 105, 110, 118, 101, 110, 116, 111, 114, 121, 0]);
const __cxx_literal_1a75cba500b5764bb471 = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_de8cf6ba0490819f5380 = Uint8Array.from([50, 100, 101, 98, 117, 103, 0]);
const __cxx_literal_d1b7368345eea51ef7cc = Uint8Array.from([50, 99, 103, 115, 0]);
const __cxx_literal_a95f3373a586e383e55f = Uint8Array.from([71, 73, 32, 77, 97, 116, 99, 104, 32, 40, 83, 112, 97, 119, 110, 41, 0]);
const __cxx_literal_b327304fee56900167f2 = Uint8Array.from([71, 73, 32, 77, 97, 116, 99, 104, 32, 40, 78, 111, 32, 83, 112, 97, 119, 110, 41, 0]);
const __cxx_literal_eee2e79210790a677ee9 = Uint8Array.from([97, 99, 97, 108, 101, 98, 0]);
const __cxx_literal_e3a74eb4e688d08d0454 = Uint8Array.from([97, 98, 108, 111, 111, 100, 0]);
const __cxx_literal_f4f116ddf331e6039d24 = Uint8Array.from([97, 108, 101, 118, 101, 108, 35, 35, 35, 0]);
const __cxx_literal_cb0c83e4ed9c6262202b = Uint8Array.from([97, 99, 111, 111, 114, 100, 115, 0]);
const __cxx_literal_d644237cbc318eabe83e = Uint8Array.from([97, 118, 105, 101, 119, 0]);
const __cxx_literal_68f6186fcb1f22b3f075 = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_569c056da59581e2e83b = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_256542f0292fe6085fc4 = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_f181b4d38b5b77153d0a = Uint8Array.from([97, 114, 97, 116, 101, 0]);
const __cxx_literal_d9c8576974b08c6ffe93 = Uint8Array.from([97, 115, 107, 105, 108, 108, 0]);
const __cxx_literal_a743b031dc9e4fe20cc1 = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_c628f231ab097b2df8ab = Uint8Array.from([97, 104, 121, 112, 101, 114, 0]);
const __cxx_literal_64b96b788f1492e273cc = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_5242a45155cdec59b59e = Uint8Array.from([97, 109, 97, 116, 116, 0]);
const __cxx_literal_311f1ac4e90baf7b7b98 = Uint8Array.from([97, 115, 104, 111, 119, 109, 97, 112, 0]);
const __cxx_literal_113367ceea72a6292ecd = Uint8Array.from([97, 103, 111, 100, 0]);
const __cxx_literal_601893b396074434f239 = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_486e645c5c0f8152840a = Uint8Array.from([97, 99, 108, 105, 112, 0]);
const __cxx_literal_6e20cd210a66c61260da = Uint8Array.from([97, 119, 101, 97, 112, 111, 110, 115, 0]);
const __cxx_literal_2563639d0497fee55371 = Uint8Array.from([97, 105, 110, 118, 101, 110, 116, 111, 114, 121, 0]);
const __cxx_literal_8fd40f1bbe99c3c671c8 = Uint8Array.from([60, 82, 69, 83, 69, 82, 86, 69, 68, 62, 0]);
const __cxx_literal_698ec3207304037b7a38 = Uint8Array.from([97, 100, 101, 98, 117, 103, 0]);
const __cxx_literal_1ee9ece5fcc541abadbd = Uint8Array.from([97, 99, 103, 115, 0]);
const __cxx_literal_ce255482133d9b416a01 = Uint8Array.from([71, 114, 117, 110, 116, 77, 97, 116, 99, 104, 32, 40, 83, 112, 97, 119, 110, 41, 0]);
const __cxx_literal_583902d59dab0aa68291 = Uint8Array.from([71, 114, 117, 110, 116, 77, 97, 116, 99, 104, 32, 40, 78, 111, 32, 83, 112, 97, 119, 110, 41, 0]);
export function G_SetupCheats() {
  if (Boolean(i32((__cxx_global_cell_c0e288040dbf9a805036c27d().value & 8)))) {
    ((cDeref(cPointerOffset(CheatKeys, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(34) & 255)) & 255));
    ((cDeref(cPointerOffset(CheatKeys, 1, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(23) & 255)) & 255));
    strcpy((cPointerElementRef(CheatStrings, 0).value), __cxx_literal_554d6b1f3e2290de5f98);
    strcpy((cPointerElementRef(CheatStrings, 1).value), __cxx_literal_8e8e63efc7161c268277);
    strcpy((cPointerElementRef(CheatStrings, 2).value), __cxx_literal_ca6be0402b71bac48c10);
    strcpy((cPointerElementRef(CheatStrings, 3).value), __cxx_literal_0f45bf36fe98f3c34c59);
    strcpy((cPointerElementRef(CheatStrings, 4).value), __cxx_literal_789834e0c57e96cd6672);
    strcpy((cPointerElementRef(CheatStrings, 5).value), __cxx_literal_1e95e595d804be642c94);
    strcpy((cPointerElementRef(CheatStrings, 7).value), __cxx_literal_0bfedf9444811e5e1244);
    strcpy((cPointerElementRef(CheatStrings, 8).value), __cxx_literal_faa31ac8a101df91a756);
    strcpy((cPointerElementRef(CheatStrings, 9).value), __cxx_literal_c43f124877a833fa3648);
    strcpy((cPointerElementRef(CheatStrings, 10).value), __cxx_literal_27992219ddc3cd63f7b1);
    strcpy((cPointerElementRef(CheatStrings, 11).value), __cxx_literal_84db841e08eccf207ec9);
    strcpy((cPointerElementRef(CheatStrings, 12).value), __cxx_literal_04a473f494997d696f47);
    strcpy((cPointerElementRef(CheatStrings, 13).value), __cxx_literal_e48bb50a607080b23c70);
    strcpy((cPointerElementRef(CheatStrings, 16).value), __cxx_literal_839d0feb73ad9bb20dd1);
    strcpy((cPointerElementRef(CheatStrings, 17).value), __cxx_literal_5dbffaf66f1c02d9518e);
    strcpy((cPointerElementRef(CheatStrings, 18).value), __cxx_literal_992b321da30f3d8391a4);
    strcpy((cPointerElementRef(CheatStrings, 19).value), __cxx_literal_3e2066a6719c8a523f4d);
    strcpy((cPointerElementRef(CheatStrings, 20).value), __cxx_literal_42271a024a54b4a387bf);
    strcpy((cPointerElementRef(CheatStrings, 21).value), __cxx_literal_84a2b364b047560beca0);
    strcpy((cPointerElementRef(CheatStrings, 22).value), __cxx_literal_b3270c7f954a4a7599a4);
    strcpy((cPointerElementRef(CheatStrings, 23).value), __cxx_literal_1a75cba500b5764bb471);
    strcpy((cPointerElementRef(CheatStrings, 24).value), __cxx_literal_de8cf6ba0490819f5380);
    strcpy((cPointerElementRef(CheatStrings, 26).value), __cxx_literal_d1b7368345eea51ef7cc);
    strcpy((cPointerElementRef(g_gametypeNames, 0).value), __cxx_literal_a95f3373a586e383e55f);
    strcpy((cPointerElementRef(g_gametypeNames, 2).value), __cxx_literal_b327304fee56900167f2);
  } else {
    if (Boolean(i32((__cxx_global_cell_c0e288040dbf9a805036c27d().value & 2)))) {
      ((cDeref(cPointerOffset(CheatKeys, 0, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(49) & 255)) & 255));
      ((cDeref(cPointerOffset(CheatKeys, 1, Uint8Array.BYTES_PER_ELEMENT), Uint8Array).value) = (u32((u32(47) & 255)) & 255));
      strcpy((cPointerElementRef(CheatStrings, 0).value), __cxx_literal_eee2e79210790a677ee9);
      strcpy((cPointerElementRef(CheatStrings, 1).value), __cxx_literal_e3a74eb4e688d08d0454);
      strcpy((cPointerElementRef(CheatStrings, 2).value), __cxx_literal_f4f116ddf331e6039d24);
      strcpy((cPointerElementRef(CheatStrings, 3).value), __cxx_literal_cb0c83e4ed9c6262202b);
      strcpy((cPointerElementRef(CheatStrings, 4).value), __cxx_literal_d644237cbc318eabe83e);
      strcpy((cPointerElementRef(CheatStrings, 5).value), __cxx_literal_68f6186fcb1f22b3f075);
      strcpy((cPointerElementRef(CheatStrings, 7).value), __cxx_literal_569c056da59581e2e83b);
      strcpy((cPointerElementRef(CheatStrings, 8).value), __cxx_literal_256542f0292fe6085fc4);
      strcpy((cPointerElementRef(CheatStrings, 9).value), __cxx_literal_f181b4d38b5b77153d0a);
      strcpy((cPointerElementRef(CheatStrings, 10).value), __cxx_literal_d9c8576974b08c6ffe93);
      strcpy((cPointerElementRef(CheatStrings, 11).value), __cxx_literal_a743b031dc9e4fe20cc1);
      strcpy((cPointerElementRef(CheatStrings, 12).value), __cxx_literal_c628f231ab097b2df8ab);
      strcpy((cPointerElementRef(CheatStrings, 13).value), __cxx_literal_64b96b788f1492e273cc);
      strcpy((cPointerElementRef(CheatStrings, 16).value), __cxx_literal_5242a45155cdec59b59e);
      strcpy((cPointerElementRef(CheatStrings, 17).value), __cxx_literal_311f1ac4e90baf7b7b98);
      strcpy((cPointerElementRef(CheatStrings, 18).value), __cxx_literal_113367ceea72a6292ecd);
      strcpy((cPointerElementRef(CheatStrings, 19).value), __cxx_literal_601893b396074434f239);
      strcpy((cPointerElementRef(CheatStrings, 20).value), __cxx_literal_486e645c5c0f8152840a);
      strcpy((cPointerElementRef(CheatStrings, 21).value), __cxx_literal_6e20cd210a66c61260da);
      strcpy((cPointerElementRef(CheatStrings, 22).value), __cxx_literal_2563639d0497fee55371);
      strcpy((cPointerElementRef(CheatStrings, 23).value), __cxx_literal_8fd40f1bbe99c3c671c8);
      strcpy((cPointerElementRef(CheatStrings, 24).value), __cxx_literal_698ec3207304037b7a38);
      strcpy((cPointerElementRef(CheatStrings, 26).value), __cxx_literal_1ee9ece5fcc541abadbd);
      strcpy((cPointerElementRef(g_gametypeNames, 0).value), __cxx_literal_ce255482133d9b416a01);
      strcpy((cPointerElementRef(g_gametypeNames, 2).value), __cxx_literal_583902d59dab0aa68291);
    }
  }
}
