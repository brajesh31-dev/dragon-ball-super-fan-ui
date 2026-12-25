'use strict';
const assert = require('node:assert/strict');
const vm = require('node:vm');
const {buildEdition, sourceReader, SLUGS, neutralNames} = require('./stage-code-only.cjs');

function verifyStage(read) {
  const observed = new Set();
  const stage = buildEdition(file => {
    assert.ok(!observed.has(file), 'Unexpected duplicate read: ' + file);
    observed.add(file);
    assert.doesNotMatch(file, /\.(?:webp|png|jpe?g|gif|avif|mp3|wav|ogg|svg)$/i);
    return read(file);
  });
  const expected = ['index.html', 'gallery.css', 'gallery.js', 'art/festival-cover.svg', 'LICENSE', 'README.md', 'package.json'];
  for (const slug of SLUGS) expected.push(...['index.html', slug + '.css', slug + '.js', 'assets/' + slug + '.svg', 'README.md', 'LICENSE', 'package.json'].map(file => slug + '/' + file));
  const wantedReads = ['package.json', 'index.html', 'gallery.css', 'gallery.js', 'LICENSE'];
  for (const slug of SLUGS) wantedReads.push(...['package.json', 'index.html', slug + '.css', slug + '.js', 'LICENSE'].map(file => slug + '/' + file));
  assert.equal(observed.size, 130);
  assert.deepEqual([...observed].sort(), wantedReads.sort());
  assert.deepEqual([...stage.keys()].sort(), expected.sort());
  const sourceLicense = read('LICENSE');
  const names = new Set(), neutralArt = new Set();
  for (const [file, text] of stage) {
    if (file.endsWith('.svg')) {
      assert.match(text, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
      assert.match(text, /<circle /);
      assert.doesNotMatch(text, /<image\b|<script\b|href\s*=|data:/i);
      neutralArt.add(text);
    }
    if (file.endsWith('LICENSE')) assert.equal(text, sourceLicense);
    if (file.endsWith('.js')) {
      new vm.Script(text, {filename: file});
      if (file !== 'gallery.js') assert.equal(text, neutralNames(read(file)), 'Unexpected JS logic change: ' + file);
    }
    if (file.endsWith('.css')) assert.equal(text, read(file), 'Unexpected CSS change: ' + file);
    if (/\.(?:html|css|js|svg)$/.test(file)) assert.doesNotMatch(text, /\.webp\b|\b(?:Goku|Beerus|Whis|Bulma|Dragon Ball)\b|ドラゴンボール|fan-inspired/i);
    if (file.endsWith('package.json')) {
      const manifest = JSON.parse(text);
      const prefix = file === 'package.json' ? '' : file.slice(0, -'package.json'.length);
      const wanted = prefix ? expected.filter(entry => entry.startsWith(prefix) && entry !== file).map(entry => entry.slice(prefix.length)) : expected.filter(entry => entry !== file);
      assert.deepEqual([...manifest.files].sort(), wanted.sort());
      assert.equal(manifest.private, true);
      assert.equal(manifest.license, 'MIT');
      assert.equal(manifest.version, '0.1.0');
      assert.match(manifest.name, /^@brajesh31-dev\/cosmic-festival-/);
      assert.deepEqual(Object.keys(manifest).sort(), ['description','files','license','name','private','repository','version']);
      assert.ok(!names.has(manifest.name));
      names.add(manifest.name);
    }
  }
  assert.equal(neutralArt.size, 26);
  assert.equal(names.size, 26);
  assert.match(stage.get('round-table/index.html'), /<option>Aster<\/option><option>Nova<\/option><option>Orion<\/option><option>Iris<\/option>/);
  assert.match(stage.get('round-table/round-table.js'), /seats=\['Aster','','Nova','','Orion',''\]/);
  assert.match(stage.get('locker-station/index.html'), /value="Iris"/);
  assert.match(stage.get('locker-station/locker-station.js'), /slots=\['Aster','','Nova','','',''\]/);
  assert.match(stage.get('friendly-rounds/index.html'), /id="aster">Aster round/);
  assert.match(stage.get('friendly-rounds/index.html'), /id="nova">Nova round/);
  assert.match(stage.get('friendly-rounds/friendly-rounds.js'), /q\('#aster'\)\.onclick=\(\)=>\{h\.push\('Aster'\)/);
  assert.match(stage.get('friendly-rounds/friendly-rounds.js'), /q\('#nova'\)\.onclick=\(\)=>\{h\.push\('Nova'\)/);
  assert.match(stage.get('festival-postcard/index.html'), /value="Orion"/);
  assert.doesNotMatch(stage.get('index.html'), /rel="canonical"|og:url|twitter:card/);
  for (const [file, mutate] of [
    ['LICENSE', data => data + '\nUnapproved license modification'],
    ['festival-schedule/package.json', data => data.replace('"license": "MIT"', '"license": "MIT", "scripts": {"postinstall": "echo blocked"}')],
    ['visitor-tickets/index.html', data => data.replace('assets/visitor-tickets.webp', 'assets/unreviewed.webp')],
    ['friendly-rounds/friendly-rounds.js', data => data.replace("'Goku'", "'Unknown'")],
    ['gallery.js', data => data + '\n// unreviewed runtime modification']
  ]) assert.throws(() => buildEdition(path => path === file ? mutate(read(path)) : read(path)), /Unreviewed or altered source/);
  assert.throws(() => buildEdition(file => file === 'festival-postcard/index.html' ? undefined : read(file)), /Missing source text/);
  return {files: stage.size, privateManifests: names.size, distinctNeutralSvgs: neutralArt.size, allowlistedReads: observed.size};
}

if (require.main === module) console.log('Code-only stage model checks passed:', verifyStage(sourceReader()));
module.exports = {verifyStage};
