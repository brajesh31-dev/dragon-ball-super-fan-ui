'use strict';
// Explicit neutral distribution candidate; no npm publish, registry lookup or release action.
// The original private staging generator and illustrated source remain untouched.
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {buildEdition, sourceReader, SLUGS} = require('./stage-code-only.cjs');
const {verifyStage} = require('./test-code-only-stage.cjs');
const {adaptBrowserSuites, exactInventory, verifyNeutralMetadata, expectedPackage, verifyTree, verifyArchives, verifyNeutralBrowser} = require('./verify-code-only.cjs');

const REGISTRY = 'https://npm.pkg.github.com';
const REPOSITORY = 'brajesh31-dev/dragon-ball-super-fan-ui';
const PRIVATE_PARAGRAPH = 'Private code-only staging preview. Serve the folder over a local HTTP server and open index.html. The original local interactive software is accompanied by newly generated neutral geometry; no fan raster artwork is included. The original license notice is retained. No registry publication, package verification, or browser pass is implied by this staging step.';
const PUBLIC_PARAGRAPH = 'Code-only edition. Serve the folder over a local HTTP server and open index.html. The original local interactive software is accompanied by newly generated neutral geometry; no fan raster artwork is included. The original license notice is retained; it does not grant rights to any material outside the original software. The source repository link records provenance. Registry availability must be confirmed independently. No public npm distribution is intended.';
const BLOCKED = /dragon[\s-]*ball|ドラゴンボール|\b(?:goku|beerus|whis|bulma|vegeta|gohan|piccolo|krillin|trunks|saiyan|shenron|kamehameha)\b|fan[- ]inspired/i;

function archiveName(manifest) {
  return manifest.name.slice(1).replace('/', '-') + '-' + manifest.version + '.tgz';
}
function distributionManifest(privateText, slug) {
  const manifest = JSON.parse(privateText);
  assert.equal(manifest.private, true);
  assert.equal(manifest.name, '@brajesh31-dev/cosmic-festival-' + (slug || 'ui'));
  assert.equal(manifest.version, '0.1.0');
  assert.equal(manifest.license, 'MIT');
  delete manifest.private;
  manifest.publishConfig = {registry: REGISTRY};
  return manifest;
}
function distributionReadme(privateText, manifest) {
  assert.equal(privateText.split(PRIVATE_PARAGRAPH).length - 1, 1, 'Unexpected private README');
  assert.ok(privateText.endsWith('\n'));
  return privateText.replace(PRIVATE_PARAGRAPH, PUBLIC_PARAGRAPH) +
    '\n## Installation\n\nInstall a verified local release archive in an isolated project:\n\n```sh\nnpm install --offline --ignore-scripts --no-audit --no-fund ./' + archiveName(manifest) +
    '\n```\n\nIf this exact version is available on GitHub Packages, and you have appropriate registry access:\n\n```sh\nnpm install --ignore-scripts --registry=' + REGISTRY + ' ' + manifest.name + '@' + manifest.version +
    '\n```\n\nUse appropriate GitHub Packages read credentials when needed; never put a token in source or a package archive.\n';
}
function buildDistribution(privateStage) {
  verifyNeutralMetadata(privateStage);
  const edition = new Map(privateStage);
  for (const slug of ['', ...SLUGS]) {
    const prefix = slug ? slug + '/' : '';
    const manifest = distributionManifest(privateStage.get(prefix + 'package.json'), slug);
    edition.set(prefix + 'package.json', JSON.stringify(manifest, null, 2) + '\n');
    edition.set(prefix + 'README.md', distributionReadme(privateStage.get(prefix + 'README.md'), manifest));
  }
  verifyDistribution(privateStage, edition);
  return edition;
}
function verifyDistribution(privateStage, edition) {
  verifyNeutralMetadata(privateStage);
  exactInventory([...edition.keys()], [...privateStage.keys()]);
  const manifests = new Set();
  for (const slug of ['', ...SLUGS]) {
    const prefix = slug ? slug + '/' : '';
    const expected = distributionManifest(privateStage.get(prefix + 'package.json'), slug);
    const text = edition.get(prefix + 'package.json'), manifest = JSON.parse(text);
    assert.equal(text, JSON.stringify(expected, null, 2) + '\n');
    assert.deepEqual(Object.keys(manifest).sort(), ['description', 'files', 'license', 'name', 'publishConfig', 'repository', 'version']);
    assert.deepEqual(manifest.publishConfig, {registry: REGISTRY});
    assert.equal(manifest.repository.url, 'https://github.com/' + REPOSITORY + '.git');
    assert.doesNotMatch(manifest.name, BLOCKED);
    assert.doesNotMatch(manifest.description, BLOCKED);
    assert.ok(!manifests.has(manifest.name));
    manifests.add(manifest.name);
    const readme = edition.get(prefix + 'README.md');
    assert.equal(readme, distributionReadme(privateStage.get(prefix + 'README.md'), manifest));
    assert.doesNotMatch(readme, BLOCKED);
    expectedPackage(edition, slug);
  }
  for (const [file, text] of edition) {
    if (file.endsWith('package.json') || file.endsWith('README.md')) continue;
    assert.equal(text, privateStage.get(file), 'Neutral runtime, license or asset changed: ' + file);
  }
  assert.equal(manifests.size, 26);
}
function writeStage(directory, edition) {
  fs.mkdirSync(directory);
  for (const [file, content] of edition) {
    const target = path.join(directory, file);
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, content, {flag: 'wx'});
  }
  verifyTree(directory, edition);
}
function buildLedger(archives, edition, sourceRevision) {
  const packages = ['', ...SLUGS].map(slug => {
    const {manifest, files} = expectedPackage(edition, slug);
    const filename = archiveName(manifest);
    const archive = path.join(archives, filename);
    assert.ok(fs.lstatSync(archive).isFile() && !fs.lstatSync(archive).isSymbolicLink());
    const bytes = fs.readFileSync(archive);
    return {name: manifest.name, version: manifest.version, filename, size: bytes.length,
      sha256: crypto.createHash('sha256').update(bytes).digest('hex'),
      integrity: 'sha512-' + crypto.createHash('sha512').update(bytes).digest('base64'),
      files: [...files.keys()].sort()};
  });
  exactInventory(fs.readdirSync(archives), packages.map(item => item.filename));
  assert.equal(packages.length, 26);
  return {formatVersion: 1, edition: 'neutral-code-only', sourceRevision, registry: REGISTRY, packages};
}
function retainArchives(destination, archives, ledger) {
  assert.equal(process.env.GITHUB_ACTIONS, 'true');
  assert.equal(process.env.GITHUB_REPOSITORY, REPOSITORY);
  assert.equal(process.env.GITHUB_REF, 'refs/heads/main');
  assert.match(ledger.sourceRevision, /^[a-f0-9]{40}$/);
  assert.equal(ledger.sourceRevision, process.env.GITHUB_SHA);
  const runnerTemp = fs.realpathSync(process.env.RUNNER_TEMP);
  const destinationPath = path.resolve(destination);
  const out = path.join(fs.realpathSync(path.dirname(destinationPath)), path.basename(destinationPath));
  const relative = path.relative(runnerTemp, out);
  assert.ok(relative && !relative.startsWith('..' + path.sep) && relative !== '..', 'Destination must be a fresh directory inside RUNNER_TEMP');
  assert.ok(!fs.existsSync(out), 'Destination already exists');
  fs.mkdirSync(out);
  for (const item of ledger.packages) {
    const target = path.join(out, item.filename);
    fs.copyFileSync(path.join(archives, item.filename), target, fs.constants.COPYFILE_EXCL);
    const bytes = fs.readFileSync(target);
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), item.sha256);
    assert.equal('sha512-' + crypto.createHash('sha512').update(bytes).digest('base64'), item.integrity);
  }
  fs.writeFileSync(path.join(out, 'packages.json'), JSON.stringify(ledger, null, 2) + '\n', {flag: 'wx'});
  fs.writeFileSync(path.join(out, 'SHA256SUMS'), ledger.packages.map(item => item.sha256 + '  ' + item.filename).join('\n') + '\n', {flag: 'wx'});
  exactInventory(fs.readdirSync(out), [...ledger.packages.map(item => item.filename), 'packages.json', 'SHA256SUMS']);
  return out;
}
function main(args) {
  const verifyOnly = args.length === 1 && args[0] === '--verify-only';
  const retain = args.length === 2 && args[0] === '--prepare-github-packages';
  assert.ok(verifyOnly || retain, 'Choose --verify-only or explicit --prepare-github-packages <fresh RUNNER_TEMP directory>');
  if (retain) {
    assert.equal(process.env.GITHUB_ACTIONS, 'true');
    assert.equal(process.env.GITHUB_REPOSITORY, REPOSITORY);
    assert.equal(process.env.GITHUB_REF, 'refs/heads/main');
    assert.match(process.env.GITHUB_SHA, /^[a-f0-9]{40}$/);
  }
  const read = sourceReader();
  console.log('Private staging model:', verifyStage(read));
  const privateStage = buildEdition(read), edition = buildDistribution(privateStage);
  const adapted = adaptBrowserSuites(file => read('tools/' + file));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dbs-distribution-verify-'));
  try {
    const stagePath = path.join(tmp, 'stage');
    writeStage(stagePath, edition);
    const installed = verifyArchives(tmp, stagePath, edition);
    verifyNeutralBrowser(tmp, installed, edition, adapted);
    const ledger = buildLedger(path.join(tmp, 'archives'), edition, process.env.GITHUB_SHA || null);
    if (retain) console.log('Verified neutral archives retained for separate approved publication:', retainArchives(args[1], path.join(tmp, 'archives'), ledger));
    console.log('All 26 explicit neutral distribution archives, clean installs and browser checks passed. No registry access or publication performed.');
  } finally {
    fs.rmSync(tmp, {recursive: true, force: true});
  }
}
if (require.main === module) main(process.argv.slice(2));
module.exports = {buildDistribution, verifyDistribution, archiveName};
