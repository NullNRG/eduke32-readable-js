"""Typed opaque standard-library service selection; never a game-function shim.

Admit integral keys and trivial C-string records with Clang-proven hash and
equality behavior. Selected methods and iterators must originate in the
configured GNU C++ standard headers.
"""
import hashlib,json,os,re,sys
from pathlib import Path
from source_field_bindings import body_semantic
ABI='source-opaque-std-unordered-map/1'
SELECTED='_source_std_unordered_selection'
def walk(node):
 yield node
 for child in node.get('inner',[]):
  if child:yield from walk(child)
def spelling(node):
 t=node.get('type',{});return t.get('desugaredQualType') or t.get('qualType','')
def compact(t):return re.sub(r'\s+','',t)
def arguments(t,head):
 t=t.strip()
 if not t.startswith(head+'<') or not t.endswith('>'):return None
 values=[];start=len(head)+1;depth=0
 for i in range(start,len(t)-1):
  if t[i]=='<':depth+=1
  elif t[i]=='>':depth-=1
  elif t[i]==',' and depth==0:values.append(t[start:i].strip());start=i+1
 values.append(t[start:-1].strip());return values
def scalar(t):return {'unsigned char':8,'unsigned short':16,'unsigned int':32}.get(t.strip())
def record_schema(t,records):
 name=t.strip().removeprefix('const ')
 candidate=records.get(name)
 if not candidate:return None
 return {k:v for k,v in candidate.items() if k!='hashers'}
def map_schema(t,records=None):
 records=records or {}
 a=arguments(t,'std::unordered_map')
 if not a or len(a) not in (2,3,5):return None
 key,value=a[:2]
 key_type=scalar(key)
 if key_type is None:
  key_type=record_schema(key,records)
  if not key_type or key!=key_type['name'] or len(a)==2 or a[2] not in records[key]['hashers']:return None
  key_type={**key_type,'hasher':a[2]}
 elif len(a)==3:return None
 v=scalar(value) or record_schema(value,records) or map_schema(value,records)
 if not v:return None
 if len(a)==5:
  expected=[a[2] if isinstance(key_type,dict) else 'std::hash<'+key+'>',
            'std::equal_to<'+key+'>','std::allocator<std::pair<const '+key+', '+value+'>>']
  if any(compact(x)!=compact(y) for x,y in zip(a[2:],expected)):return None
 return {'key':key_type,'value':v}
def iterator_schema(t,records=None):
 records=records or {}
 t=t.removeprefix('const ').rstrip(' &')
 for head in ('std::__detail::_Node_iterator','std::__detail::_Node_iterator_base','_Node_iterator','_Node_iterator_base'):
  a=arguments(t,head)
  if not a or not all(flag in ('false','0') for flag in a[1:]):continue
  pair=arguments(a[0],'std::pair') or arguments(a[0],'pair')
  if not pair or len(pair)!=2:continue
  key=pair[0].removeprefix('const ')
  k=scalar(key)
  if not k and key in records and len(records[key]['hashers'])==1:
   k={**record_schema(key,records),'hasher':records[key]['hashers'][0]}
  v=scalar(pair[1]) or record_schema(pair[1],records) or map_schema(pair[1],records)
  if k and v:return {'key':k,'value':v}
 return None
def records_from_types(types):
 records={}
 def visit(schema):
  key=schema['key']
  if isinstance(key,dict):
   name=key['name']
   if name not in records:records[name]={k:v for k,v in key.items() if k!='hasher'}|{'hashers':set()}
   records[name]['hashers'].add(key['hasher'])
  value=schema['value']
  if isinstance(value,dict) and value.get('kind')!='c-string-record':visit(value)
 for proof in types.values():
  visit(proof['schema'])
 return records
def standard_file(path):
 root=os.environ.get('EDUKE32_SYSROOT')
 if not path or not root and not sys.platform.startswith('linux'):return False
 path=Path(path).resolve();allowed=((Path(root)/'usr/include/c++') if root else Path('/usr/include/c++')).resolve()
 return path.is_relative_to(allowed) and path.is_file()
def header(path):return bool(path and standard_file(path) and Path(path).name in ('unordered_map.h','hashtable_policy.h','stl_pair.h'))
def custom_allocation(ast):
 def visit(node,physical=None):
  physical=node.get('loc',{}).get('file') or physical
  name=node.get('name');params=[p for p in node.get('inner',[]) if p.get('kind')=='ParmVarDecl']
  if (node.get('kind')=='FunctionDecl' and name in ('operator new','operator new[]','operator delete','operator delete[]')
      and any(c.get('kind')=='CompoundStmt' for c in node.get('inner',[])) and not standard_file(physical)
      and (len(params)==1 or name.startswith('operator delete') and len(params)==2
           and spelling(params[1]) in ('std::size_t','size_t','unsigned long','unsigned long long'))):return True
  return any(visit(c,physical) for c in node.get('inner',[]) if c)
 return any(visit(tree) for tree in ast)
def recover(ast,records=None):
 if custom_allocation(ast):return {},{}
 if records is None:
  from source_std_unordered_string_records import recover_string_record_keys
  records=recover_string_record_keys(ast)
 types={};methods={};declarations={}
 def visit(node,physical=None):
  physical=node.get('loc',{}).get('file') or physical
  if node.get('id'):declarations[node['id']]=(node,physical)
  original=node.get('_source_record_qualified_name','')
  if node.get('kind')=='CXXRecordDecl' and node.get('completeDefinition') and header(physical):
   aliases={node.get('name'),original,*node.get('_source_self_type_spellings',[])}
   spec=map_schema(original,records)
   kind='map' if spec else None
   if not spec:
    spec=iterator_schema(original,records)
    if spec:kind='iterator'
   if spec:
    proof={'abi':ABI,'kind':kind,'schema':spec,'header':str(Path(physical).resolve())}
    for alias in aliases:
     if alias:types[alias]=proof
    if kind=='map':
     values=arguments(original,'std::unordered_map')
     kept=3 if isinstance(spec['key'],dict) else 2
     types['std::unordered_map<'+', '.join(values[:kept])+'>']=proof
    for child in walk(node):
     if child.get('kind') in ('CXXMethodDecl','FunctionDecl') and child.get('mangledName'):
      methods[child.get('id')]={**proof,'name':child.get('name'),'mangled_name':child['mangledName'],'original_type':spelling(child),
       'parameters':[spelling(p) for p in child.get('inner',[]) if p.get('kind')=='ParmVarDecl']}
  for child in node.get('inner',[]):
   if child:visit(child,physical)
 for tree in ast:visit(tree)
 # Free iterator comparisons are friends of the exact standard base record.
 for identity,(node,path) in declarations.items():
  if identity in methods:continue
  if node.get('kind')=='FunctionDecl' and node.get('name') in ('operator==','operator!=') and header(path) and node.get('mangledName','').startswith('_ZNSt8__detail'):
   methods[identity]={'abi':ABI,'kind':'iterator','name':node['name'],'mangled_name':node['mangledName'],'original_type':spelling(node),'header':str(Path(path).resolve())}
 return types,methods
def sites(ast):
 for tree in ast:
  for owner in walk(tree):
   if owner.get('kind') not in ('FunctionDecl','CXXMethodDecl','VarDecl'):continue
   bodies=([{'kind':'CompoundStmt','inner':[n for n in owner.get('inner',[]) if n and not n.get('kind','').endswith('Attr') and n.get('kind')!='FullComment']}]
           if owner.get('kind')=='VarDecl' else [n for n in owner.get('inner',[]) if n.get('kind')=='CompoundStmt']);offset=owner.get('loc',{}).get('offset')
   if len(bodies)!=1 or not isinstance(offset,int) or not owner.get('mangledName'):continue
   refs=[n for n in walk(bodies[0]) if n.get('kind') in ('CXXOperatorCallExpr','CXXMemberCallExpr')]
   if not refs:continue
   digest=hashlib.sha256(json.dumps(body_semantic(bodies[0]),sort_keys=True,separators=(',',':')).encode()).hexdigest()
   for ordinal,node in enumerate(refs):yield (owner['kind'],owner['mangledName'],spelling(owner),offset,digest,ordinal),node
def index(ast,records=None):
 _,methods=recover(ast,records);proofs={}
 for key,node in sites(ast):
  callee=node.get('inner',[{}])[0]
  while callee.get('kind') in ('ImplicitCastExpr','ParenExpr') and callee.get('inner'):callee=callee['inner'][0]
  selected=methods.get(callee.get('referencedMemberDecl',callee.get('referencedDecl',{}).get('id')))
  if selected:proofs.setdefault(key,{})[json.dumps(selected,sort_keys=True)]=selected
 return proofs
def rebind(ast,proofs):
 for key,node in sites(ast):
  choices=proofs.get(key,{})
  if len(choices)==1:node[SELECTED]=next(iter(choices.values()))

def lookup(types,t,aliases,normalize):
 raw=re.sub(r'^(?:const\s+|volatile\s+)+','',t.strip());raw=re.sub(r'\s*[&*]+\s*$','',raw)
 for name in (raw,normalize(raw,aliases)):
  if name in types:return types[name]
 if not raw.startswith('std::unordered_map<'):return None
 spec=map_schema(raw, records_from_types(types))
 if spec:
  choices=[p for p in types.values() if p['kind']=='map' and p['schema']==spec]
  if choices:return choices[0]
 return None

def use(em,node,proof):
 em.used_std_unordered=getattr(em,'used_std_unordered',{})
 em.used_std_unordered[json.dumps(proof,sort_keys=True)]=proof
 em.library_service_nodes=getattr(em,'library_service_nodes',set())|{id(node)}

def expression(em,node):
 k=node.get('kind');a=[c for c in node.get('inner',[]) if c]
 types=getattr(em,'std_unordered_types',{});methods=getattr(em,'std_unordered_methods',{})
 if not types:return None
 def typ(n):return lookup(types,spelling(n),em.type_aliases,em.std_normalize)
 def mark(proof):use(em,node,proof)
 def target(n):
  ref=n.get('_source_member_declaration',{})
  return methods.get(n.get('referencedMemberDecl')) or methods.get(ref.get('id'))
 def chosen(n):return n.get(SELECTED)
 records=getattr(em,'std_unordered_string_records',{})
 def string_record(n):
  name=em.std_normalize(spelling(n),em.type_aliases)
  return record_schema(name,records)
 def factory(needed):
  constructors=set()
  def collect(value):
   if isinstance(value,dict) and value.get('kind')=='c-string-record':constructors.add(value['name'])
   elif isinstance(value,dict):collect(value['key']);collect(value['value'])
  collect(needed)
  if not constructors:return ''
  if any(not re.fullmatch(r'[A-Za-z_]\w*',name) for name in constructors):
   raise em.std_unsupported('String record map needs independently proven scoped constructors')
  em.used_class_constructors=getattr(em,'used_class_constructors',set())|constructors
  return '(name => new ({'+', '.join(sorted(constructors))+'})[name]())'
 if k=='BinaryOperator' and node.get('opcode') in ('==','!=') and len(a)==2:
  proofs=[typ(value) for value in a]
  if (all(p and p['kind']=='map' and '*' in spelling(value)
           for p,value in zip(proofs,a)) and proofs[0]['schema']==proofs[1]['schema']):
   mark(proofs[0]);return ('!' if node['opcode']=='!=' else '')+'cStdUnordered.sameAddress('+', '.join(em.expr(value) for value in a)+')'
 if k=='InitListExpr' and len(a)==1 and (record:=string_record(node)):
  return 'cStdUnordered.initializeRecord('+json.dumps(record,sort_keys=True)+', '+em.expr(a[0])+', '+factory(record)+')'
 if k in ('CXXConstructExpr','CXXTemporaryObjectExpr') and len(a)==1 and (record:=string_record(node)):
  if string_record(a[0])==record and '&' in node.get('ctorType',{}).get('qualType',''):
   return 'cStdUnordered.copyRecord('+json.dumps(record,sort_keys=True)+', '+em.expr(a[0])+', '+factory(record)+')'
 if k=='CXXOperatorCallExpr' and len(a)==3 and (record:=string_record(a[1])):
  callee=a[0]
  while callee.get('kind') in ('ImplicitCastExpr','ParenExpr') and callee.get('inner'):callee=callee['inner'][0]
  selected=callee.get('referencedDecl',{})
  if selected.get('kind')=='CXXMethodDecl' and selected.get('name')=='operator=' and string_record(a[2])==record:
   em.storage_assignment_nodes=getattr(em,'storage_assignment_nodes',set())|{id(node)}
   return 'cStdUnordered.assignRecord('+json.dumps(record,sort_keys=True)+', '+em.expr(a[1])+', '+em.expr(a[2])+')'
 if k=='UnaryOperator' and len(a)==1:
  proof=typ(a[0])
  if proof and proof['kind']=='map' and node.get('opcode') in ('&','*'):
   mark(proof);return 'cStdUnordered.'+('address' if node['opcode']=='&' else 'deref')+'('+em.expr(a[0])+')'
 if k in ('ImplicitCastExpr','CXXStaticCastExpr') and node.get('castKind') in ('DerivedToBase','UncheckedDerivedToBase') and len(a)==1:
  left,right=typ(a[0]),typ(node)
  if left and right and left['kind']==right['kind']=='iterator' and left['schema']==right['schema']:
   mark(left);return em.expr(a[0])
 if k in ('CXXConstructExpr','CXXTemporaryObjectExpr'):
  proof=typ(node)
  if proof:
   ctor=node.get('ctorType',{}).get('qualType','');mark(proof)
   if proof['kind']=='map':
    argument_type=typ(a[0]) if len(a)==1 else None
    if len(a)==1 and argument_type is None:
     # Clang prints the standard copy constructor's own namespace-relative
     # parameter as unordered_map<...>. This is admitted only inside the
     # already-proven standard container construction, never as a global
     # alias for a same-spelled application class.
     local=spelling(a[0]).removeprefix('const ')
     local=re.sub(r'(?<![:\w])unordered_map<','std::unordered_map<',local)
     schema=map_schema(local, records)
     if schema==proof['schema']:argument_type=proof
    if not a and ctor in ('void ()','void () noexcept'):
     constructors=factory(proof['schema'])
     value='cStdUnordered.create('+json.dumps(proof['schema'],sort_keys=True)+(', '+constructors+', cPointer' if constructors else '')+')'
    elif a and a[0].get('kind')=='CXXStdInitializerListExpr' and 'initializer_list<' in ctor:
     if any(item.get('kind')!='CXXDefaultArgExpr' for item in a[1:]):
      raise em.std_unsupported('unordered_map initializer requires original default policy arguments')
     entries=a[0]
     while entries.get('kind') in ('CXXStdInitializerListExpr','MaterializeTemporaryExpr','CXXBindTemporaryExpr','ExprWithCleanups') and len(entries.get('inner',[]))==1:
      entries=entries['inner'][0]
     pairs=entries.get('inner',[])
     if entries.get('kind')!='InitListExpr' or any(
         pair.get('kind')!='CXXConstructExpr' or len(pair.get('inner',[]))!=2
         or 'std::pair<' not in spelling(pair) for pair in pairs):
      raise em.std_unsupported('unordered_map initializer requires Clang-selected key/value pairs')
     constructors=factory(proof['schema'])
     row=(', '+constructors+', cPointer') if constructors else ', undefined, undefined'
     values=['['+', '.join(em.expr(arg) for arg in pair['inner'])+']' for pair in pairs]
     value='cStdUnordered.initialize('+json.dumps(proof['schema'],sort_keys=True)+row+', () => ['+', '.join(values)+'])'
    elif len(a)==1 and 'const ' in ctor and '&' in ctor and '&&' not in ctor and argument_type and argument_type['schema']==proof['schema']:
     value='cStdUnordered.copy('+em.expr(a[0])+')'
    else:raise em.std_unsupported('unordered_map construction requires supported original default/copy ABI: '+ctor+' args '+str([spelling(v) for v in a]))
    return value
   if proof['kind']=='iterator' and len(a)==1 and '&' in ctor and (typ(a[0]) and typ(a[0])['schema']==proof['schema'] or iterator_schema(spelling(a[0]),records)==proof['schema']):
    return 'cStdUnordered.iteratorCopy('+em.expr(a[0])+')'
   raise em.std_unsupported('unordered_map iterator construction requires original copy/move selection')
 if k=='CXXMemberCallExpr' and a and a[0].get('kind')=='MemberExpr':
  member=a[0];receiver=[c for c in member.get('inner',[]) if c]
  proof=chosen(node) or target(member)
  if proof and len(receiver)==1:
   mark(proof);name=proof['name'];args=a[1:];owner=em.expr(receiver[0])
   if member.get('isArrow'):owner='cStdUnordered.deref('+owner+')'
   if proof['kind']=='map' and name in ('find','end','begin','emplace','clear','size','erase'):
    arities={'find':1,'end':0,'begin':0,'emplace':2,'clear':0,'size':0,'erase':1}
    if len(args)!=arities[name]:raise em.std_unsupported('unordered_map method overload is outside verified service ABI: '+name)
    if name=='erase' and not any('key_type' in p for p in proof.get('parameters',[])):
     raise em.std_unsupported('unordered_map erase requires the original key overload')
    if name=='emplace':
     for value in args:
      original=spelling(value).rstrip(' &')
      if not re.fullmatch(r'(?:const )?(?:(?:signed|unsigned) )?(?:bool|char|short|int|long(?: long)?)',original) and not typ(value):
       raise em.std_unsupported('unordered_map emplace requires verified integral/container arguments')
    return 'cStdUnordered.'+name+'('+', '.join([owner,*[em.expr(v) for v in args]])+')'
   raise em.std_unsupported('unordered_map member needs supported exact library operation: '+name)
 if k=='CXXOperatorCallExpr' and len(a)>=2:
  proof=chosen(node)
  if proof:
   mark(proof);name=proof['name'];args=a[1:]
   if proof['kind']=='map' and name=='operator[]' and len(args)==2:
    return 'cStdUnordered.slot('+em.expr(args[0])+', '+em.expr(args[1])+').value'
   if proof['kind']=='map' and name=='operator=' and len(args)==2:
    if '&&' in proof['original_type']:raise em.std_unsupported('unordered_map move assignment is outside verified service ABI')
    return 'cStdUnordered.assign('+em.expr(args[0])+', '+em.expr(args[1])+')'
   if proof['kind']=='iterator':
    if name in ('operator==','operator!=') and len(args)==2:
     return ('!' if name=='operator!=' else '')+'cStdUnordered.iteratorEqual('+', '.join(em.expr(v) for v in args)+')'
    if name in ('operator->','operator*') and len(args)==1:return 'cStdUnordered.iteratorPair('+em.expr(args[0])+')'
    if name=='operator++' and len(args)==1:return 'cStdUnordered.iteratorNext('+em.expr(args[0])+')'
   raise em.std_unsupported('unordered_map operator needs supported exact library operation: '+name)
 if k=='MemberExpr' and a and node.get('name') in ('first','second'):
  base=a[0]
  while base.get('kind') in ('ImplicitCastExpr','ParenExpr','MaterializeTemporaryExpr') and base.get('inner'):base=base['inner'][0]
  selected=chosen(base)
  if selected and selected['kind']=='iterator' and selected['name'] in ('operator->','operator*'):
   mark(selected);return '('+em.expr(a[0])+').'+node['name']
 return None
