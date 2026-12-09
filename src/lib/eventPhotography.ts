import fs from 'node:fs';
import path from 'node:path';
import { eventPhotography, type EventPhoto } from '@/data/eventPhotography';
import { canonicalUrl, generateBreadcrumbSchema, generateServiceSchema, SITE_CONFIG } from '@/lib/seo';
import { localizedPath, type Locale } from '@/i18n/routing';

// Next 14 static export requires a parameter even for an empty dynamic collection.
// This reserved slug renders a 404, never an example event or a sitemap entry.
export const EMPTY_EVENT_STORY_SLUG = '__empty';

export function validateEventPhotography() {
  const fail = (message: string): never => { throw new Error(`eventPhotography.ts: ${message}`); };
  const text = (value: Record<Locale, string>, name: string) => {
    for (const locale of ['en', 'es'] as const) {
      if (!value[locale]?.trim()) fail(`${name}.${locale} needs text.`);
    }
  };
  const photo = (image: EventPhoto, name: string) => {
    text(image.alt, `${name}.alt`);
    if (!/^\/images\/.+\.webp$/i.test(image.src) || image.src.includes('..')) {
      fail(`${name}.src must be a local /images/...webp URL.`);
    }
    if (!fs.existsSync(path.join(process.cwd(), 'public', image.src))) {
      fail(`${name}: image not found at public${image.src}`);
    }
  };
  const categories = new Set<string>();
  for (const category of eventPhotography.categories) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(category.id) || categories.has(category.id) || category.id === 'all') {
      fail(`Category ID must be unique, lowercase and not "all": ${category.id}`);
    }
    categories.add(category.id);
    text(category.title, `category ${category.id}.title`);
    text(category.description, `category ${category.id}.description`);
  }
  if (!categories.size) fail('Add at least one event category.');
  if (!Number.isInteger(eventPhotography.featuredCount) || eventPhotography.featuredCount < 1) {
    fail('featuredCount must be a positive whole number.');
  }
  photo(eventPhotography.hero, 'hero');
  const slugs = new Set<string>();
  for (const event of eventPhotography.events) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(event.slug) || event.slug === 'gallery' || slugs.has(event.slug)) {
      fail(`Event slug must be unique, lowercase and not "gallery": ${event.slug}`);
    }
    slugs.add(event.slug);
    if (typeof event.isSample !== 'boolean') fail(`${event.slug}: set isSample explicitly to true or false.`);
    if (!categories.has(event.category)) fail(`${event.slug}: unknown category ${event.category}.`);
    for (const field of ['title', 'summary', 'description'] as const) text(event[field], `${event.slug}.${field}`);
    if (event.location) text(event.location, `${event.slug}.location`);
    if (event.date) {
      const date = new Date(`${event.date}T12:00:00Z`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(event.date) || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== event.date) {
        fail(`${event.slug}: date must be a real YYYY-MM-DD date.`);
      }
    }
    photo(event.cover, `${event.slug}.cover`);
    if (!event.photos.length) fail(`${event.slug}: add at least one gallery photograph.`);
    const sources = new Set<string>();
    event.photos.forEach((image, index) => {
      photo(image, `${event.slug}.photos[${index}]`);
      if (sources.has(image.src)) fail(`${event.slug}: duplicate gallery image ${image.src}.`);
      sources.add(image.src);
    });
  }
}

export function eventPhotographySchemas(locale: Locale, slug?: string, gallery = false) {
  const copy = eventPhotography.directory[locale];
  const seo = eventPhotography.seo[locale];
  const event = slug ? eventPhotography.events.find(item => item.slug === slug) : undefined;
  if (slug && !event) throw new Error(`Unknown event-photography story: ${slug}`);
  const route = `/photography/events/${event ? `${event.slug}/` : gallery ? 'gallery/' : ''}`;
  const url = canonicalUrl(localizedPath(route, locale));
  const breadcrumbs = [
    { name: locale === 'es' ? 'Inicio' : 'Home', path: localizedPath('/', locale) },
    { name: locale === 'es' ? 'Fotografía' : 'Photography', path: localizedPath('/photography/', locale) },
    { name: copy.title, path: localizedPath('/photography/events/', locale) },
  ];
  if (event || gallery) {
    breadcrumbs.push({ name: event ? event.title[locale] : seo.galleryTitle, path: localizedPath(route, locale) });
  }
  const schema = event ? {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: event.title[locale],
    description: event.summary[locale],
    url,
    inLanguage: locale,
    associatedMedia: event.photos.map(image => ({
      '@type': 'ImageObject',
      contentUrl: new URL(image.src, SITE_CONFIG.url).href,
      caption: image.alt[locale],
    })),
  } : gallery ? {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: seo.galleryTitle,
    description: seo.galleryDescription,
    url,
    inLanguage: locale,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: eventPhotography.events.filter(story => !story.isSample).map((story, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: story.title[locale],
        url: canonicalUrl(localizedPath(`/photography/events/${story.slug}/`, locale)),
      })),
    },
  } : {
    ...generateServiceSchema({ name: seo.title, description: seo.description, type: copy.title }),
    '@id': `${url}#service`,
    url,
  };
  return [schema, generateBreadcrumbSchema(breadcrumbs)];
}
