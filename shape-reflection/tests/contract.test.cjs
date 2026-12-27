const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),json=f=>JSON.parse(read(f));
test('Source selector, native contract and declarative scenario agree',()=>{
 const c=json('contracts/component.json'),p=json('package.json'),f=json('tests/fixtures/scenario.json'),html=read('index.html'),js=read(c.runtime),types=read('types/component.d.ts');
 assert.equal(c.package,p.name);assert.equal(c.version,p.version);assert.equal(f.component,c.component);
 const ids=new Set([...Object.keys(c.controls),...Object.keys(c.declaredOutputs)]);
 for(const id of ids){assert.ok(html.includes('id="'+id+'"')||html.includes("id='"+id+"'"),id);assert.ok(types.includes(JSON.stringify(id)));}
 assert.deepEqual(c.customEvents,[]);assert.deepEqual(c.exportedMethods,[]);
 assert.ok(!js.includes('CustomEvent')&&!js.includes('dispatchEvent'));
 assert.equal(f.version,1);assert.ok(f.initial.length&&f.steps.length);
 for(const a of [...f.initial,...f.steps.flatMap(s=>[s.action,...s.expect])]){const m=/^#([A-Za-z0-9_-]+)/.exec(a.selector);assert.ok(m&&ids.has(m[1]),a.selector);}
 for(const s of f.steps){assert.ok(s.expect.length);assert.ok(['click','fill','select','press'].includes(s.action.kind));}
});
