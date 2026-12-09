const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

const PROJECT = path.resolve(__dirname, '..');
const COLLECTIONS_ROOT = path.join(PROJECT, 'public', 'images', 'everyday', 'collections');
const OUTPUT = path.join(PROJECT, 'src', 'data', 'everydayPhotography.generated.json');
const RESERVED_SLUGS = new Set(['__empty', 'gallery', 'all', 'index']);
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
const compareNames = (a, b) => collator.compare(a, b) || (a < b ? -1 : a > b ? 1 : 0);
const collisionKey = name => name.normalize('NFKC').toLowerCase();

function fail(file, field, message) {
  throw new Error(`${file} [${field}]: ${message}`);
}

function object(value, file, field) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    fail(file, field, 'expected a JSON object');
  }
}

function knownFields(value, allowed, file, field) {
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) fail(file, `${field}.${key}`, 'unknown field; check the metadata spelling');
  }
}

function text(value, file, field) {
  object(value, file, field);
  knownFields(value, ['en', 'es'], file, field);
  for (const locale of ['en', 'es']) {
    if (typeof value[locale] !== 'string' || !value[locale].trim()) {
      fail(file, `${field}.${locale}`, 'expected non-empty text');
    }
  }
  return { en: value.en.trim(), es: value.es.trim() };
}

function localPhoto(value, file, field) {
  if (typeof value !== 'string' || !value || value.includes('\\') ||
      /[:?#\u0000-\u001f]/u.test(value) ||
      value.split('/').some(part => !part || part === '.' || part === '..')) {
    fail(file, field, 'expected a local relative WebP filename (use / for nested folders; no URLs or traversal)');
  }
  if (path.posix.extname(value).toLowerCase() !== '.webp') {
    fail(file, field, 'only .webp photos are supported');
  }
  return value;
}

async function safeStat(file) {
  const stat = await fs.lstat(file);
  if (stat.isSymbolicLink()) fail(file, 'path', 'symbolic links/junctions are not allowed');
  return stat;
}

async function safeRoot(root) {
  // Inspect ancestors before reading any directory, including a symlinked public/ root.
  const parsed = path.parse(root);
  let current = parsed.root;
  for (const segment of root.slice(parsed.root.length).split(path.sep).filter(Boolean)) {
    current = path.join(current, segment);
    if (!(await safeStat(current)).isDirectory()) fail(current, 'path', 'expected a directory');
  }
}

function validateNames(names, directory) {
  const seen = new Set();
  for (const name of names) {
    const key = collisionKey(name);
    if (seen.has(key)) fail(directory, 'path', `case/Unicode-colliding name: ${name}`);
    seen.add(key);
  }
}

async function entries(directory) {
  const names = (await fs.readdir(directory)).sort(compareNames);
  validateNames(names, directory);
  const result = [];
  for (const name of names) result.push({ name, stat: await safeStat(path.join(directory, name)) });
  return result;
}

async function discoverPhotos(directory, prefix = '') {
  const photos = [];
  for (const { name, stat } of await entries(directory)) {
    const relative = prefix ? `${prefix}/${name}` : name;
    if (stat.isDirectory()) {
      photos.push(...await discoverPhotos(path.join(directory, name), relative));
    } else if (stat.isFile()) {
      if (!prefix && name === 'collection.json') continue;
      localPhoto(relative, path.join(directory, name), 'photo');
      photos.push(relative);
    } else {
      fail(path.join(directory, name), 'path', 'only regular files and directories are allowed');
    }
  }
  return photos.sort(compareNames);
}

function validateMetadata(meta, file) {
  object(meta, file, 'collection');
  knownFields(meta, ['published', 'title', 'description', 'order', 'cover', 'location', 'date', 'photos'], file, 'collection');
  if (typeof meta.published !== 'boolean') fail(file, 'published', 'required explicit boolean: true or false');
  const title = text(meta.title, file, 'title');
  const description = text(meta.description, file, 'description');
  if (!Number.isSafeInteger(meta.order)) fail(file, 'order', 'required safe integer');
  const location = meta.location === undefined ? null : text(meta.location, file, 'location');
  let date = null;
  if (meta.date !== undefined) {
    if (typeof meta.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(meta.date) ||
        meta.date.startsWith('0000-') || Number.isNaN(Date.parse(meta.date)) ||
        new Date(meta.date).toISOString().slice(0, 10) !== meta.date) {
      fail(file, 'date', 'expected a real calendar date in YYYY-MM-DD format (year 0001–9999)');
    }
    date = meta.date;
  }
  if (meta.cover !== undefined) localPhoto(meta.cover, file, 'cover');
  const photoMetadata = {};
  if (meta.photos !== undefined) {
    object(meta.photos, file, 'photos');
    const seen = new Set();
    for (const [filename, details] of Object.entries(meta.photos)) {
      localPhoto(filename, file, `photos.${filename}`);
      const key = collisionKey(filename);
      if (seen.has(key)) fail(file, 'photos', `case/Unicode-colliding key: ${filename}`);
      seen.add(key);
      object(details, file, `photos.${filename}`);
      knownFields(details, ['alt', 'caption'], file, `photos.${filename}`);
      photoMetadata[filename] = {
        alt: text(details.alt, file, `photos.${filename}.alt`),
        caption: details.caption === undefined ? null : text(details.caption, file, `photos.${filename}.caption`),
      };
    }
  }
  return { title, description, location, date, photoMetadata };
}

async function readPhoto(file) {
  try {
    const buffer = await fs.readFile(file);
    const image = sharp(buffer, { failOn: 'warning' });
    const metadata = await image.metadata();
    if (metadata.format !== 'webp') fail(file, 'image', 'file content must be WebP, not just its extension');
    if ((metadata.pages || 1) !== 1) fail(file, 'image', 'animated WebP is not supported; use a still photograph');
    const { info } = await image.autoOrient().raw().toBuffer({ resolveWithObject: true });
    if (!Number.isSafeInteger(info.width) || info.width < 1 ||
        !Number.isSafeInteger(info.height) || info.height < 1) {
      fail(file, 'image', 'invalid image dimensions');
    }
    return { width: info.width, height: info.height };
  } catch (error) {
    fail(file, 'image', `cannot decode valid WebP: ${error.message}`);
  }
}

async function generateCollections({ root = COLLECTIONS_ROOT } = {}) {
  root = path.resolve(root);
  await safeRoot(root);
  const collections = [];
  for (const { name: slug, stat } of await entries(root)) {
    const directory = path.join(root, slug);
    if (!stat.isDirectory()) fail(directory, 'collection', 'expected a collection folder containing collection.json');
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || RESERVED_SLUGS.has(slug)) {
      fail(directory, 'slug', 'use lowercase ASCII letters/numbers separated by hyphens; __empty, gallery, all, index are reserved');
    }
    const file = path.join(directory, 'collection.json');
    let meta;
    try {
      if (!(await safeStat(file)).isFile()) fail(file, 'collection', 'expected a regular JSON file');
      meta = JSON.parse(await fs.readFile(file, 'utf8'));
    } catch (error) {
      fail(file, 'collection', `cannot read metadata: ${error.message}`);
    }
    const { title, description, location, date, photoMetadata } = validateMetadata(meta, file);
    const filenames = await discoverPhotos(directory);
    if (meta.published && !filenames.length) fail(file, 'published', 'published collections need at least one .webp photo; keep published:false while drafting');
    if (meta.cover !== undefined && !filenames.includes(meta.cover)) fail(file, 'cover', `photo does not exist (case-sensitive): ${meta.cover}`);
    for (const filename of Object.keys(photoMetadata)) {
      if (!filenames.includes(filename)) fail(file, `photos.${filename}`, 'photo does not exist (case-sensitive); update metadata after renaming/removing files');
    }
    const photos = [];
    for (const [index, filename] of filenames.entries()) {
      const dimensions = await readPhoto(path.join(directory, ...filename.split('/')));
      photos.push({
        src: `/images/everyday/collections/${slug}/${filename.split('/').map(encodeURIComponent).join('/')}`,
        alt: photoMetadata[filename]?.alt || { en: `${title.en}: photo ${index + 1}`, es: `${title.es}: foto ${index + 1}` },
        ...dimensions,
        caption: photoMetadata[filename]?.caption || null,
      });
    }
    if (meta.published) {
      collections.push({
        slug, title, description, location, date, order: meta.order,
        cover: photos[meta.cover === undefined ? 0 : filenames.indexOf(meta.cover)],
        photos,
      });
    }
  }
  collections.sort((a, b) => a.order - b.order || compareNames(a.slug, b.slug));
  return { collections };
}

async function main() {
  const data = await generateCollections();
  await fs.writeFile(OUTPUT, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`Generated ${data.collections.length} published everyday collection(s): ${path.relative(PROJECT, OUTPUT)}`);
}

if (require.main === module) {
  main().catch(error => {
    console.error(`Everyday collections: ${error.message}`);
    process.exitCode = 1;
  });
}

module.exports = { generateCollections, validateMetadata, validateNames, compareNames, RESERVED_SLUGS };
