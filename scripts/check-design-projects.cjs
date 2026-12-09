const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const ts = require('typescript');
const { generateProjects } = require('./generate-design-projects.cjs');

const ROOT = path.resolve(__dirname, '..');
const WORKSPACE = path.join(__dirname, `.design-fixtures-${process.pid}`);
const text = { en: 'Project', es: 'Proyecto' };
const metadata = () => ({ published: true, title: text, description: text, order: 10 });
let webp;
let count = 0;
const generate = root => generateProjects({ root, legacyRoot: null });
async function writeProject(root, category = 'content', slug = 'project', meta = metadata(), files = ['photo.webp']) {
  const directory = path.join(root, category, slug);
  await fs.mkdir(directory, { recursive: true });
  await fs.writeFile(path.join(directory, 'project.json'), JSON.stringify(meta));
  for (const filename of files) {
    const file = path.join(directory, ...filename.split('/'));
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, webp);
  }
  return directory;
}
async function test(name, run) {
  const root = path.join(WORKSPACE, `case-${++count}`);
  await fs.mkdir(root, { recursive: true });
  await run(root);
  console.log(`  PASS ${name}`);
}
async function loadDataHelpers() {
  const modules = {};
  for (const file of ['designServices', 'uxuiProjects', 'designProjects']) {
    const source = await fs.readFile(path.join(ROOT, 'src', 'data', `${file}.ts`), 'utf8');
    const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } }).outputText;
    const module = { exports: {} };
    const dependencies = {
      './designServices': modules.designServices,
      './uxuiProjects': modules.uxuiProjects,
      './designProjects.generated.json': JSON.parse(await fs.readFile(path.join(ROOT, 'src', 'data', 'designProjects.generated.json'), 'utf8')),
    };
    new Function('require', 'module', 'exports', compiled)(name => {
      if (!(name in dependencies)) throw new Error(`Unexpected test dependency ${name}`);
      return dependencies[name];
    }, module, module.exports);
    modules[file] = module.exports;
  }
  return modules.designProjects;
}
async function main() {
  await fs.mkdir(WORKSPACE);
  try {
    webp = await sharp({ create: { width: 3, height: 2, channels: 3, background: '#a78ede' } }).webp().toBuffer();
    await test('empty catalogs and drafts emit no placeholder work', async root => {
      assert.deepEqual(await generate(root), { projects: [], legacy: [] });
      await writeProject(root, 'content', 'draft', { ...metadata(), published: false }, []);
      assert.deepEqual(await generate(root), { projects: [], legacy: [] });
    });
    await test('published projects retain category, dimensions and localized photo metadata', async root => {
      await writeProject(root, 'branding', 'identity', {
        ...metadata(), cover: 'detail.webp', date: '2024-02-29', location: text,
        photos: { 'detail.webp': { alt: text, caption: text } },
      }, ['photo.webp', 'detail.webp']);
      const [project] = (await generate(root)).projects;
      assert.equal(project.category, 'branding');
      assert.equal(project.slug, 'identity');
      assert.deepEqual(project.cover, { src: '/images/design/projects/branding/identity/detail.webp', width: 3, height: 2, alt: text, caption: text });
      assert.equal(project.photos.length, 2);
      assert.equal(project.date, '2024-02-29');
    });
    await test('discovery, natural order, encoded paths and deterministic output', async root => {
      await writeProject(root, 'content', 'project', metadata(), ['img10.webp', 'img2.webp', 'sub folder/niña.webp']);
      const data = await generate(root);
      assert.deepEqual(data.projects[0].photos.map(photo => photo.src.split('/').pop()), ['img2.webp', 'img10.webp', 'ni%C3%B1a.webp']);
      assert.match(data.projects[0].photos[2].src, /sub%20folder/);
      assert.deepEqual(await generate(root), data);
      await writeProject(root, 'ux', 'digital', { ...metadata(), order: -1 });
      assert.equal((await generate(root)).projects[0].slug, 'digital');
    });
    await test('add, rename and remove without a manual photo list', async root => {
      const directory = await writeProject(root);
      await fs.writeFile(path.join(directory, 'new.webp'), webp);
      assert.equal((await generate(root)).projects[0].photos.length, 2);
      await fs.rename(path.join(directory, 'new.webp'), path.join(directory, 'renamed.webp'));
      await fs.rm(path.join(directory, 'photo.webp'));
      assert.match((await generate(root)).projects[0].photos[0].src, /renamed.webp$/);
      await fs.rename(directory, path.join(root, 'content', 'renamed'));
      assert.equal((await generate(root)).projects[0].slug, 'renamed');
      await fs.rm(path.join(root, 'content', 'renamed'), { recursive: true });
      assert.deepEqual((await generate(root)).projects, []);
    });
    for (const [field, value, match] of [
      ['published', undefined, /\[published\]/], ['published', 'false', /\[published\]/],
      ['title', { en: 'Only English' }, /\[title.es\]/], ['description', { en: '', es: 'Texto' }, /\[description.en\]/],
      ['order', 1.2, /\[order\]/], ['order', undefined, /\[order\]/],
      ['date', '2025-02-29', /\[date\]/], ['location', 'Colombia', /\[location\]/],
      ['cover', '../escape.webp', /\[cover\]/], ['cover', '/photo.webp', /\[cover\]/],
      ['cover', 'https://example.org/photo.webp', /\[cover\]/], ['cover', 'missing.webp', /cover does not exist/],
      ['cover', 'PHOTO.webp', /cover does not exist/],
      ['photos', { 'missing.webp': { alt: text } }, /does not exist/],
      ['photos', { 'photo.webp': { alt: { es: 'Solo español' } } }, /alt.en/],
      ['photos', { 'photo.webp': { alt: text, caption: { en: 'Only English' } } }, /caption.es/],
      ['photos', { 'photo.webp': { alt: text }, 'PHOTO.webp': { alt: text } }, /colliding key/],
      ['unknown', 'typo', /unknown field/],
    ]) {
      await test(`invalid metadata: ${field} ${JSON.stringify(value)}`, async root => {
        await writeProject(root, 'content', 'project', { ...metadata(), [field]: value });
        await assert.rejects(generate(root), match);
      });
    }
    await test('no published empty projects; invalid drafts also fail', async root => {
      await writeProject(root, 'content', 'empty', metadata(), []);
      await assert.rejects(generate(root), /at least one/);
      await fs.rm(path.join(root, 'content', 'empty'), { recursive: true });
      const directory = await writeProject(root, 'content', 'draft', { ...metadata(), published: false });
      await fs.writeFile(path.join(directory, 'photo.webp'), 'corrupt');
      await assert.rejects(generate(root), /cannot decode/);
    });
    for (const slug of ['__empty', 'gallery', 'all', 'index', 'Bad', 'bad--slug', 'with space']) {
      await test(`reject reserved/invalid slug ${slug}`, async root => {
        await writeProject(root, 'content', slug);
        await assert.rejects(generate(root), /invalid or reserved/);
      });
    }
    await test('unknown category rejected', async root => {
      await writeProject(root, 'typo');
      await assert.rejects(generate(root), /expected branding, content or ux/);
    });
    await test('invalid and missing metadata fail with file paths', async root => {
      const directory = await writeProject(root);
      await fs.writeFile(path.join(directory, 'project.json'), '{oops');
      await assert.rejects(generate(root), /project.json: invalid JSON/);
      await fs.rm(path.join(directory, 'project.json'));
      await assert.rejects(generate(root), /project.json/);
    });
    await test('unsupported and disguised image files fail', async root => {
      const directory = await writeProject(root);
      await fs.writeFile(path.join(directory, 'photo.webp'), await sharp(webp).png().toBuffer());
      await assert.rejects(generate(root), /expected a still WebP/);
      await fs.writeFile(path.join(directory, 'photo.webp'), webp);
      await fs.writeFile(path.join(directory, 'original.jpg'), webp);
      await assert.rejects(generate(root), /only still WebP/);
    });
    await test('symbolic directories and linked roots rejected', async root => {
      const directory = await writeProject(root);
      const outside = path.join(WORKSPACE, 'outside');
      await fs.mkdir(outside);
      await fs.symlink(outside, path.join(directory, 'linked'), process.platform === 'win32' ? 'junction' : 'dir');
      await assert.rejects(generate(root), /symbolic links/);
      const link = path.join(WORKSPACE, 'root-link');
      await fs.symlink(root, link, process.platform === 'win32' ? 'junction' : 'dir');
      await assert.rejects(generate(link), /symbolic links/);
    });
    await test('legacy UX projects retain actual photos; their slugs cannot be shadowed', async root => {
      const legacyRoot = path.join(WORKSPACE, 'legacy');
      await fs.mkdir(path.join(legacyRoot, 'ActualProject'), { recursive: true });
      await fs.writeFile(path.join(legacyRoot, 'ActualProject', 'img1.webp'), webp);
      await fs.writeFile(path.join(legacyRoot, 'ActualProject', 'thumbnail.webp'), webp);
      const data = await generateProjects({ root, legacyRoot });
      assert.equal(data.legacy[0].id, 'ActualProject');
      assert.equal(data.legacy[0].photos[0].width, 3);
      await writeProject(root, 'ux', 'actualproject');
      await assert.rejects(generateProjects({ root, legacyRoot }), /existing UX\/UI project/);
    });
    await test('checked-in catalog matches source folders and existing UX/UI work', async () => {
      const actual = JSON.parse(await fs.readFile(path.join(ROOT, 'src', 'data', 'designProjects.generated.json'), 'utf8'));
      assert.deepEqual(actual, await generateProjects(), 'Run node scripts/generate-design-projects.cjs');
      assert.equal(actual.legacy.find(project => project.id === 'Alfred').photos.length, 7);
      assert.equal(actual.legacy.find(project => project.id === 'Cleverlynk').photos.length, 2);
    });
    await test('route helpers preserve real work and provide empty-export sentinels', async () => {
      const data = await loadDataHelpers();
      for (const category of ['branding', 'content', 'ux']) {
        const projects = data.projectsForCategory(category);
        assert.deepEqual(data.designStaticParams(category), projects.length
          ? projects.map(project => ({ slug: project.slug }))
          : [{ slug: data.EMPTY_DESIGN_SLUG }]);
        for (const project of projects) {
          assert.equal(data.findDesignProject(category, project.slug), project);
          assert.equal(data.designProjectPath(project), `${data.designGalleryPath(category)}${project.slug}/`);
        }
      }
      assert.equal(data.findDesignProject('content', 'your-content-project'), undefined);
      assert.equal(data.designProjectPath(data.findDesignProject('ux', 'alfred')), '/creative-services/ux-ui-design/projects/alfred/');
      assert.equal(data.findDesignProject('ux', 'alfred').photos.length, 7);
    });
    console.log(`Design projects: ${count} checks passed.`);
  } finally {
    await fs.rm(WORKSPACE, { recursive: true, force: true });
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
