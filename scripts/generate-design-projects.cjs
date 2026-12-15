const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const { validateMetadata, validateNames, compareNames, RESERVED_SLUGS } = require('./generate-everyday-collections.cjs');

const PROJECT = path.resolve(__dirname, '..');
const ROOT = path.join(PROJECT, 'public', 'images', 'design', 'projects');
const LEGACY = path.join(PROJECT, 'public', 'images', 'uxuidesign');
const OUTPUT = path.join(PROJECT, 'src', 'data', 'designProjects.generated.json');
const CATEGORIES = ['branding', 'content', 'ux'];

function fail(file, message) { throw new Error(`${file}: ${message}`); }

function validateCaseStudy(value, file) {
  if (value === undefined || value === null) return null;
  const object = (item, field) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) fail(file, `[${field}]: expected an object`);
  };
  object(value, 'caseStudy');
  for (const key of Object.keys(value)) {
    if (!['problem', 'role', 'approach', 'outcome'].includes(key)) fail(file, `[caseStudy.${key}]: unknown field`);
  }
  const result = {};
  for (const key of ['problem', 'role', 'approach', 'outcome']) {
    const text = value[key];
    if (text === undefined || text === null) continue;
    object(text, `caseStudy.${key}`);
    for (const locale of Object.keys(text)) {
      if (!['en', 'es'].includes(locale)) fail(file, `[caseStudy.${key}.${locale}]: unknown field`);
    }
    for (const locale of ['en', 'es']) {
      if (typeof text[locale] !== 'string' || !text[locale].trim()) {
        fail(file, `[caseStudy.${key}.${locale}]: expected non-empty text in both languages`);
      }
    }
    result[key] = { en: text.en.trim(), es: text.es.trim() };
  }
  return Object.keys(result).length ? result : null;
}

function validateProjectMetadata(meta, file) {
  if (!meta || typeof meta !== 'object' || Array.isArray(meta)) return validateMetadata(meta, file);
  // Keep the shared photo/metadata rules without widening the everyday collection schema.
  const { caseStudy, ...base } = meta;
  return { ...validateMetadata(base, file), caseStudy: validateCaseStudy(caseStudy, file) };
}

async function stat(file) {
  const result = await fs.lstat(file);
  if (result.isSymbolicLink()) fail(file, 'symbolic links/junctions are not allowed');
  return result;
}

async function safeRoot(root) {
  let current = path.parse(root).root;
  for (const segment of root.slice(current.length).split(path.sep).filter(Boolean)) {
    current = path.join(current, segment);
    if (!(await stat(current)).isDirectory()) fail(current, 'expected a directory');
  }
}

async function entries(directory) {
  const names = (await fs.readdir(directory)).sort(compareNames);
  validateNames(names, directory);
  return Promise.all(names.map(async name => ({ name, info: await stat(path.join(directory, name)) })));
}

async function photos(directory, prefix = '') {
  const result = [];
  for (const { name, info } of await entries(directory)) {
    const relative = prefix ? `${prefix}/${name}` : name;
    if (!prefix && name === 'project.json' && info.isFile()) continue;
    if (/[:?#\\\u0000-\u001f]/u.test(name)) fail(directory, `invalid photo path: ${relative}`);
    if (info.isDirectory()) result.push(...await photos(path.join(directory, name), relative));
    else if (info.isFile() && /\.webp$/i.test(name)) result.push(relative);
    else fail(path.join(directory, name), 'only still WebP images and project.json are allowed');
  }
  return result.sort(compareNames);
}

async function image(file, src, alt, caption = null) {
  try {
    const decoder = sharp(await fs.readFile(file), { failOn: 'warning' });
    const meta = await decoder.metadata();
    if (meta.format !== 'webp' || (meta.pages || 1) !== 1) fail(file, 'expected a still WebP image');
    const { info } = await decoder.autoOrient().raw().toBuffer({ resolveWithObject: true });
    return { src, alt, width: info.width, height: info.height, caption };
  } catch (error) {
    fail(file, `cannot decode image: ${error.message}`);
  }
}

async function legacyProjects(root) {
  if (!root) return [];
  root = path.resolve(root);
  await safeRoot(root);
  const projects = [];
  for (const { name: id, info } of await entries(root)) {
    if (!info.isDirectory()) continue;
    const directory = path.join(root, id);
    const files = await entries(directory);
    const images = [];
    for (const { name, info: fileInfo } of files) {
      if (!fileInfo.isFile() || !/^img\d+\.webp$/.test(name)) continue;
      images.push(await image(path.join(directory, name), `/images/uxuidesign/${encodeURIComponent(id)}/${name}`,
        { en: `${id}: product screen ${images.length + 1}`, es: `${id}: pantalla de producto ${images.length + 1}` }));
    }
    if (!images.length) continue;
    const thumbnail = files.find(file => file.name === 'thumbnail.webp' && file.info.isFile());
    const cover = thumbnail
      ? await image(path.join(directory, thumbnail.name), `/images/uxuidesign/${encodeURIComponent(id)}/thumbnail.webp`,
        { en: `${id}: project preview`, es: `${id}: vista previa del proyecto` })
      : images[0];
    projects.push({ id, cover, photos: images });
  }
  return projects;
}

async function generateProjects({ root = ROOT, legacyRoot = LEGACY } = {}) {
  root = path.resolve(root);
  await safeRoot(root);
  const projects = [];
  const legacy = await legacyProjects(legacyRoot);
  for (const { name: category, info } of await entries(root)) {
    if (!CATEGORIES.includes(category) || !info.isDirectory()) fail(path.join(root, category), 'expected branding, content or ux folder');
    for (const { name: slug, info: folder } of await entries(path.join(root, category))) {
      const directory = path.join(root, category, slug);
      if (!folder.isDirectory() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || RESERVED_SLUGS.has(slug)) {
        fail(directory, 'invalid or reserved project slug');
      }
      if (category === 'ux' && legacy.some(item => item.id.toLowerCase() === slug)) fail(directory, 'slug belongs to an existing UX/UI project');
      const file = path.join(directory, 'project.json');
      if (!(await stat(file)).isFile()) fail(file, 'expected a regular JSON file');
      let meta;
      try { meta = JSON.parse(await fs.readFile(file, 'utf8')); }
      catch (error) { fail(file, `invalid JSON: ${error.message}`); }
      const { title, description, location, date, photoMetadata, caseStudy } = validateProjectMetadata(meta, file);
      const filenames = await photos(directory);
      if (meta.published && !filenames.length) fail(file, 'published projects need at least one WebP photo; keep published:false while drafting');
      if (meta.cover !== undefined && !filenames.includes(meta.cover)) fail(file, `cover does not exist (case-sensitive): ${meta.cover}`);
      for (const filename of Object.keys(photoMetadata)) {
        if (!filenames.includes(filename)) fail(file, `photos.${filename} does not exist (case-sensitive)`);
      }
      const images = [];
      for (const [index, filename] of filenames.entries()) {
        images.push(await image(path.join(directory, ...filename.split('/')),
          `/images/design/projects/${category}/${slug}/${filename.split('/').map(encodeURIComponent).join('/')}`,
          photoMetadata[filename]?.alt || { en: `${title.en}: image ${index + 1}`, es: `${title.es}: imagen ${index + 1}` },
          photoMetadata[filename]?.caption || null));
      }
      if (meta.published) projects.push({
        category, slug, title, description, location, date, order: meta.order,
        cover: images[meta.cover === undefined ? 0 : filenames.indexOf(meta.cover)], photos: images,
        ...(caseStudy ? { caseStudy } : {}),
      });
    }
  }
  projects.sort((a, b) => a.order - b.order || compareNames(a.slug, b.slug) || compareNames(a.category, b.category));
  return { projects, legacy };
}

async function main(args = process.argv.slice(2)) {
  if (args.some(arg => !['--dry-run', '--help'].includes(arg))) throw new Error('Supported options: --dry-run, --help');
  if (args.includes('--help')) {
    console.log('Usage: node scripts/generate-design-projects.cjs [--dry-run]\n--dry-run validates and previews without writing. Without --dry-run, updates the generated catalog.');
    return;
  }
  const data = await generateProjects();
  const output = `${JSON.stringify(data, null, 2)}\n`;
  const current = await fs.readFile(OUTPUT, 'utf8').catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return null;
  });
  const changed = current !== output;
  const preview = args.includes('--dry-run');
  if (!preview && changed) await fs.writeFile(OUTPUT, output);
  console.log(`Design${preview ? ' preview (no writes)' : ''}: ${data.projects.length} published project(s), ${data.legacy.length} existing UX/UI project(s). Catalog ${changed ? (preview ? 'would change' : 'updated') : 'unchanged'}.`);
}

if (require.main === module) {
  main().catch(error => { console.error(`Design projects: ${error.message}`); process.exitCode = 1; });
}

module.exports = { generateProjects, validateCaseStudy, main };
