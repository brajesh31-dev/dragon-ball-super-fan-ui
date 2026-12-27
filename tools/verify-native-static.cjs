'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),manifest=require('../package.json');
const slugs=manifest.files.filter(x=>fs.existsSync(path.join(root,x,'package.json')));
let actions=0,checks=0,byteMatches=0;
for(const slug of slugs){
 const dir=path.join(root,slug),read=p=>fs.readFileSync(path.join(dir,p),'utf8'),json=p=>JSON.parse(read(p));
 const html=read('index.html'),decl=read('types/component.d.ts'),c=json('contracts/component.json'),f=json('tests/fixtures/scenario.json');
 assert.equal(c.component,slug);assert.equal(c.baselineCommit??c.baseline,'5289bf6fedb9cc25fc519ece2ce0c242914c9741');
 assert.equal(f.component,slug);assert.equal(f.version??f.schemaVersion,1);
 assert(f.initial.length&&f.steps.length);assert(decl.includes('export type')||decl.includes('export interface'));
 if(c.source?.sha256)for(const [file,hash] of Object.entries(c.source.sha256)){assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,file))).digest('hex'),hash);byteMatches++}
 const entries=Array.isArray(c.controls)?[...c.controls,...c.outputs].map(x=>x.selector.slice(1)):[...Object.keys(c.controls),...Object.keys(c.declaredOutputs)];
 for(const id of entries)assert(html.includes('id="'+id+'"'),slug+' missing native selector '+id);
 const valid=x=>{assert(['text','count','disabled','attribute','value'].includes(x.kind)&&typeof x.selector==='string'&&Object.hasOwn(x,'expected'));if(x.kind==='attribute')assert(x.attribute||x.name);checks++};
 for(const x of f.initial)valid(x);
 for(const step of f.steps){assert(['click','fill','select','named','press'].includes(step.action.kind));assert(step.action.selector||step.action.name);assert(step.expect.length);for(const x of step.expect)valid(x);actions++}
 const s=spawnSync(process.execPath,['--check',path.join(dir,slug+'.js')],{encoding:'utf8'});assert.equal(s.status,0,s.stderr);
 const test=path.join(dir,'tests/contract.test.cjs');if(fs.existsSync(test)){const r=spawnSync(process.execPath,[test],{encoding:'utf8'});assert.equal(r.status,0,r.stderr)}
}
assert.equal(slugs.length,25);console.log(slugs.length+' native source contracts, '+actions+' fixture actions, '+checks+' assertions and '+byteMatches+' pinned source hashes validated; browser execution separate.');
