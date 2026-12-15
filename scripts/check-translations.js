const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const directory = path.join(root, 'src', 'i18n', 'locales');
const errors = [];

function flatten(value, prefix = '', result = new Map()) {
  for (const [key, item] of Object.entries(value)) {
    const name = prefix ? `${prefix}.${key}` : key;
    if (item !== null && typeof item === 'object') {
      flatten(item, name, result);
    } else if (typeof item === 'string') {
      result.set(name, item);
    } else {
      errors.push(`${name}: translations must be strings, arrays or nested objects`);
    }
  }
  return result;
}

const namespace = name => name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
const keys = new Set();
const englishFiles = fs.readdirSync(directory).filter(file => file === 'en.json' || file.endsWith('.en.json'));

for (const file of englishFiles) {
  const spanishFile = file === 'en.json' ? 'es.json' : file.replace(/\.en\.json$/, '.es.json');
  if (!fs.existsSync(path.join(directory, spanishFile))) {
    errors.push(`Missing ${spanishFile}`);
    continue;
  }
  const prefix = file === 'en.json' ? '' : namespace(file.replace(/\.en\.json$/, ''));
  const englishData = JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'));
  const spanishData = JSON.parse(fs.readFileSync(path.join(directory, spanishFile), 'utf8'));
  const english = flatten(englishData, prefix in englishData ? '' : prefix);
  const spanish = flatten(spanishData, prefix in spanishData ? '' : prefix);
  for (const key of new Set([...english.keys(), ...spanish.keys()])) {
    if (!english.has(key)) errors.push(`${file}: missing ${key}`);
    if (!spanish.has(key)) errors.push(`${spanishFile}: missing ${key}`);
    if (english.has(key) && spanish.has(key)) {
      if (Boolean(english.get(key).trim()) !== Boolean(spanish.get(key).trim())) {
        errors.push(`${key}: content exists in only one language`);
      }
      const placeholders = value => [...value.matchAll(/\{([a-zA-Z][\w]*)\}/g)].map(match => match[1]).sort().join(',');
      if (placeholders(english.get(key)) !== placeholders(spanish.get(key))) {
        errors.push(`${key}: English and Spanish interpolation parameters differ`);
      }
    }
    keys.add(key);
  }
}

function staticStrings(node, constants) {
  if (!node) return [];
  if (ts.isStringLiteralLike(node)) return [node.text];
  if (ts.isIdentifier(node)) return constants.get(node.text) || [];
  if (ts.isConditionalExpression(node)) {
    return [...staticStrings(node.whenTrue, constants), ...staticStrings(node.whenFalse, constants)];
  }
  if (ts.isTemplateExpression(node)) {
    let values = [node.head.text];
    for (const span of node.templateSpans) {
      const substitutions = staticStrings(span.expression, constants);
      if (!substitutions.length) return [];
      values = values.flatMap(prefix => substitutions.map(value => prefix + value + span.literal.text));
    }
    return values;
  }
  return [];
}

function inspect(directoryPath) {
  for (const entry of fs.readdirSync(directoryPath, { withFileTypes: true })) {
    const file = path.join(directoryPath, entry.name);
    if (entry.isDirectory()) {
      inspect(file);
    } else if (/\.tsx?$/.test(entry.name)) {
      const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
      const constants = new Map();
      const aliases = new Map();
      const collect = node => {
        if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer) {
          if (ts.isStringLiteralLike(node.initializer)) constants.set(node.name.text, [node.initializer.text]);
          const fn = node.initializer;
          if (ts.isArrowFunction(fn) && fn.parameters.length === 1 && ts.isIdentifier(fn.parameters[0].name)
            && ts.isCallExpression(fn.body) && ts.isIdentifier(fn.body.expression) && fn.body.expression.text === 't') {
            aliases.set(node.name.text, { parameter: fn.parameters[0].name.text, key: fn.body.arguments[0] });
          }
        }
        ts.forEachChild(node, collect);
      };
      collect(source);
      const visit = node => {
        if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)
          && (node.expression.text === 't' || aliases.has(node.expression.text))) {
          const key = node.arguments[0];
          const alias = aliases.get(node.expression.text);
          const references = alias
            ? staticStrings(alias.key, new Map([...constants, [alias.parameter, staticStrings(key, constants)]]))
            : staticStrings(key, constants);
          for (const reference of references) {
            if (!keys.has(reference)) {
              const line = source.getLineAndCharacterOfPosition(key.getStart()).line + 1;
              errors.push(`${path.relative(root, file)}:${line}: missing translation ${reference}`);
            }
          }
        }
        ts.forEachChild(node, visit);
      };
      visit(source);
    }
  }
}

function loadTypeScript(relative, dependencies = {}) {
  const compiled = ts.transpileModule(fs.readFileSync(path.join(root, relative), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const module = { exports: {} };
  new Function('require', 'module', 'exports', compiled)(name => {
    if (Object.hasOwn(dependencies, name)) return dependencies[name];
    if (['react/jsx-runtime', 'styled-components'].includes(name)) return require(name);
    throw new Error(`Unexpected translation-check dependency: ${name}`);
  }, module, module.exports);
  return module.exports;
}

function checkContentLocalization() {
  const { formatInquiryDate } = loadTypeScript('src/lib/inquiryEmail.ts');
  for (const locale of ['en', 'es']) {
    for (const value of ['', '20261-12-15', '999999-12-15', 'not-a-date']) {
      assert.equal(formatInquiryDate(value, locale), value, 'Invalid date display must preserve input, not crash');
      assert.equal(formatInquiryDate(value && `${value}T12:30`, locale, true), value && `${value}T12:30`);
    }
    assert.ok(formatInquiryDate('2026-12-15', locale).includes('2026'));
    assert.ok(formatInquiryDate('2026-12-15T12:30', locale, true).includes('12:30'));
  }
  assert.notEqual(formatInquiryDate('2026-12-15', 'es'), formatInquiryDate('2026-12-15', 'en'));
  const art = loadTypeScript('src/data/artPortfolio.ts');
  let paintings = 0;
  let statements = 0;
  for (const collection of [...art.default.collections, ...art.default.earlyFirstPaintings]) {
    if (collection.description || collection.descriptionEs) {
      const en = art.localizedDescription(collection, 'en');
      const es = art.localizedDescription(collection, 'es');
      assert.ok(en?.trim() && es?.trim(), `${collection.id}: collection description needs both languages`);
      assert.notEqual(en, es, `${collection.id}: untranslated collection description`);
    }
    for (const painting of collection.paintings) {
      paintings++;
      const en = art.localizedMaterials(painting.materials, 'en');
      const es = art.localizedMaterials(painting.materials, 'es');
      if (painting.materials && !['Digital', 'Variable'].includes(painting.materials)) {
        assert.ok(en.trim() && es.trim(), `${painting.id}: materials need both languages`);
        assert.notEqual(en, es, `${painting.id}: untranslated materials`);
      }
      assert.ok(!/\.webp\b/i.test(`${en} ${es}`), `${painting.id}: filename leaked into materials`);
      if (painting.thoughts || painting.thoughtsEs) {
        statements++;
        const english = art.localizedThoughts(painting, 'en');
        const spanish = art.localizedThoughts(painting, 'es');
        assert.ok(english?.trim() && spanish?.trim(), `${painting.id}: artist statement needs both languages`);
        assert.notEqual(english, spanish, `${painting.id}: untranslated artist statement`);
      } else {
        assert.equal(art.localizedThoughts(painting, 'en'), undefined, `${painting.id}: absent statement must remain absent`);
        assert.equal(art.localizedThoughts(painting, 'es'), undefined, `${painting.id}: absent statement must remain absent`);
      }
    }
  }
  assert.equal(art.localizedBio(art.default.about, 'en').length, art.localizedBio(art.default.about, 'es').length);
  const events = loadTypeScript('src/components/artExperiences/data.ts');
  for (const event of events.artEvents) {
    assert.ok(event.title.en && event.title.es && event.description.en && event.description.es, `${event.id}: incomplete event copy`);
    assert.match(events.localizedEventDate(event.dateISO, 'es'), /de \d{4}/);
    assert.notEqual(events.localizedEventDate(event.dateISO, 'en'), events.localizedEventDate(event.dateISO, 'es'));
  }
  const routing = loadTypeScript('src/i18n/routing.ts');
  assert.equal(routing.localizedPath('/art/?view=grid#collections', 'es'), '/es/art/?view=grid#collections');
  assert.equal(routing.localizedPath('/es/art/?view=grid#collections', 'en'), '/art/?view=grid#collections');
  for (const href of ['/images/example.webp', '#contact', 'mailto:artist@example.com', 'https://example.com']) {
    assert.equal(routing.localizedPath(href, 'es'), href);
  }
  console.log(`Localized content verified: ${paintings} paintings, ${statements} supplied artist statements, event dates and locale links.`);
}

function checkUXPreview() {
  const React = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  let locale = 'en';
  const { UXIntro } = loadTypeScript('src/components/design/UXStudio.tsx', {
    '@/i18n/LocalizedLink': { __esModule: true, default: 'a' },
    '@/i18n/TranslationContext': { useTranslation: () => ({ locale }) },
    './DesignNav': { __esModule: true, default: () => null },
    '@/data/uxuiProjects': { uxuiProjects: [{ id: 'Alfred' }] },
    '@/data/designServices': {},
    '@/data/serviceGuides': {},
    '@/lib/seo': {},
  });
  const english = renderToStaticMarkup(React.createElement(UXIntro, { onPreview() {} }));
  locale = 'es';
  const spanish = renderToStaticMarkup(React.createElement(UXIntro, { onPreview() {} }));
  for (const text of ['Product screens', 'Interaction patterns', 'Client project']) {
    assert.ok(english.includes(text), `Missing English UX preview: ${text}`);
    assert.ok(!spanish.includes(text), `English leaked into Spanish UX preview: ${text}`);
  }
  for (const text of ['Pantallas de producto', 'Patrones de interacción', 'Proyecto de cliente']) {
    assert.ok(spanish.includes(text), `Missing Spanish UX preview: ${text}`);
  }
}

function checkMetadataLocalization() {
  const routing = loadTypeScript('src/i18n/routing.ts');
  const art = loadTypeScript('src/data/artPortfolio.ts');
  const availability = loadTypeScript('src/config/sectionAvailability.ts', { '@/i18n/routing': routing });
  const seo = loadTypeScript('src/lib/seo.ts', { '@/i18n/routing': routing, '@/config/sectionAvailability': availability });
  const { localizeMetadata } = loadTypeScript('src/i18n/route-metadata.ts', {
    react: { cache: fn => fn },
    '@/data/artPortfolio': { __esModule: true, ...art },
    '@/components/artExperiences/data': loadTypeScript('src/components/artExperiences/data.ts'),
    '@/data/eventPhotography': {},
    '@/lib/seo': seo,
    '@/config/sectionAvailability': availability,
    './routing': routing,
    './seo-es': loadTypeScript('src/i18n/seo-es.ts'),
    './route-sources.generated': { routeSources: [] },
    '@/lib/eventPhotography': {},
    '@/data/everydayPhotography': {},
    '@/data/everydayCopy': {},
    '@/data/childrensIllustration': { illustrationSeoForPath: () => undefined },
    '@/data/designProjectMetadata': { designProjectSeoForPath: () => undefined },
    '@/data/shopCopy': { shopSeoForPath: () => undefined },
  });
  const home = localizeMetadata({ title: 'Art', description: 'Artwork' }, '/art', 'es');
  assert.equal(home.openGraph.images[0].alt, 'Camila Londoño | Pinturas y colecciones de arte');
  for (const collection of [...art.default.collections, ...art.default.earlyFirstPaintings]) {
    for (const painting of collection.paintings) {
      const route = `/art/${collection.id}/${painting.id}/`;
      const source = seo.generateMetadata({ title: painting.title, description: art.localizedMaterials(painting.materials, 'en'), path: route });
      const spanish = localizeMetadata(source, route, 'es');
      assert.equal(spanish.title.absolute, `${painting.title} | Camila Londoño`);
      assert.equal(spanish.alternates.canonical, seo.canonicalUrl(`/es${route}`));
      assert.equal(spanish.alternates.languages.en, seo.canonicalUrl(route));
      assert.equal(spanish.alternates.languages.es, spanish.alternates.canonical);
      assert.ok(spanish.description.includes(art.localizedMaterials(painting.materials, 'es')));
    }
  }
}

inspect(path.join(root, 'src'));
try {
  checkContentLocalization();
  checkUXPreview();
  checkMetadataLocalization();
} catch (error) {
  errors.push(error.message);
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`${keys.size} matching EN/ES translation keys; literal references, local aliases, static templates, placeholders, rendered UX preview and artwork metadata are valid.`);
}
