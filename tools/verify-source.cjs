'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),manifest=require('../package.json');
const read=rel=>fs.readFileSync(path.join(root,rel),'utf8');
const hash=rel=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,rel))).digest('hex');
const rows=JSON.parse(/const chapters=(\[\[.*?\]\]),q=s=>/s.exec(read('gallery.js'))?.[1]||'null');
const roster=manifest.files.filter(s=>fs.existsSync(path.join(root,s,'package.json')));
assert.equal(roster.length,25);assert.equal(rows.length,25);
assert.equal(manifest.private,true,'Full illustrated source must remain private');
assert.equal(Object.keys(manifest.dependencies||{}).length,0);
const images=new Set([hash('art/festival-cover.webp')]);
for(const [i,slug] of roster.entries()){
 assert.match(slug,/^[a-z0-9-]+$/);assert.equal(rows[i][0],slug);
 const p=JSON.parse(read(slug+'/package.json'));
 assert.equal(p.name,'@brajesh31-dev/dbs-'+slug);
 assert.equal(p.version,'0.1.0');assert.equal(p.private,true);assert.equal(Object.keys(p.dependencies||{}).length,0);
 const art='assets/'+rows[i][4],html=read(slug+'/index.html');
 for(const f of ['index.html',slug+'.js',slug+'.css','assets','README.md','LICENSE'])assert.ok(p.files.includes(f),slug+'/'+f);
 assert.ok(html.includes('src="'+art+'"')&&html.includes('src="'+slug+'.js"')&&html.includes('href="'+slug+'.css"'));
 const image=hash(slug+'/'+art);assert.ok(!images.has(image));images.add(image);
 const runtime=read(slug+'/'+slug+'.js');
 assert.ok(!/\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|eval|AudioContext|Audio)\s*\(/.test(runtime));
}
assert.equal(new Set(roster).size,25);assert.equal(images.size,26);
console.log('25 standalone control manifests private, 26 original illustration hashes, exact gallery order and native runtime boundaries verified.');
