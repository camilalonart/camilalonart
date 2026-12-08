'use client';

import styled from 'styled-components';
import { eventPhotography } from '@/data/eventPhotography';
import { useTranslation } from '@/i18n/TranslationContext';
import EventPhotographyShell, { EventKicker, EventSection, EventTextLink } from './EventPhotographyShell';
import EventStoryGrid from './EventStoryGrid';

const Heading = styled.header`
  padding-block: clamp(2rem, 6vw, 4rem);
  > a { margin-bottom: 2rem; }
  h1 { max-width: 900px; }
  > p:last-child { max-width: 60ch; margin: 1.5rem 0 0; color: var(--event-muted); }
`;

const SampleNote = styled.p`
  margin-top: 2rem;
  color: var(--event-muted);
  font-size: 0.8rem;
  max-width: 75ch;
`;

export default function EventGalleryPage() {
  const { locale } = useTranslation();
  const copy = eventPhotography.copy[locale];

  return (
    <EventPhotographyShell>
      <Heading>
        <EventTextLink href="/photography/events/"><span aria-hidden="true">&larr;</span>{copy.back}</EventTextLink>
        <EventKicker>{copy.eyebrow}</EventKicker>
        <h1>{eventPhotography.seo[locale].galleryTitle}</h1>
        <p>{copy.storiesIntro}</p>
      </Heading>
      <EventSection aria-label={eventPhotography.seo[locale].galleryTitle}>
        <EventStoryGrid events={eventPhotography.events} filterable />
        {eventPhotography.events.some(event => event.isSample) && <SampleNote>{copy.sampleNote}</SampleNote>}
      </EventSection>
    </EventPhotographyShell>
  );
}
