const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const { generateCollections, validateNames } = require('./generate-everyday-collections.cjs');

const PROJECT = path.resolve(__dirname, '..');
// Fixtures stay inside the project, never in the OS temporary directory.
const WORKSPACE = path.join(__dirname, `.everyday-fixtures-${process.pid}`);
let count = 0;
let tinyWebp;
const bilingual = { en: 'Details', es: 'Detalles' };
const baseMetadata = () => ({ published: true, title: bilingual, description: bilingual, order: 10 });

async function writeJson(file, value) {
  await fs.writeFile(file, JSON.stringify(value));
}

async function collection(root, slug = 'details', meta = baseMetadata(), filenames = ['photo.webp']) {
  const directory = path.join(root, slug);
  await fs.mkdir(directory, { recursive: true });
  await writeJson(path.join(directory, 'collection.json'), meta);
  for (const filename of filenames) {
    const file = path.join(directory, ...filename.split('/'));
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, tinyWebp);
  }
  return directory;
}

async function test(name, run) {
  const root = path.join(WORKSPACE, `case-${++count}`);
  await fs.mkdir(root, { recursive: true });
  await run(root);
  console.log(`  PASS ${name}`);
}

async function rejectsMetadata(meta, expression) {
  await test(`reject metadata: ${expression}`, async root => {
    await collection(root, 'details', meta);
    await assert.rejects(generateCollections({ root }), expression);
  });
}

async function main() {
  await fs.mkdir(WORKSPACE);
  try {
    tinyWebp = await sharp({ create: { width: 3, height: 2, channels: 3, background: '#8f42ab' } }).webp().toBuffer();
    await test('empty root and empty draft generate no collections', async root => {
      assert.deepEqual(await generateCollections({ root }), { collections: [] });
      await collection(root, 'draft', { ...baseMetadata(), published: false }, []);
      assert.deepEqual(await generateCollections({ root }), { collections: [] });
    });
    await test('published drafts excluded; dimensions, fallback and nullable fields', async root => {
      await collection(root);
      await collection(root, 'draft', { ...baseMetadata(), published: false, title: { en: 'Draft secret', es: 'Borrador' } });
      const data = await generateCollections({ root });
      assert.equal(data.collections.length, 1);
      const item = data.collections[0];
      assert.equal(item.location, null);
      assert.equal(item.date, null);
      assert.deepEqual(item.photos[0], {
        src: '/images/everyday/collections/details/photo.webp',
        alt: { en: 'Details: photo 1', es: 'Detalles: foto 1' },
        width: 3, height: 2, caption: null,
      });
      assert.deepEqual(item.cover, item.photos[0]);
      assert.ok(!JSON.stringify(data).includes('Draft secret'));
    });
    await test('add, remove and rename photos and collections without manual lists', async root => {
      let directory = await collection(root);
      await fs.writeFile(path.join(directory, 'new.webp'), tinyWebp);
      assert.equal((await generateCollections({ root })).collections[0].photos.length, 2);
      await fs.rename(path.join(directory, 'new.webp'), path.join(directory, 'renamed.webp'));
      await fs.rm(path.join(directory, 'photo.webp'));
      assert.match((await generateCollections({ root })).collections[0].photos[0].src, /renamed.webp$/);
      await fs.rename(directory, path.join(root, 'renamed-collection'));
      assert.equal((await generateCollections({ root })).collections[0].slug, 'renamed-collection');
      await collection(root, 'new-collection');
      assert.equal((await generateCollections({ root })).collections.length, 2);
      await fs.rm(path.join(root, 'renamed-collection'), { recursive: true });
      await fs.rm(path.join(root, 'new-collection'), { recursive: true });
      assert.deepEqual(await generateCollections({ root }), { collections: [] });
    });
    await test('natural photo order, nested paths and encoded Unicode/spaces', async root => {
      await collection(root, 'details', baseMetadata(), ['photo10.webp', 'photo2.webp', 'photo1.webp', 'sub folder/niña flor #1.webp']);
      const first = await generateCollections({ root }).catch(error => error);
      assert.match(first.message, /\[photo\].*local relative/);
      await fs.rename(path.join(root, 'details', 'sub folder', 'niña flor #1.webp'), path.join(root, 'details', 'sub folder', 'niña flor.webp'));
      const data = await generateCollections({ root });
      assert.deepEqual(data.collections[0].photos.map(photo => photo.src.split('/').pop()),
        ['photo1.webp', 'photo2.webp', 'photo10.webp', 'ni%C3%B1a%20flor.webp']);
      assert.match(data.collections[0].photos[3].src, /sub%20folder/);
      assert.deepEqual(await generateCollections({ root }), data);
    });
    await test('cover override, bilingual alt/caption, real date and location', async root => {
      await collection(root, 'details', {
        ...baseMetadata(), cover: 'sub/other.webp', location: bilingual, date: '2024-02-29',
        photos: { 'sub/other.webp': { alt: bilingual, caption: bilingual } },
      }, ['photo.webp', 'sub/other.webp']);
      const [item] = (await generateCollections({ root })).collections;
      assert.deepEqual(item.cover, item.photos[1]);
      assert.deepEqual(item.cover.alt, bilingual);
      assert.deepEqual(item.cover.caption, bilingual);
      assert.equal(item.date, '2024-02-29');
      assert.deepEqual(item.location, bilingual);
    });
    await test('collection order then deterministic natural slug order', async root => {
      await collection(root, 'collection10');
      await collection(root, 'collection2');
      await collection(root, 'first', { ...baseMetadata(), order: -1 });
      assert.deepEqual((await generateCollections({ root })).collections.map(item => item.slug), ['first', 'collection2', 'collection10']);
    });
    await test('mixed landscape, portrait and square photos keep their individual dimensions', async root => {
      const directory = await collection(root, 'mixed', baseMetadata(), []);
      const dimensions = [[6, 4], [4, 6], [5, 5]];
      for (const [index, [width, height]] of dimensions.entries()) {
        await sharp({ create: { width, height, channels: 3, background: '#8f42ab' } })
          .webp().toFile(path.join(directory, `${index + 1}.webp`));
      }
      const [item] = (await generateCollections({ root })).collections;
      assert.deepEqual(item.photos.map(photo => [photo.width, photo.height]), dimensions);
    });
    await test('published empty collection rejected; empty drafts need no fake cover', async root => {
      await collection(root, 'details', baseMetadata(), []);
      await assert.rejects(generateCollections({ root }), /collection.json \[published\].*at least one/);
    });
    for (const [field, value, expression] of [
      ['published', undefined, /\[published\]/], ['published', 'false', /\[published\]/],
      ['title', { en: 'Only English' }, /\[title.es\]/],
      ['description', { en: ' ', es: 'Texto' }, /\[description.en\]/],
      ['order', 1.5, /\[order\]/], ['order', undefined, /\[order\]/],
      ['location', 'Vancouver', /\[location\]/],
      ['date', '2023-02-29', /\[date\]/], ['date', '2024-04-31', /\[date\]/],
      ['date', '2024-2-01', /\[date\]/], ['date', '0000-01-01', /\[date\]/],
      ['cover', '../escape.webp', /\[cover\].*relative/],
      ['cover', '/absolute.webp', /\[cover\].*relative/],
      ['cover', 'https://example.com/image.webp', /\[cover\].*relative/],
      ['cover', 'C:\\image.webp', /\[cover\].*relative/],
      ['cover', 'missing.webp', /\[cover\].*does not exist/],
      ['cover', 'photo.jpg', /\[cover\].*only .webp/],
      ['photos', { 'missing.webp': { alt: bilingual } }, /\[photos.missing.webp\].*does not exist/],
      ['photos', { '../escape.webp': { alt: bilingual } }, /\[photos.*relative/],
      ['photos', { 'photo.webp': {} }, /\[photos.photo.webp.alt\]/],
      ['photos', { 'photo.webp': { alt: bilingual, caption: { es: 'Texto' } } }, /\[photos.photo.webp.caption.en\]/],
      ['photos', { 'photo.webp': { alt: bilingual }, 'PHOTO.webp': { alt: bilingual } }, /colliding key/],
      ['typo', true, /unknown field/],
    ]) await rejectsMetadata({ ...baseMetadata(), [field]: value }, expression);
    await rejectsMetadata({ ...baseMetadata(), published: false, cover: 'missing.webp' }, /\[cover\].*does not exist/);
    await rejectsMetadata({ ...baseMetadata(), published: false, title: {} }, /\[title.en\]/);
    for (const slug of ['gallery', '__empty', 'all', 'index', 'Uppercase', 'bad slug', 'niña', 'bad--slug']) {
      await test(`invalid or reserved slug: ${slug}`, async root => {
        await collection(root, slug);
        await assert.rejects(generateCollections({ root }), /\[slug\]/);
      });
    }
    await test('case and Unicode filename/slug collisions (also on case-insensitive hosts)', async () => {
      for (const names of [['photo.webp', 'PHOTO.webp'], ['details', 'DETAILS'], ['café.webp', 'cafe\u0301.webp']]) {
        assert.throws(() => validateNames(names, 'fixture'), /colliding name/);
      }
    });
    await test('missing and malformed JSON have actionable paths', async root => {
      const directory = await collection(root);
      const file = path.join(directory, 'collection.json');
      await fs.writeFile(file, '{oops');
      await assert.rejects(generateCollections({ root }), /collection.json \[collection\].*cannot read metadata/);
      await fs.rm(file);
      await assert.rejects(generateCollections({ root }), /collection.json \[collection\].*ENOENT/);
    });
    await test('unsupported formats, fake WebP and corrupted image decoding', async root => {
      const directory = await collection(root);
      await fs.writeFile(path.join(directory, 'raw.jpg'), tinyWebp);
      await assert.rejects(generateCollections({ root }), /raw.jpg \[photo\].*only .webp/);
      await fs.rm(path.join(directory, 'raw.jpg'));
      await fs.writeFile(path.join(directory, 'photo.webp'), await sharp(tinyWebp).png().toBuffer());
      await assert.rejects(generateCollections({ root }), /photo.webp \[image\].*content must be WebP/);
      await fs.writeFile(path.join(directory, 'photo.webp'), tinyWebp.subarray(0, tinyWebp.length - 10));
      await assert.rejects(generateCollections({ root }), /photo.webp \[image\].*cannot decode/);
    });
    await test('invalid draft photos fail rather than being silently swallowed', async root => {
      const directory = await collection(root, 'draft', { ...baseMetadata(), published: false });
      await fs.writeFile(path.join(directory, 'photo.webp'), 'not an image');
      await assert.rejects(generateCollections({ root }), /photo.webp \[image\]/);
    });
    await test('junction/symlink directories and symlinked root rejected before reading', async root => {
      const directory = await collection(root);
      const outside = path.join(WORKSPACE, 'outside');
      await fs.mkdir(outside);
      await fs.symlink(outside, path.join(directory, 'linked'), process.platform === 'win32' ? 'junction' : 'dir');
      await assert.rejects(generateCollections({ root }), /linked \[path\].*symbolic links/);
      const linkedRoot = path.join(WORKSPACE, 'linked-root');
      await fs.symlink(root, linkedRoot, process.platform === 'win32' ? 'junction' : 'dir');
      await assert.rejects(generateCollections({ root: linkedRoot }), /linked-root \[path\].*symbolic links/);
    });
    await test('checked-in generated data matches real source folders', async () => {
      const actual = JSON.parse(await fs.readFile(path.join(PROJECT, 'src', 'data', 'everydayPhotography.generated.json'), 'utf8'));
      assert.deepEqual(actual, await generateCollections(), 'Run npm run generate-everyday-collections after editing source folders');
    });
    console.log(`Everyday collections: ${count} checks passed.`);
  } finally {
    await fs.rm(WORKSPACE, { recursive: true, force: true });
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
