const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const ts = require('typescript');
const { runInNewContext } = require('node:vm');

// Exercise the editable event model without generating routes or building the site.
function checkEventSource() {
  const project = path.resolve(__dirname, '..');
  const modules = new Map();
  const react = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  let locale = 'en';
  let selectedPhoto;
  const notFound = () => { throw new Error('NEXT_NOT_FOUND'); };
  const stubs = {
    react: {
      ...react,
      cache: fn => fn,
      useState: initial => selectedPhoto === undefined ? react.useState(initial) : [
        selectedPhoto, value => { selectedPhoto = typeof value === 'function' ? value(selectedPhoto) : value; },
      ],
    },
    'next/navigation': { notFound },
    '@/components/SecureImage': { default: () => null },
    '@/components/ImageModal': { default: () => null },
    '@/components/LocalizedStructuredData': { default: () => null },
    '@/components/photography/events/EventStoryPage': { default: () => null },
    '@/components/photography/events/EventPhotographyPage': { default: () => null },
    '@/components/photography/events/EventGalleryPage': { default: () => null },
    '@/components/everyday/EverydayCollectionPage': { default: () => null },
    '@/i18n/TranslationContext': { useTranslation: () => ({ locale }) },
    '@/i18n/LocalizedLink': { default: ({ href, children, ...props }) => react.createElement('a', {
      ...props, href: `${locale === 'es' ? '/es' : ''}${href}`,
    }, children) },
    '@/data/artPortfolio': { default: { collections: [], earlyFirstPaintings: [] } },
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
  const data = source('data/eventPhotography.ts');
  const content = data.eventPhotography;
  const library = source('lib/eventPhotography.ts');
  const story = source('app/(english)/photography/events/[slug]/page.tsx');
  const { localizeMetadata } = source('i18n/route-metadata.ts');
  const sitemap = source('app/sitemap.ts').default;
  const Grid = source('components/photography/events/EventStoryGrid.tsx').default;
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
        assert.equal(schema.mainEntity.itemListElement.length, events.length);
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
    const photos = [content.hero, content.hero, content.hero];
    selectedPhoto = 0;
    const wrapper = Photos({ photos }).props.children[1];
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
    const single = Photos({ photos: [content.hero] }).props.children[1].props.children;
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
}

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
function readStaticData(name) {
  const file = path.resolve(__dirname, '..', 'src', 'data', name);
  const exports = {};
  runInNewContext(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText, { exports }, { filename: file });
  return exports;
}
const eventContent = readStaticData('eventPhotography.ts').eventPhotography;
const { homeAppearance, homePalettes } = readStaticData('homePalettes.ts');
const everydayCollections = JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', 'src', 'data', 'everydayPhotography.generated.json'), 'utf8')).collections;

function check(condition, message) {
  if (!condition) failures.push(message);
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
  pageCount++;
  check(!html.includes('&amp;nearr;'), `Email action must render its arrow, not a literal entity: ${route}`);
  for (const match of html.matchAll(/<(?:a|img|form|button)\b[^>]*?\s(?:href|src|action|formaction)="([^"]+)"/g)) {
    const target = decode(match[1]);
    const host = new URL(target, origin).hostname.toLowerCase();
    check(!/^(?:localhost\.?|.*\.localhost\.?|127(?:\.\d+){3}|0\.0\.0\.0|\[::1\])$/.test(host),
      `Localhost destination must not be published: ${target} in ${route}`);
    check(destinationExists(target), `Missing link/image ${target} in ${route}`);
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
  const designFooter = designDirectory.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0] || '';
  check(designFooter.includes('mailto:bycamilalonart@gmail.com') && designFooter.includes('Instagram') && designFooter.includes('LinkedIn'),
    `Design directory must retain its contact and social footer: ${prefix}`);
  check((designDirectory.match(/data-design-service="/g) || []).length === 3, `Design directory must have exactly three services: ${prefix}`);
  for (const visual of ['branding', 'content', 'ux']) {
    const illustration = designDirectory.match(new RegExp(`<div\\b[^>]*data-design-visual="${visual}"[^>]*>([\\s\\S]*?)<\\/div>`))?.[1] || '';
    const expected = visual === 'branding' ? 'Aa.' : visual === 'content'
      ? (prefix ? 'Tu historia, en foco.' : 'Your story, in focus.') : 'data-design-motif="alfred-inspired"';
    check(illustration.includes(expected) && !illustration.includes('<img'),
      `Design directory must retain its editorial ${visual} card, not a project photograph: ${prefix}`);
    const homeIllustration = designSection.match(new RegExp(`<div\\b[^>]*data-design-visual="${visual}"[^>]*>([\\s\\S]*?)<\\/div>`))?.[1] || '';
    check(homeIllustration.includes(expected) && homeIllustration === illustration,
      `Homepage design must reuse the directory's ${visual} illustration: ${prefix}`);
  }
  for (const service of ['', 'brand-identity/', 'brand-content/', 'ux-ui-design/']) {
    const route = `${prefix}creative-services/${service}`;
    const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
    check(html.includes('id="design-navigation-links"') && html.includes('aria-controls="design-navigation-links"'),
      `Missing responsive design navigation: ${route}`);
    check(!/<meta name="robots" content="[^"]*noindex/.test(html), `Design service must be indexable: ${route}`);
    check(designDirectory.includes(`href="/${route}"`), `Missing design directory destination: ${route}`);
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
  check(homeNav.includes('href="mailto:bycamilalonart@gmail.com"') && homeNav.includes('href="https://linkedin.com/in/camilalonart"'),
    `Homepage header must retain direct contact and engineering destinations: ${prefix}`);
  check(!home.includes('id="about"') && !home.includes('href="#about"'), `Homepage should not render the former biography section: ${prefix}`);
  const personalWork = home.match(/<section\b[^>]*id="personal-work"[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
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
  check(illustration.includes(`<html lang="${prefix ? 'es' : 'en'}"`),
    `Wrong children's illustration language: ${prefix}`);
  check((illustration.match(/<h1[\s>]/g) || []).length === 1,
    `Children's illustration page needs one heading: ${prefix}`);
  check(illustration.includes('aria-controls="illustration-navigation"'),
    `Children's illustration page needs mobile navigation: ${prefix}`);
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
  check(eventLanding.includes('"@type":"Service"'), `Missing event photography service schema: ${prefix}`);
  check(eventGallery.includes('"@type":"CollectionPage"'), `Missing event gallery schema: ${prefix}`);
  check(eventLanding.includes('id="event-contact"'), `Missing event inquiry section: ${prefix}`);
  check(/<button[^>]*aria-haspopup="dialog"/.test(eventLanding), `Missing event email chooser: ${prefix}`);
  check(eventLanding.includes('<details>'), `Missing event FAQ: ${prefix}`);
  check(eventGallery.includes('<select'), `Missing event category filter: ${prefix}`);
  check((eventGallery.match(/data-event-slug=/g) || []).length === eventContent.events.length, `Event gallery does not match data: ${prefix}`);
  check((eventLanding.match(/data-event-slug=/g) || []).length === Math.min(eventContent.featuredCount, eventContent.events.length), `Featured event count does not match data: ${prefix}`);
  for (const [suffix, html] of [['', eventLanding], ['gallery/', eventGallery]]) {
    const url = `${origin}/${eventBase}${suffix}`;
    const published = eventContent.events.some(event => !event.isSample);
    check(urls.includes(url) === published, `Incorrect sample-only event sitemap policy: ${url}`);
    check(/<meta name="robots" content="[^"]*noindex/.test(html) === !published, `Incorrect event portfolio indexing: ${url}`);
    check(html.includes(`<html lang="${prefix ? 'es' : 'en'}"`), `Wrong event portfolio language: ${url}`);
    check(html.includes(`<link rel="canonical" href="${url}"`), `Wrong event portfolio canonical: ${url}`);
    check((html.match(/<h1[\s>]/g) || []).length === 1, `Expected one event portfolio h1: ${url}`);
  }
  for (const event of eventContent.events) {
    const route = `${eventBase}${event.slug}/`;
    const url = `${origin}/${route}`;
    const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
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
    check(emptyHtml.includes('data-dgst="NEXT_NOT_FOUND"'), `Empty-collection placeholder must render not-found content: ${prefix}`);
  } else {
    check(!fs.existsSync(emptyRoute), `Unexpected empty-collection placeholder: ${prefix}`);
  }
  check(!urls.some(url => url.includes('/photography/events/__empty/')), 'Empty-collection placeholder must never be in the sitemap.');
  for (const [route, guide] of [
    ['photography/pets', 'pets'], ['photography/family-maternity', 'family'],
    ['photography/headshots', 'headshots'], ['photography/wedding-couples', 'wedding'],
    ['art-experiences', 'experiences'], ['art/contact', 'collector'],
    ['creative-services/ux-ui-design', 'ux'], ['my-art/wildlife-photography', 'wildlife'],
  ]) {
    const html = fs.readFileSync(path.join(root, prefix, route, 'index.html'), 'utf8');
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
}
check(/src[Ss]et="[^"]*\/responsive-images\//.test(homepage), 'Homepage must serve responsive image candidates.');
check(urls.every(url => url.startsWith(`${origin}/`)), 'Sitemap contains a noncanonical host.');
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Export checked: ${pageCount} pages, ${urls.length} sitemap entries, local links, images and structured data.`);
}
