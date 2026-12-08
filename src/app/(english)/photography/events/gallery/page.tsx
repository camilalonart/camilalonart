import EventGalleryPage from '@/components/photography/events/EventGalleryPage';
import LocalizedStructuredData from '@/components/LocalizedStructuredData';
import { eventPhotography, hasPublishedEventStories } from '@/data/eventPhotography';
import { eventPhotographySchemas } from '@/lib/eventPhotography';
import { generateMetadata } from '@/lib/seo';

export const metadata = generateMetadata({
  title: eventPhotography.seo.en.galleryTitle,
  description: eventPhotography.seo.en.galleryDescription,
  path: '/photography/events/gallery/',
  images: [{ url: eventPhotography.hero.src, alt: eventPhotography.hero.alt.en }],
  noIndex: !hasPublishedEventStories(),
});

export default function Page() {
  return (
    <>
      <LocalizedStructuredData en={eventPhotographySchemas('en', undefined, true)} es={eventPhotographySchemas('es', undefined, true)} />
      <EventGalleryPage />
    </>
  );
}
