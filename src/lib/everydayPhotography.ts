import { everydayCollections, type EverydayCollection } from '@/data/everydayPhotography';
import { everydayCopy } from '@/data/everydayCopy';
import { localizedPath, type Locale } from '@/i18n/routing';
import { canonicalUrl, generateBreadcrumbSchema, generateMetadata, SITE_CONFIG } from '@/lib/seo';

export const EVERYDAY_PATH = '/my-art/everyday-photography/';

export function everydayMetadata(locale: Locale, collection?: EverydayCollection) {
  const copy = everydayCopy[locale];
  const cover = collection?.cover ?? everydayCollections[0]?.cover;
  return generateMetadata({
    title: collection?.title[locale] ?? copy.seoTitle,
    description: collection?.description[locale] ?? copy.seoDescription,
    path: localizedPath(`${EVERYDAY_PATH}${collection ? `${collection.slug}/` : ''}`, locale),
    locale,
    noIndex: !collection && everydayCollections.length === 0,
    images: [{
      url: cover?.src ?? '/images/everyday/A7T04551.webp',
      alt: cover?.alt[locale] ?? copy.fallbackAlt,
    }],
  });
}

export function everydaySchemas(locale: Locale, collection?: EverydayCollection) {
  const copy = everydayCopy[locale];
  const path = `${EVERYDAY_PATH}${collection ? `${collection.slug}/` : ''}`;
  const breadcrumbs = [
    { name: copy.home, path: localizedPath('/', locale) },
    { name: copy.title, path: localizedPath(EVERYDAY_PATH, locale) },
  ];
  if (collection) breadcrumbs.push({ name: collection.title[locale], path: localizedPath(path, locale) });
  const schema = {
    '@context': 'https://schema.org',
    '@type': collection ? 'ImageGallery' : 'CollectionPage',
    name: collection?.title[locale] ?? copy.title,
    description: collection?.description[locale] ?? copy.seoDescription,
    url: canonicalUrl(localizedPath(path, locale)),
    inLanguage: locale,
    ...(collection ? {
      associatedMedia: collection.photos.map(photo => ({
        '@type': 'ImageObject',
        contentUrl: new URL(photo.src, SITE_CONFIG.url).href,
        caption: photo.caption?.[locale] ?? photo.alt[locale],
        width: photo.width,
        height: photo.height,
      })),
    } : {
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: everydayCollections.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.title[locale],
          url: canonicalUrl(localizedPath(`${EVERYDAY_PATH}${item.slug}/`, locale)),
        })),
      },
    }),
  };
  return [schema, generateBreadcrumbSchema(breadcrumbs)];
}
