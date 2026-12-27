'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),out=path.resolve(process.argv[2]||'_site'),manifest=require('../package.json');
assert.notEqual(root,out);if(fs.existsSync(out))assert.equal(fs.readdirSync(out).length,0,'Use empty output directory');else fs.mkdirSync(out,{recursive:true});
const controls=manifest.files.filter(x=>fs.existsSync(path.join(root,x,'package.json')));
const copy=rel=>{const s=path.join(root,rel),d=path.join(out,rel);assert(s.startsWith(root+path.sep)&&d.startsWith(out+path.sep));fs.mkdirSync(path.dirname(d),{recursive:true});fs.cpSync(s,d,{recursive:true})};
for(const f of manifest.files.filter(x=>!controls.includes(x)))copy(f);
for(const slug of controls)for(const file of ['index.html',slug+'.js',slug+'.css','assets','README.md','LICENSE'])copy(slug+'/'+file);
assert.equal(controls.length,25);console.log('Gallery and 25 standalone source pages assembled, no source manifests or test dependencies included.');
