'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const base=process.env.CONTRACT_SOURCE_ROOT?path.join(process.env.CONTRACT_SOURCE_ROOT,path.basename(path.resolve(__dirname,'..'))):path.resolve(__dirname,'..');
const c=require('../contracts/component.json'),f=require('./fixtures/scenario.json');
test(c.component+' exact source contract',()=>{
 const html=fs.readFileSync(path.join(base,c.source.entry),'utf8'),types=fs.readFileSync(path.join(__dirname,'../types/component.d.ts'),'utf8');
 for(const [name,sum] of Object.entries(c.source.sha256))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(base,name))).digest('hex'),sum,name);
 for(const x of [...c.controls,...c.outputs]){assert.ok(html.includes('id="'+x.selector.slice(1)+'"'),x.selector);assert.ok(types.includes('"'+x.selector+'":'),x.selector);}
 assert.equal(f.component,c.component);assert.equal(f.schemaVersion,1);assert.ok(f.initial.length&&f.steps.length);
 for(const s of f.steps){assert.ok(['fill','select','click','named','press'].includes(s.action.kind));assert.ok(s.expect.length);for(const x of s.expect)assert.equal(x.kind,'text');}
 assert.deepEqual(c.customEvents,[]);assert.deepEqual(c.runtimeExports,[]);
});
