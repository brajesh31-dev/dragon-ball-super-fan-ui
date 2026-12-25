'use strict';
// Verify a private neutral stage, local archives, installed bytes and isolated browser fixtures.
// No publish, registry access, retained archive, or change to illustrated source/tests.
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const cp = require('node:child_process');
const {buildEdition, sourceReader, SLUGS} = require('./stage-code-only.cjs');
const {verifyStage} = require('./test-code-only-stage.cjs');

const ROOT = path.resolve(__dirname, '..');
const TEST_BLOBS = Object.freeze({
  'test-components.cjs': '760fdb276f761d00136b41e6e5d638cc13043a49',
  'test-gallery.cjs': '345bc6f9f365388e96d236d1b60656368d9e9d41',
  'verify-all.cjs': '1a6921ad8155504d557ad3a95bf8d5e77c0b0828'
});
const BLOCKED = /dragon[\s-]*ball|ドラゴンボール|\b(?:goku|beerus|whis|bulma|vegeta|gohan|piccolo|krillin|trunks|saiyan|shenron|kamehameha)\b|fan[- ]inspired/i;

function blobHash(text) {
  const body = Buffer.from(text, 'utf8');
  return crypto.createHash('sha1').update('blob ' + body.length + '\0').update(body).digest('hex');
}
function exactReplace(text, from, to, count) {
  assert.equal(text.split(from).length - 1, count, 'Unexpected reviewed test literal: ' + from);
  assert.ok(!text.includes(to), 'Unexpected neutral test literal already present: ' + to);
  const next = text.replaceAll(from, to);
  assert.equal(next.split(to).length - 1, count);
  assert.equal(next.replaceAll(to, from), text, 'Test change must be reversible');
  return next;
}
function adaptBrowserSuites(read) {
  const adapted = new Map();
  for (const [file, sha] of Object.entries(TEST_BLOBS)) {
    const text = read(file);
    assert.equal(typeof text, 'string');
    assert.equal(blobHash(text), sha, 'Original browser test changed: ' + file);
    let out = text;
    if (file === 'test-components.cjs') {
      for (const [from, to, count] of [['Bulma', 'Iris', 4], ['Beerus', 'Nova', 3], ['#goku', '#aster', 2], ['#beerus', '#nova', 2]]) {
        out = exactReplace(out, from, to, count);
      }
      out = exactReplace(out, "'/tmp/dbs-'", "path.join(process.env.DBS_NEUTRAL_SCREENSHOTS,'dbs-')", 1);
    } else if (file === 'test-gallery.cjs') {
      out = exactReplace(out, 'Bulma', 'Iris', 2);
      out = exactReplace(out, "'.webp':'image/webp'", "'.webp':'image/webp','.svg':'image/svg+xml'", 1);
      out = exactReplace(out, "'/tmp/dbs-gallery-'", "path.join(process.env.DBS_NEUTRAL_SCREENSHOTS,'dbs-gallery-')", 1);
    }
    adapted.set(file, out);
  }
  return adapted;
}
function exactInventory(actual, expected) {
  assert.equal(new Set(actual).size, actual.length, 'Duplicate package paths');
  assert.equal(new Set(expected).size, expected.length, 'Duplicate expected paths');
  assert.deepEqual([...actual].sort(), [...expected].sort(), 'Package files differ from reviewed allowlist');
}
function verifyTree(directory, expected) {
  const files = [];
  function walk(dir, prefix = '') {
    for (const entry of fs.readdirSync(dir)) {
      const target = path.join(dir, entry), relative = prefix + entry;
      const stat = fs.lstatSync(target);
      assert.ok(!stat.isSymbolicLink(), 'Symlink excluded: ' + relative);
      if (stat.isDirectory()) {
        assert.ok([...expected.keys()].some(file => file.startsWith(relative + '/')), 'Unexpected directory: ' + relative);
        walk(target, relative + '/');
      }
      else {
        assert.ok(stat.isFile(), 'Unexpected file type: ' + relative);
        files.push(relative);
        assert.ok(expected.has(relative), 'Unexpected file: ' + relative);
        assert.deepEqual(fs.readFileSync(target), Buffer.from(expected.get(relative), 'utf8'), 'Changed bytes: ' + relative);
      }
    }
  }
  walk(directory);
  exactInventory(files, [...expected.keys()]);
}
function verifyNeutralMetadata(stage) {
  let manifestCount = 0, readmeCount = 0;
  for (const [file, text] of stage) {
    assert.doesNotMatch(file, /\.(?:webp|png|jpe?g|gif|avif|mp3|wav|ogg)$/i);
    if (file.endsWith('package.json')) {
      const manifest = JSON.parse(text);
      assert.equal(manifest.private, true);
      assert.deepEqual(Object.keys(manifest).sort(), ['description', 'files', 'license', 'name', 'private', 'repository', 'version']);
      assert.doesNotMatch(manifest.name, BLOCKED);
      assert.doesNotMatch(manifest.description, BLOCKED);
      manifestCount++;
    } else if (file.endsWith('README.md')) {
      assert.doesNotMatch(text, BLOCKED);
      readmeCount++;
    } else if (/\.(?:html|css|js|svg)$/.test(file)) {
      assert.doesNotMatch(text, BLOCKED);
      assert.doesNotMatch(text.replaceAll('http://www.w3.org/2000/svg', ''), /https?:\/\/|data:image\/|\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|EventSource/i);
      if (file.endsWith('.svg')) assert.doesNotMatch(text, /<image\b|<script\b|href\s*=|data:/i);
    }
  }
  assert.equal(manifestCount, 26);
  assert.equal(readmeCount, 26);
}
function expectedPackage(stage, slug) {
  const prefix = slug ? slug + '/' : '';
  const result = new Map([...stage].filter(([file]) => file.startsWith(prefix)).map(([file, text]) => [file.slice(prefix.length), text]));
  const manifest = JSON.parse(result.get('package.json'));
  exactInventory([...result.keys()], [...manifest.files, 'package.json']);
  return {files: result, manifest};
}
function offlineEnv(tmp) {
  const cache = path.join(tmp, 'npm-cache'), userConfig = path.join(tmp, 'empty-user.npmrc'), globalConfig = path.join(tmp, 'empty-global.npmrc');
  fs.writeFileSync(userConfig, '', {flag: 'wx'});
  fs.writeFileSync(globalConfig, '', {flag: 'wx'});
  return {PATH: process.env.PATH, HOME: tmp,
    npm_config_cache: cache, npm_config_userconfig: userConfig, npm_config_globalconfig: globalConfig,
    npm_config_offline: 'true', npm_config_ignore_scripts: 'true', npm_config_audit: 'false',
    npm_config_fund: 'false', npm_config_update_notifier: 'false'};
}
function run(command, args, cwd, env) {
  return cp.execFileSync(command, args, {cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit']}).trim();
}
function verifyArchives(tmp, stagePath, stage) {
  const archives = path.join(tmp, 'archives');
  fs.mkdirSync(archives);
  const env = offlineEnv(tmp), registryNames = new Set();
  let umbrella;
  for (const slug of ['', ...SLUGS]) {
    const {files, manifest} = expectedPackage(stage, slug);
    const source = path.join(stagePath, slug);
    const packed = JSON.parse(run('npm', ['pack', source, '--pack-destination', archives, '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--json'], tmp, env));
    assert.equal(packed.length, 1);
    const meta = packed[0], filename = manifest.name.slice(1).replace('/', '-') + '-' + manifest.version + '.tgz';
    assert.equal(meta.filename, filename);
    assert.equal(meta.name, manifest.name);
    assert.equal(meta.version, manifest.version);
    assert.ok(!registryNames.has(meta.name));
    registryNames.add(meta.name);
    exactInventory(meta.files.map(entry => entry.path), [...files.keys()]);
    const archive = path.join(archives, filename);
    const bytes = fs.readFileSync(archive);
    const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
    const sha512 = 'sha512-' + crypto.createHash('sha512').update(bytes).digest('base64');
    assert.equal(meta.integrity, sha512);
    assert.equal(meta.shasum, crypto.createHash('sha1').update(bytes).digest('hex'));
    assert.equal(meta.size, bytes.length);
    const archived = run('tar', ['-tzf', archive], tmp, env).split('\n');
    exactInventory(archived, [...files.keys()].map(file => 'package/' + file));
    const listing = run('tar', ['-tvzf', archive], tmp, env).split('\n');
    assert.equal(listing.length, files.size);
    assert.ok(listing.every(line => line.startsWith('-')), 'Only regular archive files may be present');

    const install = fs.mkdtempSync(path.join(tmp, 'clean-install-'));
    run('npm', ['install', '--offline', '--ignore-scripts', '--no-package-lock', '--no-audit', '--no-fund', archive], install, env);
    const installed = path.join(install, 'node_modules', manifest.name);
    verifyTree(installed, files);
    if (!slug) umbrella = installed;
    console.log(manifest.private === true ? 'Private offline archive verified:' : 'Neutral distribution archive verified:', manifest.name + '@' + manifest.version, files.size + ' files', 'sha256=' + sha256, sha512);
  }
  assert.equal(registryNames.size, 26);
  assert.ok(umbrella);
  return umbrella;
}
function verifyNeutralBrowser(tmp, installed, stage, adapted) {
  const browserRoot = path.join(tmp, 'browser-edition'), screenshots = path.join(tmp, 'neutral-screenshots');
  fs.cpSync(installed, browserRoot, {recursive: true});
  verifyTree(browserRoot, stage);
  fs.mkdirSync(screenshots);
  const tools = path.join(browserRoot, 'tools');
  fs.mkdirSync(tools);
  for (const [file, text] of adapted) fs.writeFileSync(path.join(tools, file), text, {flag: 'wx'});
  const env = {...process.env, DBS_NEUTRAL_SCREENSHOTS: screenshots};
  delete env.TEST_ONLY; // Always run all 25 controls at all existing viewport widths.
  const result = cp.spawnSync(process.execPath, [path.join(tools, 'verify-all.cjs')], {stdio: 'inherit', env});
  if (result.error) throw result.error;
  assert.equal(result.status, 0, 'Neutral installed umbrella browser suite failed');
  console.log('Neutral installed browser edition verified: 25 controls and gallery at 930/390/320px.');
}
function verify() {
  const read = sourceReader();
  console.log('Private stage model:', verifyStage(read));
  const stage = buildEdition(read);
  verifyNeutralMetadata(stage);
  const adapted = adaptBrowserSuites(file => read('tools/' + file));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dbs-neutral-verify-'));
  try {
    const stagePath = path.join(tmp, 'stage');
    cp.execFileSync(process.execPath, [path.join(ROOT, 'tools/stage-code-only.cjs'), stagePath], {stdio: 'inherit'});
    verifyTree(stagePath, stage);
    const installed = verifyArchives(tmp, stagePath, stage);
    verifyNeutralBrowser(tmp, installed, stage, adapted);
    console.log('All 26 private code-only archives and installed umbrella browser checks passed. No publication performed.');
  } finally {
    fs.rmSync(tmp, {recursive: true, force: true});
  }
}
if (require.main === module) verify();
module.exports = {adaptBrowserSuites, exactInventory, verifyNeutralMetadata, expectedPackage, verifyTree, verifyArchives, verifyNeutralBrowser};
