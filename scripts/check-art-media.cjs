const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { inventory, readPortfolio, legacyExports } = require('./lib/art-media-report.cjs');
const { parseArgs, planVideos, main: videoMain } = require('./video-convert');

const ROOT = path.resolve(__dirname, '..');
const WORKSPACE = path.join(__dirname, `.art-media-fixtures-${process.pid}`);
const PREFIX = '/images/art/traditionalArt/';
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a9S8AAAAASUVORK5CYII=', 'base64');
// A self-contained, one-frame uncompressed AVI; no ffmpeg installation is needed.
// Filename extensions vary below to test inventory/conversion routing, not decoding.
function videoFixture() {
  const integers = values => {
    const bytes = Buffer.alloc(values.length * 4);
    values.forEach((value, index) => bytes.writeUInt32LE(value, index * 4));
    return bytes;
  };
  const chunk = (id, payload) => Buffer.concat([
    Buffer.from(id), integers([payload.length]), payload, Buffer.alloc(payload.length % 2),
  ]);
  const list = (type, ...chunks) => chunk('LIST', Buffer.concat([Buffer.from(type), ...chunks]));
  const streamHeader = Buffer.alloc(56);
  streamHeader.write('vidsDIB ');
  streamHeader.writeUInt32LE(1, 20); // Scale/rate: one frame per second.
  streamHeader.writeUInt32LE(1, 24);
  streamHeader.writeUInt32LE(1, 32);
  streamHeader.writeUInt32LE(4, 36);
  streamHeader.writeUInt32LE(0xffffffff, 40);
  streamHeader.writeInt16LE(1, 52);
  streamHeader.writeInt16LE(1, 54);
  const bitmap = Buffer.alloc(40);
  bitmap.writeUInt32LE(40, 0);
  bitmap.writeInt32LE(1, 4);
  bitmap.writeInt32LE(1, 8);
  bitmap.writeUInt16LE(1, 12);
  bitmap.writeUInt16LE(24, 14);
  bitmap.writeUInt32LE(4, 20);
  return chunk('RIFF', Buffer.concat([
    Buffer.from('AVI '),
    list('hdrl',
      chunk('avih', integers([1000000, 4, 0, 0, 1, 0, 1, 4, 1, 1, 0, 0, 0, 0])),
      list('strl', chunk('strh', streamHeader), chunk('strf', bitmap))),
    list('movi', chunk('00db', Buffer.from([0, 0, 255, 0]))),
  ]));
}
const VIDEO = videoFixture();
let count = 0;

function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}
function fixture() {
  const root = path.join(WORKSPACE, `case-${++count}`);
  const dir = path.join(root, 'public', 'images', 'art', 'traditionalArt');
  fs.mkdirSync(dir, { recursive: true });
  return { root, dir };
}
function data(root, references) {
  write(path.join(root, 'src', 'data', 'artPortfolio.ts'),
    `const unused = "${PREFIX}not referenced.webp";\n// "${PREFIX}comment.mp4"\nconst data = ${JSON.stringify(references)}; export default data;`);
}
function snapshot(root) {
  const result = {};
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(file);
      else result[path.relative(root, file)] = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
    }
  }
  walk(root);
  return result;
}
function quiet(run) {
  const log = console.log;
  console.log = () => {};
  try { return run(); } finally { console.log = log; }
}
function fakeFfmpeg(calls, failPoster = false) {
  return (command, args) => {
    assert.equal(command, 'ffmpeg');
    calls.push(args);
    if (args[0] === '-version') return { status: 0 };
    const output = args.at(-1);
    write(output, output.endsWith('.webp') ? PNG : VIDEO);
    return { status: failPoster && output.endsWith('.webp') ? 1 : 0 };
  };
}
function test(name, run) {
  run();
  console.log(`  PASS ${name}`);
}

function main() {
  fs.mkdirSync(WORKSPACE);
  try {
    test('actual exported image/video paths, spaces/accents and curation counts are read-only', () => {
      const { root, dir } = fixture();
      write(path.join(dir, 'Café painting.PNG'), PNG);
      write(path.join(dir, 'Proceso éxito.MP4'), VIDEO);
      write(path.join(dir, 'available image.webp'), PNG);
      write(path.join(dir, 'notes.txt'), 'Other file, not an image candidate');
      data(root, { images: [`${PREFIX}Café painting.PNG`, `${PREFIX}Café painting.PNG`], details: [
        { type: 'video', src: `${PREFIX}Proceso éxito.MP4`, poster: `${PREFIX}missing poster.webp` },
        { type: 'video', src: `${PREFIX}missing.mp4`, poster: `${PREFIX}missing poster.webp` },
      ], notes: `${PREFIX}notes.txt` });
      const before = snapshot(root);
      const report = inventory({ root });
      assert.deepEqual(report.counts.inventory, { total: 4, images: 2, videos: 1, other: 1 });
      assert.deepEqual(report.counts.referencedAvailable, { total: 3, images: 1, videos: 1, other: 1 });
      assert.deepEqual(report.counts.referencedMissing, { total: 2, images: 1, videos: 1, other: 0 });
      assert.deepEqual(report.unreferenced, [{ path: `${PREFIX}available image.webp`, type: 'image' }]);
      assert.deepEqual(legacyExports(report).missingImages, [`${PREFIX}available image.webp`]);
      assert(legacyExports(report).allImages instanceof Set);
      assert(legacyExports(report, true).allOldArtImages instanceof Set);
      assert.deepEqual(report, inventory({ root }));
      assert.deepEqual(snapshot(root), before);
    });
    test('empty data succeeds; malformed, executable and traversing data fail explicitly', () => {
      const { root } = fixture();
      data(root, {});
      assert.equal(inventory({ root }).counts.referenced.total, 0);
      assert.throws(() => readPortfolio('export default {'), /Invalid TypeScript/);
      assert.throws(() => readPortfolio('export default (() => { throw Error("not executed") })()'), /Unsupported non-literal/);
      assert.throws(() => readPortfolio('export const data = {}'), /Missing literal/);
      assert.throws(() => readPortfolio('const a = a; export default a'), /Circular/);
      assert.throws(() => readPortfolio('export default { x: 1, x: 2 }'), /Duplicate/);
      data(root, { image: `${PREFIX}../secret.webp` });
      assert.throws(() => inventory({ root }), /Invalid catalog media path/);
      assert.throws(() => inventory({ root, scope: '../outside' }), /Unsupported art scope/);
      fs.rmSync(path.join(root, 'public', 'images', 'art', 'traditionalArt'), { recursive: true });
      assert.throws(() => inventory({ root }), /ENOENT/);
    });
    test('case-sensitive hosting paths and oldArt scope are preserved', () => {
      const { root, dir } = fixture();
      write(path.join(dir, 'Upper.PNG'), PNG);
      write(path.join(root, 'public', 'images', 'art', 'oldArt', 'Niña vieja.webp'), PNG);
      data(root, { images: [`${PREFIX}upper.PNG`, '/images/art/oldArt/Niña vieja.webp'] });
      assert.equal(inventory({ root }).counts.referencedMissing.images, 1);
      assert.equal(inventory({ root, scope: 'oldArt' }).counts.referencedAvailable.images, 1);
    });
    test('video preview requires no ffmpeg, preserves hashes and handles uppercase raw extensions', () => {
      const { root, dir } = fixture();
      write(path.join(dir, 'Proceso niño.MOV'), VIDEO);
      const before = snapshot(root);
      const plan = quiet(() => videoMain(['--dir', path.relative(root, dir)], {
        root, spawn: () => { throw Error('Preview must not spawn ffmpeg'); },
      }));
      assert(plan[0].outputs[0].path.endsWith('Proceso niño_opt.mp4'));
      assert.deepEqual(snapshot(root), before);
      for (const args of [['--bad'], ['--dir'], ['--dir', '--convert'], ['--convert', '--convert']]) {
        assert.throws(() => parseArgs(args, root));
      }
      assert.throws(() => planVideos(parseArgs(['--dir', '..'], root)), /inside/);
      assert.throws(() => planVideos(parseArgs(['--dir', path.join(dir, 'absent')], root)), /ENOENT/);
      assert.throws(() => planVideos(parseArgs(['--dir', path.join(dir, 'Proceso niño.MOV')], root)), /Not a directory/);
    });
    test('conversion probes ffmpeg -version; missing dependency leaves originals and outputs untouched', () => {
      const { root, dir } = fixture();
      write(path.join(dir, 'original.mp4'), VIDEO);
      const before = snapshot(root);
      assert.throws(() => quiet(() => videoMain(['--convert'], {
        root, spawn: (command, args) => {
          assert.equal(command, 'ffmpeg');
          assert.deepEqual(args, ['-version']);
          return { error: new Error('ENOENT'), status: null };
        },
      })), /Cannot run ffmpeg/);
      assert.deepEqual(snapshot(root), before);
    });
    test('failed conversion removes its staging files and publishes no partial derivative', () => {
      const { root, dir } = fixture();
      write(path.join(dir, 'original.mp4'), VIDEO);
      const before = snapshot(root);
      assert.throws(() => quiet(() => videoMain(['--convert'], { root, spawn: fakeFfmpeg([], true) })), /original.mp4: ffmpeg failed/);
      assert.deepEqual(snapshot(root), before);
      assert(!fs.readdirSync(dir).some(name => name.startsWith('.art-video-')));
    });
    test('successful conversion is repeat-safe, keeps existing partial pairs, and overwrites only explicitly', () => {
      const { root, dir } = fixture();
      const source = path.join(dir, 'Proceso éxito.MOV');
      const optimized = path.join(dir, 'Proceso éxito_opt.mp4');
      const poster = path.join(dir, 'Proceso éxito_poster.webp');
      write(source, VIDEO);
      write(optimized, 'existing nonempty derivative');
      const calls = [];
      quiet(() => videoMain(['--convert'], { root, spawn: fakeFfmpeg(calls) }));
      assert.equal(calls.length, 2);
      assert.equal(fs.readFileSync(optimized, 'utf8'), 'existing nonempty derivative');
      assert(fs.existsSync(poster));
      const beforeRepeat = snapshot(root);
      quiet(() => videoMain(['--convert'], { root, spawn: () => { throw Error('Completed pair must not spawn'); } }));
      assert.deepEqual(snapshot(root), beforeRepeat);
      quiet(() => videoMain(['--convert', '--overwrite'], { root, spawn: fakeFfmpeg([]) }));
      assert.deepEqual(fs.readFileSync(optimized), VIDEO);
      assert.deepEqual(fs.readFileSync(source), VIDEO);
      write(poster, '');
      assert.throws(() => planVideos(parseArgs([], root)), /Empty\/partial output/);
      quiet(() => videoMain(['--convert', '--overwrite'], { root, spawn: fakeFfmpeg([]) }));
      assert(fs.statSync(poster).size > 0);
      assert.deepEqual(fs.readFileSync(source), VIDEO);
    });
    test('same-stem collisions and interrupted staging are rejected before writes', () => {
      const { root, dir } = fixture();
      write(path.join(dir, 'same.MOV'), VIDEO);
      write(path.join(dir, 'same.mp4'), VIDEO);
      const before = snapshot(root);
      assert.throws(() => quiet(() => videoMain(['--convert'], { root })), /Multiple originals/);
      assert.deepEqual(snapshot(root), before);
      fs.unlinkSync(path.join(dir, 'same.mp4'));
      fs.mkdirSync(path.join(dir, '.art-video-interrupted'));
      assert.throws(() => planVideos(parseArgs([], root)), /Interrupted conversion/);
    });
    test('directory symlinks/junctions and hard-linked outputs cannot escape scope', () => {
      const { root, dir } = fixture();
      data(root, {});
      const external = path.join(root, 'outside-art');
      fs.mkdirSync(external);
      const link = path.join(dir, 'linked');
      fs.symlinkSync(external, link, process.platform === 'win32' ? 'junction' : 'dir');
      assert.throws(() => planVideos(parseArgs([], root)), /Symlinks/);
      assert.throws(() => planVideos(parseArgs(['--dir', link], root)), /Symlinks/);
      assert.throws(() => inventory({ root }), /Symlinks/);
      fs.rmSync(link);
      const source = path.join(dir, 'original.mp4');
      write(source, VIDEO);
      fs.linkSync(source, path.join(dir, 'original_opt.mp4'));
      assert.throws(() => planVideos(parseArgs(['--overwrite'], root)), /Hard-linked/);
      assert.deepEqual(fs.readFileSync(source), VIDEO);
    });
    test('real CLI JSON, strict and invalid-flag exits are reliable and read-only', () => {
      const script = path.join(__dirname, 'sync-art-images.js');
      const normal = spawnSync(process.execPath, [script, '--json'], { encoding: 'utf8', cwd: WORKSPACE });
      assert.equal(normal.status, 0, normal.stderr);
      const report = JSON.parse(normal.stdout);
      assert.equal(report.schemaVersion, 1);
      assert.equal(report.counts.referencedMissing.total, report.referencedMissing.length);
      const strict = spawnSync(process.execPath, [script, '--json', '--strict'], { encoding: 'utf8' });
      assert.equal(strict.status, report.referencedMissing.length ? 1 : 0, strict.stderr);
      assert.deepEqual(JSON.parse(strict.stdout), report);
      const invalid = spawnSync(process.execPath, [script, '--convert'], { encoding: 'utf8' });
      assert.equal(invalid.status, 1);
      assert.match(invalid.stderr, /Invalid/);
      assert.equal(invalid.stdout, '');
    });
    console.log('Art media checks passed (10 groups); all fixture files removed.');
  } finally {
    fs.rmSync(WORKSPACE, { recursive: true, force: true });
  }
}

try { main(); } catch (error) {
  console.error(error);
  process.exitCode = 1;
}
