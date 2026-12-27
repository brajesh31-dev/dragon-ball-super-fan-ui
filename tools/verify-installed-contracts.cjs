'use strict';
// Independent archive consumer gate. It never publishes, copies source runtime
// files into the consumer, fetches artwork, or modifies the original tests.
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

const BASELINE = '5289bf6fedb9cc25fc519ece2ce0c242914c9741';
const TESTS_SHA256 = 'a448ef148434630a07d8e49833a41ed30e9a74878f262578aa8e66e8958c4fcd';
const SCOPE = 'brajesh31-dev';
const REPO = 'brajesh31-dev/dragon-ball-super-fan-ui';
const HELD = ["friendly-rounds", "locker-station", "round-table"];
const STATIC_ONLY = process.argv.length === 3 && process.argv[2] === '--static';
assert.ok(process.argv.length === 2 || STATIC_ONLY, 'Only --static is supported');
const root = STATIC_ONLY && process.env.DRAGON_BALL_SOURCE
  ? path.resolve(process.env.DRAGON_BALL_SOURCE)
  : path.resolve(__dirname, '..');
const auditPath = STATIC_ONLY && process.env.DRAGON_BALL_AUDIT
  ? path.resolve(process.env.DRAGON_BALL_AUDIT)
  : path.join(root, 'tools/source-audit.json');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const readJSON = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const sorted = values => [...values].sort();
const safeSlug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const safeId = value => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_-]*$/.test(value);

function regularFile(file) {
  const st = fs.lstatSync(file);
  assert.ok(st.isFile() && !st.isSymbolicLink(), 'Not a regular file: ' + file);
  return fs.readFileSync(file);
}
function walk(dir, prefix = '') {
  const result = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = fs.lstatSync(p);
    assert.ok(!st.isSymbolicLink(), 'Installed symlink: ' + p);
    const key = prefix + name;
    if (st.isDirectory()) result.push(...walk(p, key + '/'));
    else { assert.ok(st.isFile(), 'Installed nonregular path: ' + p); result.push(key); }
  }
  return result;
}

function extractTests(catalog) {
  const file = path.join(root, 'tools/test-components.cjs');
  const bytes = regularFile(file);
  assert.equal(sha256(bytes), TESTS_SHA256, 'Original component test source changed; review static snapshot and hash before proceeding');
  const source = bytes.toString('utf8');
  const startMarker = 'const tests=[\n';
  const endMarker = '\n];\n(async()=>{';
  const start = source.indexOf(startMarker), end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, 'Cannot find exact reviewed test array bounds');
  assert.equal(source.lastIndexOf(startMarker), start);
  assert.equal(source.lastIndexOf(endMarker), end);
  const array = source.slice(start + 'const tests='.length, end + 2);
  assert.ok(array.startsWith('[\n') && array.endsWith('\n]'));
  assert.equal(sha256(Buffer.from(array)), 'ea640fb7ab391137f0ee7464b0fd36eb03606dd0bdb0cc03257f90e18885a32c');
  // Static reviewed copy of only the 22 eligible original actions.
  // The source runner footer and held test bodies are never executed.
  const tests = [
{name:"festival-schedule",run:async(page,downloadFile)=>{await page.locator('#add').click();assert.match(await page.locator('#conflicts').textContent(),/Garden tour \/ Cosmic music/);await page.locator('#undo').click();assert.equal(await page.locator('#conflicts').textContent(),'No overlaps');}},
{name:"visitor-tickets",run:async(page,downloadFile)=>{await page.locator('#issue').click();assert.equal(await page.locator('#capacity').textContent(),'9 spaces remaining');await page.locator('#gate').selectOption('Orange');await page.locator('#issue').click();assert.equal(JSON.parse(await downloadFile('Export passes','visitor-passes.json'))[1].gate,'Orange');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'3/12 VISITORS');}},
{name:"travel-leg-math",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Later Blue planet'}).click();assert.equal(await page.locator('#legs h3').first().textContent(),'Orange moon');assert.match(await page.locator('#legs .card').first().textContent(),/cumulative 9/);await page.locator('#undo').click();assert.equal(JSON.parse(await downloadFile('Export itinerary','travel-legs.json'))[0].name,'Blue planet');}},
{name:"gadget-shelf",run:async(page,downloadFile)=>{await page.locator('#display').click();assert.match(await page.locator('#shelves h3').first().textContent(),/5\/6/);await page.locator('#display').click();assert.match(await page.locator('#shelves h3').first().textContent(),/6\/6/);await page.locator('#display').click();assert.match(await page.locator('#status').textContent(),/full/);await page.locator('#undo').click();assert.equal(await page.locator('#count').textContent(),'9 conserved tokens');}},
{name:"food-token-wallet",run:async(page,downloadFile)=>{for(let i=0;i<3;i++)await page.getByRole('button',{name:'Select Noodle card'}).click();assert.equal(await page.locator('#balance').textContent(),'0 points left');assert.ok(await page.getByRole('button',{name:'Select Fruit card'}).isDisabled());await page.locator('#undo').click();assert.equal(await page.locator('#balance').textContent(),'5 points left');}},
{name:"menu-portion-math",run:async(page,downloadFile)=>{await page.locator('#diners').fill('6');assert.match(await page.locator('#portions .card').first().textContent(),/12/);await page.locator('#menu').selectOption('B');assert.equal(JSON.parse(await downloadFile('Export model counts','menu-model.json'))[0].units,18);}},
{name:"gadget-label-check",run:async(page,downloadFile)=>{assert.equal(await page.locator('#code').textContent(),'123453');await page.locator('#generate').click();await page.locator('#check').click();assert.equal(await page.locator('#validation').textContent(),'Valid toy code');await page.locator('#input').fill('123450');await page.locator('#check').click();assert.equal(await page.locator('#validation').textContent(),'Invalid toy code');}},
{name:"festival-checklist",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.getByRole('checkbox',{name:'Place signs'}).check();assert.equal(await page.locator('#progress-text').textContent(),'2/3 complete');await page.locator('#todo').check();assert.equal(await page.locator('#list .card').count(),1);assert.equal(JSON.parse(await downloadFile('Export tasks','festival-tasks.json'))[2].done,true);}},
{name:"planet-scale",run:async(page,downloadFile)=>{assert.equal(await page.locator('#ratio').textContent(),'Cyan/orange area ratio: 4.00×');await page.locator('#swap').click();assert.equal(await page.locator('#ratio').textContent(),'Cyan/orange area ratio: 0.25×');assert.equal(await page.locator('#p1').getAttribute('r'),'60');}},
{name:"orbit-ellipse",run:async(page,downloadFile)=>{assert.equal(await page.locator('#coords').textContent(),'120.0, 0.0 model coordinates');await page.locator('#quarter').click();assert.equal(await page.locator('#coords').textContent(),'0.0, 70.0 model coordinates');await page.locator('#radius').fill('40');assert.equal(await page.locator('#point').getAttribute('cy'),'160');}},
{name:"moon-wheel",run:async(page,downloadFile)=>{assert.equal(await page.locator('#illum').textContent(),'50.0% · First quarter');await page.getByRole('button',{name:'Full',exact:true}).click();assert.equal(await page.locator('#illum').textContent(),'100.0% · Full');await page.locator('#next').click();assert.match(await page.locator('#illum').textContent(),/85.4%/);}},
{name:"planet-palette",run:async(page,downloadFile)=>{assert.match(await page.locator('#value').textContent(),/210° \/ 30°/);await page.locator('#swap').click();assert.match(await page.locator('#value').textContent(),/30° \/ 210°/);assert.equal(JSON.parse(await downloadFile('Export palette','planet-palette.json')).oppositeHue,210);}},
{name:"star-degrees",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'A–B'}).click();await page.getByRole('button',{name:'A–C'}).click();assert.match(await page.locator('#degrees').textContent(),/A: 2/);assert.equal(await page.locator('#links line').count(),2);await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'0 LINKS');}},
{name:"number-slide",run:async(page,downloadFile)=>{assert.ok(await page.getByRole('button',{name:'Tile 1',exact:true}).isDisabled());for(let n of [13,14,15])await page.getByRole('button',{name:'Tile '+n,exact:true}).click();assert.equal(await page.locator('#result').textContent(),'Solved!');await page.locator('#undo').click();assert.equal(await page.locator('#result').textContent(),'Move an adjacent tile');}},
{name:"food-memory",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Card 1',exact:true}).click();await page.getByRole('button',{name:'Card 4',exact:true}).click();assert.match(await page.locator('#result').textContent(),/1\/4 pairs/);await page.getByRole('button',{name:'Card 2',exact:true}).click();await page.getByRole('button',{name:'Card 3',exact:true}).click();await page.locator('#hide').click();assert.equal(await page.getByRole('button',{name:'Card 2',exact:true}).count(),1);}},
{name:"pixel-clues",run:async(page,downloadFile)=>{for(let i of [1,2,6,7,11,16])await page.getByRole('button',{name:'Cell '+i+' empty'}).click();assert.equal(await page.locator('#result').textContent(),'All clues match!');await page.locator('#undo').click();assert.match(await page.locator('#result').textContent(),/Match row/);}},
{name:"shape-reflection",run:async(page,downloadFile)=>{await page.locator('#flip-x').click();assert.match(await page.locator('#coords').textContent(),/\(-30, 50\)/);await page.locator('#rotate').click();assert.match(await page.locator('#coords').textContent(),/\(-50, -30\)/);await page.locator('#undo').click();assert.match(await page.locator('#coords').textContent(),/\(-30, 50\)/);}},
{name:"gadget-contrast",run:async(page,downloadFile)=>{await page.locator('#bw').click();assert.equal(await page.locator('#ratio').textContent(),'21.00:1');await page.locator('#swap').click();assert.equal(await page.locator('#ratio').textContent(),'21.00:1');await page.locator('#label').fill('#ffffff');assert.equal(await page.locator('#ratio').textContent(),'1.00:1');}},
{name:"festival-postcard",run:async(page,downloadFile)=>{await page.locator('#event').fill('Space party');await page.locator('#name').fill('Beerus');await page.locator('#color').selectOption('#d56024');assert.equal(await page.locator('#guest').textContent(),'To Beerus');assert.match(await downloadFile('Download postcard','festival-postcard.svg'),/Space party/);}},
{name:"festival-bunting",run:async(page,downloadFile)=>{await page.locator('#repeat').fill('8');assert.equal(await page.locator('#flags path').count(),8);let old=await page.locator('#flags path').first().getAttribute('d');await page.locator('#shape').selectOption('Swallowtail');assert.notEqual(await page.locator('#flags path').first().getAttribute('d'),old);assert.match(await downloadFile('Export bunting','festival-bunting.svg'),/path/);}},
{name:"cosmic-countdown",run:async(page,downloadFile)=>{await page.locator('#duration').selectOption('20');assert.equal(await page.locator('#time').textContent(),'20.0');await page.locator('#start').click();assert.equal(await page.locator('#summary').textContent(),'RUNNING');await page.locator('#pause').click();assert.equal(await page.locator('#summary').textContent(),'READY / PAUSED');await page.locator('#reset').click();assert.equal(await page.locator('#time').textContent(),'20.0');}},
{name:"fountain-pattern",run:async(page,downloadFile)=>{await page.locator('#pairs').fill('6');assert.equal(await page.locator('#arcs path').count(),12);await page.locator('#color').selectOption('#ee842d');assert.equal(await page.locator('#arcs path').first().getAttribute('stroke'),'#ee842d');assert.match(await downloadFile('Export fountain','fountain.svg'),/#ee842d/);}}
  ];
  const reviewed = new Map();
  const originalLines=array.slice(2,-2).split('\n');
  assert.equal(originalLines.length,catalog.components.length);
  for (const line of originalLines) {
    const match=/^\{name:"([^"]+)",run:(async\(page,downloadFile\)=>\{.*\})\},?$/.exec(line);
    assert.ok(match,'Unexpected reviewed test declaration format');
    assert.ok(!reviewed.has(match[1]),'Duplicate original test');
    reviewed.set(match[1],match[2]);
  }
  assert.deepEqual([...reviewed.keys()],catalog.components.map(c=>c.slug));
  assert.equal(tests.length,22);
  assert.deepEqual(tests.map(t=>t.name),catalog.components.map(c=>c.slug).filter(slug=>!HELD.includes(slug)));
  for(const t of tests) {
    assert.deepEqual(sorted(Object.keys(t)),['name','run']);
    assert.equal(typeof t.run,'function');
    assert.equal(t.run.toString(),reviewed.get(t.name),'Static original test body differs: '+t.name);
  }
  return new Map(tests.map(t=>[t.name,t.run]));
}

function makeFixture(component, entry) {
  const { slug, script, style } = component;
  const original = regularFile(path.join(root, slug, component.entry)).toString('utf8');
  assert.equal((original.match(/<figure\b[\s\S]*?<\/figure>/gi) || []).length, 1,
    slug + ': exactly one original cover-art figure expected');
  // This ephemeral host fixture is not shipped, nor copied into any archive.
  // Preserve the actual existing controls and native input attributes; remove
  // art and fan branding outside the interactive mechanism.
  let html = original.replace(/<figure\b[\s\S]*?<\/figure>/gi, '');
  assert.equal((html.match(/<title>[\s\S]*?<\/title>/gi) || []).length, 1);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Installed browser contract: ' + slug + '</title>');
  assert.equal((html.match(/<header>[\s\S]*?<\/header>/gi) || []).length, 1);
  html = html.replace(/<header>[\s\S]*?<\/header>/i, '<header><span>INSTALLED CODE CONTRACT</span></header>');
  assert.equal((html.match(/<footer>[\s\S]*?<\/footer>/gi) || []).length, 1);
  html = html.replace(/<footer>[\s\S]*?<\/footer>/i, '<footer><span>LOCAL TEST FIXTURE / NO ARTWORK</span></footer>');
  const scriptURL = '/runtime/' + slug + '/' + script;
  const styleURL = '/runtime/' + slug + '/' + style;
  assert.equal(html.split('src="' + script + '"').length, 2);
  assert.equal(html.split('href="' + style + '"').length, 2);
  html = html.replace('src="' + script + '"', 'src="' + scriptURL + '"')
             .replace('href="' + style + '"', 'href="' + styleURL + '"');
  assert.equal((html.match(/<script\b/gi) || []).length, 1);
  assert.equal((html.match(/<link\b/gi) || []).length, 1);
  assert.ok(!/<(?:img|picture|figure|audio|video|source|track|object|embed|iframe)\b/i.test(html),
    'Media remains in temporary fixture: ' + slug);
  assert.ok(!/\.webp\b|data:audio\//i.test(html), 'Excluded asset referenced: ' + slug);
  for (const field of entry.requiredDOM) {
    assert.ok(safeId(field.id), 'Unexpected native ID ' + field.id);
    const tag = (html.match(/<[a-z][^>]*>/gi) || []).filter(x => x.includes('id="' + field.id + '"'));
    assert.equal(tag.length, 1, slug + ': required native host ID missing or duplicated: ' + field.id);
    assert.equal(tag[0].match(/^<([a-z][a-z0-9-]*)/i)[1].toLowerCase(), field.element.toLowerCase(),
      slug + ': required native tag changed: ' + field.id);
  }
  return { html, scriptURL, styleURL, fixtureURL: '/fixture/' + slug + '/index.html' };
}

function sourceAudit() {
  const audit = readJSON(auditPath), libraryManifest = readJSON(path.join(root,'package.json'));
  assert.equal(libraryManifest.name,'@'+SCOPE+'/dragon-ball-super-fan-ui');
  const catalog = {components:libraryManifest.files.filter(slug=>safeSlug(slug)&&fs.existsSync(path.join(root,slug,'package.json'))).map(slug=>{
    const p=readJSON(path.join(root,slug,'package.json'));
    assert.equal(p.name,'@'+SCOPE+'/dbs-'+slug);
    assert.equal(p.version,'0.1.0');
    const entry='index.html',script=slug+'.js',style=slug+'.css';
    for(const filename of [entry,script,style])assert.ok(p.files.includes(filename),'Missing original manifest entry '+slug+'/'+filename);
    return {slug,entry,script,style};
  })};
  assert.equal(audit.schemaVersion, 1);
  assert.equal(audit.sourceBaseline, BASELINE);
  assert.equal(audit.repo, REPO);
  assert.equal(audit.version, '0.1.0');
  assert.equal(audit.umbrellaBaseName, 'dragon-ball-super-fan-ui');
  assert.equal(audit.currentControls, catalog.components.length);
  assert.equal(catalog.components.length, 25);
  const catalogEntries = new Map(catalog.components.map(c => [c.slug, c]));
  assert.equal(catalogEntries.size, catalog.components.length);
  assert.deepEqual(sorted(audit.held.map(x => x.slug)), HELD);
  assert.equal(audit.eligible.length,22);
  const all = [...audit.eligible, ...audit.held];
  assert.equal(new Set(all.map(e => e.slug)).size, all.length);
  assert.deepEqual(sorted(all.map(e => e.slug)), sorted(catalogEntries.keys()));
  assert.equal(sha256(regularFile(path.join(root, 'LICENSE'))), audit.licenseSha256);
  for (const entry of all) {
    const c = catalogEntries.get(entry.slug);
    assert.ok(safeSlug(c.slug));
    assert.equal(c.entry, 'index.html');
    assert.equal(c.script, c.slug + '.js');
    assert.equal(c.style, c.slug + '.css');
    const expected = [c.slug + '/' + c.script, c.slug + '/' + c.style];
    assert.deepEqual(sorted(Object.keys(entry.sourceFiles)), sorted(expected));
    for (const relative of expected) {
      assert.match(entry.sourceFiles[relative], /^[0-9a-f]{64}$/);
      assert.equal(sha256(regularFile(path.join(root, relative))), entry.sourceFiles[relative], 'Source audit mismatch: ' + relative);
    }
  }
  for (const entry of audit.eligible) {
    assert.equal(entry.baseName, 'dbs-' + entry.slug);
    assert.ok(safeSlug(entry.baseName));
    assert.ok(Array.isArray(entry.requiredDOM) && entry.requiredDOM.length > 0);
    assert.equal(new Set(entry.requiredDOM.map(f => f.id)).size, entry.requiredDOM.length);
  }
  for(const e of audit.eligible){
    const js=regularFile(path.join(root,e.slug,e.slug+'.js')).toString('utf8');
    assert.ok(!/\b(?:AudioContext|webkitAudioContext|speechSynthesis|SpeechSynthesisUtterance|new\s+Audio|HTMLAudioElement)\b|data:audio\//i.test(js),'Audio/speech runtime not permitted: '+e.slug);
  }
  const tests = extractTests(catalog);
  const fixtures = new Map(audit.eligible.map(entry => [entry.slug, makeFixture(catalogEntries.get(entry.slug), entry)]));
  return { audit, catalogEntries, tests, fixtures };
}

function installExact(work, archives, audit, baseName, entries, umbrella) {
  assert.ok(safeSlug(baseName));
  const archive = path.join(archives, 'github', SCOPE, 'archives', SCOPE + '-' + baseName + '-' + audit.version + '.tgz');
  assert.ok(fs.lstatSync(archive).isFile() && !fs.lstatSync(archive).isSymbolicLink(), 'Exact GitHub tarball required: ' + archive);
  const consumer = path.join(work, 'install-' + baseName);
  fs.mkdirSync(consumer);
  fs.writeFileSync(path.join(consumer,'package.json'), '{"name":"private-local-dragon-ball-consumer","private":true,"version":"0.0.0"}\n');
  const result = spawnSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--no-save', archive], {
    cwd: consumer, encoding: 'utf8', timeout: 120000, maxBuffer: 4*1024*1024,
    env: {...process.env, npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',
      npm_config_update_notifier:'false',npm_config_cache:path.join(work,'npm-cache')}
  });
  assert.equal(result.status, 0, 'Offline install failed: ' + baseName + '\n' + (result.stderr || String(result.error || '')));
  const installed = path.join(consumer, 'node_modules', '@' + SCOPE, baseName);
  assert.equal(fs.realpathSync(installed), installed, 'Installed package must not redirect through symlink');
  const expectedFiles = ['LICENSE', 'NOTICE.md', 'README.md', 'package.json'];
  for (const e of entries) for (const src of Object.keys(e.sourceFiles))
    expectedFiles.push(umbrella ? src : src.slice(e.slug.length + 1));
  assert.deepEqual(sorted(walk(installed)), sorted(expectedFiles), 'Exact installed original-code allowlist: ' + baseName);
  const p = readJSON(path.join(installed,'package.json'));
  assert.equal(p.name, '@' + SCOPE + '/' + baseName);
  assert.equal(p.version, audit.version);
  assert.equal(p.license, 'MIT');
  assert.equal(p.publishConfig.registry, 'https://npm.pkg.github.com');
  assert.ok(!p.dependencies || Object.keys(p.dependencies).length === 0, 'Unexpected runtime dependencies');
  assert.equal(sha256(regularFile(path.join(installed,'LICENSE'))), audit.licenseSha256);
  return installed;
}

function exactRuntime(installed, entry, component, umbrella) {
  const data = {};
  for (const [src, expected] of Object.entries(entry.sourceFiles)) {
    const relative = umbrella ? src : src.slice(entry.slug.length + 1);
    const bytes = regularFile(path.join(installed, relative));
    assert.equal(sha256(bytes), expected, 'Installed source audit mismatch: ' + src);
    assert.deepEqual(bytes, regularFile(path.join(root, src)), 'Installed/source byte mismatch: ' + src);
    if (src.endsWith('/' + component.script)) data.script = bytes;
    else if (src.endsWith('/' + component.style)) data.style = bytes;
    else assert.fail('Unexpected audited path: ' + src);
  }
  assert.ok(data.script && data.style, 'Installed script and CSS required');
  return data;
}

const listen = server => new Promise((resolve,reject) => {
  server.once('error',reject);server.listen(0,'127.0.0.1',resolve);
});
const close = server => new Promise(resolve => server.close(resolve));

async function exercise({audit,catalogEntries,tests,fixtures}) {
  const mode = process.env.DRAGON_BALL_MODE, archiveRoot = process.env.DRAGON_BALL_ARCHIVES;
  assert.ok(['individual','umbrella'].includes(mode), 'Set DRAGON_BALL_MODE=individual or umbrella');
  assert.ok(archiveRoot, 'Set DRAGON_BALL_ARCHIVES to approved archive output directory');
  const archives = path.resolve(archiveRoot);
  const work = fs.mkdtempSync(path.join(os.tmpdir(),'dragon-ball-installed-'));
  let browser, server;
  try {
    // The request allowlist is built exclusively from bytes read from the
    // independently npm-installed packages; source is used only for comparison
    // and the temporary HTML host fixture. No source-directory serving occurs.
    const routes = new Map();
    const umbrella = mode === 'umbrella' ? installExact(work,archives,audit,audit.umbrellaBaseName,audit.eligible,true) : null;
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f = fixtures.get(entry.slug);
      const installed = umbrella || installExact(work,archives,audit,entry.baseName,[entry],false);
      const runtime = exactRuntime(installed, entry, c, Boolean(umbrella));
      routes.set(f.fixtureURL,{body:Buffer.from(f.html),type:'text/html; charset=utf-8'});
      routes.set(f.scriptURL,{body:runtime.script,type:'application/javascript; charset=utf-8'});
      routes.set(f.styleURL,{body:runtime.style,type:'text/css; charset=utf-8'});
    }
    assert.equal(routes.size, audit.eligible.length * 3, 'Every route must be unique');
    server = http.createServer((req,res) => {
      const target = routes.get(req.url);
      if (req.method !== 'GET' || !target) {res.writeHead(req.url === '/favicon.ico' ? 204 : 404);res.end();return;}
      res.writeHead(200,{'Content-Type':target.type,'Content-Length':target.body.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(target.body);
    });
    await listen(server);
    const origin = 'http://127.0.0.1:' + server.address().port;
    const { chromium } = require(process.env.PLAYWRIGHT_MODULE || path.resolve(__dirname,'test-runtime/node_modules/playwright'));
    browser = await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ?
      {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
    let browserCases=0, responseChecks=0;
    const failures=[];
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f=fixtures.get(entry.slug);
      const run = tests.get(entry.slug);
      for (const width of [930,390,320]) {
        const page = await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:true});
        const errors=[], unexpected=[];
        page.on('pageerror', error=>errors.push(error.message));
        const urls = new Set([origin+f.fixtureURL,origin+f.scriptURL,origin+f.styleURL,origin+'/favicon.ico']);
        await page.route('**/*',route=>{
          const url = route.request().url();
          if (urls.has(url) || url.startsWith('blob:'+origin+'/')) return route.continue();
          unexpected.push(url);
          return route.abort('blockedbyclient');
        });
        page.setDefaultTimeout(15000);
        try {
          const js = page.waitForResponse(r=>r.url()===origin+f.scriptURL);
          const css = page.waitForResponse(r=>r.url()===origin+f.styleURL);
          const [scriptResponse,styleResponse] = await Promise.all([js,css,page.goto(origin+f.fixtureURL,{waitUntil:'load'})]);
          for (const [response,route] of [[scriptResponse,f.scriptURL],[styleResponse,f.styleURL]]) {
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),routes.get(route).body,'Actual browser response not installed archive bytes: '+route);
            responseChecks++;
          }
          const assets = await page.evaluate(()=>({
            script:document.querySelector('script[src]')?.src,
            style:document.querySelector('link[rel=stylesheet]')?.href,
            stylesheets:[...document.styleSheets].map(s=>s.href),
            media:document.querySelectorAll('img,picture,figure,audio,video,iframe,object,embed').length
          }));
          assert.equal(assets.script,origin+f.scriptURL);
          assert.equal(assets.style,origin+f.styleURL);
          assert.ok(assets.stylesheets.includes(origin+f.styleURL),'Installed CSS did not load');
          assert.equal(assets.media,0,'Temporary browser fixture has excluded media');
          for (const field of entry.requiredDOM) {
            const el=page.locator('[id='+JSON.stringify(field.id)+']');
            assert.equal(await el.count(),1,'Required native element missing: '+field.id);
            assert.equal(await el.evaluate(e=>e.localName),field.element.toLowerCase());
          }
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Horizontal overflow at '+width);
          const downloadFile=async(button,filename)=>{
            const [dl]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:button}).click()]);
            assert.equal(dl.suggestedFilename(),filename);
            assert.equal(await dl.failure(),null,'Actual local download failed');
            const saved=await dl.path();
            assert.ok(saved,'Download bytes missing');
            return fsp.readFile(saved,'utf8');
          };
          await run(page,downloadFile);
          assert.deepEqual(errors,[],'Browser page errors');
          assert.deepEqual(unexpected,[],'Unexpected runtime request');
          browserCases++;
          console.log(mode,entry.slug,width,'PASS actual installed archive response bytes and original action contract');
        } catch(error) {
          failures.push(entry.slug+' '+width+': '+(error.stack||error.message));
          console.error(failures.at(-1));
        } finally {await page.close();}
      }
    }
    assert.equal(failures.length,0,failures.join('\n'));
    assert.equal(browserCases,audit.eligible.length*3);
    assert.equal(responseChecks,browserCases*2);
    console.log(mode,browserCases,'installed browser cases;',audit.eligible.length*2,'exact installed JS/CSS matches;',responseChecks,'exact browser JS/CSS response comparisons.');
  } finally {
    await browser?.close();
    if (server?.listening) await close(server);
    fs.rmSync(work,{recursive:true,force:true});
  }
}

try {
  const validated=sourceAudit();
  console.log('PASS exact source/test audit and private art-free host fixture construction:',validated.audit.eligible.length,'eligible; held:',validated.audit.held.map(e=>e.slug).join(', '));
  if (!STATIC_ONLY) exercise(validated).catch(error=>{console.error(error);process.exitCode=1;});
} catch(error) {console.error(error);process.exitCode=1;}

