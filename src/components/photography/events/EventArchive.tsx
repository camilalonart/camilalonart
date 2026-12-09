'use client';

import styled from 'styled-components';
import { eventPhotography } from '@/data/eventPhotography';
import { useTranslation } from '@/i18n/TranslationContext';
import EventStoryGrid from './EventStoryGrid';

const Examples = styled.details`
  margin-top: 2rem;
  border-top: 1px solid var(--event-line);
  padding-top: 0.75rem;
  > summary {
    padding-block: 0.75rem;
    min-height: 44px;
    color: var(--event-muted);
    font-size: 0.8rem;
    cursor: pointer;
  }
  > p { max-width: 75ch; color: var(--event-muted); font-size: 0.8rem; margin: 1rem 0 2rem; }
`;

export default function EventArchive({ limit }: { limit?: number }) {
  const { locale } = useTranslation();
  const copy = eventPhotography.copy[locale];
  const published = eventPhotography.events.filter(event => !event.isSample);
  const samples = eventPhotography.events.filter(event => event.isSample);
  return <>
    <div data-event-published><EventStoryGrid events={published} filterable limit={limit} /></div>
    {samples.length > 0 && <Examples data-event-samples>
      <summary>{copy.samplePreview}</summary>
      <p>{copy.sampleNote}</p>
      <EventStoryGrid events={samples} />
    </Examples>}
  </>;
}
