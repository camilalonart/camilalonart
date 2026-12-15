const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { generateProjects, validateCaseStudy, main: generatorMain } = require('./generate-design-projects.cjs');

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
async function loadTypeScript(relative, dependencies = {}) {
  const source = await fs.readFile(path.join(ROOT, ...relative.split('/')), 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const module = { exports: {} };
  new Function('require', 'module', 'exports', compiled)(name => {
    if (name in dependencies) return dependencies[name];
    if (['react/jsx-runtime', 'styled-components'].includes(name)) return require(name);
    throw new Error(`Unexpected test dependency ${name}`);
  }, module, module.exports);
  return module.exports;
}
async function loadDataHelpers(legacyCaseStudy) {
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
    if (file === 'uxuiProjects') {
      for (const project of modules[file].uxuiProjects) validateCaseStudy(project.caseStudy, `uxuiProjects.ts:${project.id}`);
      if (legacyCaseStudy !== undefined) modules[file].uxuiProjects[0].caseStudy = legacyCaseStudy;
    }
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
      assert.equal(Object.hasOwn(project, 'caseStudy'), false);
    });
    await test('optional empty case studies preserve identical generated defaults', async root => {
      const directory = await writeProject(root);
      const baseline = await generate(root);
      for (const caseStudy of [null, {}, { problem: null, role: null, approach: null, outcome: null }]) {
        await fs.writeFile(path.join(directory, 'project.json'), JSON.stringify({ ...metadata(), caseStudy }));
        assert.deepEqual(await generate(root), baseline);
      }
    });
    await test('bilingual case studies round-trip without synthesized sections', async root => {
      const caseStudy = { problem: text, role: text, approach: text, outcome: text };
      const directory = await writeProject(root, 'branding', 'identity', { ...metadata(), caseStudy });
      assert.deepEqual((await generate(root)).projects[0].caseStudy, caseStudy);
      await fs.writeFile(path.join(directory, 'project.json'), JSON.stringify({
        ...metadata(), caseStudy: { role: { en: ' Role ', es: ' Rol ' }, outcome: null },
      }));
      assert.deepEqual((await generate(root)).projects[0].caseStudy, { role: { en: 'Role', es: 'Rol' } });
      await fs.writeFile(path.join(directory, 'project.json'), JSON.stringify({ ...metadata(), published: false, caseStudy }));
      assert.deepEqual((await generate(root)).projects, []);
      await fs.writeFile(path.join(directory, 'project.json'), JSON.stringify({
        ...metadata(), published: false, caseStudy: { role: { en: 'Only English' } },
      }));
      await assert.rejects(generate(root), /\[caseStudy.role.es\]/);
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
      ['caseStudy', 'text', /\[caseStudy\]/],
      ['caseStudy', [], /\[caseStudy\]/],
      ['caseStudy', { problem: 'text' }, /\[caseStudy.problem\]/],
      ['caseStudy', { problem: { en: 'Only English' } }, /\[caseStudy.problem.es\]/],
      ['caseStudy', { role: { es: 'Solo español' } }, /\[caseStudy.role.en\]/],
      ['caseStudy', { approach: { en: ' ', es: 'Texto' } }, /\[caseStudy.approach.en\]/],
      ['caseStudy', { outcome: { en: 12, es: 'Texto' } }, /\[caseStudy.outcome.en\]/],
      ['caseStudy', { results: text }, /\[caseStudy.results\].*unknown field/],
      ['caseStudy', { role: { ...text, fr: 'Texte' } }, /\[caseStudy.role.fr\].*unknown field/],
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
    await test('preview validates without changing catalog or source metadata', async () => {
      const catalog = path.join(ROOT, 'src', 'data', 'designProjects.generated.json');
      const legacy = path.join(ROOT, 'src', 'data', 'uxuiProjects.ts');
      const before = await Promise.all([catalog, legacy].map(async file => ({
        content: await fs.readFile(file, 'utf8'), modified: (await fs.stat(file)).mtimeMs,
      })));
      await generatorMain(['--dry-run']);
      const after = await Promise.all([catalog, legacy].map(async file => ({
        content: await fs.readFile(file, 'utf8'), modified: (await fs.stat(file)).mtimeMs,
      })));
      assert.deepEqual(after, before);
      await assert.rejects(generatorMain(['--unknown']), /Supported options/);
    });
    await test('legacy case study passthrough preserves IDs, URLs, order and photos', async () => {
      const baseline = (await loadDataHelpers()).designProjects;
      const caseStudy = { role: text };
      const withStudy = (await loadDataHelpers(caseStudy)).designProjects;
      assert.deepEqual(withStudy[0].caseStudy, caseStudy);
      assert.deepEqual(withStudy.map(({ caseStudy: ignored, ...project }) => project),
        baseline.map(({ caseStudy: ignored, ...project }) => project));
      const withoutStudy = (await loadDataHelpers(null)).designProjects;
      assert.equal(Object.hasOwn(withoutStudy[0], 'caseStudy'), false);
    });
    await test('case study renderer hides empty sections and renders bilingual plain text', async () => {
      const schema = await loadTypeScript('src/data/designCaseStudy.ts');
      const { default: CaseStudy } = await loadTypeScript('src/components/design/DesignCaseStudy.tsx', {
        '@/data/designCaseStudy': schema,
      });
      for (const locale of ['en', 'es']) {
        for (const caseStudy of [undefined, null, {}, { problem: null }, { role: { en: ' ', es: '' } }]) {
          assert.equal(renderToStaticMarkup(React.createElement(CaseStudy, { caseStudy, locale })), '');
        }
        const caseStudy = { role: { en: 'My <contribution>\nSecond line', es: 'Mi <contribución>\nSegunda línea' } };
        const html = renderToStaticMarkup(React.createElement(CaseStudy, { caseStudy, locale }));
        assert.match(html, /data-case-study-section="role"/);
        assert.ok(html.includes(locale === 'es' ? 'Mi rol' : 'My role'));
        assert.ok(html.includes(locale === 'es' ? 'Mi &lt;contribución&gt;' : 'My &lt;contribution&gt;'));
        assert.doesNotMatch(html, /data-case-study-section="(problem|approach|outcome)"/);
        const full = renderToStaticMarkup(React.createElement(CaseStudy, {
          locale, caseStudy: Object.fromEntries(schema.designCaseStudySections.map(({ key }) => [key, text])),
        }));
        for (const { key, label } of schema.designCaseStudySections) {
          assert.ok(full.includes(label[locale]));
          assert.ok(full.includes(`data-case-study-section="${key}"`));
        }
      }
    });
    await test('detail route wires optional case studies without changing empty markup', async () => {
      const schema = await loadTypeScript('src/data/designCaseStudy.ts');
      const caseStudyComponent = await loadTypeScript('src/components/design/DesignCaseStudy.tsx', {
        '@/data/designCaseStudy': schema,
      });
      const data = await loadDataHelpers();
      const services = await loadTypeScript('src/data/designServices.ts');
      for (const locale of ['en', 'es']) {
        const { DesignProjectDetail } = await loadTypeScript('src/components/design/DesignProjects.tsx', {
          '@/i18n/LocalizedLink': ({ children, href }) => React.createElement('a', { href }, children),
          '@/components/SecureImage': () => null,
          '@/i18n/TranslationContext': { useTranslation: () => ({ locale }) },
          '@/data/designServices': services,
          '@/data/designProjects': data,
          './DesignNav': () => null,
          './DesignCaseStudy': caseStudyComponent,
          '@/components/GallerySorting': { SortableGallery: ({ children, items }) => children(items) },
          '@/utils/gallerySorting': { galleryFilename: src => src.split('/').pop() },
        });
        const { caseStudy: ignored, ...project } = data.findDesignProject('ux', 'alfred');
        const render = value => renderToStaticMarkup(React.createElement(DesignProjectDetail, { project: value }));
        const baseline = render(project);
        for (const caseStudy of [null, {}, { outcome: null }]) {
          assert.equal(render({ ...project, caseStudy }), baseline);
        }
        const populated = render({ ...project, caseStudy: { role: text } });
        assert.ok(populated.includes(text[locale]));
        assert.match(populated, /data-case-study-section="role"/);
      }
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
