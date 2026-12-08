import { notFound } from 'next/navigation';
import EventStoryPage from '@/components/photography/events/EventStoryPage';
import LocalizedStructuredData from '@/components/LocalizedStructuredData';
import { eventPhotography } from '@/data/eventPhotography';
import { EMPTY_EVENT_STORY_SLUG, eventPhotographySchemas, validateEventPhotography } from '@/lib/eventPhotography';
import { generateMetadata as createMetadata } from '@/lib/seo';

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  validateEventPhotography();
  return eventPhotography.events.length
    ? eventPhotography.events.map(event => ({ slug: event.slug }))
    : [{ slug: EMPTY_EVENT_STORY_SLUG }];
}

export function generateMetadata({ params }: Props) {
  const event = eventPhotography.events.find(item => item.slug === params.slug);
  if (!event) {
    if (!eventPhotography.events.length && params.slug === EMPTY_EVENT_STORY_SLUG) {
      return createMetadata({
        title: eventPhotography.seo.en.galleryTitle,
        description: eventPhotography.seo.en.galleryDescription,
        path: '/photography/events/gallery/',
        noIndex: true,
      });
    }
    notFound();
  }
  return createMetadata({
    title: event.title.en,
    description: event.summary.en,
    path: `/photography/events/${event.slug}/`,
    images: [{ url: event.cover.src, alt: event.cover.alt.en }],
    noIndex: event.isSample,
  });
}

export default function Page({ params }: Props) {
  const event = eventPhotography.events.find(item => item.slug === params.slug);
  if (!event) notFound();
  return (
    <>
      <LocalizedStructuredData en={eventPhotographySchemas('en', event.slug)} es={eventPhotographySchemas('es', event.slug)} />
      <EventStoryPage key={event.slug} event={event} />
    </>
  );
}
