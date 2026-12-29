const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const ts = require('typescript');
const { runInNewContext } = require('node:vm');

function checkLocalFonts() {
  const project = path.resolve(__dirname, '..');
  const document = fs.readFileSync(path.join(project, 'src/components/LocaleDocument.tsx'), 'utf8');
  assert(!document.includes('next/font/google'), 'Fonts must not require a Google Fonts request at build time');
  for (const [family, variable] of [
    ['montserrat', '--font-montserrat'],
    ['cormorant-garamond', '--font-cormorant'],
    ['poppins', '--font-poppins'],
  ]) {
    assert(document.includes(`variable: '${variable}'`));
    for (const weight of ['300', '400', '500', '600', '700']) {
      const name = `${family}-latin-${weight}-normal.woff2`;
      assert(document.includes(`path: '../fonts/${name}', weight: '${weight}'`));
      assert.equal(fs.readFileSync(path.join(project, 'src/fonts', name)).subarray(0, 4).toString(), 'wOF2');
    }
  }
  console.log('Local fonts checked: three families and five weights are available without Google Fonts.');
}

// Exercise the editable event model without generating routes or building the site.
function checkEventSource() {
  const project = path.resolve(__dirname, '..');
  const nextConfig = require('../next.config');
  const { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } = require('next/constants');
  assert.equal(nextConfig(PHASE_DEVELOPMENT_SERVER).output, undefined);
  assert.equal(nextConfig(PHASE_PRODUCTION_BUILD).output, 'export');
  const modules = new Map();
  const react = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  let locale = 'en';
  let selectedPhoto;
  let controlledState;
  let stateIndex = 0;
  const notFound = () => { throw new Error('NEXT_NOT_FOUND'); };
  const stubs = {
    react: {
      ...react,
      cache: fn => fn,
      useState: initial => {
        if (controlledState) {
          const index = stateIndex++;
          if (controlledState[index] === undefined) controlledState[index] = typeof initial === 'function' ? initial() : initial;
          return [controlledState[index], value => { controlledState[index] = typeof value === 'function' ? value(controlledState[index]) : value; }];
        }
        return selectedPhoto === undefined ? react.useState(initial) : [
          selectedPhoto, value => { selectedPhoto = typeof value === 'function' ? value(selectedPhoto) : value; },
        ];
      },
    },
    'next/navigation': { notFound },
    '@/components/SecureImage': { default: () => null },
    '@/components/LanguageSwitcher': { default: () => null },
    '@/components/shop/Shop.module.css': { default: {} },
    '@/components/ImageModal': { default: () => null },
    '@/components/LocalizedStructuredData': { default: () => null },
    '@/components/photography/events/EventStoryPage': { default: () => null },
    '@/components/photography/events/EventPhotographyPage': { default: () => null },
    '@/components/photography/events/EventGalleryPage': { default: () => null },
    '@/components/everyday/EverydayCollectionPage': { default: () => null },
    '@/i18n/TranslationContext': { useTranslation: () => ({ locale }) },
    '@/i18n/LocalizedLink': { default: ({ href, children, ...props }) => react.createElement('a', {
      ...props, href: `${locale === 'es' && href.startsWith('/') && !href.startsWith('//') ? '/es' : ''}${href}`,
    }, children) },
    '@/data/artPortfolio': {
      default: { collections: [], earlyFirstPaintings: [], collaborations: [] },
      COLLABORATION_TYPES: ['book-cover', 'album-art', 'editorial'],
    },
    '@/components/artExperiences/data': { artEvents: [] },
    '@/i18n/route-sources.generated': { routeSources: [] },
  };
  function load(file) {
    if (modules.has(file)) return modules.get(file);
    const exports = {};
    modules.set(file, exports);
    const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    }).outputText;
    const localRequire = name => {
      const alias = name.startsWith('.') ? `@/${path.relative(path.join(project, 'src'), path.resolve(path.dirname(file), name)).split(path.sep).join('/')}` : name;
      if (Object.hasOwn(stubs, alias)) {
        const stub = stubs[alias];
        return 'default' in stub ? { __esModule: true, ...stub } : stub;
      }
      if (!name.startsWith('@/') && !name.startsWith('.')) return require(name);
      const base = name.startsWith('@/') ? path.join(project, 'src', name.slice(2)) : path.resolve(path.dirname(file), name);
      const resolved = ['', '.ts', '.tsx', '.json'].map(extension => `${base}${extension}`).find(candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
      assert(resolved, `Cannot resolve ${name} from ${file}`);
      return resolved.endsWith('.json') ? JSON.parse(fs.readFileSync(resolved, 'utf8')) : load(resolved);
    };
    runInNewContext(code, { exports, require: localRequire, URL, process, console }, { filename: file });
    return exports;
  }
  const source = relative => load(path.join(project, 'src', relative));
  // Keep the original-content regression suite active even while public sections
  // are paused. The separate availability suite exercises the public branch.
  const availability = source('config/sectionAvailability.ts').sectionAvailability;
  const savedAvailability = Object.fromEntries(Object.entries(availability).map(([id, entry]) => [id, entry.comingSoon]));
  for (const entry of Object.values(availability)) entry.comingSoon = false;
  try {
  const data = source('data/eventPhotography.ts');
  const content = data.eventPhotography;
  const library = source('lib/eventPhotography.ts');
  const story = source('app/(english)/photography/events/[slug]/page.tsx');
  const { localizeMetadata } = source('i18n/route-metadata.ts');
  const sitemap = source('app/sitemap.ts').default;
  const Grid = source('components/photography/events/EventStoryGrid.tsx').default;
  const Archive = source('components/photography/events/EventArchive.tsx').default;
  const Photos = source('components/photography/events/EventPhotos.tsx').default;
  const saved = content.events;
  const example = saved[0] || {
    slug: 'regression-example', category: content.categories[0].id, isSample: true,
    title: { en: 'Example', es: 'Ejemplo' }, summary: { en: 'Example', es: 'Ejemplo' },
    description: { en: 'Example', es: 'Ejemplo' }, cover: content.hero, photos: [content.hero],
  };
  const sample = { ...example, slug: 'regression-sample', isSample: true };
  const published = { ...example, slug: 'regression-published', isSample: false };
  try {
    for (const events of [[sample], [sample, published], [published], []]) {
      content.events = events;
      library.validateEventPhotography();
      const params = story.generateStaticParams();
      assert.deepEqual(Array.from(params, item => item.slug), events.length ? events.map(event => event.slug) : [library.EMPTY_EVENT_STORY_SLUG]);
      const entries = sitemap().map(entry => entry.url);
      assert(!entries.some(url => url.includes(library.EMPTY_EVENT_STORY_SLUG)), 'Placeholder leaked into sitemap');
      const portfolioPages = ['', 'gallery/'].map(suffix => {
        const file = path.join(project, 'src', `app/(english)/photography/events/${suffix}page.tsx`);
        modules.delete(file);
        return { suffix, metadata: load(file).metadata };
      });
      for (locale of ['en', 'es']) {
        const prefix = locale === 'es' ? '/es' : '';
        assert.equal(entries.includes(`https://www.camilalonart.com${prefix}/photography/events/`), events.some(event => !event.isSample));
        for (const { suffix, metadata } of portfolioPages) {
          const route = `/photography/events/${suffix}`;
          const localized = localizeMetadata(metadata, route, locale);
          assert.equal(localized.robots.index, events.some(event => !event.isSample));
          assert.equal(localized.alternates.canonical, `https://www.camilalonart.com${prefix}${route}`);
          assert.equal(entries.includes(localized.alternates.canonical), events.some(event => !event.isSample));
        }
        const schema = library.eventPhotographySchemas(locale, undefined, true)[0];
        assert.equal(schema.mainEntity.itemListElement.length, events.filter(event => !event.isSample).length);
        assert(!schema.mainEntity.itemListElement.some(item => item.url.includes(sample.slug)), 'Samples must not be listed as published event work');
        const archive = renderToStaticMarkup(react.createElement(Archive));
        const publishedMarkup = archive.split('<details')[0];
        assert.equal((publishedMarkup.match(/data-event-slug=/g) || []).length, events.filter(event => !event.isSample).length);
        assert(!publishedMarkup.includes(`data-event-slug="${sample.slug}"`), 'Samples must be separate from the published portfolio');
        assert.equal(archive.includes('data-event-samples'), events.some(event => event.isSample));
        assert(!/<details[^>]*\bopen(?:=|\s|>)/.test(archive), 'Sample previews must be collapsed initially');
        const markup = renderToStaticMarkup(react.createElement(Grid, { events, filterable: true }));
        assert.equal((markup.match(/data-event-slug=/g) || []).length, events.length);
        for (const event of events) {
          const route = `/photography/events/${event.slug}/`;
          const metadata = localizeMetadata(story.generateMetadata({ params: { slug: event.slug } }), route, locale);
          assert.equal(metadata.robots.index, !event.isSample);
          assert(metadata.title.absolute.startsWith(event.title[locale]));
          assert.equal(metadata.alternates.canonical, `https://www.camilalonart.com${prefix}${route}`);
          assert.equal(entries.includes(metadata.alternates.canonical), !event.isSample);
          assert(markup.includes(`href="${prefix}${route}"`));
          assert(markup.includes(`aria-labelledby="story-${event.slug}${event.isSample ? ` sample-${event.slug}` : ''}"`));
        }
        if (!events.length) {
          const params = { slug: library.EMPTY_EVENT_STORY_SLUG };
          const metadata = localizeMetadata(story.generateMetadata({ params }), `/photography/events/${params.slug}/`, locale);
          assert.equal(metadata.robots.index, false);
          assert(metadata.title.absolute.startsWith(content.seo[locale].galleryTitle));
          assert.throws(() => story.default({ params }), /NEXT_NOT_FOUND/);
        }
      }
      assert.throws(() => story.generateMetadata({ params: { slug: 'unknown-story' } }), /NEXT_NOT_FOUND/);
    }
    content.events = [{ ...sample, isSample: undefined }];
    assert.throws(() => library.validateEventPhotography(), /set isSample explicitly/);
    content.events = [{ ...sample, slug: library.EMPTY_EVENT_STORY_SLUG }];
    assert.throws(() => library.validateEventPhotography(), /Event slug/);
    content.events = saved;
    library.validateEventPhotography();
    const conference = { ...published, slug: 'test-conference', category: 'conferences', date: '2026-10-12', location: { en: 'Example venue', es: 'Lugar de ejemplo' } };
    content.events = [sample, conference, published, { ...published, slug: 'another-published-event' }];
    library.validateEventPhotography();
    const limitedArchive = renderToStaticMarkup(react.createElement(Archive, { limit: 2 }));
    assert.equal((limitedArchive.split('<details')[0].match(/data-event-slug=/g) || []).length, 2, 'Featured limit must apply only to real events');
    assert(limitedArchive.includes('value="conferences"'));
    assert(limitedArchive.includes('<time dateTime="2026-10-12">'));
    assert(limitedArchive.includes('value="date-desc"'));
    content.events = saved;
    const photos = [content.hero, content.hero, content.hero];
    selectedPhoto = 0;
    const wrapper = Photos({ photos }).props.children[2];
    let blocked = 0;
    wrapper.props.onContextMenu({ preventDefault: () => blocked++ });
    wrapper.props.onDragStart({ preventDefault: () => blocked++ });
    assert.equal(blocked, 2, 'The event lightbox must retain image protections');
    const modal = wrapper.props.children;
    modal.props.onPrevious();
    assert.equal(selectedPhoto, 2, 'Previous must wrap to the last photo');
    selectedPhoto = 0;
    modal.props.onNext();
    modal.props.onNext();
    assert.equal(selectedPhoto, 2, 'Rapid navigation must not reuse a stale photo index');
    modal.props.onNext();
    assert.equal(selectedPhoto, 0, 'Next must wrap to the first photo');
    modal.props.onClose();
    assert.equal(selectedPhoto, null);
    selectedPhoto = 0;
    const single = Photos({ photos: [content.hero] }).props.children[2].props.children;
    assert.equal(single.props.onNext, undefined);
    assert.equal(single.props.onPrevious, undefined);
  } finally {
    content.events = saved;
    selectedPhoto = undefined;
  }
  console.log('Event source checked: empty/sample/mixed/published routes, bilingual SEO, sitemap, sample labels and lightbox.');
  const everyday = source('data/everydayPhotography.ts');
  const everydayRoute = source('app/(english)/my-art/everyday-photography/[slug]/page.tsx');
  const everydayLibrary = source('lib/everydayPhotography.ts');
  const savedCollections = everyday.everydayCollections;
  const specimen = savedCollections[0] || {
    slug: 'test-collection', title: { en: 'Details', es: 'Detalles' },
    description: { en: 'Personal photographs', es: 'Fotografías personales' },
    cover: { src: content.hero.src, alt: content.hero.alt, width: 3, height: 2, caption: null },
    photos: [], location: null, date: null, order: 0,
  };
  try {
    for (const collections of [[], [specimen], [specimen, { ...specimen, slug: 'another-collection' }]]) {
      everyday.everydayCollections = collections;
      assert.deepEqual(Array.from(everydayRoute.generateStaticParams(), item => item.slug),
        collections.length ? collections.map(item => item.slug) : [everyday.EMPTY_EVERYDAY_SLUG]);
      const entries = sitemap().map(entry => entry.url);
      for (const language of ['en', 'es']) {
        const prefix = language === 'es' ? '/es' : '';
        const root = `/my-art/everyday-photography/`;
        const metadata = localizeMetadata(everydayLibrary.everydayMetadata('en'), root, language);
        assert.equal(metadata.robots.index, collections.length > 0);
        assert.equal(entries.includes(`https://www.camilalonart.com${prefix}${root}`), collections.length > 0);
        assert.equal(everydayLibrary.everydaySchemas(language)[0].mainEntity.itemListElement.length, collections.length);
        for (const collection of collections) {
          const route = `${root}${collection.slug}/`;
          const metadata = localizeMetadata(everydayRoute.generateMetadata({ params: { slug: collection.slug } }), route, language);
          assert(metadata.title.absolute.startsWith(collection.title[language]));
          assert.equal(metadata.alternates.canonical, `https://www.camilalonart.com${prefix}${route}`);
          assert.equal(metadata.robots.index, true);
          assert(entries.includes(metadata.alternates.canonical));
        }
        if (!collections.length) {
          const params = { slug: everyday.EMPTY_EVERYDAY_SLUG };
          const placeholder = localizeMetadata(everydayRoute.generateMetadata({ params }), `${root}${params.slug}/`, language);
          assert.equal(placeholder.robots.index, false);
          assert.throws(() => everydayRoute.default({ params }), /NEXT_NOT_FOUND/);
        }
      }
      assert(!entries.some(url => url.includes('/everyday-photography/__empty/')));
      assert.throws(() => everydayRoute.generateMetadata({ params: { slug: 'unknown-collection' } }), /NEXT_NOT_FOUND/);
    }
  } finally {
    everyday.everydayCollections = savedCollections;
  }
  console.log('Everyday routes checked: empty/single/multiple collections, bilingual metadata, structured data and sitemap.');
  const wildlife = source('data/wildlifePhotography.ts');
  const wildlifeManifest = source('data/wildlifePhotography.ts').wildlifePhotos;
  assert.equal(wildlifeManifest.length, JSON.parse(fs.readFileSync(path.join(project, 'src/data/wildlifeImages.json'), 'utf8')).length);
  for (const photo of wildlifeManifest) assert(fs.existsSync(path.join(project, 'public', photo.src)), `Missing wildlife image ${photo.src}`);
  const localized = { en: 'Example', es: 'Ejemplo' };
  const input = {
    collections: [{ id: 'birds', title: localized }, { id: 'wetlands', title: localized }],
    photos: { 'one.webp': { collections: ['birds', 'wetlands'], animal: localized, location: localized, camera: 'Example camera', lens: 'Example lens' } },
  };
  const sources = ['/images/wildlife/gallery/one.webp', '/images/wildlife/gallery/two.webp'];
  const photos = wildlife.buildWildlifePhotos(sources, input);
  assert.equal(wildlife.filterWildlifePhotos(photos, 'all').length, 2);
  assert.equal(wildlife.filterWildlifePhotos(photos, 'birds')[0].id, 'one.webp');
  assert.equal(wildlife.filterWildlifePhotos(photos, 'wetlands')[0].id, 'one.webp');
  assert.equal(wildlife.filterWildlifePhotos(photos, 'unclassified')[0].id, 'two.webp');
  assert.equal(wildlife.filterWildlifePhotos(photos, 'unknown').length, 0);
  assert.equal(wildlife.buildWildlifePhotos([], { collections: [], photos: {} }).length, 0);
  assert.equal(wildlife.wildlifePhotoFacts(photos[0], 'es').length, 4);
  assert.equal(wildlife.wildlifePhotoFacts(photos[1], 'en').length, 0);
  const cameraOnly = wildlife.buildWildlifePhotos(sources, { ...input, photos: { 'one.webp': { camera: 'Camera only' } } });
  assert.equal(wildlife.wildlifePhotoFacts(cameraOnly[0], 'en').length, 1);
  assert.equal(wildlife.wildlifePhotoFacts(cameraOnly[0], 'en')[0].label, 'Camera');
  assert.equal(wildlife.wildlifePhotoTitle(photos[0], 'es'), 'Ejemplo');
  assert.throws(() => wildlife.buildWildlifePhotos(sources, { ...input, photos: { 'typo.webp': {} } }), /missing photo/);
  assert.throws(() => wildlife.buildWildlifePhotos(sources, { ...input, photos: { 'one.webp': { collections: ['invalid'] } } }), /unknown or duplicate collection/);
  assert.throws(() => wildlife.buildWildlifePhotos(sources, { ...input, photos: { 'one.webp': { collections: ['birds', 'birds'] } } }), /unknown or duplicate collection/);
  assert.throws(() => wildlife.buildWildlifePhotos(sources, { ...input, photos: { 'one.webp': { camera: '' } } }), /non-empty string/);
  assert.throws(() => wildlife.buildWildlifePhotos(sources, { ...input, photos: { 'one.webp': { animal: { en: 'Bird' } } } }), /en and es/);
  assert.throws(() => wildlife.buildWildlifePhotos(sources, { ...input, photos: { 'one.webp': { lenses: 'typo' } } }), /unknown field/);
  assert.throws(() => wildlife.buildWildlifePhotos(sources, { ...input, collections: [{ id: 'all', title: localized }] }), /reserved/);
  assert.throws(() => wildlife.buildWildlifePhotos([sources[0], sources[0]], input), /duplicate photo/);
  stubs['@/components/LanguageSwitcher'] = { default: () => null };
  const WildlifeLightbox = source('components/wildlife/WildlifeLightbox.tsx').default;
  for (const language of ['en', 'es']) {
    locale = language;
    const withDetails = renderToStaticMarkup(react.createElement(WildlifeLightbox, { photos, index: 0, onClose() {}, onNavigate() {} }));
    assert(withDetails.includes('Example camera') && withDetails.includes('Example lens'));
    assert(withDetails.includes(language === 'es' ? 'Cámara' : 'Camera'));
    const withoutDetails = renderToStaticMarkup(react.createElement(WildlifeLightbox, { photos, index: 1, onClose() {}, onNavigate() {} }));
    assert(!withoutDetails.includes('<dl') && !withoutDetails.includes('Example camera'));
  }
  locale = 'en';
  console.log('Wildlife checked: preserved photos, multi-collection membership, optional metadata, validation and bilingual lightbox details.');
  const { imageAsset } = source('lib/responsiveImages.ts');
  for (const photo of wildlifeManifest) {
    const asset = imageAsset(photo.src);
    assert(asset?.width > 0 && asset?.height > 0, `Missing wildlife dimensions: ${photo.src}`);
  }
  const secureImageStub = stubs['@/components/SecureImage'];
  const renderedWildlifeImages = [];
  stubs['@/components/SecureImage'] = { default: props => { renderedWildlifeImages.push(props); return null; } };
  stubs['@/components/photography/PhotographyContactFooter'] = { default: () => null };
  const WildlifePortfolio = source('components/wildlife/WildlifePortfolio.tsx').default;
  for (locale of ['en', 'es']) {
    for (const compact of [false, true]) {
      renderedWildlifeImages.length = 0;
      const markup = renderToStaticMarkup(react.createElement(WildlifePortfolio, { compact }));
      assert.equal(renderedWildlifeImages.length, Math.min(48, wildlifeManifest.length) + (compact ? 0 : 1));
      for (const image of renderedWildlifeImages) {
        const asset = imageAsset(image.src);
        assert.equal(image.objectFit, 'contain', `Wildlife must not crop ${image.src}`);
        assert(markup.includes(`aspect-ratio:${asset.width} / ${asset.height}`), `Wildlife must preserve the ratio of ${image.src}`);
      }
    }
  }
  const EverydayPhotographyPage = source('components/everyday/EverydayPhotographyPage.tsx').default;
  const EverydayCollectionPage = source('components/everyday/EverydayCollectionPage.tsx').default;
  const { ServerStyleSheet } = require('styled-components');
  const mixedPhotos = [[6, 4], [4, 6], [5, 5]].map(([width, height], index) => ({
    ...specimen.cover, src: `/images/everyday/test-${index}.webp`, width, height,
  }));
  for (locale of ['en', 'es']) {
    for (const count of [1, 3]) {
      const collections = mixedPhotos.slice(0, count).map((photo, index) => ({
        ...specimen, slug: `test-${index}`, cover: photo, photos: mixedPhotos.slice(0, count),
      }));
      renderedWildlifeImages.length = 0;
      const indexMarkup = renderToStaticMarkup(react.createElement(EverydayPhotographyPage, { collections }));
      for (const collection of collections) {
        assert(indexMarkup.includes(`aspect-ratio:${collection.cover.width} / ${collection.cover.height}`));
        assert(indexMarkup.includes(`${locale === 'es' ? '/es' : ''}/my-art/everyday-photography/${collection.slug}/`));
      }
      const sheet = new ServerStyleSheet();
      try {
        renderToStaticMarkup(sheet.collectStyles(react.createElement(EverydayCollectionPage, { collection: collections[0] })));
        const css = sheet.getStyleTags();
        for (const photo of collections[0].photos) {
          assert(css.includes(`aspect-ratio:${photo.width / photo.height};`), 'Everyday photos must retain their own proportions');
        }
      } finally {
        sheet.seal();
      }
      assert.equal(renderedWildlifeImages.length, 1 + collections.length + count);
      assert(renderedWildlifeImages.every(image => image.objectFit === 'contain'), 'Everyday photos must not be cropped');
    }
  }
  stubs['@/components/SecureImage'] = secureImageStub;
  delete stubs['@/components/photography/PhotographyContactFooter'];
  locale = 'en';
  const sorting = source('utils/gallerySorting.ts');
  const { availableGallerySorts: options, sortGalleryItems: sort, galleryDate } = sorting;
  const records = [
    { id: 'ten', filename: 'photo10.webp', title: 'Árbol', date: '2024-02-29', year: 2024, width: 3, height: 2 },
    { id: 'missing', filename: 'photo3.webp' },
    { id: 'two', filename: 'photo2.webp', title: 'Zorro', date: '2023-01-01', year: 2023, width: 2, height: 3 },
    { id: 'tie', filename: 'photo20.webp', title: 'Árbol', date: '2024-02-29', year: 2024, width: 3, height: 2 },
  ];
  const ids = (items, mode, language = 'es') => Array.from(sort(items, item => item, mode, language), item => item.id);
  assert.deepEqual(ids(records, 'curated'), ['ten', 'missing', 'two', 'tie']);
  assert.deepEqual(ids(records, 'reverse'), ['tie', 'two', 'missing', 'ten']);
  assert.deepEqual(ids(records, 'filename-asc'), ['two', 'missing', 'ten', 'tie']);
  assert.deepEqual(ids(records, 'filename-desc'), ['tie', 'ten', 'missing', 'two']);
  for (const language of ['en', 'es']) {
    assert.deepEqual(ids(records, 'title-asc', language), ['ten', 'tie', 'two', 'missing']);
    assert.deepEqual(ids(records, 'title-desc', language), ['two', 'ten', 'tie', 'missing']);
  }
  for (const mode of ['date-desc', 'year-desc', 'landscape']) {
    assert.deepEqual(ids(records, mode), ['ten', 'tie', 'two', 'missing']);
  }
  for (const mode of ['date-asc', 'year-asc', 'portrait']) {
    assert.deepEqual(ids(records, mode), ['two', 'ten', 'tie', 'missing']);
  }
  assert.deepEqual(records.map(item => item.id), ['ten', 'missing', 'two', 'tie'], 'Sorting must not mutate source data');
  assert(options(records).includes('date-desc'));
  assert(!options(records).includes('camera-asc'));
  assert.deepEqual(Array.from(options([])), ['curated']);
  assert.deepEqual(Array.from(options([records[0]])), ['curated']);
  assert(!options([{ camera: 'Same' }, { camera: 'Same' }]).includes('camera-asc'));
  assert(options([{ camera: 'Known' }, {}]).includes('camera-asc'));
  for (const field of ['caption', 'location', 'animal', 'camera', 'lens', 'collection', 'medium']) {
    const items = [{ id: 'b', [field]: 'B' }, { id: 'missing' }, { id: 'a', [field]: 'A' }];
    assert(options(items).includes(`${field}-asc`));
    assert.deepEqual(ids(items, `${field}-asc`), ['a', 'b', 'missing']);
    assert.deepEqual(ids(items, `${field}-desc`), ['b', 'a', 'missing']);
  }
  for (const value of ['2024-02-30', '2023-02-29', '12/01/2024', 'A7T01234', '']) {
    assert.equal(galleryDate(value), undefined);
  }
  assert.notEqual(galleryDate('2024-02-29'), undefined);
  assert(!options([{ date: '2024-02-30' }, {}]).includes('date-desc'));
  assert(!options([{ width: Infinity, height: 2 }, {}]).includes('landscape'));
  assert.throws(() => wildlife.buildWildlifePhotos(sources, { ...input, photos: { 'one.webp': { date: '2024-02-30' } } }), /valid YYYY-MM-DD/);
  const dated = wildlife.buildWildlifePhotos(sources, { ...input, photos: { 'one.webp': { date: '2024-02-29' } } });
  assert.equal(wildlife.wildlifePhotoFacts(dated[0], 'en')[0].label, 'Date taken');
  const { GallerySortControl, photoSortMetadata } = source('components/GallerySorting.tsx');
  const realPhotoMetadata = photoSortMetadata(wildlifeManifest[0].src);
  assert(realPhotoMetadata.width > 0 && realPhotoMetadata.height > 0, 'Use real image dimensions from the existing manifest');
  assert.equal(realPhotoMetadata.filename, wildlifeManifest[0].id);
  assert.equal(photoSortMetadata('/images/not-in-manifest.webp').width, undefined);
  for (locale of ['en', 'es']) {
    const markup = renderToStaticMarkup(react.createElement(GallerySortControl, {
      options: options(records), value: 'curated', onChange() {},
    }));
    assert(markup.includes(locale === 'es' ? 'Ordenar por' : 'Sort by'));
    assert(markup.includes('value="date-desc"'));
    assert(!markup.includes('value="camera-asc"'));
  }
  locale = 'en';
  console.log('Gallery sorting checked: real metadata, both directions, stable ties, missing values, natural filenames, valid dates, no mutation and bilingual controls.');
  const { buildIllustrationProjects } = source('data/illustrationCatalog.ts');
  const bookSource = {
    id: 'test-book', title: { en: 'Test book', es: 'Libro de prueba' },
    description: { en: 'Test description', es: 'Descripción de prueba' },
    category: 'picture-book', kind: 'personal', role: { en: 'Illustration', es: 'Ilustración' },
    images: [
      { src: '/images/illustration/test-book/cover.webp', alt: localized, section: 'cover' },
      { src: '/images/illustration/test-book/page.webp', alt: localized, section: 'pages', caption: localized },
    ],
  };
  const dimensions = () => ({ width: 600, height: 800 });
  const builtBooks = buildIllustrationProjects([bookSource, { ...bookSource, id: 'another-book', category: 'characters', year: 2026,
    author: 'Test author', publisher: 'Test publisher', credits: localized, ageRange: localized, languages: ['English', 'Español'],
    synopsis: localized, rights: localized, links: [{ label: localized, url: 'https://example.com/book' }] }], dimensions);
  assert.equal(builtBooks[0].cover.src, bookSource.images[0].src);
  assert.equal(builtBooks[0].images[0].width, 600);
  assert.equal(buildIllustrationProjects([{ ...bookSource, cover: bookSource.images[1].src }], dimensions)[0].cover.src, bookSource.images[1].src);
  for (const [field, value, message] of [
    ['id', '__empty', /slug/], ['id', '../escape', /slug/], ['category', 'unknown', /category/],
    ['kind', 'fake-client', /kind/], ['title', { en: 'Only English' }, /en and es/],
    ['author', '', /author/], ['year', -1, /year/], ['year', 2026.5, /year/],
    ['languages', ['English', 'English'], /languages/], ['images', [], /at least one/],
    ['cover', '/images/illustration/missing.webp', /cover/],
    ['links', [{ label: localized, url: 'javascript:alert(1)' }], /HTTPS/],
    ['links', [{ label: localized, url: 'https://user:password@example.com/' }], /credentials/],
  ]) assert.throws(() => buildIllustrationProjects([{ ...bookSource, [field]: value }], dimensions), message);
  assert.throws(() => buildIllustrationProjects([bookSource, bookSource], dimensions), /unique/);
  assert.throws(() => buildIllustrationProjects([bookSource], () => undefined), /missing image dimensions/);
  for (const src of ['/images/wildlife/photo.webp', '/images/illustration/../private.webp', '/images/illustration/%2e%2e/photo.webp']) {
    assert.throws(() => buildIllustrationProjects([{ ...bookSource, images: [{ ...bookSource.images[0], src }] }], dimensions), /unique local WebP/);
  }
  assert.throws(() => buildIllustrationProjects([{ ...bookSource, images: [bookSource.images[0], bookSource.images[0]] }], dimensions), /unique local WebP/);
  assert.throws(() => buildIllustrationProjects([{ ...bookSource, images: [{ ...bookSource.images[0], section: 'wrong' }] }], dimensions), /section/);
  stubs['@/components/illustration/ChildrensIllustration.module.css'] = { default: new Proxy({}, { get: (_, key) => String(key) }) };
  stubs['@/components/illustration/IllustrationShell'] = { default: ({ children }) => react.createElement('div', null, children) };
  stubs['@/hooks/useDialog'] = { useDialog: () => ({ current: null }) };
  const illustration = source('data/childrensIllustration.ts');
  const illustrationLibrary = source('lib/illustration.ts');
  const illustrationRoute = source('app/(english)/my-art/childrens-book-illustrations/[book]/page.tsx');
  const BookPage = source('components/illustration/IllustrationBookPage.tsx').default;
  const BookCatalog = source('components/illustration/IllustrationCatalog.tsx').default;
  const BookGallery = source('components/illustration/IllustrationGallery.tsx').default;
  const savedBooks = illustration.illustrationProjects;
  try {
    for (const books of [[], [builtBooks[0]], builtBooks]) {
      illustration.illustrationProjects = books;
      assert.deepEqual(Array.from(illustrationRoute.generateStaticParams(), item => item.book),
        books.length ? books.map(book => book.id) : [illustration.EMPTY_ILLUSTRATION_SLUG]);
      for (locale of ['en', 'es']) {
        const base = `${locale === 'es' ? '/es' : ''}${illustration.illustrationPath}/`;
        const entries = sitemap().map(entry => entry.url);
        assert.equal(entries.includes(`https://www.camilalonart.com${base}`), books.length > 0);
        assert(!entries.some(url => url.includes('/childrens-book-illustrations/__empty/')));
        const rootMeta = localizeMetadata(illustrationLibrary.illustrationMetadata('en'), illustration.illustrationPath, locale);
        assert.equal(rootMeta.robots.index, books.length > 0);
        const markup = renderToStaticMarkup(react.createElement(BookCatalog));
        assert.equal((markup.match(/data-illustration-book=/g) || []).length, books.length);
        assert.equal(markup.includes('data-illustration-empty'), books.length === 0);
        for (const book of books) {
          const metadata = localizeMetadata(illustrationRoute.generateMetadata({ params: { book: book.id } }), `${illustration.illustrationPath}/${book.id}/`, locale);
          assert(metadata.title.absolute.startsWith(book.title[locale]));
          assert.equal(metadata.alternates.canonical, `https://www.camilalonart.com${base}${book.id}/`);
          assert.equal(metadata.robots.index, true);
          assert(entries.includes(metadata.alternates.canonical));
          assert.equal(illustrationLibrary.illustrationSchemas(locale, book)[0].associatedMedia.length, book.images.length);
          const detail = renderToStaticMarkup(react.createElement(BookPage, { project: book }));
          assert(detail.includes(book.title[locale]));
          assert.equal((detail.match(/aria-haspopup="dialog"/g) || []).length, book.images.length);
          assert.equal(detail.includes('Test publisher'), Boolean(book.publisher));
          assert.equal(detail.includes('https://example.com/book'), Boolean(book.links));
        }
      }
      if (!books.length) {
        const params = { book: illustration.EMPTY_ILLUSTRATION_SLUG };
        assert.equal(illustrationRoute.generateMetadata({ params }).robots.index, false);
        assert.throws(() => illustrationRoute.default({ params }), /NEXT_NOT_FOUND/);
      }
      assert.throws(() => illustrationRoute.generateMetadata({ params: { book: 'missing-book' } }), /NEXT_NOT_FOUND/);
    }
    locale = 'en';
    const renderCatalog = (query, category, sort) => {
      controlledState = [query, category, sort]; stateIndex = 0;
      return renderToStaticMarkup(react.createElement(BookCatalog));
    };
    assert.equal((renderCatalog('Test author', 'all', 'curated').match(/data-illustration-book=/g) || []).length, 1);
    assert.equal((renderCatalog('', 'characters', 'curated').match(/data-illustration-book=/g) || []).length, 1);
    assert(!renderCatalog('no-match', 'all', 'curated').includes('data-illustration-book'));
    const reordered = renderCatalog('', 'all', 'reverse');
    assert(reordered.indexOf('data-illustration-book="another-book"') < reordered.indexOf('data-illustration-book="test-book"'));
    controlledState = ['all', bookSource.images[0].src, 'reverse']; stateIndex = 0;
    const reader = BookGallery({ project: builtBooks[0] }).props.children[2];
    reader.props.onKeyDown({ key: 'ArrowRight', defaultPrevented: false, preventDefault() {} });
    assert.equal(controlledState[1], bookSource.images[1].src, 'Reader must follow sorted order and wrap');
    reader.props.onKeyDown({ key: 'ArrowRight', defaultPrevented: false, preventDefault() {} });
    assert.equal(controlledState[1], bookSource.images[0].src, 'Rapid reader navigation must use current selection');
    controlledState = ['pages', null, 'curated']; stateIndex = 0;
    const pageImages = renderToStaticMarkup(react.createElement(BookGallery, { project: builtBooks[0] }));
    assert.equal((pageImages.match(/aria-haspopup="dialog"/g) || []).length, 1, 'Section filters must exclude covers');
  } finally {
    controlledState = undefined;
    illustration.illustrationProjects = savedBooks;
    locale = 'en';
  }
  console.log('Illustration books checked: catalog validation, empty/single/multiple routes, metadata, sitemap, optional credits, search, filters, sorting and reader navigation.');
  const shop = source('data/shopDestinations.ts');
  const shopTexts = source('data/shopCopy.ts');
  const shopPages = source('components/shop/ShopPages.tsx');
  const shopRoute = source('app/(english)/shop/[country]/page.tsx');
  const originalShops = shop.shopDestinations;
  const demo = { slug: 'test-country', code: 'TC', name: { en: 'Test country', es: 'País de prueba' }, provider: null };
  assert.throws(() => shop.validateShopDestinations([]), /at least one/);
  assert.throws(() => shop.validateShopDestinations([demo, demo]), /duplicate/);
  assert.throws(() => shop.validateShopDestinations([{ ...demo, slug: '../escape' }]), /slug/);
  assert.throws(() => shop.validateShopDestinations([{ ...demo, name: { en: '', es: 'País' } }]), /names/);
  for (const url of ['javascript:alert(1)', 'http://example.com', '/relative', 'https://user:pass@example.com', 'https://www.camilalonart.com/shop/', 'https://localhost/shop/']) {
    assert.throws(() => shop.validateShopDestinations([{ ...demo, provider: { name: 'Test provider', url } }]));
  }
  try {
    for (const provider of [null, { name: 'Test provider', url: 'https://example.com/my-art?country=TC&collection=prints' }]) {
      const country = { ...demo, provider };
      shop.shopDestinations = [country];
      shop.validateShopDestinations(shop.shopDestinations);
      assert.equal(shopRoute.generateStaticParams()[0].country, demo.slug, 'Country routes must follow configuration');
      assert.throws(() => shopRoute.default({ params: { country: 'unknown' } }), /NEXT_NOT_FOUND/);
      assert.throws(() => shopRoute.generateMetadata({ params: { country: 'unknown' } }), /NEXT_NOT_FOUND/);
      for (locale of ['en', 'es']) {
        const path = `/shop/${demo.slug}/`;
        const prefix = locale === 'es' ? '/es' : '';
        const copy = shopTexts.shopCopy[locale];
        const metadata = localizeMetadata(shopRoute.generateMetadata({ params: { country: demo.slug } }), path, locale);
        assert.equal(metadata.robots.index, !!provider);
        assert.equal(metadata.alternates.canonical, `https://www.camilalonart.com${prefix}${path}`);
        assert.equal(sitemap().some(entry => entry.url.endsWith(`${prefix}${path}`)), !!provider);
        const indexMarkup = renderToStaticMarkup(react.createElement(shopPages.ShopIndex));
        assert(indexMarkup.includes(`href="${prefix}${path}"`));
        const countryMarkup = renderToStaticMarkup(react.createElement(shopPages.ShopCountry, { country }));
        assert(countryMarkup.includes(country.name[locale]));
        assert.equal(countryMarkup.includes('data-shop-outbound'), !!provider);
        assert(countryMarkup.includes(provider ? copy.continue : copy.pendingText));
        assert(!countryMarkup.includes('<form') && !countryMarkup.includes('http-equiv="refresh"'));
        if (provider) {
          assert(countryMarkup.includes('href="https://example.com/my-art?country=TC&amp;collection=prints"'));
          assert(countryMarkup.includes(copy.externalNote));
        }
      }
    }
  } finally {
    shop.shopDestinations = originalShops;
    locale = 'en';
  }
  console.log('Shop checked: country configuration, invalid URLs, pending/active links, bilingual pages, static routes, metadata and sitemap.');
  const { validateArtCollaborations, collaborationPainting } = source('lib/artCollaborations.ts');
  const artStub = stubs['@/data/artPortfolio'].default;
  const texts = { en: 'Test collaboration', es: 'Colaboración de prueba' };
  const painting = { id: 'original', title: 'Original painting', images: ['/images/original.webp'] };
  const originalCollection = { id: 'test-series', paintings: [painting] };
  const collabImage = { src: '/images/cover.webp', width: 600, height: 900, alt: texts };
  const book = {
    id: 'test-book', type: 'book-cover', title: texts, description: texts,
    images: [collabImage, { ...collabImage, src: '/images/spread.webp', width: 1200, height: 600 }],
    painting: { collectionId: 'test-series', paintingId: 'original' },
    credits: [{ name: 'Test author', role: { en: 'Author', es: 'Autoría' } }],
    publication: 'Test publisher', year: 2026, externalUrl: 'https://example.com/book',
  };
  validateArtCollaborations([], []);
  validateArtCollaborations([book], [originalCollection]);
  assert.equal(collaborationPainting(book, [originalCollection]).href, '/art/test-series/original/');
  for (const [change, error] of [
    [{ type: 'unknown' }, /unknown type/],
    [{ title: { en: 'Only English' } }, /title.es/],
    [{ images: [{ ...collabImage, width: 0 }] }, /dimensions/],
    [{ images: [collabImage, collabImage] }, /duplicate image/],
    [{ images: [{ ...collabImage, src: '/images/../private.webp' }] }, /invalid.*image/],
    [{ images: [{ ...collabImage, alt: { en: 'Only English' } }] }, /image.alt.es/],
    [{ externalUrl: 'javascript:alert(1)' }, /HTTPS/],
    [{ painting: { collectionId: 'test-series', paintingId: 'missing' } }, /unknown painting/],
    [{ year: 0 }, /invalid year/],
  ]) assert.throws(() => validateArtCollaborations([{ ...book, ...change }], [originalCollection]), error);
  assert.throws(() => validateArtCollaborations([book, book], [originalCollection]), /duplicate ID/);
  const savedTranslation = stubs['@/i18n/TranslationContext'];
  const savedImage = stubs['@/components/SecureImage'];
  const savedModal = stubs['@/components/ImageModal'];
  const dictionaries = Object.fromEntries(['en', 'es'].map(language => [language, {
    artContent: JSON.parse(fs.readFileSync(path.join(project, `src/i18n/locales/art-content.${language}.json`), 'utf8')),
  }]));
  stubs['@/i18n/TranslationContext'] = { useTranslation: () => ({
    locale, t: key => {
      const value = key.split('.').reduce((value, part) => value?.[part], dictionaries[locale]);
      assert.equal(typeof value, 'string', `Missing collaboration translation ${key}`);
      return value;
    },
  }) };
  stubs['@/components/art/ArtNav'] = { default: () => null };
  const collaborationImages = [];
  let modalProps;
  stubs['@/components/SecureImage'] = { default: props => { collaborationImages.push(props); return null; } };
  stubs['@/components/ImageModal'] = { default: props => { modalProps = props; return null; } };
  const CollaborationsPage = source('components/art/CollaborationsPage.tsx').default;
  const renderCollaborations = () => {
    stateIndex = 0;
    modalProps = undefined;
    collaborationImages.length = 0;
    return renderToStaticMarkup(react.createElement(CollaborationsPage));
  };
  try {
    artStub.collections = [originalCollection];
    for (const entries of [[], [book], [
      book,
      { ...book, id: 'test-music', type: 'album-art', images: [{ ...collabImage, width: 900 }] },
      { id: 'test-writing', type: 'editorial', title: texts, description: texts, images: [], excerpt: texts },
    ]]) {
      artStub.collaborations = entries;
      const metadataFile = path.join(project, 'src/app/(english)/art/collaborations/layout.tsx');
      modules.delete(metadataFile);
      const metadata = load(metadataFile).metadata;
      assert.equal(metadata.robots.index, entries.length > 0);
      assert.equal(sitemap().some(item => item.url.endsWith('/art/collaborations/')), entries.length > 0);
      for (locale of ['en', 'es']) {
        controlledState = [null];
        const markup = renderCollaborations();
        assert(markup.includes('id="collaborations-list"') && markup.includes('aria-labelledby="collaborations-list-heading"'));
        assert(markup.includes(dictionaries[locale].artContent.collaborations.browse));
        if (!entries.length) {
          assert(markup.includes(dictionaries[locale].artContent.collaborations.emptyNote));
        }
        for (const type of new Set(entries.map(entry => entry.type))) {
          assert(markup.includes(dictionaries[locale].artContent.collaborations[type].title.replace('&', '&amp;')));
        }
        assert.equal((markup.match(/data-collaboration="/g) || []).length, entries.length);
        assert(markup.includes(`href="${locale === 'es' ? '/es' : ''}/art/contact/"`));
        if (entries.length) {
          assert(markup.includes(`href="${locale === 'es' ? '/es' : ''}/art/test-series/original/"`));
          assert(markup.includes('href="https://example.com/book"') && markup.includes('rel="noopener noreferrer"'));
          assert(markup.includes('Test author') && markup.includes('Test publisher'));
          assert(collaborationImages.every(image => image.objectFit === 'contain'));
          for (const image of entries.flatMap(entry => entry.images)) assert(markup.includes(`aspect-ratio:${image.width} / ${image.height}`));
        }
      }
    }
    artStub.collaborations = [book];
    controlledState = [{ projectId: book.id, index: 0 }];
    renderCollaborations();
    modalProps.onPrevious();
    renderCollaborations();
    assert.equal(modalProps.src, book.images[1].src, 'Previous must wrap within this collaboration');
    modalProps.onNext();
    renderCollaborations();
    assert.equal(modalProps.src, book.images[0].src);
    locale = 'en';
    renderCollaborations();
    assert.equal(modalProps.alt, texts.en);
    assert.equal(controlledState[0].index, 0, 'Locale change must preserve the selected image');
    modalProps.onClose();
    renderCollaborations();
    assert.equal(modalProps, undefined);
    artStub.collaborations = [{ ...book, images: [collabImage] }];
    controlledState = [{ projectId: book.id, index: 0 }];
    renderCollaborations();
    assert.equal(modalProps.onNext, undefined);
    assert.equal(modalProps.onPrevious, undefined);
  } finally {
    artStub.collections = [];
    artStub.collaborations = [];
    controlledState = undefined;
    stateIndex = 0;
    locale = 'en';
    stubs['@/i18n/TranslationContext'] = savedTranslation;
    stubs['@/components/SecureImage'] = savedImage;
    stubs['@/components/ImageModal'] = savedModal;
    delete stubs['@/components/art/ArtNav'];
  }
  console.log('Art collaborations checked: empty/mixed formats, EN/ES content, full image ratios, credits, painting links, modal navigation, metadata and sitemap.');
  } finally {
    for (const [id, value] of Object.entries(savedAvailability)) availability[id].comingSoon = value;
  }
}

checkLocalFonts();
if (process.argv.includes('--fonts-only')) process.exit(0);
checkEventSource();
if (process.argv.includes('--events-only')) process.exit(0);

const root = path.resolve(__dirname, '..', 'out');
const origin = 'https://www.camilalonart.com';
const decode = text => text.replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  .replace(/&#x([a-f0-9]+);/gi, (_, value) => String.fromCodePoint(parseInt(value, 16)))
  .replace(/&#(\d+);/g, (_, value) => String.fromCodePoint(Number(value)));
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => decode(match[1]));
const failures = [];
const { source: availabilitySource } = require('./check-section-availability.cjs').createHarness();
const { getComingSoonSection, sectionAvailability, comingSoonCopy } = availabilitySource('config/sectionAvailability.ts');
function readStaticData(name) {
  const file = path.resolve(__dirname, '..', 'src', 'data', name);
  const exports = {};
  runInNewContext(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText, { exports, URL }, { filename: file });
  return exports;
}
const eventContent = readStaticData('eventPhotography.ts').eventPhotography;
const illustrationInput = readStaticData('illustrationBooks.ts').illustrationBooks;
const { homeAppearance, homePalettes } = readStaticData('homePalettes.ts');
const { shopDestinations } = readStaticData('shopDestinations.ts');
const everydayCollections = JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', 'src', 'data', 'everydayPhotography.generated.json'), 'utf8')).collections;

function check(condition, message) {
  if (!condition) failures.push(message);
}

function checkPausedRoute(route, html) {
  const pathname = `/${route.replace(/\\/g, '/').replace(/index\.html$/, '').replace(/^\/+/, '')}`;
  const section = getComingSoonSection(pathname);
  if (!section) return false;
  const locale = pathname.startsWith('/es/') ? 'es' : 'en';
  const main = html.match(/<main\b[^>]*id="main-content"[^>]*>[\s\S]*?<\/main>/)?.[0] || '';
  check(main.includes(`data-coming-soon="${section}"`), `Missing prerendered placeholder in main: ${route}`);
  check((html.match(/<main\b/g) || []).length === 1 && (html.match(/<h1\b/g) || []).length === 1, `Placeholder needs one main and heading: ${route}`);
  check(decode(main).includes(sectionAvailability[section].title[locale]) && main.includes(comingSoonCopy[locale].heading), `Wrong placeholder language/section: ${route}`);
  check(!/<form\b|<img\b|application\/ld\+json/.test(main), `Original content rendered inside placeholder: ${route}`);
  check(html.includes(`<html lang="${locale}"`), `Wrong placeholder document language: ${route}`);
  check(/<meta name="robots" content="[^"]*noindex/.test(html), `Paused page must be noindex: ${route}`);
  check(!urls.includes(`${origin}${pathname}`), `Paused page in sitemap: ${route}`);
  // Empty static-export sentinels retain their existing gallery canonical.
  const canonicalPath = pathname.endsWith('/__empty/')
    ? pathname.replace(/\/__empty\/$/, pathname.includes('/photography/events/') ? '/gallery/' : '/')
    : pathname;
  check(html.includes(`<link rel="canonical" href="${origin}${canonicalPath}"`), `Wrong paused canonical: ${route}`);
  for (const language of ['en', 'es', 'x-default']) {
    check(new RegExp(`href[Ll]ang="${language}"`).test(html), `Missing paused ${language} alternate: ${route}`);
  }
  const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1] || '');
  check(title.includes(sectionAvailability[section].title[locale]) && title.includes(comingSoonCopy[locale].heading), `Wrong paused title: ${route}`);
  check(main.includes(`href="${locale === 'es' ? '/es/' : '/'}"`), `Missing localized placeholder home link: ${route}`);
  check(main.includes(locale === 'es' ? 'Cambiar idioma' : 'Change language'), `Missing placeholder language switcher: ${route}`);
  return true;
}

function contrastRatio(first, second) {
  const luminance = hex => {
    const [red, green, blue] = hex.slice(1).match(/../g).map(channel => {
      const value = parseInt(channel, 16) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return red * 0.2126 + green * 0.7152 + blue * 0.0722;
  };
  const a = luminance(first), b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

for (const palette of homePalettes) {
  const colors = palette.colors;
  for (const background of ['background', 'surface']) {
    for (const foreground of ['ink', 'muted', 'accent', 'secondary', 'tertiary', 'field-border']) {
      check(contrastRatio(colors[foreground], colors[background]) >= (foreground === 'field-border' ? 3 : 4.5),
        `Insufficient palette contrast: ${palette.id} ${foreground}/${background}`);
    }
  }
  for (const action of [colors.action || colors.accent, colors['action-hover'] || colors['accent-hover']]) {
    check(contrastRatio(colors['on-accent'], action) >= 4.5, `Insufficient button contrast: ${palette.id}`);
  }
  if (palette.sourceUrl) {
    const sourceColors = new URL(palette.sourceUrl).pathname.split('/').pop().split('-').map(hex => `#${hex}`);
    check(JSON.stringify(sourceColors) === JSON.stringify(palette.swatches),
      `Palette samples must match their attributed source: ${palette.id}`);
  }
}

function destinationExists(href) {
  if (!href.startsWith('/') || href.startsWith('//')) return true;
  const target = path.join(root, decodeURIComponent(href.split(/[?#]/)[0]));
  return fs.existsSync(target) || fs.existsSync(`${target}.html`);
}

function* pages(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory() && entry.name !== '_next') yield* pages(file);
    else if (entry.name === 'index.html') yield file;
  }
}

assert(urls.length > 0, 'The sitemap must contain published pages.');
for (const url of urls) {
  const pathname = new URL(url).pathname;
  check(!getComingSoonSection(pathname), `Paused route must be excluded from sitemap: ${url}`);
  const file = path.join(root, decodeURIComponent(pathname), 'index.html');
  if (!fs.existsSync(file)) {
    failures.push(`Missing sitemap destination: ${url}`);
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  check(html.includes(`<link rel="canonical" href="${url}"`), `Wrong canonical: ${url}`);
  check(!/<meta name="robots" content="[^"]*noindex/.test(html), `Noindex page in sitemap: ${url}`);
  check(/<meta name="description" content="[^"]+"/.test(html), `Missing description: ${url}`);
  check((html.match(/<h1[\s>]/g) || []).length === 1, `Expected one h1: ${url}`);
  check(html.includes(`<html lang="${pathname.startsWith('/es/') ? 'es' : 'en'}"`), `Wrong document language: ${url}`);
  for (const locale of ['en', 'es', 'x-default']) {
    check(new RegExp(`href[Ll]ang="${locale}"`).test(html), `Missing ${locale} alternate: ${url}`);
  }
}

let pageCount = 0;
for (const file of pages(root)) {
  const html = fs.readFileSync(file, 'utf8');
  const route = path.relative(root, file);
  checkPausedRoute(route, html);
  pageCount++;
  check(!html.includes('&amp;nearr;'), `Email action must render its arrow, not a literal entity: ${route}`);
  for (const match of html.matchAll(/<(?:a|img|form|button)\b[^>]*?\s(?:href|src|action|formaction)="([^"]+)"/g)) {
    const target = decode(match[1]);
    const host = new URL(target, origin).hostname.toLowerCase();
    check(!/^(?:localhost\.?|.*\.localhost\.?|127(?:\.\d+){3}|0\.0\.0\.0|\[::1\])$/.test(host),
      `Localhost destination must not be published: ${target} in ${route}`);
    check(destinationExists(target), `Missing link/image ${target} in ${route}`);
    const isTechPage = /^(?:es[\\/])?tech[\\/]/.test(route);
    const isPausedTechEntry = sectionAvailability.tech.comingSoon
      && /^(?:es[\\/])?index\.html$/.test(route)
      && /^\/(?:es\/)?tech\/engineering\/$/.test(target);
    if (!isTechPage && !isPausedTechEntry) {
      check(!/^\/(?:es\/)?tech(?:\/|$)/.test(target), `Unlisted tech link exposed in ${route}: ${target}`);
    }
  }
  for (const match of html.matchAll(/\bsrc[Ss]et="([^"]+)"/g)) {
    for (const candidate of decode(match[1]).split(/,\s*/)) {
      const target = candidate.trim().replace(/\s+\d+(?:\.\d+)?[wx]$/, '');
      check(destinationExists(target), `Missing responsive image ${target} in ${route}`);
    }
  }
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(match[1]);
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
      failures.push(`Invalid JSON-LD in ${route}: ${error.message}`);
    }
  }
}

for (const route of ['photography/pets', 'photography/headshots', 'photography/family-maternity']) {
  for (const prefix of ['', 'es/']) {
    const html = fs.readFileSync(path.join(root, prefix, route, 'index.html'), 'utf8');
    check(html.includes('"@type":"Service"'), `Missing Service schema: ${prefix}${route}`);
    check(html.includes('"@type":"BreadcrumbList"'), `Missing breadcrumbs: ${prefix}${route}`);
    if (route === 'photography/headshots') {
      const hero = html.match(/<section\b[^>]*data-headshots-hero[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
      check(hero.includes('main-portrait') && hero.includes('inset-portrait') && hero.includes('<img')
        && !hero.includes('collagecopy'), `Headshots hero must show individual editorial portraits: ${prefix}`);
      check(hero.includes(`href="/${prefix}photography/headshots/gallery/"`) && hero.includes('aria-haspopup="dialog"'),
        `Headshots hero needs gallery and inquiry actions: ${prefix}`);
      const portfolio = html.match(/<section\b[^>]*id="headshots-portfolio"[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
      check((portfolio.match(/<img\b/g) || []).length === 6 && (portfolio.match(/<a\b/g) || []).length === 7,
        `Headshots selection needs six linked portraits and a gallery link: ${prefix}`);
      for (const option of ['plain', 'creative']) {
        check(html.includes(`data-headshots-package="${option}"`), `Missing headshots package action ${option}: ${prefix}`);
      }
      check(html.includes('$300') && html.includes('$200'), `Headshots redesign must preserve package prices: ${prefix}`);
      check(html.includes('id="headshot-name"') && html.includes('id="contact-section"'),
        `Headshots redesign must preserve the inquiry form: ${prefix}`);
    }
    if (route === 'photography/pets') {
      const invitation = html.match(/<section\b[^>]*data-pet-invitation[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
      check(invitation.includes(`href="/${prefix}photography/pets/gallery/"`), `Missing relative pet gallery link: ${prefix}`);
      check(invitation.includes('aria-haspopup="dialog"'), `Missing pet contact chooser: ${prefix}`);
      check(!/<(?:ol|details)\b/.test(invitation), `Pet invitation must not render numbered instructions or FAQs: ${prefix}`);
    }
  }
}

const homepage = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const techRoutes = ['engineering', 'experience', 'courses'];
for (const prefix of ['', 'es/']) {
  for (const name of techRoutes) {
    const route = `${prefix}tech/${name}/`;
    const file = path.join(root, route, 'index.html');
    check(fs.existsSync(file), `Missing tech page: ${route}`);
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, 'utf8');
    check(/<meta name="robots" content="[^"]*noindex/.test(html), `Tech page must be noindex: ${route}`);
    check(!urls.includes(`${origin}/${route}`), `Unlisted tech page in sitemap: ${route}`);
    check(html.includes(`<html lang="${prefix ? 'es' : 'en'}"`), `Wrong tech language: ${route}`);
    check((html.match(/<h1[\s>]/g) || []).length === 1, `Expected one tech h1: ${route}`);
    check(html.includes(`<link rel="canonical" href="${origin}/${route}"`), `Wrong tech canonical: ${route}`);
    for (const locale of ['en', 'es', 'x-default']) {
      check(new RegExp(`href[Ll]ang="${locale}"`).test(html), `Missing tech ${locale} alternate: ${route}`);
    }
    if (checkPausedRoute(route, html)) continue;
    for (const destination of techRoutes) {
      check(html.includes(`href="/${prefix}tech/${destination}/"`), `Missing tech navigation ${destination}: ${route}`);
    }
    check(!html.includes('techContent.'), `Unresolved tech translation: ${route}`);
    if (name === 'courses') {
      check(!/\$(999|799|1499)/.test(html), `Legacy placeholder course price: ${route}`);
      check(!/<form[\s>]/.test(html), `Unexpected course registration form: ${route}`);
    }
  }
}
for (const prefix of ['', 'es/']) {
  const home = fs.readFileSync(path.join(root, prefix, 'index.html'), 'utf8');
  check(!home.includes('Raíces colombianas.') && !home.includes('Colombian roots.'),
    `Homepage must not restore the removed location tagline: ${prefix}`);
  const paletteSelector = home.match(/<section\b[^>]*data-home-palette-selector[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
  if (homeAppearance.showPaletteSelector) {
    check((paletteSelector.match(/type="radio"/g) || []).length === homePalettes.length,
      `Homepage must show every palette as a directly selectable choice: ${prefix}`);
    check(home.indexOf('id="home-palettes"') < home.indexOf('id="home-heading"'),
      `Homepage palettes must be discoverable before the introduction: ${prefix}`);
    for (const palette of homePalettes) {
      check(paletteSelector.includes(`data-palette-choice="${palette.id}"`) && decode(paletteSelector).includes(palette.name[prefix ? 'es' : 'en']),
        `Missing visual palette choice ${palette.id}: ${prefix}`);
      check(decode(paletteSelector).includes(palette.backgroundName[prefix ? 'es' : 'en']),
        `Palette cards must describe their background: ${palette.id}: ${prefix}`);
    }
  } else {
    check(!paletteSelector, `Homepage palette selector should respect its visibility setting: ${prefix}`);
    check(home.includes(`data-home-palette="${homeAppearance.defaultPalette}"`),
      `Homepage must use the configured palette when its selector is hidden: ${prefix}`);
  }
  const homeFooter = home.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0] || '';
  for (const contact of [
    'mailto:bycamilalonart@gmail.com', 'https://instagram.com/camilalonart',
    'https://instagram.com/camilonart', 'https://linkedin.com/in/camilalonart', 'tel:+1-672-338-9307',
  ]) {
    check(homeFooter.includes(`href="${contact}"`), `Missing homepage footer contact ${contact}: ${prefix}`);
  }
  check(home.includes('id="inquiry-interest"'), `Missing inquiry planner: ${prefix}`);
  const homepageOrder = ['contact', 'art-portfolio', 'work-with-me', 'personal-work', 'engineering', 'design']
    .map(id => home.indexOf(`id="${id}"`));
  check(homepageOrder.every((position, index) => position >= 0 && (!index || position > homepageOrder[index - 1])),
    `Contact and art portfolio must precede the discipline sections: ${prefix}`);
  check(!home.includes('id="explore"') && !home.includes('href="#explore"') && !home.includes('<details'),
    `Homepage must not render the removed shortcut directory or FAQ: ${prefix}`);
  const artPortfolio = home.match(/<section\b[^>]*id="art-portfolio"[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
  check(artPortfolio.includes(`href="/${prefix}art/"`), `Missing leading art portfolio destination: ${prefix}`);
  check(artPortfolio.includes('<img') && artPortfolio.includes('tile-image') && artPortfolio.includes('tile-copy')
    && artPortfolio.includes('id="art-portfolio-heading"'),
    `Art portfolio must be a full image-led section, not a standalone button: ${prefix}`);
  const sectionLabels = prefix
    ? ['01 / Conversemos', '02 / Arte', '03 / Fotografía', '04 / Arte y experiencias', '05 / Ingeniería y tech', '06 / Diseño']
    : ['01 / Get in touch', '02 / Art', '03 / Photography', '04 / Art &amp; experiences', '05 / Engineering &amp; tech', '06 / Design'];
  const labelPositions = sectionLabels.map(label => home.indexOf(label));
  check(labelPositions.every((position, index) => position >= 0 && (!index || position > labelPositions[index - 1])),
    `Homepage section numbers must match contact, art portfolio, photography and remaining sections: ${prefix}`);
  check(home.includes('<option value="other">'), `Missing open-ended contact option: ${prefix}`);
  const designSection = home.match(/<section\b[^>]*id="design"[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
  check(designSection.includes(`href="/${prefix}creative-services/"`), `Homepage design must link to its directory: ${prefix}`);
  for (const service of ['brand-identity', 'brand-content', 'ux-ui-design']) {
    check(designSection.includes(`href="/${prefix}creative-services/${service}/"`),
      `Homepage design must expose ${service}: ${prefix}`);
  }
  const engineeringSection = home.match(/<section\b[^>]*id="engineering"[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
  check(!engineeringSection.includes(prefix ? 'Mi trabajo en software' : 'My work in software'),
    `Engineering section must not restore the removed biography: ${prefix}`);
  const designDirectory = fs.readFileSync(path.join(root, prefix, 'creative-services/index.html'), 'utf8');
  const designPaused = checkPausedRoute(`${prefix}creative-services/`, designDirectory);
  const designFooter = designDirectory.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0] || '';
  if (!designPaused) {
    check(designFooter.includes('mailto:bycamilalonart@gmail.com') && designFooter.includes('Instagram') && designFooter.includes('LinkedIn'),
      `Design directory must retain its contact and social footer: ${prefix}`);
    check((designDirectory.match(/data-design-service="/g) || []).length === 3, `Design directory must have exactly three services: ${prefix}`);
  }
  for (const visual of ['branding', 'content', 'ux']) {
    const illustration = designDirectory.match(new RegExp(`<div\\b[^>]*data-design-visual="${visual}"[^>]*>([\\s\\S]*?)<\\/div>`))?.[1] || '';
    const expected = visual === 'branding' ? 'Aa.' : visual === 'content'
      ? (prefix ? 'Tu historia, en foco.' : 'Your story, in focus.') : 'data-design-motif="alfred-inspired"';
    if (!designPaused) check(illustration.includes(expected) && !illustration.includes('<img'),
      `Design directory must retain its editorial ${visual} card, not a project photograph: ${prefix}`);
    const homeIllustration = designSection.match(new RegExp(`<div\\b[^>]*data-design-visual="${visual}"[^>]*>([\\s\\S]*?)<\\/div>`))?.[1] || '';
    check(homeIllustration.includes(expected) && !homeIllustration.includes('<img') && (designPaused || homeIllustration === illustration),
      `Homepage design must reuse the directory's ${visual} illustration: ${prefix}`);
  }
  for (const service of ['', 'brand-identity/', 'brand-content/', 'ux-ui-design/']) {
    const route = `${prefix}creative-services/${service}`;
    const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
    if (checkPausedRoute(route, html)) continue;
    check(html.includes('id="design-navigation-links"') && html.includes('aria-controls="design-navigation-links"'),
      `Missing responsive design navigation: ${route}`);
    check(!/<meta name="robots" content="[^"]*noindex/.test(html), `Design service must be indexable: ${route}`);
    if (!designPaused) check(designDirectory.includes(`href="/${route}"`), `Missing design directory destination: ${route}`);
    for (const sibling of ['', 'brand-identity/', 'brand-content/', 'ux-ui-design/']) {
      check(html.includes(`href="/${prefix}creative-services/${sibling}"`), `Missing design sibling link ${sibling}: ${route}`);
    }
    if (service !== 'ux-ui-design/') {
      check(html.includes('id="design-contact"') && html.includes('mailto:bycamilalonart@gmail.com?subject='),
        `Missing design contact destination: ${route}`);
    }
    if (service === 'brand-identity/' || service === 'brand-content/') {
      const related = html.match(/<section\b[^>]*data-design-related[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
      check((related.match(/data-design-visual="/g) || []).length === 2 && related.includes(`href="/${prefix}creative-services/"`),
        `Design service must end with two illustrated related destinations and a directory link: ${route}`);
    }
  }
  for (const section of ['design', 'engineering']) {
    check(home.includes(`id="${section}"`), `Missing independent ${section} section: ${prefix}`);
  }
  const homeNav = home.match(/<nav\b[^>]*id="home-navigation-links"[^>]*>[\s\S]*?<\/nav>/)?.[0] || '';
  check(!/href="#/.test(homeNav), `Homepage header must open destinations instead of page sections: ${prefix}`);
  for (const destination of ['art', 'photography', 'art-experiences', 'creative-services']) {
    check(homeNav.includes(`href="/${prefix}${destination}/"`), `Missing homepage header destination ${destination}: ${prefix}`);
  }
  check(homeNav.includes(prefix ? '>Fotografía<' : '>Photography<'), `Homepage header must use the Photography label: ${prefix}`);
  const techDestination = sectionAvailability.tech.comingSoon ? `/${prefix}tech/engineering/` : 'https://linkedin.com/in/camilalonart';
  check(homeNav.includes('href="mailto:bycamilalonart@gmail.com"') && homeNav.includes(`href="${techDestination}"`),
    `Homepage header must retain direct contact and engineering destinations: ${prefix}`);
  check(engineeringSection.includes(`href="${techDestination}"`), `Wrong homepage Tech destination: ${prefix}`);
  if (sectionAvailability.tech.comingSoon) {
    check(engineeringSection.includes(comingSoonCopy[prefix ? 'es' : 'en'].heading)
      && !engineeringSection.includes(prefix ? 'Ver LinkedIn' : 'View LinkedIn'), `Paused Tech CTA must describe its local destination: ${prefix}`);
  }
  check(!home.includes('id="about"') && !home.includes('href="#about"'), `Homepage should not render the former biography section: ${prefix}`);
  const personalWork = home.match(/<section\b[^>]*id="personal-work"[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
  check(personalWork.includes(`href="/${prefix}shop/"`) && personalWork.includes('data-discipline="shop"'),
    `Section 04 must expose the art shop: ${prefix}`);
  const shopIndex = fs.readFileSync(path.join(root, prefix, 'shop/index.html'), 'utf8');
  check((shopIndex.match(/data-shop-country=/g) || []).length === shopDestinations.length, `Shop must list configured countries: ${prefix}`);
  check(/<meta name="robots" content="[^"]*noindex/.test(shopIndex) === !shopDestinations.some(country => country.provider),
    `Incorrect shop indexing: ${prefix}`);
  for (const country of shopDestinations) {
    const route = `${prefix}shop/${country.slug}/`;
    const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
    check(shopIndex.includes(`href="/${route}"`), `Missing country link: ${route}`);
    check(html.includes(`data-shop-destination="${country.slug}"`), `Wrong country destination: ${route}`);
    check(html.includes(`<html lang="${prefix ? 'es' : 'en'}"`), `Wrong shop language: ${route}`);
    check(decode(html).includes(country.name[prefix ? 'es' : 'en']), `Missing localized country: ${route}`);
    check(html.includes(`<link rel="canonical" href="${origin}/${route}"`), `Wrong shop canonical: ${route}`);
    check((html.match(/<h1[\s>]/g) || []).length === 1, `Expected one country heading: ${route}`);
    check(html.includes('data-shop-outbound') === !!country.provider, `Incorrect country link availability: ${route}`);
    check(/<meta name="robots" content="[^"]*noindex/.test(html) === !country.provider, `Incorrect country indexing: ${route}`);
    check(urls.includes(`${origin}/${route}`) === !!country.provider, `Incorrect country sitemap policy: ${route}`);
  }
  const artOrder = ['art', 'art-experiences', 'wildlife', 'everyday']
    .map(id => personalWork.indexOf(`data-discipline="${id}"`));
  check(artOrder.every((position, index) => position >= 0 && (!index || position > artOrder[index - 1])),
    `Incorrect personal art card order: ${prefix}`);
  check(personalWork.includes(prefix ? 'Experiencias y clases de arte' : 'Art Experiences &amp; Classes'),
    `Art experiences card must include classes: ${prefix}`);
  check(personalWork.includes(`href="/${prefix}my-art/everyday-photography/"`), `Missing everyday photography card in personal work: ${prefix}`);
  check(personalWork.includes('data-discipline="everyday"'), `Missing everyday photography tile: ${prefix}`);
  check(personalWork.includes(`href="/${prefix}my-art/childrens-book-illustrations/"`),
    `Missing children's illustration entry in personal work: ${prefix}`);
  const illustration = fs.readFileSync(path.join(root, prefix, 'my-art/childrens-book-illustrations/index.html'), 'utf8');
  if (!checkPausedRoute(`${prefix}my-art/childrens-book-illustrations/`, illustration)) {
    check(illustration.includes(`<html lang="${prefix ? 'es' : 'en'}"`),
      `Wrong children's illustration language: ${prefix}`);
    check((illustration.match(/<h1[\s>]/g) || []).length === 1,
      `Children's illustration page needs one heading: ${prefix}`);
    check(illustration.includes('aria-controls="illustration-navigation"'),
      `Children's illustration page needs mobile navigation: ${prefix}`);
    check(illustration.includes('id="illustration-process"') && illustration.includes('id="illustration-contact"'),
      `Illustration section must include process and contact: ${prefix}`);
    check((illustration.match(/data-illustration-book=/g) || []).length === illustrationInput.length,
      `Illustration catalog must match the real books: ${prefix}`);
    check(illustration.includes('"@type":"CollectionPage"'), `Missing illustration catalog schema: ${prefix}`);
    check(illustration.includes('data-illustration-empty') === !illustrationInput.length,
      `Illustration empty state must match its catalog: ${prefix}`);
    check(/<meta name="robots" content="[^"]*noindex/.test(illustration) === !illustrationInput.length,
      `Incorrect illustration indexing policy: ${prefix}`);
  }
  check(!urls.some(url => url.includes('/childrens-book-illustrations/__empty/')), 'Empty book sentinel must stay out of sitemap');
  for (const book of illustrationInput) {
    const route = `${prefix}my-art/childrens-book-illustrations/${book.id}/`;
    const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
    if (checkPausedRoute(route, html)) continue;
    check((html.match(/<h1[\s>]/g) || []).length === 1 && html.includes('"@type":"CreativeWork"'),
      `Book page must have one heading and real structured data: ${route}`);
    check((html.match(/aria-haspopup="dialog"/g) || []).length === book.images.length,
      `Book gallery must include every configured illustration: ${route}`);
    check(urls.includes(`${origin}/${route}`), `Book missing from sitemap: ${route}`);
    check(illustration.includes(`href="/${route}"`), `Book missing from catalog: ${route}`);
  }
  check(personalWork.includes(prefix ? 'Colección en preparación' : 'Collection in preparation') === !everydayCollections.length,
    `Everyday homepage status must match published collections: ${prefix}`);
  const everydayBase = `${prefix}my-art/everyday-photography/`;
  const everydayHome = fs.readFileSync(path.join(root, everydayBase, 'index.html'), 'utf8');
  check(everydayHome.includes('"@type":"CollectionPage"'), `Missing everyday collection index schema: ${prefix}`);
  check(everydayHome.includes('id="collections"'), `Missing everyday collection list: ${prefix}`);
  check(/<meta name="robots" content="[^"]*noindex/.test(everydayHome) === !everydayCollections.length,
    `Everyday indexing must reflect published content: ${prefix}`);
  for (const collection of everydayCollections) {
    const route = `${everydayBase}${collection.slug}/`;
    const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
    check(everydayHome.includes(`href="/${route}"`), `Missing auto-discovered everyday collection: ${route}`);
    check(html.includes('"@type":"ImageGallery"'), `Missing everyday photo schema: ${route}`);
    check((html.match(/<button[^>]*aria-haspopup="dialog"/g) || []).length === collection.photos.length,
      `Everyday photo count must match discovered files: ${route}`);
    check(html.includes('id="everyday-content"'), `Missing everyday gallery content: ${route}`);
    check((html.match(/<main[\s>]/g) || []).length === 1, `Everyday pages must not nest main landmarks: ${route}`);
    check(urls.includes(`${origin}/${route}`), `Missing published everyday collection in sitemap: ${route}`);
  }
  const everydayEmptyPath = path.join(root, everydayBase, '__empty', 'index.html');
  if (!everydayCollections.length) {
    const emptyHtml = fs.readFileSync(everydayEmptyPath, 'utf8');
    check(/<meta name="robots" content="[^"]*noindex/.test(emptyHtml) && emptyHtml.includes('NEXT_NOT_FOUND'),
      `Empty everyday placeholder must be a noindex not-found page: ${prefix}`);
  } else {
    check(!fs.existsSync(everydayEmptyPath), `Unexpected empty everyday placeholder: ${prefix}`);
  }
  check(!urls.some(url => url.includes('/everyday-photography/__empty/')), 'Everyday placeholder must not appear in sitemap.');
  // Owner decision: every homepage tile is a black-and-white photograph with its title overlaid.
  const tileCount = name => (home.match(new RegExp(`class="[^"]*\\b${name}\\b`, 'g')) || []).length;
  const tileRules = selector => [...home.matchAll(new RegExp(`${selector}\\{([^}]*)\\}`, 'g'))].map(match => match[1]);
  const onlyValue = (rules, property, value) => rules.some(rule => rule.includes(`${property}:${value}`))
    && rules.every(rule => !rule.includes(`${property}:`) || rule.includes(`${property}:${value}`));
  check(tileCount('tile-image') > 0 && tileCount('tile-image') === tileCount('tile-copy'), `Every homepage tile needs a photograph: ${prefix}`);
  check(onlyValue(tileRules('\\.tile-image'), 'position', 'absolute'), `Homepage tile titles must overlay their photographs: ${prefix}`);
  check(onlyValue(tileRules('\\.tile-image img'), 'filter', 'grayscale(1)'), `Homepage tile photographs must be black and white: ${prefix}`);
  const directory = fs.readFileSync(path.join(root, prefix, 'photography', 'index.html'), 'utf8');
  check(directory.includes('"@type":"CollectionPage"'), `Missing directory schema: ${prefix}`);
  check(directory.includes('"@type":"BreadcrumbList"'), `Missing directory breadcrumb schema: ${prefix}`);
  check((directory.match(/data-photography-tile="/g) || []).length === 5,
    `Photography directory must retain all five photo destinations: ${prefix}`);
  check(/img\{[^}]*filter:grayscale\(1\)/.test(directory),
    `Photography directory section images must remain monochrome: ${prefix}`);
  check(urls.includes(`${origin}/${prefix}photography/`), `Missing directory sitemap entry: ${prefix}`);
  const directoryNav = directory.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/)?.[0] || '';
  check(directoryNav.includes('href="#photography-contact"'), `Missing directory contact navigation: ${prefix}`);
  check(!/href="#(?:wedding-couples|pets|family-maternity|headshots)"/.test(directory), `Duplicate service shortcuts in directory: ${prefix}`);
  check(/<button[^>]*aria-haspopup="dialog"/.test(directory), `Missing working email chooser: ${prefix}`);
  const directoryFooter = directory.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0] || '';
  const footerLinks = [...directoryFooter.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(match => decode(match[1]));
  check(footerLinks.length === 5, `Directory footer must contain only five contact links: ${prefix}`);
  for (const contact of [
    'mailto:bycamilalonart@gmail.com', 'https://instagram.com/camilalonart',
    'https://instagram.com/camilonart', 'https://linkedin.com/in/camilalonart', 'tel:+1-672-338-9307',
  ]) {
    check(footerLinks.includes(contact), `Missing directory contact ${contact}: ${prefix}`);
  }
  for (const service of ['wedding-couples', 'pets', 'family-maternity', 'headshots', 'events']) {
    check(directoryNav.includes(`href="/${prefix}photography/${service}/"`), `Missing directory navigation: ${prefix}${service}`);
    check(directory.includes(`href="/${prefix}photography/${service}/"`), `Missing directory service: ${prefix}${service}`);
    check(directory.includes(`href="/${prefix}photography/${service}/gallery/"`), `Missing directory gallery: ${prefix}${service}`);
  }
  const eventBase = `${prefix}photography/events/`;
  const eventLanding = fs.readFileSync(path.join(root, eventBase, 'index.html'), 'utf8');
  const eventGallery = fs.readFileSync(path.join(root, eventBase, 'gallery', 'index.html'), 'utf8');
  const eventsPaused = checkPausedRoute(eventBase, eventLanding);
  checkPausedRoute(`${eventBase}gallery/`, eventGallery);
  if (!eventsPaused) {
  check(eventLanding.includes('"@type":"Service"'), `Missing event photography service schema: ${prefix}`);
  check(eventGallery.includes('"@type":"CollectionPage"'), `Missing event gallery schema: ${prefix}`);
  check(eventLanding.includes('id="event-contact"'), `Missing event inquiry section: ${prefix}`);
  check(/<button[^>]*aria-haspopup="dialog"/.test(eventLanding), `Missing event email chooser: ${prefix}`);
  check(eventLanding.includes('data-event-hero') && eventLanding.includes('data-event-planning'), `Missing event portfolio hero or compact planning details: ${prefix}`);
  check(eventLanding.includes('data-event-coverage="conferences"'), `Event coverage must include talks and conferences: ${prefix}`);
  check(eventLanding.includes(prefix ? 'Charlas y conferencias' : 'Talks &amp; conferences'), `Missing localized conference coverage: ${prefix}`);
  check(eventGallery.includes('<select'), `Missing event category filter: ${prefix}`);
  check((eventGallery.match(/data-event-slug=/g) || []).length === eventContent.events.length, `Event gallery does not match data: ${prefix}`);
  const publishedEvents = eventContent.events.filter(event => !event.isSample);
  const sampleEvents = eventContent.events.filter(event => event.isSample);
  check((eventLanding.match(/data-event-slug=/g) || []).length === Math.min(eventContent.featuredCount, publishedEvents.length) + sampleEvents.length, `Featured event count does not match data: ${prefix}`);
  for (const html of [eventLanding, eventGallery]) {
    const publishedMarkup = html.split('<details')[0];
    check(sampleEvents.every(event => !publishedMarkup.includes(`data-event-slug="${event.slug}"`)), `Sample event cards must not appear in the published portfolio: ${prefix}`);
    check(!/<details[^>]*data-event-samples[^>]*\bopen(?:=|\s|>)/.test(html), `Sample previews must start collapsed: ${prefix}`);
  }
  for (const [suffix, html] of [['', eventLanding], ['gallery/', eventGallery]]) {
    const url = `${origin}/${eventBase}${suffix}`;
    const published = eventContent.events.some(event => !event.isSample);
    check(urls.includes(url) === published, `Incorrect sample-only event sitemap policy: ${url}`);
    check(/<meta name="robots" content="[^"]*noindex/.test(html) === !published, `Incorrect event portfolio indexing: ${url}`);
    check(html.includes(`<html lang="${prefix ? 'es' : 'en'}"`), `Wrong event portfolio language: ${url}`);
    check(html.includes(`<link rel="canonical" href="${url}"`), `Wrong event portfolio canonical: ${url}`);
    check((html.match(/<h1[\s>]/g) || []).length === 1, `Expected one event portfolio h1: ${url}`);
  }
  }
  for (const event of eventContent.events) {
    const route = `${eventBase}${event.slug}/`;
    const url = `${origin}/${route}`;
    const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
    if (checkPausedRoute(route, html)) continue;
    check(html.includes('"@type":"ImageGallery"'), `Missing event story schema: ${route}`);
    check((html.match(/<h1[\s>]/g) || []).length === 1, `Expected one event story h1: ${route}`);
    check((html.match(/<button[^>]*aria-haspopup="dialog"/g) || []).length === event.photos.length + 1, `Event photo/chooser count does not match data: ${route}`);
    check(html.includes(`<html lang="${prefix ? 'es' : 'en'}"`), `Wrong event story language: ${route}`);
    check(html.includes(`<link rel="canonical" href="${url}"`), `Wrong event story canonical: ${route}`);
    for (const locale of ['en', 'es', 'x-default']) {
      check(new RegExp(`href[Ll]ang="${locale}"`).test(html), `Missing event alternate ${locale}: ${route}`);
    }
    check(urls.includes(url) === !event.isSample, `Incorrect sample event sitemap policy: ${route}`);
    check(/<meta name="robots" content="[^"]*noindex/.test(html) === event.isSample, `Incorrect sample event indexing: ${route}`);
    check(eventGallery.includes(`href="/${route}"`), `Missing automatic event gallery link: ${route}`);
    check(eventGallery.includes(`aria-labelledby="story-${event.slug}${event.isSample ? ` sample-${event.slug}` : ''}"`), `Event link must announce sample status: ${route}`);
    check(!prefix || !html.includes('content="Evento artístico |'), `Event photography fell through to artistic-event SEO: ${route}`);
  }
  const emptyRoute = path.join(root, eventBase, '__empty', 'index.html');
  if (!eventContent.events.length) {
    const emptyHtml = fs.readFileSync(emptyRoute, 'utf8');
    check(/<meta name="robots" content="[^"]*noindex/.test(emptyHtml), `Empty-collection placeholder must be noindex: ${prefix}`);
    check(!emptyHtml.includes('"@type":"ImageGallery"'), `Empty-collection placeholder must not be a story: ${prefix}`);
    if (!checkPausedRoute(`${eventBase}__empty/`, emptyHtml)) {
      check(emptyHtml.includes('data-dgst="NEXT_NOT_FOUND"'), `Empty-collection placeholder must render not-found content: ${prefix}`);
    }
  } else {
    check(!fs.existsSync(emptyRoute), `Unexpected empty-collection placeholder: ${prefix}`);
  }
  check(!urls.some(url => url.includes('/photography/events/__empty/')), 'Empty-collection placeholder must never be in the sitemap.');
  for (const [route, guide] of [
    ['photography/pets', 'pets'], ['photography/family-maternity', 'family'],
    ['photography/headshots', 'headshots'], ['photography/wedding-couples', 'wedding'],
    ['art-experiences', 'experiences'], ['art/contact', 'collector'],
    ['creative-services/ux-ui-design', 'ux'],
  ]) {
    const html = fs.readFileSync(path.join(root, prefix, route, 'index.html'), 'utf8');
    if (checkPausedRoute(`${prefix}${route}/`, html)) continue;
    if (guide !== 'wedding') {
      check(html.includes(`id="service-guide-${guide}"`), `Missing service guide: ${prefix}${route}`);
    }
    if (route.startsWith('photography/')) {
      const nav = html.match(/<nav\b[^>]*data-home-navigation[^>]*>[\s\S]*?<\/nav>/)?.[0] || '';
      check(nav.includes(`href="/${prefix}"`), `Missing minimal return-home navigation: ${prefix}${route}`);
      check((nav.match(/<a\b/g) || []).length === 1, `Standalone header should only link home: ${prefix}${route}`);
    }
    if (guide === 'wedding') {
      check(!html.includes('id="service-guide-wedding'), `Wedding page must not restore the removed invitation block: ${prefix}`);
      check(html.includes('id="wedding-inquiry"'), `Wedding page must retain its inquiry form: ${prefix}`);
      check(html.includes(`href="/${prefix}photography/wedding-couples/gallery/"`), `Wedding page must retain its gallery link: ${prefix}`);
      const process = html.match(/<section\b[^>]*data-wedding-process[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
      check((process.match(/<li\b/g) || []).length === 5 && process.includes('<ol'),
        `Wedding process must retain its five connected steps: ${prefix}`);
      check(!process.includes('<details') && !process.includes('<summary'),
        `Wedding process must show every step instead of an accordion: ${prefix}`);
      check(process.includes(prefix ? 'Nuestro Proceso' : 'Our Process'),
        `Wedding process must retain its original heading: ${prefix}`);
      const testimonial = html.match(/<section\b[^>]*data-wedding-testimonial[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
      check(testimonial.includes('class="stars"') && testimonial.includes('class="quote"') && testimonial.includes('A7T09940'),
        `Wedding testimonial must retain its stars, review and original photograph: ${prefix}`);
      check(/\.stars\{[^}]*color:#FFD700;[^}]*font-size:1\.5rem/i.test(html),
        `Wedding testimonial must retain its original gold stars: ${prefix}`);
      check(!/#(?:542936|351b25|745b60)\b/i.test(html),
        `Wedding page must not restore the rejected burgundy palette: ${prefix}`);
      check(['A7T00021', 'A7T01233Crop', 'A7T09955'].every(image => html.includes(image)) && html.includes('data-wedding-intro-photos'),
        `Wedding page must retain its original three-photo introduction: ${prefix}`);
    }
    if (guide === 'family') {
      const familyGuide = html.match(/<section\b[^>]*data-family-guide[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
      check(familyGuide.includes('class="family-photo"') && (familyGuide.match(/<svg\b/g) || []).length === 3,
        `Family guide must retain its photo and three illustrated cards: ${prefix}`);
      check((familyGuide.match(/<details\b/g) || []).length === 2 && familyGuide.includes('mailto:') &&
        familyGuide.includes(`href="/${prefix}photography/family-maternity/gallery`),
        `Family guide must retain questions, inquiry and localized gallery link: ${prefix}`);
    }
    if (guide === 'experiences') {
      const invitation = html.match(/<section\b[^>]*data-private-gathering[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
      check((invitation.match(/<article\b/g) || []).length === 3 && !invitation.includes('<ol'),
        `Private gathering must use three illustrated notes instead of numbered steps: ${prefix}`);
      check(invitation.includes('mailto:') && invitation.includes(`href="/${prefix}art-experiences/#upcoming"`) &&
        invitation.includes(`href="/${prefix}art-experiences/events/"`) && (invitation.match(/<details\b/g) || []).length === 2,
        `Private gathering must preserve inquiry, events and questions: ${prefix}`);
    }
  }
  for (const suffix of ['', 'gallery/']) {
    const wildlifeRoute = `${prefix}my-art/wildlife-photography/${suffix}`;
    const wildlifeHtml = fs.readFileSync(path.join(root, wildlifeRoute, 'index.html'), 'utf8');
    check(wildlifeHtml.includes('data-wildlife-portfolio') && wildlifeHtml.includes('"@type":"ImageGallery"'),
      `Wildlife must render a personal photo portfolio and gallery schema: ${wildlifeRoute}`);
    check((wildlifeHtml.match(/data-wildlife-photo="/g) || []).length === Math.min(48, JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/wildlifeImages.json'), 'utf8')).length),
      `Wildlife must prerender the first page of real photos: ${wildlifeRoute}`);
    check(!wildlifeHtml.includes('service-guide-wildlife'), `Wildlife must not restore the former service-style guide: ${wildlifeRoute}`);
    check(wildlifeHtml.includes(prefix ? 'Sin clasificar' : 'Unsorted') && wildlifeHtml.includes(prefix ? 'Insectos' : 'Insects'),
      `Wildlife must expose bilingual collection filters: ${wildlifeRoute}`);
    check(wildlifeHtml.includes('data-gallery-sort'), `Wildlife must expose sorting: ${wildlifeRoute}`);
  }
  for (const route of [
    'photography/pets/gallery/', 'photography/wedding-couples/gallery/',
    'photography/headshots/gallery/', 'photography/family-maternity/gallery/',
    'art-experiences/you-and-i-gallery/',
  ]) {
    const html = fs.readFileSync(path.join(root, prefix, route, 'index.html'), 'utf8');
    check(html.includes('data-gallery-sort') && html.includes('value="filename-asc"'),
      `Photo gallery must offer natural filename sorting: ${prefix}${route}`);
    check(html.includes(prefix ? 'Ordenar por' : 'Sort by'), `Sort label must be localized: ${prefix}${route}`);
  }
}
check(/src[Ss]et="[^"]*\/responsive-images\//.test(homepage), 'Homepage must serve responsive image candidates.');
check(urls.every(url => url.startsWith(`${origin}/`)), 'Sitemap contains a noncanonical host.');
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Export checked: ${pageCount} pages, ${urls.length} sitemap entries, local links, images and structured data.`);
}
