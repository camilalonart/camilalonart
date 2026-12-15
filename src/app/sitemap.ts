import type { MetadataRoute } from 'next';
import data from '@/data/artPortfolio';
import { artEvents } from '@/components/artExperiences/data';
import { eventPhotography, hasPublishedEventStories } from '@/data/eventPhotography';
import { canonicalUrl } from '@/lib/seo';
import { localizedPath } from '@/i18n/routing';
import { everydayCollections } from '@/data/everydayPhotography';
import { illustrationPath, illustrationProjects, illustrationProjectPath } from '@/data/childrensIllustration';
import { designProjects, designProjectPath, designGalleryPath, projectsForCategory } from '@/data/designProjects';
import { designServices } from '@/data/designServices';
import { shopDestinations, shopCountryPath } from '@/data/shopDestinations';
import { getComingSoonSection } from '@/config/sectionAvailability';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  // Keep this list limited to published pages, not redirects or unfinished portfolios.
  const paths = [
    '/',
    '/art/',
    '/art/about/',
    '/art/collections/',
    '/art/all-paintings/',
    '/art/early-first-paintings/',
    '/art/contact/',
    '/art-experiences/',
    '/art-experiences/events/',
    '/art-experiences/you-and-i-gallery/',
    '/photography/wedding-couples/',
    '/photography/wedding-couples/gallery/',
    '/photography/pets/',
    '/photography/pets/gallery/',
    '/photography/family-maternity/',
    '/photography/family-maternity/gallery/',
    '/photography/headshots/',
    '/photography/headshots/gallery/',
    '/my-art/wildlife-photography/',
    '/my-art/wildlife-photography/gallery/',
    '/creative-services/graphic-recording/',
    '/creative-services/art-classes/',
    '/creative-services/ux-ui-design/',
    '/creative-services/',
    '/creative-services/brand-identity/',
    '/creative-services/brand-content/',
    '/photography/',
  ];
  const allCollections = [...data.collections, ...data.earlyFirstPaintings];
  if (data.collaborations.length) paths.push('/art/collaborations/');
  const availableShops = shopDestinations.filter(country => country.provider);
  if (availableShops.length) paths.push('/shop/', ...availableShops.map(country => shopCountryPath(country.slug)));
  if (illustrationProjects.length) paths.push(`${illustrationPath}/`);
  paths.push(...illustrationProjects.map(project => illustrationProjectPath(project.id)));
  for (const service of designServices) {
    if (projectsForCategory(service.id).length) paths.push(designGalleryPath(service.id));
  }
  paths.push(...designProjects.map(designProjectPath));
  if (everydayCollections.length) {
    paths.push('/my-art/everyday-photography/');
    for (const collection of everydayCollections) paths.push(`/my-art/everyday-photography/${collection.slug}/`);
  }
  // Route resolution uses the first matching collection ID.
  const collections = allCollections.filter((collection, index) =>
    allCollections.findIndex(item => item.id === collection.id) === index
  );
  for (const collection of collections) {
    paths.push(`/art/${collection.id}/`);
    for (const painting of collection.paintings) {
      paths.push(`/art/${collection.id}/${painting.id}/`);
    }
  }
  for (const event of artEvents) {
    paths.push(`/art-experiences/events/${event.id}/`);
  }
  if (hasPublishedEventStories()) {
    paths.push('/photography/events/', '/photography/events/gallery/');
    for (const event of eventPhotography.events) {
      if (!event.isSample) paths.push(`/photography/events/${event.slug}/`);
    }
  }
  return Array.from(new Set(paths)).filter(path => !getComingSoonSection(path)).flatMap(path => {
    const en = canonicalUrl(path);
    const es = canonicalUrl(localizedPath(path, 'es'));
    const alternates = { languages: { en, es, 'x-default': en } };
    return [{ url: en, alternates }, { url: es, alternates }];
  });
}
