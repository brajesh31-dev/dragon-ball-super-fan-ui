#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import zlib from 'node:zlib';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {spawn,spawnSync} from 'node:child_process';
import {audit,variants,sha256,parseArgs,build,originalSources,packagePlans,markdownCell} from './build-dragon-ball-code-packages.mjs';

// Preserve Markdown table boundaries for backslashes and pipes in consumer-supplied values.
assert.equal(markdownCell('a|b'),'a\\|b');
assert.equal(markdownCell('a\\|b'),'a\\\\\\|b');
assert.equal(markdownCell('a\\b\r\nc'),'a\\\\b  c');

const sorted=arr=>[...arr].sort((a,b)=>a<b?-1:a>b?1:0);
function readJson(p){return JSON.parse(fs.readFileSync(p,'utf8'));}
function walk(root,base=root){
  return fs.readdirSync(root,{withFileTypes:true}).flatMap(e=>{
    const q=path.join(root,e.name);
    assert.ok(!e.isSymbolicLink(),'Unexpected symlink: '+q);
    return e.isDirectory()?walk(q,base):e.isFile()?[path.relative(base,q).split(path.sep).join('/')]:[];
  });
}

function parseTar(archive){
  const raw=zlib.gunzipSync(archive),files=new Map();
  let at=0,end=false;
  while(at+512<=raw.length){
    const header=raw.subarray(at,at+512);at+=512;
    if(header.every(b=>b===0)){
      assert.ok(raw.subarray(at).every(b=>b===0),'Unexpected data beyond tar end');end=true;break;
    }
    const name=header.subarray(0,100).toString('utf8').replace(/\0.*$/,'');
    assert.ok(name.startsWith('package/')&&!name.split('/').includes('..')&&!name.includes('\\'));
    assert.equal(header[156],48,'Only regular archive files accepted');
    assert.equal(header.subarray(257,263).toString('ascii'),'ustar\0');
    const sum=parseInt(header.subarray(148,156).toString('ascii').replace(/\0.*$/,'').trim(),8);
    const copy=Buffer.from(header);copy.fill(32,148,156);
    assert.equal(copy.reduce((a,b)=>a+b,0),sum,'Tar checksum mismatch: '+name);
    const size=parseInt(header.subarray(124,136).toString('ascii').replace(/\0.*$/,''),8);
    assert.ok(Number.isSafeInteger(size)&&size>=0&&at+size<=raw.length);
    assert.ok(!files.has(name),'Duplicate archive path: '+name);
    files.set(name,Buffer.from(raw.subarray(at,at+size)));
    at+=size+(512-size%512)%512;
  }
  assert.ok(end,'Archive missing tar end marker');
  return files;
}

function evidencePlan(source,output,snapshot){
  let originalChecks=0,exportChecks=0;
  const tasks=[];
  for(const variant of variants){
    const dir=path.join(output,variant.destination,variant.scope);
    const plans=packagePlans(variant);
    const archiveNames=plans.map(p=>variant.scope+'-'+p.baseName+'-'+audit.version+'.tgz');
    assert.deepEqual(sorted(fs.readdirSync(path.join(dir,'archives'))),sorted(archiveNames));
    assert.deepEqual(sorted(fs.readdirSync(path.join(dir,'evidence'))),sorted(archiveNames.map(n=>n.replace(/\.tgz$/,'.json'))));
    assert.deepEqual(sorted(fs.readdirSync(dir)),['SHA256SUMS','archives','evidence']);
    const sums=fs.readFileSync(path.join(dir,'SHA256SUMS'),'utf8').trim().split('\n');
    assert.equal(sums.length,23);
    assert.equal(new Set(sums).size,23);
    const expectedSums=[];
    for(const plan of plans){
      const name='@'+variant.scope+'/'+plan.baseName,filename=variant.scope+'-'+plan.baseName+'-'+audit.version+'.tgz';
      const evidence=readJson(path.join(dir,'evidence',filename.replace(/\.tgz$/,'.json')));
      const archiveFile=path.join(dir,'archives',filename),archive=fs.readFileSync(archiveFile),files=parseTar(archive);
      const digest=sha256(archive);
      expectedSums.push(digest+'  archives/'+filename);
      assert.equal(evidence.package,name);
      assert.equal(evidence.version,audit.version);
      assert.equal(evidence.archive,'archives/'+filename);
      assert.equal(evidence.archiveSha256,digest);
      assert.equal(evidence.archiveBytes,archive.length);
      assert.equal(evidence.sourceBaseline,audit.sourceBaseline);
      assert.equal(evidence.sourceRepository,audit.repo);
      assert.equal(evidence.registry,variant.registry);
      assert.equal(evidence.preparationDestination,variant.destination);
      assert.equal(evidence.publication,'not-performed');
      assert.equal(evidence.runtimeDependencies,0);
      assert.deepEqual(evidence.components,plan.components.map(c=>c.slug));
      assert.deepEqual(evidence.heldComponents,audit.held.map(c=>({slug:c.slug,reasons:c.reasons})));
      const expectedFiles=['package/LICENSE','package/NOTICE.md','package/README.md','package/package.json'];
      const exports={};
      const originals=[];
      for(const c of plan.components){
        const prefix=plan.umbrella?c.slug+'/':'';
        for(const kind of ['js','css']){
          const src=c.slug+'/'+c.slug+'.'+kind,entry='package/'+prefix+c.slug+'.'+kind;
          expectedFiles.push(entry);
          const original=snapshot.originals.get(src);
          assert.deepEqual(files.get(entry),original,'Archive source byte mismatch '+name+': '+src);
          originals.push({path:src,archivePath:entry,sha256:sha256(original),bytes:original.length});
          originalChecks++;
        }
        if(plan.umbrella){
          exports['./'+c.slug]='./'+prefix+c.slug+'.js';
          exports['./'+c.slug+'/script.js']='./'+prefix+c.slug+'.js';
          exports['./'+c.slug+'/style.css']='./'+prefix+c.slug+'.css';
        }else{
          exports['.']='./'+c.slug+'.js';exports['./script.js']='./'+c.slug+'.js';exports['./style.css']='./'+c.slug+'.css';
        }
      }
      exports['./package.json']='./package.json';
      assert.deepEqual(sorted(files.keys()),sorted(expectedFiles),'Archive exact allowlist mismatch '+name);
      for(const [entry,bytes] of files)if(entry.endsWith('.js')||entry.endsWith('.css'))assert.ok(!/\b(?:AudioContext|webkitAudioContext|speechSynthesis|SpeechSynthesisUtterance|new\s+Audio|HTMLAudioElement)\b|\.(?:mp3|wav|ogg|m4a)(?:[\"\x27]|$)/i.test(bytes.toString('utf8')),'Audio/speech runtime in code-only package: '+name+' '+entry);
      for(const [entry,bytes] of files)if(entry.endsWith('.js')||entry.endsWith('.css')||entry.endsWith('.md')||entry.endsWith('.json'))assert.ok(!/\b(?:Goku|Vegeta|Gohan|Piccolo|Bulma|Krillin|Trunks|Goten|Beerus|Whis|Frieza|Broly|Jiren|Zamasu|Kakarot|Android 17|Android 18|Super Saiyan|Shenron|Majin Buu)\b/i.test(bytes.toString('utf8')),'Named franchise character reference in package: '+name+' '+entry);
      assert.equal(evidence.files.length,expectedFiles.length);
      assert.deepEqual(sorted(evidence.files.map(x=>x.path)),sorted(expectedFiles));
      for(const e of evidence.files){
        assert.equal(sha256(files.get(e.path)),e.sha256);
        assert.equal(files.get(e.path).length,e.bytes);
      }
      assert.deepEqual(evidence.originalSourcePaths,originals.sort((a,b)=>a.path<b.path?-1:a.path>b.path?1:0));
      assert.deepEqual(evidence.originalLicense,{path:'LICENSE',sha256:audit.licenseSha256});
      assert.deepEqual(files.get('package/LICENSE'),snapshot.license);
      const manifest=JSON.parse(files.get('package/package.json').toString('utf8'));
      assert.equal(manifest.name,name);
      assert.equal(manifest.version,audit.version);
      assert.equal(manifest.license,'MIT');
      assert.equal(manifest.private,undefined);
      for(const key of ['dependencies','devDependencies','peerDependencies','optionalDependencies','bundledDependencies','bundleDependencies','scripts','bin'])assert.equal(manifest[key],undefined,'Unexpected dependency or executable manifest field '+key);
      assert.deepEqual(manifest.publishConfig,{registry:variant.registry,access:'public'});
      assert.deepEqual(manifest.exports,exports);
      assert.deepEqual(evidence.exports,exports);
      assert.deepEqual(sorted(manifest.files),sorted(expectedFiles.filter(p=>p!=='package/package.json').map(p=>p.slice(8))));
      const readme=files.get('package/README.md').toString('utf8'),notice=files.get('package/NOTICE.md').toString('utf8');
      assert.match(readme,/classic browser scripts that initialize immediately/);
      assert.match(readme,/fixed ID selectors/);
      assert.match(readme,/not evidence of registry publication/);
      assert.match(notice,/ORIGINAL SOURCE CODE ONLY; NOT A FAN-ART DISTRIBUTION/);
      for(const c of plan.components)for(const r of c.requiredDOM)assert.ok(readme.includes('#'+r.id),'Missing DOM contract '+name+' #'+r.id);
      exportChecks+=Object.keys(exports).length;
      tasks.push({name,archiveFile,files,expectedFiles,exports,originals,variant,plan});
    }
    assert.deepEqual(sorted(sums),sorted(expectedSums),'SHA256SUMS mismatch '+dir);
  }
  assert.equal(tasks.length,69);
  assert.equal(originalChecks,264);
  console.log('PASS archive inspection:',tasks.length,'exact tar manifests,',originalChecks,'source-byte matches,',exportChecks,'declared export paths');
  return {tasks,originalChecks,exportChecks};
}

function call(command,args,options){
  return new Promise((resolve,reject)=>{
    const child=spawn(command,args,options);
    let out='',err='';
    child.stdout.on('data',s=>out+=s.toString());
    child.stderr.on('data',s=>err+=s.toString());
    child.on('error',reject);
    child.on('close',status=>status===0?resolve({out,err}):reject(new Error(command+' failed with '+status+'\n'+out+'\n'+err)));
  });
}

async function installOne(task,work,index){
  const consumer=path.join(work,'install-'+String(index).padStart(3,'0'));
  fs.mkdirSync(consumer,{recursive:true});
  const packageJson=path.join(consumer,'package.json');
  fs.writeFileSync(packageJson,JSON.stringify({name:'offline-source-byte-verifier',version:'0.0.0',private:true}));
  const userconfig=path.join(consumer,'empty-user.npmrc'),globalconfig=path.join(consumer,'empty-global.npmrc');
  fs.writeFileSync(userconfig,'');fs.writeFileSync(globalconfig,'');
  // No remote lookup: absolute local tarball, offline flag, no dependency fields,
  // blank user/global configs, disabled scripts/audit, unreachable registry fallback.
  await call('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund','--no-update-notifier','--package-lock=false','--loglevel=error','--userconfig',userconfig,'--globalconfig',globalconfig,'--cache',path.join(consumer,'cache'),'--registry','http://127.0.0.1:9',task.archiveFile],{
    cwd:consumer,env:{...process.env,NPM_CONFIG_OFFLINE:'true',NPM_CONFIG_AUDIT:'false',NPM_CONFIG_REGISTRY:'http://127.0.0.1:9'},stdio:['ignore','pipe','pipe']
  });
  const installed=path.join(consumer,'node_modules',task.name);
  assert.deepEqual(sorted(walk(installed)),sorted(task.expectedFiles.map(p=>p.slice(8))),'Unexpected installed files '+task.name);
  for(const entry of task.expectedFiles){
    assert.deepEqual(fs.readFileSync(path.join(installed,entry.slice(8))),task.files.get(entry),'Installed file bytes differ '+task.name+' '+entry);
  }
  const req=createRequire(packageJson);
  for(const [subpath,target] of Object.entries(task.exports)){
    const spec=subpath==='.'?task.name:task.name+'/'+subpath.slice(2);
    assert.equal(fs.realpathSync(req.resolve(spec)),fs.realpathSync(path.join(installed,target)),'Installed export resolution mismatch '+task.name+' '+subpath);
  }
  return {byteChecks:task.originals.length,exportChecks:Object.keys(task.exports).length};
}

async function verify({source,output}){
  const snapshot=originalSources(source);
  for(const [relative] of snapshot.originals)if(relative.endsWith('.js')){
    const result=spawnSync(process.execPath,['--check',path.join(source,relative)],{encoding:'utf8'});
    assert.equal(result.status,0,'Original browser script syntax check: '+relative);
  }
  const {tasks,originalChecks,exportChecks}=evidencePlan(source,output,snapshot);
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'dragon-ball-code-verification-'));
  try{
    const repeated=path.join(temp,'rebuild');
    build({source,output:repeated});
    const expected=sorted(walk(output)),actual=sorted(walk(repeated));
    assert.deepEqual(actual,expected,'Output inventory differs from independently rebuilt archives/evidence');
    for(const relative of expected)assert.deepEqual(fs.readFileSync(path.join(output,relative)),fs.readFileSync(path.join(repeated,relative)),'Non-deterministic output: '+relative);
    console.log('PASS deterministic replay:',expected.length,'archive/evidence/checksum files byte-identical');
    let next=0,installed=0,installedBytes=0,installedExports=0;
    const worker=async()=>{
      for(;;){
        const index=next++;if(index>=tasks.length)return;
        const result=await installOne(tasks[index],temp,index);
        installed++;installedBytes+=result.byteChecks;installedExports+=result.exportChecks;
        if(installed%23===0)console.log('PASS local isolated offline installations:',installed+'/'+tasks.length);
      }
    };
    await Promise.all(Array.from({length:4},worker));
    assert.equal(installed,tasks.length);
    assert.equal(installedBytes,originalChecks);
    assert.equal(installedExports,exportChecks);
    console.log('PASS',installed,'independent local offline package installs,',installedBytes,'original installed JS/CSS byte matches,',installedExports,'actual installed export resolutions; no registry publication.');
  }finally{
    fs.rmSync(temp,{recursive:true,force:true});
  }
}

await verify(parseArgs(process.argv.slice(2)));
