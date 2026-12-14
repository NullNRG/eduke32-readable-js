#!/usr/bin/env node
'use strict';
// Verify ACTUAL ESM imports/exports on disk, not manifest-declared names.
// Includes original Clang-derived legacy shards and verified live reexports.
const fs=require('node:fs'),path=require('node:path'),ts=require('typescript');
const ROOT=path.resolve(__dirname,'..');
const profile=JSON.parse(fs.readFileSync(path.join(__dirname,'browser_classic_profile.json'),'utf8'));
const DIR=path.resolve(ROOT,profile.boot_module_root);
const report=path.resolve(ROOT,profile.build_root,'reports/active-esm-graph.json');
const allowed=[DIR,path.join(ROOT,'runtime'),path.join(ROOT,'tools')];
function files(root){return fs.readdirSync(root,{withFileTypes:true}).flatMap(d=>d.isDirectory()?files(path.join(root,d.name)):(d.name.endsWith('.mjs')?[path.join(root,d.name)]:[]))}
function source(p, parents=true){const s=ts.createSourceFile(p,fs.readFileSync(p,'utf8'),ts.ScriptTarget.Latest,parents,ts.ScriptKind.JS);if(s.parseDiagnostics.length)throw new Error('Invalid module syntax '+p);return s}
function packStaticGraph(root, entry) {
 const realRoot = fs.realpathSync(root);
 function resolveFile(file) {
  const target = fs.realpathSync(file);
  const relative = path.relative(realRoot, target);
  if (!relative || relative === '..' || relative.startsWith('..'+path.sep) || path.isAbsolute(relative)) {
   throw new Error('Module outside bundle root '+file);
  }
  return target;
 }
 const name = file => '@eduke/'+path.relative(realRoot, file).split(path.sep).join('/');
 const main = resolveFile(path.resolve(realRoot, entry));
 const pending = new Set([main]);
 const imports = Object.create(null);
 for (const file of pending) {
  const ast = source(file, false);
  function rejectDynamic(node) {
   if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
    throw new Error('Dynamic import unsupported in '+file);
   }
   ts.forEachChild(node, rejectDynamic);
  }
  rejectDynamic(ast);
  const replacements = [];
  for (const statement of ast.statements) {
   if (!ts.isImportDeclaration(statement) && !ts.isExportDeclaration(statement)) continue;
   const specifier = statement.moduleSpecifier;
   if (!specifier) continue;
   if (!ts.isStringLiteral(specifier) || !/^\.\.?\//.test(specifier.text)) {
    throw new Error('Expected a relative static module in '+file+': '+specifier.getText(ast));
   }
   const target = resolveFile(path.resolve(path.dirname(file), specifier.text));
   pending.add(target);
   replacements.push({start:specifier.getStart(ast), end:specifier.end, value:JSON.stringify(name(target))});
  }
  const text = ast.getFullText(), pieces = [];
  let offset = 0;
  for (const {start,end,value} of replacements) {
   pieces.push(text.slice(offset, start), value);
   offset = end;
  }
  pieces.push(text.slice(offset));
  imports[name(file)] = 'data:text/javascript;base64,'+Buffer.from(pieces.join('')).toString('base64');
 }
 return {entry:name(main),imports};
}
if (process.argv[2] === '--pack-static') {
 const [, , , root, entry] = process.argv;
 if (!root || !entry) throw new Error('Expected bundle root and entry module');
 process.stdout.write(JSON.stringify(packStaticGraph(root, entry)));
 return;
}
const cache=new Map(),transitive=new Map(),errors=[];
function info(p){
 if(cache.has(p))return cache.get(p);
 const ast=source(p),exports=new Set(),imports=[],reexports=[];
 for(const s of ast.statements){
   if(ts.isImportDeclaration(s)){
     const names=[],c=s.importClause;
     if(c?.name)names.push({exported:'default',local:c.name.text});
     if(c?.namedBindings){if(ts.isNamespaceImport(c.namedBindings))names.push({exported:'*',local:c.namedBindings.name.text});else for(const e of c.namedBindings.elements)names.push({exported:(e.propertyName||e.name).text,local:e.name.text})}
     imports.push({spec:s.moduleSpecifier.text,names});
   } else if(ts.isExportDeclaration(s)){
     const n=s.exportClause;
     if(n&&ts.isNamedExports(n)){const names=n.elements.map(e=>({exported:(e.propertyName||e.name).text,local:e.name.text}));
       if(s.moduleSpecifier)reexports.push({spec:s.moduleSpecifier.text,names});
       else for(const item of names)exports.add(item.local);
     } else if(s.moduleSpecifier)reexports.push({spec:s.moduleSpecifier.text,names:[{exported:'*',local:'*'}]});
   } else if(s.modifiers?.some(m=>m.kind===ts.SyntaxKind.ExportKeyword)){
     if(ts.isFunctionDeclaration(s)||ts.isClassDeclaration(s)) {if(s.name)exports.add(s.name.text)}
     else if(ts.isVariableStatement(s))for(const d of s.declarationList.declarations)if(ts.isIdentifier(d.name))exports.add(d.name.text);
     if(s.modifiers?.some(m=>m.kind===ts.SyntaxKind.DefaultKeyword))exports.add('default');
   }
 }
 const item={imports,reexports,exports};cache.set(p,item);return item;
}
function resolve(from,spec){
 if(!spec.startsWith('.'))return null;
 const target=path.resolve(path.dirname(from),spec);
 if(!allowed.some(root=>target.startsWith(root+path.sep))||!fs.existsSync(target))return null;
 return target;
}
function has(p,name,stack=new Set()){
 const token=p+'::'+name;
 if(stack.has(token))return false;
 if(transitive.has(token))return transitive.get(token);
 let result=false;
 const d=info(p);
 if(d.exports.has(name))result=true;
 else{const sub=new Set(stack);sub.add(token);
  for(const r of d.reexports){const dest=resolve(p,r.spec);if(!dest)continue;
   const mapped=r.names.find(x=>x.local===name||x.local==='*');
   if(mapped && has(dest,mapped.exported==='*'?name:mapped.exported,sub)){result=true;break}
  }
 }
 if(result||stack.size===0)transitive.set(token,result);
 return result;
}
let importedEdges=0,linkedEdges=0;
// Follow the active original translation units and browser ABI providers.
// Their actual import edges select generated fragments and shared helpers.
const pending=[
  ...files(path.join(DIR,'source')).filter(file=>fs.existsSync(file.replace(/\.mjs$/,'.manifest.json'))),
  ...files(path.join(DIR,'browser-abi')),
];
const visited=new Set();
for(const file of pending){
 if(visited.has(file))continue;
 visited.add(file);
 const data=info(file);
 for(const i of [...data.imports,...data.reexports]){
   const dest=resolve(file,i.spec);const rel=path.relative(DIR,file),base={module:rel,provider:i.spec};
   if(!dest){importedEdges+=i.names.length||1;errors.push({...base,type:'missing-provider-module'});continue}
   if(!visited.has(dest))pending.push(dest);
   const targets=i.names.length?i.names:[{exported:'*',local:'*'}];
   for(const t of targets){importedEdges++;
     if(t.exported==='*'||has(dest,t.exported)){linkedEdges++;continue}
     errors.push({...base,type:'missing-export',export:t.exported});
   }
 }
}
const outcome={format:'eduke32-active-original-js-link-audit/1',profile:profile.name,checkedModules:visited.size,importedEdges,linkedEdges,
 unresolvedEdges:errors.length,errors:errors.slice(0,300),originalGameBootVerified:false};
fs.mkdirSync(path.dirname(report),{recursive:true});fs.writeFileSync(report,JSON.stringify(outcome,null,2)+'\n');
console.log(JSON.stringify({checkedModules:outcome.checkedModules,importedEdges,linkedEdges,unresolvedEdges:errors.length,sample:errors.slice(0,9)},null,2));
if(process.argv.includes('--strict') && errors.length)process.exitCode=2;
