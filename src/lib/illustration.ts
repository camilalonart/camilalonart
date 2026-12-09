import type { Metadata } from 'next';
import { illustrationProjects, illustrationPath, illustrationProjectPath, illustrationSeo, type IllustrationProject } from '@/data/childrensIllustration';
import { generateMetadata, canonicalUrl, generateBreadcrumbSchema, SITE_CONFIG } from '@/lib/seo';
import { localizedPath, type Locale } from '@/i18n/routing';

export function illustrationMetadata(locale: Locale, project?: IllustrationProject): Metadata {
  const image = project?.cover ?? illustrationProjects[0]?.cover;
  const result = generateMetadata({
    title: project?.title[locale] ?? illustrationSeo[locale].title,
    description: project?.description[locale] ?? illustrationSeo[locale].description,
    path: project ? illustrationProjectPath(project.id) : `${illustrationPath}/`,
    locale,
    noIndex: !project && illustrationProjects.length === 0,
    images: image ? [{ url: image.src, alt: image.alt[locale] }] : [],
  });
  return { ...result, twitter: { ...result.twitter, card: image ? 'summary_large_image' : 'summary' } };
}

export function illustrationSchemas(locale: Locale, project?: IllustrationProject) {
  const root = localizedPath(`${illustrationPath}/`, locale);
  const url = canonicalUrl(project ? localizedPath(illustrationProjectPath(project.id), locale) : root);
  const breadcrumbs = [
    { name: locale === 'es' ? 'Inicio' : 'Home', path: localizedPath('/', locale) },
    { name: locale === 'es' ? 'Ilustración infantil' : 'Children’s illustration', path: root },
  ];
  if (project) breadcrumbs.push({ name: project.title[locale], path: localizedPath(illustrationProjectPath(project.id), locale) });
  const schema = project ? {
    '@context': 'https://schema.org', '@type': 'CreativeWork', name: project.title[locale],
    description: project.description[locale], url, inLanguage: locale,
    image: new URL(project.cover.src, SITE_CONFIG.url).href,
    creator: { '@type': 'Person', name: 'Camila Londoño' },
    ...(project.author ? { author: { '@type': 'Person', name: project.author } } : {}),
    ...(project.publisher ? { publisher: { '@type': 'Organization', name: project.publisher } } : {}),
    associatedMedia: project.images.map(image => ({
      '@type': 'ImageObject', contentUrl: new URL(image.src, SITE_CONFIG.url).href,
      caption: image.alt[locale], width: image.width, height: image.height,
    })),
  } : {
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    name: illustrationSeo[locale].title, description: illustrationSeo[locale].description, url, inLanguage: locale,
    mainEntity: { '@type': 'ItemList', itemListElement: illustrationProjects.map((book, index) => ({
      '@type': 'ListItem', position: index + 1, name: book.title[locale],
      url: canonicalUrl(localizedPath(illustrationProjectPath(book.id), locale)),
    })) },
  };
  return [schema, generateBreadcrumbSchema(breadcrumbs)];
}
