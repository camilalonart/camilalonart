'use client';

import { useId, useState } from 'react';
import styled from 'styled-components';
import SecureImage from '@/components/SecureImage';
import { eventPhotography, getEventCategory, type EventStory } from '@/data/eventPhotography';
import LocalizedLink from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import { GallerySortControl, useGallerySort } from '@/components/GallerySorting';

const Toolbar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
  color: var(--event-muted);
  font-size: 0.8rem;

  label { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; }
  select {
    min-height: 44px;
    max-width: 100%;
    padding: 0.6rem 2rem 0.6rem 0.8rem;
    border: 1px solid var(--event-line);
    border-radius: 0;
    background: var(--event-bg);
    color: var(--event-ink);
    font: inherit;
  }
  p { margin: 0; font-size: 0.8rem; }
  [data-gallery-sort] { margin: 0; }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 3rem 1.75rem;

  @media (max-width: 1000px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 640px) { grid-template-columns: minmax(0, 1fr); }
`;

const Story = styled.article`
  min-width: 0;

  > a { display: block; height: 100%; }
  > a:hover img { transform: scale(1.025); }
  h3 { margin-top: 0.5rem; }
  p { margin: 0.85rem 0 0; color: var(--event-muted); font-size: 0.85rem; }
`;

const Cover = styled.div`
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--event-soft);

  img { transition: transform 0.5s ease; }
`;

const Category = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
  margin-top: 1.25rem;
  color: var(--event-accent);
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;

  [data-sample] {
    padding: 0.2rem 0.5rem;
    color: var(--event-muted);
    background: var(--event-soft);
    font-weight: 400;
    letter-spacing: 0;
    text-transform: none;
  }
`;

const StoryAction = styled.span`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  min-height: 44px;
  margin-top: 1rem;
  border-bottom: 1px solid var(--event-line);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--event-accent);
`;

const EmptyState = styled.div`
  padding-block: 2rem;
  border-block: 1px solid var(--event-line);
  h3 { font-weight: 400; }
  p { margin: 0.75rem 0; color: var(--event-muted); font-size: 0.85rem; }
  button {
    min-height: 44px;
    padding-block: 0.5rem;
    color: var(--event-accent);
    font: inherit;
    letter-spacing: 0;
    text-decoration: underline;
    text-underline-offset: 5px;
  }
`;

export default function EventStoryGrid({ events, filterable = false, limit }: { events: EventStory[]; filterable?: boolean; limit?: number }) {
  const { locale } = useTranslation();
  const copy = eventPhotography.copy[locale];
  const [category, setCategory] = useState('all');
  const filterId = useId();
  const sorting = useGallerySort(category === 'all' ? events : events.filter(event => event.category === category), event => ({
    title: event.title[locale], date: event.date, location: event.location?.[locale],
    collection: getEventCategory(event.category).title[locale],
  }));
  const shown = sorting.items.slice(0, limit);

  return (
    <>
      {filterable && (
        <Toolbar>
          <label htmlFor={filterId}>
            {eventPhotography.directory[locale].title}
            <select id={filterId} value={category} onChange={event => setCategory(event.target.value)}>
              <option value="all">{copy.allCategories}</option>
              {eventPhotography.categories.map(item => (
                <option key={item.id} value={item.id}>{item.title[locale]}</option>
              ))}
            </select>
          </label>
          <p role="status">{sorting.items.length} {sorting.items.length === 1 ? copy.event : copy.events}</p>
          <GallerySortControl {...sorting} />
        </Toolbar>
      )}
      {shown.length ? (
        <Grid>
          {shown.map(event => (
            <Story key={event.slug} data-event-slug={event.slug} aria-labelledby={`story-${event.slug}`}>
              <LocalizedLink href={`/photography/events/${event.slug}/`}
                aria-labelledby={`story-${event.slug}${event.isSample ? ` sample-${event.slug}` : ''}`}>
                <Cover>
                  <SecureImage src={event.cover.src} alt={event.cover.alt[locale]} fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1000px) 44vw, 360px"
                    style={{ objectPosition: event.cover.position || 'center' }} />
                </Cover>
                <Category>
                  <span>{getEventCategory(event.category).title[locale]}</span>
                  {event.isSample && <span id={`sample-${event.slug}`} data-sample>{copy.sample}</span>}
                </Category>
                <h3 id={`story-${event.slug}`}>{event.title[locale]}</h3>
                {(event.date || event.location) && <p>
                  {event.date && <time dateTime={event.date}>{new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${event.date}T00:00:00Z`))}</time>}
                  {event.date && event.location && ' · '}
                  {event.location?.[locale]}
                </p>}
                <p>{event.summary[locale]}</p>
                <StoryAction>{copy.openStory}<span aria-hidden="true">&rarr;</span></StoryAction>
              </LocalizedLink>
            </Story>
          ))}
        </Grid>
      ) : (
        <EmptyState>
          <h3>{copy.emptyTitle}</h3>
          <p>{copy.emptyText}</p>
          {category !== 'all' && <button type="button" onClick={() => setCategory('all')}>{copy.reset}</button>}
        </EmptyState>
      )}
    </>
  );
}
