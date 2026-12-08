import EventPhotographyPage from '@/components/photography/events/EventPhotographyPage';
import LocalizedStructuredData from '@/components/LocalizedStructuredData';
import { eventPhotography, hasPublishedEventStories } from '@/data/eventPhotography';
import { eventPhotographySchemas, validateEventPhotography } from '@/lib/eventPhotography';
import { generateMetadata } from '@/lib/seo';

validateEventPhotography();

export const metadata = generateMetadata({
  title: eventPhotography.seo.en.title,
  description: eventPhotography.seo.en.description,
  path: '/photography/events/',
  images: [{ url: eventPhotography.hero.src, alt: eventPhotography.hero.alt.en }],
  noIndex: !hasPublishedEventStories(),
});

export default function Page() {
  return (
    <>
      <LocalizedStructuredData en={eventPhotographySchemas('en')} es={eventPhotographySchemas('es')} />
      <EventPhotographyPage />
    </>
  );
}
