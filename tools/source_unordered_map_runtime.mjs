// Standard-library service for opaque std::unordered_map objects. Original
// game functions still execute their source-lowered bodies. These managed
// objects do not claim a native byte layout or permit raw serialization.
const cStdUnordered = (() => {
  const key=Symbol.for('source-first.std-unordered-map/1');
  const state=globalThis[key]||(globalThis[key]={maps:new WeakMap(),iterators:new WeakMap(),globals:new Map()});
  const scalar=(type,value)=>{
    if(!Number.isInteger(type)||![8,16,32].includes(type))throw TypeError('Unsupported unordered_map unsigned scalar');
    if(typeof value==='bigint')return Number(BigInt.asUintN(type,value));
    if(typeof value!=='number'||!Number.isFinite(value)||!Number.isInteger(value))throw TypeError('Unordered map requires an integral converted value');
    return type===32?Number(value)>>>0:Number(value)&(2**type-1);
  };
  // A source-proven strcmp-equivalent key is its exact NUL-terminated byte
  // sequence. Using one JS code unit per byte preserves non-UTF-8 and identity.
  const stringRecord=type=>type?.kind==='c-string-record';
  const recordCopy=(type,value,factory)=>{
    const result=factory(type.name);
    if(value!==undefined)result[type.field]=value[type.field];
    return result;
  };
  const recordKey=(type,value,resolve)=>{
    const pointer=resolve(value[type.field]);
    if(pointer.array)throw TypeError('String record key must reference original C byte storage');
    const bytes=new Uint8Array(pointer.buffer,pointer.offset,pointer.upper-pointer.offset);
    const end=bytes.indexOf(0);
    if(end<0)throw RangeError('String record key is not NUL-terminated');
    let key='';
    for(let i=0;i<end;i++)key+=String.fromCharCode(bytes[i]);
    return key;
  };
  const keyValue=(info,key)=>stringRecord(info.schema.key)
    ?recordKey(info.schema.key,key,info.resolve):scalar(info.schema.key,key);
  const nested=type=>typeof type!=='number'&&!stringRecord(type);
  const schemaKey=schema=>JSON.stringify(schema);
  const checkSchema=schema=>{
    if(!schema||!stringRecord(schema.key)&&(!Number.isInteger(schema.key)||![8,16,32].includes(schema.key)))
      throw TypeError('Unverified unordered_map key type');
    if(typeof schema.value==='number')scalar(schema.value,0);
    else if(nested(schema.value))checkSchema(schema.value);
  };
  const mapInfo=object=>{
    if(object?.__cReference===true)object=object.value;
    const info=state.maps.get(object);
    if(!info||!info.live)throw TypeError('Unordered map object is absent or destroyed');
    return info;
  };
  const nodeInfo=(owner,node)=>{
    const info=mapInfo(owner);
    if(!node||!node.live||info.nodes.get(node.identity)!==node)throw RangeError('Unordered map element lifetime ended');
    return node;
  };
  const iterator=(owner,node)=>{
    const value={};state.iterators.set(value,{owner,node});return value;
  };
  const iteratorInfo=value=>{
    const info=state.iterators.get(value);
    if(!info)throw TypeError('Unverified unordered map iterator');
    mapInfo(info.owner);if(info.node)nodeInfo(info.owner,info.node);return info;
  };
  const build=(schema,factory,resolve)=>{
    checkSchema(schema);
    const object={},info={object,schema:JSON.parse(schemaKey(schema)),nodes:new Map(),live:true,address:null,factory,resolve};
    state.maps.set(object,info);
    info.address={__cReference:true,get value(){mapInfo(object);return object;},set value(_){throw TypeError('Container address cannot be rebound');}};
    Object.defineProperty(object,'__sourceStdDestroy',{value(){destroy(object);}});
    return object;
  };
  const empty=object=>{
    const info=mapInfo(object);
    for(const node of info.nodes.values()){
      if(nested(info.schema.value))destroy(node.value);
      node.live=false;
    }
    info.nodes.clear();
  };
  const destroy=object=>{const info=mapInfo(object);empty(object);info.live=false;};
  const copyValue=(info,value,hasValue)=>{
    const type=info.schema.value;
    if(typeof type==='number')return hasValue?scalar(type,value):0;
    if(stringRecord(type))return recordCopy(type,hasValue?value:undefined,info.factory);
    return hasValue?copy(value,type):build(type,info.factory,info.resolve);
  };
  const insert=(object,key,value,hasValue)=>{
    const info=mapInfo(object),identity=keyValue(info,key);
    let node=info.nodes.get(identity);
    if(node)return {node,inserted:false};
    key=stringRecord(info.schema.key)?recordCopy(info.schema.key,key,info.factory):identity;
    node={key,identity,live:true,value:copyValue(info,value,hasValue),reference:null,pair:null};
    node.reference={__cReference:true,get value(){return nodeInfo(object,node).value;},set value(value){
      nodeInfo(object,node);
      const type=info.schema.value;
      if(typeof type==='number')node.value=scalar(type,value);
      else if(stringRecord(type))node.value[type.field]=value[type.field];
      else assign(node.value,value);
    }};
    if(nested(info.schema.value))state.maps.get(node.value).address=node.reference;
    node.pair={get first(){nodeInfo(object,node);return key;},get second(){return node.reference.value;},set second(value){node.reference.value=value;}};
    info.nodes.set(identity,node);return {node,inserted:true};
  };
  const copy=(source,expected)=>{
    const info=mapInfo(source);
    if(expected&&schemaKey(expected)!==schemaKey(info.schema))throw TypeError('Unordered map copy type differs');
    const result=build(info.schema,info.factory,info.resolve);
    try{for(const node of info.nodes.values())insert(result,node.key,node.value,true);return result;}
    catch(error){destroy(result);throw error;}
  };
  const assign=(target,source)=>{
    const to=mapInfo(target),from=mapInfo(source);
    if(schemaKey(to.schema)!==schemaKey(from.schema))throw TypeError('Unordered map assignment type differs');
    if(target===source)return target;
    // Finish copies before invalidating the original target's references.
    const temporary=copy(source);empty(target);
    const copied=mapInfo(temporary);
    try{for(const node of copied.nodes.values())insert(target,node.key,node.value,true);return target;}
    finally{destroy(temporary);}
  };
  state.releaseHeap=heap=>{
    const scope=state.globals.get(heap);if(!scope)return;
    state.globals.delete(heap);
    for(let i=scope.length-1;i>=0;i--)destroy(scope[i]);
  };
  return Object.freeze({
    create:build,copy,assign,destroy,clear:empty,
    initialize(schema,factory,resolve,constructEntries) {
      const object=build(schema,factory,resolve);
      try {
        // The emitted C++ full-expression owns and destroys the original
        // initializer-list temporaries. The map owns only its inserted copies.
        for(const [key,value] of constructEntries())insert(object,key,value,true);
        return object;
      } catch(error) {
        destroy(object);
        throw error;
      }
    },
    global(object){const heap=globalThis[Symbol.for('source-first.native-C-heap/2')];let scope=state.globals.get(heap);if(!scope)state.globals.set(heap,scope=[]);scope.push(object);return object;},
    copyRecord(type,value,factory){return recordCopy(type,value,factory);},
    initializeRecord(type,pointer,factory){const result=factory(type.name);result[type.field]=pointer;return result;},
    assignRecord(type,left,value){left[type.field]=value[type.field];return left;},
    sameAddress(left,right){return left===right;},
    address(object){return mapInfo(object).address;},
    deref(reference){const object=reference?.__cReference===true?reference.value:reference;mapInfo(object);return object;},
    slot(object,key){return insert(object,key,undefined,false).node.reference;},
    emplace(object,key,value){const result=insert(object,key,value,true);return {first:iterator(object,result.node),second:result.inserted};},
    find(object,key){const info=mapInfo(object);return iterator(object,info.nodes.get(keyValue(info,key))||null);},
    end(object){mapInfo(object);return iterator(object,null);},
    begin(object){const info=mapInfo(object);return iterator(object,info.nodes.values().next().value||null);},
    size(object){return mapInfo(object).nodes.size;},
    erase(object,key){const info=mapInfo(object),node=info.nodes.get(keyValue(info,key));if(!node)return 0;if(nested(info.schema.value))destroy(node.value);node.live=false;info.nodes.delete(node.identity);return 1;},
    iteratorCopy(value){const info=iteratorInfo(value);return iterator(info.owner,info.node);},
    iteratorEqual(left,right){const a=iteratorInfo(left),b=iteratorInfo(right);if(a.owner!==b.owner)throw TypeError('Comparing iterators from different containers');return a.node===b.node;},
    iteratorPair(value){const info=iteratorInfo(value);return nodeInfo(info.owner,info.node).pair;},
    iteratorNext(value){const info=iteratorInfo(value);if(!info.node)throw RangeError('Incrementing unordered map end');const values=mapInfo(info.owner).nodes.values();let next;while(!(next=values.next()).done)if(next.value===info.node)break;info.node=values.next().value||null;return value;},
  });
})();
