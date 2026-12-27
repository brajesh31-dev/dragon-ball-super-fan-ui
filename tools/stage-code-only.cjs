'use strict';
// Stage only the reviewed original software; do not read or copy any fan image.
// This tool does not create archives, install packages, or publish anything.
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const VERSION = '0.1.0';
const NAMESPACE = '@brajesh31-dev/cosmic-festival-';
const REPO = 'https://github.com/brajesh31-dev/dragon-ball-super-fan-ui.git';
// Reviewed input Git blobs: package manifest, HTML, CSS, JS (in that order).
const REVIEWED = [
  ["festival-schedule", "de38e374120e3a0b7085af91deeb4ae9897e9b21", "b612979686dc48e4c6e8c963db471f840956b9e2", "10eee40057220c58663c3d759f0f52ae75104574", "dfd77bf0dc2f60ab7215e269af05cd1d6e2074be"],
  ["visitor-tickets", "9e7a426b4e7d30d36f2059cb82a560c8937697d4", "63a7cc3336081e28ca4ca09252150f263cd8e40e", "c49ddf4f00c5d7c5f9e48476716eba513a88cb18", "fafae15d670e3490dced44fde22ddd511cd72bde"],
  ["round-table", "392925262d2ea434f43fa2dfeb7e919d7c2a6769", "f184ea07488df544300377f2b15dfbeb6f423b1c", "c4090f4934a7051c97a9fa439537a3bdfe0ca96e", "8ebb83fc346833b857d533aa90a9441b3e9db82e"],
  ["travel-leg-math", "d1e245ed29d1cdf65dfde78dddfdc232ceccca0c", "3841999045d4f300aa6f289c7d4795b5ef68c81a", "35cacc0f20018524fe4a48deef33522eb2c987cd", "1a5c3515569680f210d83125c7e44aa106a2d1d1"],
  ["locker-station", "e349145fc16b058df3addfc61ec2ba709802a8ad", "28241ee624683cb5af98cdd712a0cd59f258b82a", "23aafcedd40e970a322d29fe4e8699d6b78f86b7", "7bb4d8d66a0095f9bde6c30d78d3494c1b4a380e"],
  ["gadget-shelf", "0ba229dcb803205becf11d441369895b240b4d8d", "e2072fd691957f5cf35515a05ea7c6eb742cf92d", "b3a161e6f183d5d56c02586a32a8a65c772c2298", "78e869d4a55b18dd866a9b0fd0cef8392cee39f7"],
  ["food-token-wallet", "cedda5eebe5b76e3a572805f0576080f679de3a0", "99dc2c1c46d1e2d2a19de6a14024bc12b51cd943", "d5f56c06254d1f6f7547e9e46eb21cc09b6a7fb3", "e2d7e29a4dea618a17fce9a71c7c2578e8a362fc"],
  ["menu-portion-math", "454a7ba06cfbdcc471769c34367dedacb9d4e149", "656be187aa0e1f92233d8fe45bd48048882c2195", "2bffeb54d24ff9943672a2d350ff4aa92edf20d0", "4c8408367a8c55eac286dc2fc05022654b6e038d"],
  ["gadget-label-check", "405f0786e44ea9358c0d4a246d636388c8f605a6", "d9d1d9b93706c8a07249b2d26692b712e1c968cb", "fc8ced000d0915c5db5da0b2952a032dc083b7d0", "860ec68aee160552794c7953b3cb8a53e378c054"],
  ["festival-checklist", "fa81c7f6b4f3ec926c7a4988d6889fec5785c30a", "50e27cb00093dda7686b8d1ae7d0fb1edb79caa7", "e4c4deb3ce55417589afebb030d082da1f5d738a", "062dc3724bcc6810976d3c613f2e98b24a9885f4"],
  ["planet-scale", "01a3fc1d0814fd56c45d8c2555fc04e14992e31f", "22caeca89acdb28a6a8fe79b8b778cb303160d8f", "7d5e1d4a6404a86dd1f6bae2a790cd4174ec6d14", "9553e2e5d65113a3a4b757acb976041083353a6a"],
  ["orbit-ellipse", "42b2130777a6910892c0b638f7777d59b9af1d42", "4fd59f561fb7c122b1ec04b1fb9684d15e124c36", "84a4c0e75b33e7fc5eb746066ed515206382b3a2", "1f2400036004e19034a4ea9cd0c54d9b3007e863"],
  ["moon-wheel", "2852f08cb9295d6ac14983ed5bc37d499e4b477d", "fb8f94e575cf1c77ad8cbb150f849f3f5ae2d051", "0ebf46f9ac20506f6f3154d3120ff4f4970fcab4", "0479e39926350ae0489fe524a09fe817b0f518ed"],
  ["planet-palette", "0aa83aa1e39f246b37fbe2ca833e7969b969e6f6", "42f98c7f84135bbcf5cb0d7ff71984acde2cceb4", "618178b6e48bea1d9ed8c0328637340db4220ec8", "28c58907aa1a337a187be43e4cb6a5d70c55a5dc"],
  ["star-degrees", "700e355f07142faf79d14335c37539c2471c41a1", "4af71fc8f6b6f2cc3dc2b1f6a2c3a4c08bfe795d", "27b101a0bcc8e775c9c6e72e5752aad44cae0da0", "c6239940fbacf1e1b85392a8073c42bdd494d9f9"],
  ["number-slide", "0a77a3aaece5d4e6640285608eddd0de2a82fdbd", "30438b40633cfabd9c25a8097bfe512ac9c8e396", "1ab42032843acc6fc46943991b9295abdab86a30", "1599ebbb4d73d1a3c6ac37f27a1c31fbeafe99ee"],
  ["food-memory", "74ecbe6b9892e086d21867dcbe6f3be78b3ceb31", "82310f7c8edf48f7482e19244f85fcaead7a87a3", "57c0e01ac235bae443cd3be6933213db02b40569", "1356bf61da181bfa3feaf3fe5ece0f33db6d8cf9"],
  ["pixel-clues", "d53b11a4246edea48207daea3ca9e5f2bc6b944f", "e322ee97464555c815455af5de1de7ab3c50dc7d", "17dd1300422f7f030b868bfdf643ac0488e46b64", "03fdbf1b59802fe44e1c06e8e5633c3f040759fc"],
  ["friendly-rounds", "e98cfd9437860b57fecb5578cfa8ae7288821176", "bb6631c7f7ec0cd1331158fa06fff5090f1c39f6", "c2b1aa05d72dad82a0f57f3b6d1bcbe682d06b0e", "db3f2840c21bf71e4d1ac1d76abbc177baeee916"],
  ["shape-reflection", "a7053be42cac8c91751a1bd51af7fae2d9efc3bc", "a9eb69a424a353c99768c2a7be8c5c3be55baf69", "13ce43c452b828fe61f33388ce746efc892cdeb7", "e8f4189adaa86f61b7480a2138c67ec18e6f76e1"],
  ["gadget-contrast", "9d69836f7e4b450422a29954d6112c4635374087", "84192d0f93d4838831c2740ccaf257714eb4217e", "684e38adeac6f463510303971ce8e2821245d6a8", "386614622a4c4ceb83ff59479c8e34bdff6012f0"],
  ["festival-postcard", "74ac734bf7fd332afd406600e106f73308602147", "739a7675f476b159a95f037a061fe2877179465c", "3ed7ef593ff2354fb88497f47742c1ffe2c878d3", "3cec6f076723a674bf1d9340b5f95c54eb41cc60"],
  ["festival-bunting", "b2d1f9ab7d645a203307d660dc8ff4f16b34de3f", "a3af7ecad7108c9d5683c5e756ffa0abf9a39aac", "a87de5c10cd6292b8641c603eb400627e248d25d", "c036775416f9a75bc91755815dbef613e288eb2e"],
  ["cosmic-countdown", "56ec18de39f34ae3f887b3c497f2bbf8907453a8", "2768988b37772c1777c830fb6e9bde3a57a306c7", "07602af2f2ce0dab3893a6091fca9fe8c4205a6f", "333e48e52723be161bbc1bcd8ed3accca1129345"],
  ["fountain-pattern", "87a41bda89f53533c6c69f66258de1e2c9bb5ec6", "14a9103ddf375d2f28774921a85298786efe2c9a", "4619c47d3fa8111822019f55df20d5f329d4e0cc", "6e7188f3c8c718c2784b7c89b9cc53300e040f7d"],
];
const ROOT_BLOBS = Object.freeze({
  "package.json": "3102d5c723ed229b01a4d96f2b76e831e6898ebe",
  "index.html": "e6349f5f278840faccdc1a3e28eeb36efed64296",
  "gallery.css": "5133d92718952f97773b070dc2c87935122aaea1",
  "gallery.js": "3a65599cc8de48c12614b8af155b32555547e061",
  "LICENSE": "6edc47f6271f01237f4aa2df3c86f6c4bfd22110",
});
const SLUGS = Object.freeze(REVIEWED.map(row => row[0]));
const NAMES = Object.freeze({
  Goku: 'Aster', GOKU: 'ASTER', goku: 'aster',
  Beerus: 'Nova', BEERUS: 'NOVA', beerus: 'nova',
  Whis: 'Orion', Bulma: 'Iris'
});

function blobHash(text) {
  const body = Buffer.from(text, 'utf8');
  return crypto.createHash('sha1').update('blob ' + body.length + '\0').update(body).digest('hex');
}
function reviewedText(read, file, sha) {
  const value = read(file);
  assert.equal(typeof value, 'string', 'Missing source text: ' + file);
  // The historic local-only neutral edition remains pinned to the original
  // manifest bytes. Only the reviewed exact privacy guard may be removed for
  // comparison; all other bytes must still equal the original reviewed blob.
  const guard = '  "private": true,\n';
  const manifest = file === 'package.json' || file.endsWith('/package.json');
  if (manifest && value.includes(guard)) {
    assert.equal(JSON.parse(value).private, true, 'Illustrated source must remain private: ' + file);
    assert.equal(value.split(guard).length, 2, 'Expected exactly one reviewed privacy guard: ' + file);
  }
  const reviewed = manifest && value.includes(guard) ? value.replace(guard, '') : value;
  assert.equal(blobHash(reviewed), sha, 'Unreviewed or altered source: ' + file);
  return reviewed;
}
function replaceOnce(text, from, to) {
  assert.ok(text.includes(from), 'Missing reviewed literal: ' + from);
  assert.equal(text.indexOf(from), text.lastIndexOf(from), 'Duplicate reviewed literal: ' + from);
  return text.replace(from, to);
}
function neutralNames(text) {
  return text.replace(/\b(?:Goku|GOKU|goku|Beerus|BEERUS|beerus|Whis|Bulma)\b/g, match => NAMES[match]);
}
function runtimeGuard(file, text) {
  assert.doesNotMatch(text, /(?:\.webp\b|\bDragon Ball\b|ドラゴンボール|fan-inspired|\b(?:Goku|Beerus|Whis|Bulma)\b)/i, 'Fan material reference in staged runtime: ' + file);
  assert.doesNotMatch(text, /data:image\//i, 'Embedded image in staged runtime: ' + file);
  assert.doesNotMatch(text.replaceAll('http://www.w3.org/2000/svg', ''), /https?:\/\//i, 'External URL in staged runtime: ' + file);
}
function stageHtml(text, slug) {
  if (!slug) {
    const oldHead = text.slice(text.indexOf('<title>'), text.indexOf('<link rel="stylesheet"'));
    assert.ok(oldHead.includes('og:url') && oldHead.includes('twitter:card'));
    text = replaceOnce(text, oldHead, '<title>Cosmic Festival UI | Code-only preview</title><meta name="description" content="25 standalone local interactive controls.">');
    text = replaceOnce(text, 'art/festival-cover.webp', 'art/festival-cover.svg');
    text = replaceOnce(text, 'Original unofficial fan-inspired Goku, Bulma, Beerus and Whis at a peaceful futuristic festival', 'Neutral geometric festival illustration');
    text = replaceOnce(text, 'Original unofficial illustration · anime IP remains with its owners.', 'Neutral geometric decoration · Code-only preview');
    text = replaceOnce(text, 'UNOFFICIAL FAN UI · VOL. 06', 'CODE-ONLY UI · VOL. 06');
    text = replaceOnce(text, 'UNOFFICIAL FAN PROJECT · ORIGINAL SOFTWARE MIT · ANIME IP REMAINS WITH OWNERS', 'CODE-ONLY PROJECT · ORIGINAL SOFTWARE MIT');
  } else {
    text = replaceOnce(text, 'Dragon Ball Super fan UI</title>', 'Cosmic Festival UI</title>');
    text = replaceOnce(text, 'assets/' + slug + '.webp', 'assets/' + slug + '.svg');
    text = replaceOnce(text, 'original fan-inspired cosmic festival scene', 'neutral geometric festival illustration');
    text = replaceOnce(text, 'Original fan-inspired illustration · Unofficial cosmic festival scene', 'Neutral geometric decoration · Code-only preview');
    text = replaceOnce(text, 'UNOFFICIAL FAN UI · PANEL', 'CODE-ONLY UI · PANEL');
    text = replaceOnce(text, 'UNOFFICIAL FAN PROJECT / SOURCE CODE MIT', 'CODE-ONLY PROJECT / SOURCE CODE MIT');
    text = replaceOnce(text, 'ANIME IP RIGHTS REMAIN WITH OWNERS', 'NEUTRAL GEOMETRIC DECORATION');
  }
  text = replaceOnce(text, 'ドラゴンボール / DRAGON BALL SUPER', 'COSMIC FESTIVAL UI');
  return neutralNames(text);
}
function stageGallery(text) {
  for (const slug of SLUGS) text = replaceOnce(text, slug + '.webp', slug + '.svg');
  return replaceOnce(text, 'Original fan-inspired ', 'Neutral geometric ');
}
function neutralSvg(index) {
  // Original abstract geometry, generated without reading or tracing existing art.
  const colors = ['#1765b6', '#ffbd6d', '#dbefff', '#17467e', '#f9e7c6'];
  const disks = Array.from({length: 5}, (_, i) => {
    const x = 120 + i * 240;
    const radius = 30 + index + 4 * ((index + i) % 5);
    return '<rect x="' + (x - 104) + '" y="24" width="208" height="432" rx="18" fill="' + colors[(index + i) % colors.length] + '"/><circle cx="' + x + '" cy="192" r="' + radius + '" fill="#fff" stroke="#17467e" stroke-width="6"/><path d="M' + (x - 64) + ' 332 L' + x + ' 268 L' + (x + 64) + ' 332 L' + x + ' 396 Z" fill="#ffbd6d" stroke="#17467e" stroke-width="4"/>';
  }).join('');
  return '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="480" viewBox="0 0 1200 480" role="img" aria-label="Neutral geometric decoration"><rect width="1200" height="480" fill="#f9e7c6"/>' + disks + '</svg>\n';
}
function manifest(name, description, files, directory) {
  // Deliberately private until package, rights, browser and registry reviews are complete.
  return JSON.stringify({
    name, version: VERSION, private: true, description, license: 'MIT',
    files, repository: {type: 'git', url: REPO, ...(directory ? {directory} : {})}
  }, null, 2) + '\n';
}
function readme(title, description) {
  return '# ' + title + '\n\n' + description +
    '\n\nPrivate code-only staging preview. Serve the folder over a local HTTP server and open index.html. The original local interactive software is accompanied by newly generated neutral geometry; no fan raster artwork is included. The original license notice is retained. No registry publication, package verification, or browser pass is implied by this staging step.\n';
}
function buildEdition(read) {
  const result = new Map();
  const put = (file, text) => {
    assert.ok(!result.has(file), 'Duplicate staged path: ' + file);
    if (/\.(?:html|css|js)$/.test(file)) runtimeGuard(file, text);
    result.set(file, text);
  };
  const root = Object.fromEntries(Object.entries(ROOT_BLOBS).map(([file, sha]) => [file, reviewedText(read, file, sha)]));
  const umbrella = JSON.parse(root['package.json']);
  assert.equal(umbrella.name, '@brajesh31-dev/dragon-ball-super-fan-ui');
  assert.deepEqual(umbrella.files.filter(f => SLUGS.includes(f)), SLUGS);
  put('index.html', stageHtml(root['index.html']));
  put('gallery.css', root['gallery.css']);
  put('gallery.js', stageGallery(root['gallery.js']));
  put('art/festival-cover.svg', neutralSvg(25));
  put('LICENSE', root.LICENSE);
  put('README.md', readme('Cosmic Festival UI', 'A neutral collection of 25 standalone interactive local controls.'));
  REVIEWED.forEach(([slug, manifestSha, htmlSha, cssSha, jsSha], index) => {
    const prefix = slug + '/';
    const source = JSON.parse(reviewedText(read, prefix + 'package.json', manifestSha));
    assert.equal(source.name, '@brajesh31-dev/dbs-' + slug);
    assert.equal(source.version, VERSION);
    assert.equal(source.license, 'MIT');
    assert.deepEqual(source.files, ['index.html', slug + '.css', slug + '.js', 'assets', 'README.md', 'LICENSE']);
    assert.deepEqual(Object.keys(source).sort(), ['description', 'files', 'license', 'name', 'repository', 'version']);
    const license = reviewedText(read, prefix + 'LICENSE', ROOT_BLOBS.LICENSE);
    assert.equal(license, root.LICENSE);
    const files = ['index.html', slug + '.css', slug + '.js', 'assets/' + slug + '.svg', 'README.md', 'LICENSE'];
    const title = slug.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
    put(prefix + 'index.html', stageHtml(reviewedText(read, prefix + 'index.html', htmlSha), slug));
    put(prefix + slug + '.css', reviewedText(read, prefix + slug + '.css', cssSha));
    put(prefix + slug + '.js', neutralNames(reviewedText(read, prefix + slug + '.js', jsSha)));
    put(prefix + 'assets/' + slug + '.svg', neutralSvg(index));
    put(prefix + 'README.md', readme(title, source.description));
    put(prefix + 'LICENSE', license);
    put(prefix + 'package.json', manifest(NAMESPACE + slug, source.description, files, slug));
  });
  put('package.json', manifest(NAMESPACE + 'ui', '25 standalone neutral interactive local controls.', [...result.keys()].sort()));
  assert.equal(result.size, 182);
  return result;
}
function sourceReader(root = ROOT) {
  const real = fs.realpathSync(root);
  return relative => {
    assert.ok(relative.split('/').every(part => /^[\w.-]+$/.test(part) && part !== '.' && part !== '..'));
    let target = real;
    for (const part of relative.split('/')) {
      target = path.join(target, part);
      assert.ok(!fs.lstatSync(target).isSymbolicLink(), 'Symlink rejected: ' + relative);
    }
    assert.ok(fs.lstatSync(target).isFile(), 'Not a source file: ' + relative);
    return fs.readFileSync(target, 'utf8');
  };
}
function writeEdition(destination, files) {
  const realRoot = fs.realpathSync(ROOT);
  const absolute = path.resolve(destination);
  const out = path.join(fs.realpathSync(path.dirname(absolute)), path.basename(absolute));
  const relative = path.relative(realRoot, out);
  assert.ok(relative.startsWith('..' + path.sep), 'Choose a fresh output directory outside the source checkout');
  assert.ok(!fs.existsSync(out), 'Output must not exist: ' + out);
  fs.mkdirSync(out);
  for (const [file, text] of files) {
    const target = path.join(out, file);
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, text, {flag: 'wx'});
  }
  return out;
}
if (require.main === module) {
  assert.equal(process.argv.length, 3, 'Usage: node tools/stage-code-only.cjs /existing/parent/new-output-directory');
  const files = buildEdition(sourceReader());
  console.log('Private neutral staging only:', files.size + ' files in', writeEdition(process.argv[2], files));
}
module.exports = {buildEdition, sourceReader, SLUGS, neutralNames};
