#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import assert from 'node:assert/strict';
import {fileURLToPath,pathToFileURL} from 'node:url';

const here=path.dirname(fileURLToPath(import.meta.url));
export const audit=JSON.parse(fs.readFileSync(path.join(here,'source-audit.json'),'utf8'));
export const variants=[
  {destination:'github',scope:'brajesh31-dev',registry:'https://npm.pkg.github.com'},
  {destination:'npm',scope:'brajesh31-dev',registry:'https://registry.npmjs.org'},
  {destination:'npm',scope:'brajesh31',registry:'https://registry.npmjs.org'}
];
export const sha256=data=>crypto.createHash('sha256').update(data).digest('hex');
const json=data=>Buffer.from(JSON.stringify(data,null,2)+'\n');
const str=text=>Buffer.from(text);
const sortASCII=(a,b)=>a<b?-1:a>b?1:0;

export function parseArgs(argv){
  const args={};
  for(let i=0;i<argv.length;i+=2){
    assert.ok(['--source','--output'].includes(argv[i])&&argv[i+1], 'Usage: --source SOURCE --output OUTPUT');
    assert.ok(!args[argv[i]],'duplicate argument '+argv[i]);
    args[argv[i]]=path.resolve(argv[i+1]);
  }
  assert.ok(args['--source']&&args['--output'],'Usage: --source SOURCE --output OUTPUT');
  const source=args['--source'],output=args['--output'];
  assert.notEqual(source,output,'output must not be source root');
  assert.ok(!source.startsWith(output+path.sep),'output must not contain source root');
  return {source,output};
}

function readExact(source,relative,expected){
  assert.ok(!path.isAbsolute(relative)&&!relative.split('/').includes('..'));
  const file=path.join(source,relative);
  assert.ok(fs.lstatSync(file).isFile()&&!fs.lstatSync(file).isSymbolicLink(),'source must be a regular file: '+relative);
  const data=fs.readFileSync(file);
  assert.equal(sha256(data),expected,'source digest changed since audited baseline: '+relative);
  return data;
}

export function originalSources(source){
  assert.equal(audit.sourceBaseline,'5289bf6fedb9cc25fc519ece2ce0c242914c9741');
  assert.equal(audit.version,'0.1.0');
  assert.equal(audit.eligible.length,22);
  assert.equal(audit.currentControls,25);
  assert.deepEqual(audit.held.map(c=>c.slug),['friendly-rounds', 'locker-station', 'round-table']);
  assert.equal(new Set(audit.eligible.map(c=>c.slug)).size,22);
  assert.equal(new Set(audit.eligible.map(c=>c.baseName)).size,22);
  const originals=new Map();
  for(const c of audit.eligible){
    assert.match(c.slug,/^[a-z][a-z0-9-]+$/);
    assert.equal(c.baseName,'dbs-'+c.slug);
    assert.ok(c.requiredDOM.length>0);
    const expected=[c.slug+'/'+c.slug+'.js',c.slug+'/'+c.slug+'.css'].sort(sortASCII);
    assert.deepEqual(Object.keys(c.sourceFiles).sort(sortASCII),expected);
    for(const relative of expected)originals.set(relative,readExact(source,relative,c.sourceFiles[relative]));
  }
  // Preserve the source-specific exclusion: held JS/CSS remain outside every package.
  for(const c of audit.held)for(const relative of Object.keys(c.sourceFiles))readExact(source,relative,c.sourceFiles[relative]);
  const license=readExact(source,'LICENSE',audit.licenseSha256);
  for(const c of audit.eligible)assert.deepEqual(readExact(source,c.slug+'/LICENSE',audit.licenseSha256),license);
  return {originals,license};
}

function encodeHeader(name,size){
  assert.ok(Buffer.byteLength(name,'utf8')<=100&&name.startsWith('package/')&&!name.includes('..'));
  const h=Buffer.alloc(512,0);
  const oct=(n,width)=>Buffer.from(n.toString(8).padStart(width-1,'0')+'\0','ascii');
  h.write(name,0,100,'utf8');
  oct(0o644,8).copy(h,100);oct(0,8).copy(h,108);oct(0,8).copy(h,116);
  oct(size,12).copy(h,124);oct(0,12).copy(h,136);
  h.fill(32,148,156);h[156]=48; // ordinary file, checksum initially spaces
  h.write('ustar\0',257,6,'ascii');h.write('00',263,2,'ascii');
  const sum=h.reduce((a,b)=>a+b,0);
  h.write(sum.toString(8).padStart(6,'0')+'\0 ',148,8,'ascii');
  return h;
}

// Fixed metadata, ordered files, no writable symlinks or external tar dependency.
// gzip's default zero mtime is deterministic across successive builds on same runtime.
export function deterministicTarballs(files){
  const parts=[];
  for(const [relative,data] of [...files].sort((a,b)=>sortASCII(a[0],b[0]))){
    const entry='package/'+relative;
    parts.push(encodeHeader(entry,data.length),data,Buffer.alloc((512-data.length%512)%512));
  }
  parts.push(Buffer.alloc(1024));
  return zlib.gzipSync(Buffer.concat(parts),{level:9});
}

export const markdownCell=value=>String(value).replace(/\\/g,'\\\\').replace(/\|/g,'\\|').replace(/[\r\n]/g,' ');
function domTable(component){
  return ['| ID selector | Host element | Required value/type/options |','| --- | --- | --- |',
    ...component.requiredDOM.map(r=>{
      const attrs=Object.entries(r).filter(([k])=>!['id','element','options'].includes(k))
        .map(([k,v])=>k+'='+JSON.stringify(v));
      if(r.options)attrs.push('options: '+r.options.map(x=>JSON.stringify(x.value)+(x.selected?' (selected)':'')).join(', '));
      return '| `#'+markdownCell(r.id)+'` | `'+markdownCell(r.element)+'` | '+markdownCell(attrs.join('; ')||'present with this ID')+' |';
    })].join('\n');
}

const rightsNotice=(components,variant)=>[
  'ORIGINAL SOURCE CODE ONLY; NOT A FAN-ART DISTRIBUTION',
  '',
  'Source repository: https://github.com/'+audit.repo,
  'Audited original-code baseline: '+audit.sourceBaseline,
  'Copyright (c) 2026 Brajesh Kumar; see the unchanged LICENSE.',
  '',
  'This archive contains original standalone browser JavaScript and CSS only,',
  'plus generated package metadata and documentation and the original MIT license.',
  'It excludes all fan-inspired illustrations, franchise artwork, HTML pages,',
  'gallery files, music/audio, external media, and third-party assets.',
  'Underlying franchise, character, trademark and third-party rights remain with',
  'their owners. The source project is unofficial and is not endorsed by them.',
  '',
  'Included '+components.length+' audited control source pair(s): '+components.map(c=>c.slug).join(', '),
    'Excluded friendly-rounds, locker-station and round-table: original JS hardcodes named franchise characters.',
    'Original illustrated gallery source remains unchanged; held controls are not reconstructed.',
  '',
  'Registry preparation destination: '+variant.registry,
  'Scope: @'+variant.scope,
  'This archive and its evidence do not establish that a registry publish occurred.',
  ''
].join('\n');

function commonReadme(manifest,components,variant,umbrella){
  const lines=[
    '# '+manifest.name,
    '',
    '**Code-only source package, version '+audit.version+'**',
    '',
    'Source: https://github.com/'+audit.repo+' at audited original-code baseline `'+audit.sourceBaseline+'`.',
    '',
    'This archive has '+components.length+' original browser JavaScript/CSS source pair'+(components.length===1?'':'s')+
      '. It is **not** the original gallery and contains no HTML, illustrations, fonts, audio or other assets. The included source bytes are unchanged. '+
      'The MIT license applies to original software only; no rights over protected series or character art are granted. See LICENSE and NOTICE.md.',
    '',
    '## Installation and browser loading',
    '',
    'This is a staging-ready archive, not evidence of registry publication. For local offline use install the specific tarball with `npm install --offline --ignore-scripts /path/to/archive.tgz`. '+
      'The configured registry destination is '+variant.registry+' for scope @'+variant.scope+'. Do not assume that a remote version has been published or that any account has package rights.',
    '',
    'These are **classic browser scripts that initialize immediately when evaluated**. They are not custom elements, reusable JS classes, framework components, Node.js modules, or automatic HTML renderers. '+
      'They query the document using fixed ID selectors and, in some cases, document-wide input/select selectors. Their original CSS includes global document selectors. For reliable integration use one source pair per isolated document or iframe with a consumer-authored local DOM.',
    '',
    'Serve/copy the indicated installed script and CSS from your own application assets. Load the CSS, provide the required native DOM elements/options, then load the unchanged classic JS with defer after the page markup is present. '+
      'Do not run the source in Node.js or assume package import builds its DOM. No generated DOM, external image, fan asset, or sample HTML page is packaged.',
    '',
    '## Included source and explicit DOM contract',
    ''
  ];
  for(const c of components){
    const prefix=umbrella?c.slug+'/':'';
    lines.push('### '+c.slug,'',c.description,'',
      '- Original script: `'+prefix+c.slug+'.js`.',
      '- Original stylesheet: `'+prefix+c.slug+'.css`.',
      '- Use native elements and neutral example initial values/options listed below; preserve IDs and appropriate SVG elements. Consumer-authored free-text defaults can differ.',
      '- Resolve script and style without executing them in a Node environment. '+(umbrella?'The exported subpaths are `./'+c.slug+'` and `./'+c.slug+'/style.css`.':'The exported subpaths are `.` (script), `./script.js` and `./style.css`.'),
      '',domTable(c),'');
  }
  lines.push('## Scope and limitations','',
    'The included native scripts update local browser state, fictional festival planning, decorative geometry and local downloads. Moon Wheel, Orbit Ellipse, Planet Scale, and Star Degrees are simplified decorative geometry, not navigation, astronomy predictions, engineering or physical measurements. Food Memory, Food Token Wallet and Menu Portion Math operate on fictional paper tokens/cards only, not cooking, nutrition, or medical advice. Gadget Label Check uses a toy checksum, not security authentication. No weapon or harmful scientific procedures. No audio, speech synthesis, sound generation, playback, or retrieval is involved. They are not authorization boundaries, external system integrations or persistent services. The original CSS may style the full document; host-owned layout and accessibility review are still required.',
    '',
    'The three held controls and every original gallery/HTML/art file remain in the source repository, outside this archive. This package includes 22 audited code pairs, not full illustrated gallery reproductions.',
    '',
    'License: original unchanged LICENSE. Rights boundaries: NOTICE.md. No actual registry publication is performed by the builder or verifier.','');
  return lines.join('\n');
}

export function packagePlans(variant){
  return [...audit.eligible.map(c=>({baseName:c.baseName,components:[c],umbrella:false})),{baseName:audit.umbrellaBaseName,components:audit.eligible,umbrella:true}].map(p=>({...p,variant}));
}

function packageFiles(plan,snapshot){
  const {baseName,components,umbrella,variant}=plan;
  const name='@'+variant.scope+'/'+baseName,files=new Map(),entries={},sourcePaths=[];
  for(const c of components){
    const prefix=umbrella?c.slug+'/':'';
    for(const kind of ['js','css']){
      const original=c.slug+'/'+c.slug+'.'+kind,packaged=prefix+c.slug+'.'+kind;
      files.set(packaged,snapshot.originals.get(original));
      sourcePaths.push({path:original,archivePath:'package/'+packaged,sha256:sha256(files.get(packaged)),bytes:files.get(packaged).length});
    }
    if(umbrella){
      entries['./'+c.slug]='./'+prefix+c.slug+'.js';
      entries['./'+c.slug+'/script.js']='./'+prefix+c.slug+'.js';
      entries['./'+c.slug+'/style.css']='./'+prefix+c.slug+'.css';
    }else{
      entries['.']='./'+c.slug+'.js';
      entries['./script.js']='./'+c.slug+'.js';
      entries['./style.css']='./'+c.slug+'.css';
    }
  }
  entries['./package.json']='./package.json';
  files.set('LICENSE',snapshot.license);
  files.set('NOTICE.md',str(rightsNotice(components,variant)));
  const manifest={
    name,version:audit.version,
    description:umbrella?'Original code-only fictional festival and decorative model browser controls (22 audited source pairs, no artwork or HTML).':components[0].description+' Original code-only browser package; no artwork or HTML.',
    license:'MIT',
    ...(umbrella?{}:{main:'./'+components[0].slug+'.js'}),
    exports:entries,sideEffects:true,
    files:[...files.keys(),'README.md'].sort(sortASCII),
    repository:{type:'git',url:'git+https://github.com/'+audit.repo+'.git',...(umbrella?{}:{directory:components[0].slug})},
    publishConfig:{registry:variant.registry,access:'public'}
  };
  files.set('README.md',str(commonReadme(manifest,components,variant,umbrella)));
  files.set('package.json',json(manifest));
  return {files,manifest,sourcePaths};
}

export function build({source,output}){
  const snapshot=originalSources(source);
  // Refuse existing output rather than deleting anything supplied by caller.
  if(fs.existsSync(output))assert.equal(fs.readdirSync(output).length,0,'Output directory must be empty; choose a fresh directory');
  else fs.mkdirSync(output,{recursive:true});
  const result=[];
  for(const variant of variants){
    const dir=path.join(output,variant.destination,variant.scope);
    fs.mkdirSync(path.join(dir,'archives'),{recursive:true});
    fs.mkdirSync(path.join(dir,'evidence'),{recursive:true});
    const checks=[];
    for(const plan of packagePlans(variant)){
      const {files,manifest,sourcePaths}=packageFiles(plan,snapshot);
      const filename=variant.scope+'-'+plan.baseName+'-'+audit.version+'.tgz';
      const archiveRelative='archives/'+filename;
      const archive=deterministicTarballs(files);
      const digest=sha256(archive);
      fs.writeFileSync(path.join(dir,archiveRelative),archive);
      const evidence={
        schemaVersion:1,
        sourceRepository:audit.repo,
        sourceBaseline:audit.sourceBaseline,
        package:manifest.name,version:audit.version,
        preparationDestination:variant.destination,registry:variant.registry,
        publication:'not-performed',
        archive:archiveRelative,archiveSha256:digest,archiveBytes:archive.length,
        components:plan.components.map(c=>c.slug),heldComponents:audit.held.map(c=>({slug:c.slug,reasons:c.reasons})),
        originalSourcePaths:sourcePaths.sort((a,b)=>sortASCII(a.path,b.path)),
        originalLicense:{path:'LICENSE',sha256:sha256(snapshot.license)},
        files:[...files].sort((a,b)=>sortASCII(a[0],b[0])).map(([p,b])=>({path:'package/'+p,sha256:sha256(b),bytes:b.length})),
        exports:manifest.exports,
        runtimeDependencies:0
      };
      fs.writeFileSync(path.join(dir,'evidence',filename.replace(/\.tgz$/,'.json')),json(evidence));
      checks.push(digest+'  '+archiveRelative);
      result.push({variant:variant.destination+'/'+variant.scope,package:manifest.name,archive:path.join(dir,archiveRelative)});
    }
    checks.sort((a,b)=>sortASCII(a.split('  ')[1],b.split('  ')[1]));
    fs.writeFileSync(path.join(dir,'SHA256SUMS'),checks.join('\n')+'\n');
  }
  console.log('Prepared',result.length,'deterministic original-code archives across',variants.length,'destinations; 22 eligible, 3 held. No network publication.');
  return result;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
  build(parseArgs(process.argv.slice(2)));
}
