'use client';

import styled from 'styled-components';
import { eventPhotography, getEventCategory, type EventStory } from '@/data/eventPhotography';
import { useTranslation } from '@/i18n/TranslationContext';
import EventPhotographyShell, { EventKicker, EventTextLink } from './EventPhotographyShell';
import EventPhotos from './EventPhotos';

const Heading = styled.header`
  padding-block: clamp(2rem, 5vw, 4rem) 2rem;
  > a { margin-bottom: 2rem; }
  h1 { max-width: 950px; }
  .summary { max-width: 65ch; margin: 1.5rem 0; color: var(--event-muted); font-size: 1rem; }
  .story { max-width: 80ch; margin: 2rem 0 0; color: var(--event-muted); font-size: 0.9rem; white-space: pre-line; }
  .sample { display: inline-block; padding: 0.25rem 0.75rem; margin-bottom: 1rem; background: var(--event-soft); font-size: 0.75rem; }

  dl { display: flex; flex-wrap: wrap; gap: 1.25rem 3rem; margin-top: 2rem; }
  dt { color: var(--event-accent); font-size: 0.65rem; letter-spacing: 0.08em; text-transform: uppercase; }
  dd { margin-top: 0.3rem; font-size: 0.85rem; }
`;

const GalleryHeading = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding-block: 1rem;
  border-bottom: 1px solid var(--event-line);
  color: var(--event-muted);
  font-size: 0.8rem;
  p { margin: 0; }
`;

const MoreStories = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  margin-bottom: 3rem;
`;

export default function EventStoryPage({ event }: { event: EventStory }) {
  const { locale } = useTranslation();
  const copy = eventPhotography.copy[locale];
  const related = eventPhotography.events.filter(item => item.isSample === event.isSample);
  const index = related.findIndex(item => item.slug === event.slug);
  const next = index >= 0 && related.length > 1 ? related[(index + 1) % related.length] : null;
  const date = event.date ? new Intl.DateTimeFormat(locale === 'es' ? 'es-CA' : 'en-CA', {
    dateStyle: 'long', timeZone: 'UTC',
  }).format(new Date(`${event.date}T12:00:00Z`)) : null;

  return (
    <EventPhotographyShell>
      <Heading>
        <EventTextLink href="/photography/events/gallery/"><span aria-hidden="true">&larr;</span>{copy.allStories}</EventTextLink>
        <EventKicker>{getEventCategory(event.category).title[locale]}</EventKicker>
        {event.isSample && <span className="sample">{copy.sample}</span>}
        <h1>{event.title[locale]}</h1>
        <p className="summary">{event.summary[locale]}</p>
        {(date || event.location) && (
          <dl>
            {date && <div><dt>{copy.date}</dt><dd><time dateTime={event.date}>{date}</time></dd></div>}
            {event.location && <div><dt>{copy.location}</dt><dd>{event.location[locale]}</dd></div>}
          </dl>
        )}
        <p className="story">{event.description[locale]}</p>
      </Heading>
      <GalleryHeading>
        <p>{event.photos.length.toLocaleString(locale)} {event.photos.length === 1 ? copy.photograph : copy.photographs}</p>
        <span>{copy.enlarge} <span aria-hidden="true">+</span></span>
      </GalleryHeading>
      <EventPhotos photos={event.photos} />
      <MoreStories>
        <EventTextLink href="/photography/events/"><span aria-hidden="true">&larr;</span>{copy.back}</EventTextLink>
        {next && <EventTextLink href={`/photography/events/${next.slug}/`}>{copy.nextStory}<span aria-hidden="true">&rarr;</span></EventTextLink>}
      </MoreStories>
    </EventPhotographyShell>
  );
}
