const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { ServerStyleSheet } = require('styled-components');

const ROOT = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const render = (Component, props = {}) => renderToStaticMarkup(React.createElement(Component, props));
let locale = 'en';
const translation = { useTranslation: () => ({ locale, t: key => key }) };
const Empty = () => null;
const component = value => ({ __esModule: true, default: value });
const Link = ({ href, children, className }) => React.createElement('a', { href, className }, children);
const Image = ({ src, alt, className }) => React.createElement('img', { src, alt, className });

// Compile in memory, as in check-design-projects; never generate site files.
function load(file, dependencies = {}) {
  const compiled = ts.transpileModule(read(file), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const module = { exports: {} };
  new Function('require', 'module', 'exports', compiled)(name => {
    if (Object.hasOwn(dependencies, name)) return dependencies[name];
    if (['react', 'react/jsx-runtime', 'styled-components', 'node:fs', 'node:path'].includes(name)) return require(name);
    throw new Error(`${file}: unexpected test dependency ${name}`);
  }, module, module.exports);
  return module.exports;
}

const routing = load('src/i18n/routing.ts');
const availability = load('src/config/sectionAvailability.ts', { '@/i18n/routing': routing });
const seo = load('src/lib/seo.ts', { '@/i18n/routing': routing, '@/config/sectionAvailability': availability });
const artData = load('src/data/artPortfolio.ts');
const inquiry = load('src/data/artworkInquiry.ts', { '@/lib/seo': seo, '@/i18n/routing': routing });
const terms = load('src/data/photographyTerms.ts');
const ArtworkInquiry = load('src/components/art/ArtworkInquiry.tsx', {
  '@/data/artworkInquiry': inquiry, '@/i18n/TranslationContext': translation,
}).default;
const PhotographyTerms = load('src/components/PhotographyTerms.tsx', {
  '@/data/photographyTerms': terms, '@/i18n/TranslationContext': translation,
}).default;
const termsModule = component(PhotographyTerms);
const inquiryModule = component(ArtworkInquiry);
const text = { en: 'Approved test text <&>', es: 'Texto de prueba aprobado <&>' };
const painting = { id: 'test-artwork', title: 'Test title: río & sky? #1', materials: 'Oil', year: 2020, images: [] };
let count = 0;
function test(name, run) {
  run();
  console.log(`  PASS ${name}`);
  count++;
}

test('checked-in content is valid without adding facts', () => {
  for (const service of terms.photographyServices) terms.validatePhotographyTerms(terms.photographyTerms[service], service);
  for (const collection of [...artData.default.collections, ...artData.default.earlyFirstPaintings]) {
    for (const item of collection.paintings) inquiry.validateArtworkInquiry(item.inquiry, `${collection.id}/${item.id}`);
  }
});

for (const language of ['en', 'es']) {
  locale = language;
  test(`${locale}: absent and disabled inquiries render no markup`, () => {
    assert.equal(render(ArtworkInquiry, { painting, collectionId: 'test-series' }), '');
    assert.equal(render(ArtworkInquiry, { painting: { ...painting, inquiry: { enabled: false, availability: text } }, collectionId: 'test-series' }), '');
  });
  test(`${locale}: optional artwork copy, contextual email and safe HTML`, () => {
    const props = { painting: { ...painting, inquiry: { enabled: true } }, collectionId: 'test-series' };
    const withoutStatus = render(ArtworkInquiry, props);
    assert.ok(withoutStatus.includes(inquiry.artworkInquiryLabels[locale].action));
    assert.doesNotMatch(withoutStatus, /available|sold|disponible|vendid[oa]/i);
    assert.doesNotMatch(withoutStatus, /<form|<input|<button|<script|onclick|onsubmit/i);
    const html = render(ArtworkInquiry, { ...props, painting: { ...props.painting, inquiry: { enabled: true, availability: text } } });
    assert.ok(html.includes(text[locale].replace('<&>', '&lt;&amp;&gt;')));
    const url = new URL(inquiry.artworkInquiryHref(painting, 'test-series', locale));
    assert.equal(url.protocol, 'mailto:');
    assert.equal(url.pathname, seo.SITE_CONFIG.contact.email);
    assert.deepEqual([...url.searchParams.keys()], ['subject', 'body']);
    assert.equal(url.searchParams.get('subject'), `${inquiry.artworkInquiryLabels[locale].subject}: ${painting.title}`);
    assert.equal(url.searchParams.get('body'), `${inquiry.artworkInquiryLabels[locale].body}\n\n${painting.title}\n${seo.canonicalUrl(routing.localizedPath('/art/test-series/test-artwork/', locale))}`);
  });
  test(`${locale}: empty photography data emits no section or placeholders`, () => {
    const previous = terms.photographyTerms.pets;
    try {
      for (const value of [null, undefined, {}, { currency: undefined, taxes: undefined }]) {
        terms.photographyTerms.pets = value;
        assert.equal(render(PhotographyTerms, { service: 'pets' }), '');
      }
    } finally { terms.photographyTerms.pets = previous; }
  });
  test(`${locale}: each optional photography field renders independently`, () => {
    const previous = terms.photographyTerms.pets;
    try {
      for (const field of ['currency', ...terms.photographyTermFields]) {
        terms.photographyTerms.pets = { [field]: field === 'currency' ? 'CAD' : text };
        const html = render(PhotographyTerms, { service: 'pets' });
        assert.ok(html.includes(`<dt>${terms.photographyTermsLabels[locale][field]}</dt>`));
        assert.equal((html.match(/<dt>/g) || []).length, 1);
        assert.ok(html.includes(field === 'currency' ? '<dd>CAD</dd>' : text[locale].replace('<&>', '&lt;&amp;&gt;')));
        assert.doesNotMatch(html, /<form|<input|<script|<button/);
      }
    } finally { terms.photographyTerms.pets = previous; }
  });
}

test('mailto encoding keeps untrusted punctuation in values, without extra headers or fragments', () => {
  const url = new URL(inquiry.artworkInquiryHref({ id: 'río?&#/', title: 'Art\r\nBcc: other@example.test &body=bad + % #' }, 'a & b', 'es'));
  assert.deepEqual([...url.searchParams.keys()], ['subject', 'body']);
  assert.equal(url.hash, '');
  assert.doesNotMatch(url.searchParams.get('subject'), /[\r\n]/);
  assert.ok(url.searchParams.get('body').includes('/es/art/a%20%26%20b/r%C3%ADo%3F%26%23%2F/'));
  assert.throws(() => inquiry.artworkInquiryHref(painting, '..', 'en'), /invalid route ID/);
  assert.throws(() => inquiry.artworkInquiryHref({ ...painting, title: ' ' }, 'test-series', 'en'), /title/);
});

test('malformed artwork content fails loudly, including disabled content', () => {
  for (const value of [null, [], '', {}, { enabled: 'true' }, { enabled: true, typo: text },
    { enabled: true, availability: null }, { enabled: true, availability: { en: 'Only English' } },
    { enabled: false, availability: { en: ' ', es: 'Texto' } },
    { enabled: true, availability: { ...text, fr: 'Texte' } }]) {
    assert.throws(() => inquiry.validateArtworkInquiry(value), /Painting.inquiry/);
    assert.throws(() => render(ArtworkInquiry, { painting: { ...painting, inquiry: value }, collectionId: 'test-series' }), /inquiry/);
  }
});

test('malformed photography content and made-up currencies fail loudly', () => {
  for (const value of [[], '', false, { tax: text }, { currency: 'ZZZ' }, { currency: '$' },
    { currency: 'cad' }, { currency: 123 }, { currency: null }, { currency: ' CAD ' },
    { taxes: null }, { booking: 'text' }, { delivery: { en: 'Only English' } },
    { cancellation: { en: 'English', es: ' ' } }, { taxes: { ...text, fr: 'Texte' } }]) {
    assert.throws(() => terms.validatePhotographyTerms(value), /photographyTerms/);
  }
  for (const currency of ['CAD', 'USD', 'COP', 'EUR']) terms.validatePhotographyTerms({ currency });
  const supportedValuesOf = Intl.supportedValuesOf;
  try {
    Intl.supportedValuesOf = () => { throw new RangeError('Unsupported'); };
    assert.throws(() => terms.validatePhotographyTerms({ currency: 'CAD' }), /cannot validate/);
  } finally { Intl.supportedValuesOf = supportedValuesOf; }
});

// Actual page components are rendered with unrelated images/forms/navigation stubbed.
// No event handlers run, providers are called, or synthetic data is saved to disk.
const common = {
  '@/i18n/TranslationContext': translation,
  '@/i18n/LocalizedLink': component(Link),
  '@/components/PhotographyTerms': termsModule,
  '@/styles/theme': load('src/styles/theme.ts'),
  '@/styles/petControls': load('src/styles/petControls.ts'),
  '@/hooks/useLocalizedForm': { useLocalizedForm: () => ({}) },
  '@/hooks/useDialog': { useDialog: () => ({ current: null }) },
  '@/lib/seo': seo,
  '@/lib/inquiryEmail': load('src/lib/inquiryEmail.ts'),
};
for (const name of ['PetInquiryForm', 'WeddingInquiryForm', 'PhotographyNav', 'ImageModal',
  'FormValidationSummary', 'ServiceGuide', 'LanguageSwitcher', 'LocalizedStructuredData',
  'photography/PetInvitation', 'photography/WeddingServices', 'photography/PhotographyContactFooter',
  'photography/PhotographyEmail']) common[`@/components/${name}`] = component(Empty);
for (const name of ['ProtectedImage', 'SecureImage', 'ResponsiveImage']) common[`@/components/${name}`] = component(Image);

const eventData = load('src/data/eventPhotography.ts');
const eventLib = load('src/lib/eventPhotography.ts', {
  '@/data/eventPhotography': eventData, '@/lib/seo': seo, '@/i18n/routing': routing,
});
const eventShell = load('src/components/photography/events/EventPhotographyShell.tsx', { ...common, '@/data/eventPhotography': eventData });
const EventPage = load('src/components/photography/events/EventPhotographyPage.tsx', {
  ...common, '@/data/eventPhotography': eventData, './EventPhotographyShell': eventShell, './EventArchive': component(Empty),
}).default;
const HeadshotsPage = load('src/app/(english)/photography/headshots/HeadshotsPage.tsx', common).default;
const pages = {
  pets: load('src/app/(english)/photography/pets/page.tsx', common).default,
  family: load('src/app/(english)/photography/family-maternity/page.tsx', common).default,
  headshots: load('src/app/(english)/photography/headshots/page.tsx', {
    './HeadshotsPage': component(HeadshotsPage), './metadata': {},
  }).default,
  wedding: load('src/app/(english)/photography/wedding-couples/page.tsx', { ...common, './metadata': {} }).default,
  events: load('src/app/(english)/photography/events/page.tsx', {
    ...common, '@/components/photography/events/EventPhotographyPage': component(EventPage),
    '@/data/eventPhotography': eventData, '@/lib/eventPhotography': eventLib,
  }).default,
};

test('existing event-photography validator runs without duplicating its rules', () => {
  const cwd = process.cwd();
  try { process.chdir(ROOT); eventLib.validateEventPhotography(); } finally { process.chdir(cwd); }
});

const routeNames = { pets: 'pets', family: 'family-maternity', headshots: 'headshots', wedding: 'wedding-couples', events: 'events' };
for (const [service, Page] of Object.entries(pages)) {
  for (const language of ['en', 'es']) {
    locale = language;
    test(`${locale}: real ${service} route preserves empty output and renders configured terms`, () => {
      const previous = terms.photographyTerms[service];
      try {
        terms.photographyTerms[service] = null;
        termsModule.default = Empty;
        const baseline = render(Page);
        termsModule.default = PhotographyTerms;
        assert.equal(render(Page), baseline);
        terms.photographyTerms[service] = { currency: 'CAD', taxes: text, booking: text, delivery: text, cancellation: text };
        const html = render(Page);
        assert.ok(html.includes(terms.photographyTermsLabels[locale].heading.replaceAll('&', '&amp;')));
        assert.ok(html.includes('<dd>CAD</dd>'));
        assert.equal((html.match(/Texto de prueba aprobado|Approved test text/g) || []).length, 4);
        terms.photographyTerms[service] = { booking: { en: 'Missing Spanish' } };
        assert.throws(() => render(Page), new RegExp(`photographyTerms.${service}.booking.es`));
        const adapter = read(`src/app/(spanish)/es/photography/${routeNames[service]}/page.tsx`);
        assert.ok(adapter.includes(`@/app/(english)/photography/${routeNames[service]}/page`));
      } finally { terms.photographyTerms[service] = previous; termsModule.default = PhotographyTerms; }
    });
  }
}

const PaintingPage = load('src/components/art/PaintingPage.tsx', {
  ...common, '../../data/artPortfolio': artData, '../../i18n/TranslationContext': translation,
  '@/i18n/routing': routing, './ArtNav': component(Empty), './ArtworkInquiry': inquiryModule,
  'next/navigation': { useRouter: () => ({ push: () => assert.fail('Navigation must not run during rendering') }) },
}).default;
for (const language of ['en', 'es']) {
  locale = language;
  test(`${locale}: PaintingPage uses the original painting inquiry and leaves absent content unchanged`, () => {
    const collection = { id: 'test-series', name: 'Test', paintings: [painting] };
    const props = { painting, collection, siblingIndex: 0 };
    try {
      inquiryModule.default = Empty;
      const baseline = render(PaintingPage, props);
      inquiryModule.default = ArtworkInquiry;
      assert.equal(render(PaintingPage, props), baseline);
      assert.ok(render(PaintingPage, { ...props, painting: { ...painting, inquiry: { enabled: true, availability: text } } })
        .includes(inquiry.artworkInquiryLabels[locale].action));
    } finally { inquiryModule.default = ArtworkInquiry; }
  });
}

test('new sections have wrapping styles, explicit contrast pairs and visible link focus', () => {
  const previous = terms.photographyTerms.pets;
  const sheet = new ServerStyleSheet();
  try {
    terms.photographyTerms.pets = { currency: 'CAD' };
    renderToStaticMarkup(sheet.collectStyles(React.createElement(React.Fragment, null,
      React.createElement(PhotographyTerms, { service: 'pets' }),
      React.createElement(ArtworkInquiry, { painting: { ...painting, inquiry: { enabled: true } }, collectionId: 'test-series' }),
    )));
    const css = sheet.getStyleTags();
    assert.match(css, /overflow-wrap:anywhere/);
    assert.match(css, /min-height:44px/);
    assert.match(css, /focus-visible/);
    assert.match(css, /#F4E8DE/i);
    assert.match(css, /#1A140F/i);
  } finally { sheet.seal(); terms.photographyTerms.pets = previous; }
});

console.log(`Content preparation checks passed (${count}).`);
