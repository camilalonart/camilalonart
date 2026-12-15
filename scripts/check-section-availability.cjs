const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

// Compile source in memory; no configuration or generated routes are written.
function createHarness() {
  const root = path.resolve(__dirname, '..', 'src');
  const modules = new Map();
  const state = { locale: 'en', pathname: '/' };
  const empty = { __esModule: true, default: () => null };
  const routing = () => source('i18n/routing.ts');
  const stubs = {
    react: { ...React, cache: fn => fn },
    'next/navigation': { usePathname: () => state.pathname },
    '@/i18n/TranslationContext': { useTranslation: () => ({
      locale: state.locale, setLocale() {}, t: key => key,
    }) },
    '@/i18n/LocalizedLink': { __esModule: true, default: ({ href, children, ...props }) =>
      React.createElement('a', { ...props, href: routing().localizedPath(href, state.locale) }, children) },
    '@/components/ThemeProvider': { __esModule: true, default: ({ children }) => children },
    '@/styles/globalStyles': { GlobalStyles: () => null },
    '@/components/LanguagePreferenceNotice': empty,
    '@/components/FloatingLanguageSwitcher': { __esModule: true, default: () => React.createElement('div', { 'data-floating-language': true }) },
    '@/components/SecureImage': empty,
    '@/components/InquiryPlanner': empty,
    '@/components/photography/PhotographyContactFooter': empty,
    '@/components/MobileMenuToggle': empty,
    '@/hooks/useMobileNavigation': { useMobileNavigation: () => ({ containerProps: {}, open: false, close() {}, toggle() {} }) },
    '@/components/home/HomePaletteSelector': { ...empty, useHomePalette: () => ({
      palette: source('data/homePalettes.ts').homeAppearance.defaultPalette, choosePalette() {},
    }) },
    '@/i18n/route-sources.generated': { routeSources: [] },
  };
  function load(file) {
    if (modules.has(file)) return modules.get(file);
    if (file.endsWith('.json')) return JSON.parse(fs.readFileSync(file, 'utf8'));
    const module = { exports: {} };
    modules.set(file, module.exports);
    const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    }).outputText;
    new Function('require', 'module', 'exports', compiled)(name => {
      const alias = name.startsWith('.') ? `@/${path.relative(root, path.resolve(path.dirname(file), name)).split(path.sep).join('/')}` : name;
      if (Object.hasOwn(stubs, alias)) return stubs[alias];
      if (!name.startsWith('.') && !name.startsWith('@/')) return require(name);
      const base = name.startsWith('@/') ? path.join(root, ...name.slice(2).split('/')) : path.resolve(path.dirname(file), name);
      const resolved = ['', '.ts', '.tsx', '.json'].map(extension => base + extension)
        .find(candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
      assert(resolved, `Cannot resolve ${name} from ${file}`);
      return load(resolved);
    }, module, module.exports);
    modules.set(file, module.exports);
    return module.exports;
  }
  const source = file => load(path.join(root, ...file.split('/')));
  return { source, state, stubs, reload: file => modules.delete(path.join(root, ...file.split('/'))) };
}

async function checkAvailability() {
  const { source, state, stubs, reload } = createHarness();
  const availability = source('config/sectionAvailability.ts');
  const { sectionAvailability: config, getComingSoonSection: match, comingSoonCopy: copy } = availability;
  const saved = Object.fromEntries(Object.entries(config).map(([id, entry]) => [id, entry.comingSoon]));
  const seo = source('lib/seo.ts');
  const localized = source('i18n/route-metadata.ts');
  const sitemap = source('app/sitemap.ts').default;
  const art = source('data/artPortfolio.ts').default;
  const events = source('data/eventPhotography.ts').eventPhotography;
  const books = source('data/childrensIllustration.ts');
  const savedContent = { collaborations: art.collaborations, events: events.events, books: books.illustrationProjects };
  const Root = source('components/RootLayoutClient.tsx').default;
  const Home = source('app/(english)/page.tsx').default;
  const render = Component => renderToStaticMarkup(React.createElement(Component, null,
    React.createElement('div', { 'data-original-page': true }, 'Original page')));
  const mainContent = html => html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0] || '';
  assert.equal(Object.keys(config).length, 8);
  try {
    // Ensure currently empty/sample-only sections also exercise sitemap removal.
    art.collaborations = [{ id: 'availability-test' }];
    events.events = [{ slug: 'availability-test', isSample: false }];
    books.illustrationProjects = [{ id: 'availability-test' }];
    // Test both states regardless of the owner's current checked-in switches.
    for (const entry of Object.values(config)) entry.comingSoon = true;
    for (const [id, entry] of Object.entries(config)) {
      for (const route of entry.paths) {
        for (const prefix of ['', '/es']) {
          for (const suffix of ['', '/', '/?view=grid#work', '?x=1', '#work']) {
            assert.equal(match(`${prefix}${route.path}${suffix}`), id);
          }
          assert.equal(match(`${prefix}${route.path}/nested/project/`), route.exact ? undefined : id);
        }
        assert.equal(match(`${route.path}-unrelated`), undefined, 'Match complete segments only');
        assert.equal(match(route.path.toUpperCase()), undefined, 'Route matching is case sensitive');
      }
      for (const locale of ['en', 'es']) {
        state.locale = locale;
        const prefix = locale === 'es' ? '/es' : '';
        state.pathname = `${prefix}${entry.entryPath}`;
        const html = render(Root);
        assert(html.includes(`data-coming-soon="${id}"`));
        assert(mainContent(html).includes(copy[locale].heading));
        assert(!html.includes('data-original-page') && !html.includes('data-floating-language'));
        assert.equal((html.match(/<main\b/g) || []).length, 1);
        assert.equal((html.match(/<h1\b/g) || []).length, 1);
        assert(html.includes(`href="${prefix}/"`));
        assert(html.includes(locale === 'es' ? 'Cambiar idioma' : 'Change language'));
        assert(!/<form\b|<img\b/.test(html));
        const raw = { title: 'Original project', description: 'Original description', path: entry.entryPath,
          images: [{ url: '/images/original.webp', alt: 'Original' }], keywords: ['original'] };
        for (const metadata of [
          seo.generateMetadata({ ...raw, locale }),
          localized.localizeMetadata(seo.generateMetadata(raw), entry.entryPath, locale),
        ]) {
          assert.equal(metadata.robots.index, false);
          assert(metadata.title.absolute.includes(entry.title[locale]));
          assert(metadata.title.absolute.includes(copy[locale].heading));
          assert.equal(metadata.description, copy[locale].description);
          assert.equal(metadata.openGraph.images.length, 0);
          assert.equal(metadata.twitter.images.length, 0);
          assert.equal(metadata.keywords.length, 0);
          assert.equal(metadata.alternates.canonical, seo.canonicalUrl(`${prefix}${entry.entryPath}`));
          assert.equal(metadata.alternates.languages.es, seo.canonicalUrl(`/es${entry.entryPath}`));
        }
        entry.comingSoon = false;
        assert.equal(match(state.pathname), undefined);
        const reopened = render(Root);
        assert(reopened.includes('data-original-page') && !reopened.includes('data-coming-soon'));
        const original = seo.generateMetadata({ ...raw, locale });
        assert(original.title.absolute.includes(raw.title));
        assert.equal(original.description, raw.description);
        assert.equal(original.robots.index, true);
        assert.equal(original.openGraph.images.length, 1);
        const restoredSpanish = localized.localizeMetadata(original, entry.entryPath, 'es');
        assert(!restoredSpanish.title.absolute.includes(copy.es.heading), 'Original Spanish metadata must return');
        entry.comingSoon = true;
      }
    }
    for (const route of ['/', '/art', '/art-experiences/events', '/art-experiences/events/a',
      '/creative-services/art-classes', '/creative-services/other', '/photography/pets',
      '/photography/wedding-couples/gallery', '/my-art/everyday-photography', '/my-art/wildlife-photography', '/shop',
      '/technology', '/esoteric/tech', '/ES/tech', '/images/tech']) {
      assert.equal(match(route), undefined, `Unrelated route: ${route}`);
    }
    config.uxUi.comingSoon = false;
    config.branding.comingSoon = false;
    assert.equal(match('/es/creative-services/ux-ui-design/projects/Alfred/'), undefined);
    assert.equal(match('/creative-services/brand-identity/gallery/'), undefined);
    assert.equal(match('/creative-services'), 'design');
    assert.equal(match('/creative-services/brand-content/projects/example'), 'design');
    config.uxUi.comingSoon = config.branding.comingSoon = true;

    for (const gallery of ['/creative-services/brand-content/projects/', '/creative-services/brand-identity/projects/',
      '/my-art/childrens-book-illustrations/']) {
      const original = seo.generateMetadata({ title: 'Empty gallery', description: 'Empty', path: gallery, noIndex: true });
      for (const language of ['en', 'es']) {
        const sentinel = localized.localizeMetadata(original, `${gallery}__empty/`, language);
        assert.equal(sentinel.alternates.canonical,
          seo.canonicalUrl(source('i18n/routing.ts').localizedPath(gallery, language)));
        assert.equal(sentinel.robots.index, false);
      }
    }

    stubs['@/i18n/route-sources.generated'].routeSources.push(...Object.values(config).map(entry => ({
      pattern: entry.entryPath, metadata: () => seo.generateMetadata({
        title: 'Original', description: 'Original', path: entry.entryPath,
      }),
    })));
    const catalog = await localized.getMetadataCatalog();
    for (const entry of Object.values(config)) {
      for (const locale of ['en', 'es']) {
        const text = catalog[source('i18n/routing.ts').routeKey(entry.entryPath)][locale];
        assert(text.title.includes(copy[locale].heading));
        assert.equal(text.canonical, seo.canonicalUrl(source('i18n/routing.ts').localizedPath(entry.entryPath, locale)));
      }
    }
    const pausedUrls = sitemap().map(entry => entry.url);
    assert(pausedUrls.every(url => !match(new URL(url).pathname)));
    for (const entry of Object.values(config)) entry.comingSoon = false;
    const originalUrls = sitemap().map(entry => entry.url);
    assert(originalUrls.length > pausedUrls.length);
    assert(!originalUrls.some(url => new URL(url).pathname.match(/^\/(?:es\/)?tech(?:\/|$)/)), 'Tech stays unlisted when restored');
    for (const [id, entry] of Object.entries(config)) {
      if (id !== 'tech') {
        assert(originalUrls.includes(seo.canonicalUrl(entry.entryPath)), `Missing reopened sitemap fixture: ${id}`);
      }
      entry.comingSoon = true;
      const filtered = sitemap().map(item => item.url);
      assert.deepEqual(filtered, originalUrls.filter(url => !match(new URL(url).pathname)), `Sitemap filter: ${id}`);
      entry.comingSoon = false;
      assert.deepEqual(sitemap().map(item => item.url), originalUrls, `Sitemap restoration: ${id}`);
    }
    for (const paused of [true, false]) {
      config.tech.comingSoon = paused;
      reload('config/sections.ts');
      assert.equal(source('config/sections.ts').hiddenSections.find(entry => entry.id === 'tech').href,
        paused ? config.tech.entryPath : seo.SITE_CONFIG.social.linkedin);
      for (state.locale of ['en', 'es']) {
        const html = render(Home);
        const expected = paused ? source('i18n/routing.ts').localizedPath(config.tech.entryPath, state.locale) : seo.SITE_CONFIG.social.linkedin;
        const nav = html.match(/<nav\b[^>]*id="home-navigation-links"[^>]*>[\s\S]*?<\/nav>/)[0];
        const section = html.match(/<section\b[^>]*id="engineering"[^>]*>[\s\S]*?<\/section>/)[0];
        assert(nav.includes(`href="${expected}"`) && section.includes(`href="${expected}"`));
        assert(section.includes(paused ? copy[state.locale].heading : 'homepage.linkedinLink'));
        assert.equal(section.includes('homepage.linkedinLink'), !paused);
      }
    }
  } finally {
    for (const [id, value] of Object.entries(saved)) config[id].comingSoon = value;
    art.collaborations = savedContent.collaborations;
    events.events = savedContent.events;
    books.illustrationProjects = savedContent.books;
  }
  console.log('Section availability checked: eight independent switches, EN/ES SSR, route boundaries, restoration, metadata/catalog, sitemap and homepage Tech links.');
}

module.exports = { createHarness, checkAvailability };
if (require.main === module) checkAvailability().catch(error => { console.error(error); process.exitCode = 1; });
