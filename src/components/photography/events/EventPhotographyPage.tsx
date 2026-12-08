'use client';

import styled from 'styled-components';
import SecureImage from '@/components/SecureImage';
import { eventPhotography } from '@/data/eventPhotography';
import { useTranslation } from '@/i18n/TranslationContext';
import EventPhotographyShell, { EventKicker, EventSection, EventTextLink, SectionIntro } from './EventPhotographyShell';
import EventStoryGrid from './EventStoryGrid';

const Hero = styled.header`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(2rem, 5vw, 4.5rem);
  padding-block: clamp(2.5rem, 6vw, 5rem);

  h1 em { display: block; margin-top: 0.15em; color: var(--event-accent); font-weight: 400; }
  .intro { max-width: 45ch; margin: 1.75rem 0; color: var(--event-muted); font-size: 0.95rem; }
  figure { position: relative; margin: 0 0 1.5rem; }
  figure > div { position: relative; aspect-ratio: 4 / 5; background: var(--event-soft); }
  figcaption {
    position: relative;
    width: fit-content;
    max-width: calc(100% - 1rem);
    margin: -1.5rem 0 0 auto;
    padding: 1rem 1.5rem;
    background: var(--event-accent);
    color: var(--event-bg);
    font-size: 0.7rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    z-index: 4;
  }

  @media (max-width: 800px) {
    grid-template-columns: minmax(0, 1fr);
    figure > div { aspect-ratio: 4 / 3; }
  }
`;

const Coverage = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem;

  article { padding-top: 1.5rem; border-top: 2px solid var(--event-accent); }
  p { margin: 1rem 0 0; font-size: 0.85rem; color: var(--event-muted); }

  @media (max-width: 700px) { grid-template-columns: minmax(0, 1fr); }
`;

const StoriesHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  margin-bottom: 2.5rem;
  > div { max-width: 700px; margin-bottom: 0; }
`;

const SampleNote = styled.p`
  max-width: 75ch;
  margin: 1.75rem 0 0;
  color: var(--event-muted);
  font-size: 0.75rem;
`;

const Process = styled.ol`
  list-style: none;
  counter-reset: steps;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2.5rem;
  margin-top: 3rem;

  li { counter-increment: steps; }
  li::before {
    content: counter(steps, decimal-leading-zero);
    display: block;
    margin-bottom: 1.25rem;
    font: italic 400 2.5rem/1 var(--font-cormorant), serif;
    color: var(--event-accent);
  }
  p { margin: 1rem 0 0; font-size: 0.85rem; color: var(--event-muted); }

  @media (max-width: 700px) { grid-template-columns: minmax(0, 1fr); }
`;

const Questions = styled.div`
  max-width: 850px;
  margin-top: 2.5rem;

  details { border-bottom: 1px solid var(--event-line); }
  summary { position: relative; min-height: 48px; padding: 1rem 0; cursor: pointer; font-size: 0.9rem; }
  details[open] summary { color: var(--event-accent); font-weight: 600; }
  p { margin: 0 0 1.5rem; color: var(--event-muted); font-size: 0.85rem; }
`;

export default function EventPhotographyPage() {
  const { locale } = useTranslation();
  const copy = eventPhotography.copy[locale];
  const hero = eventPhotography.hero;
  const featured = eventPhotography.events.slice(0, eventPhotography.featuredCount);

  return (
    <EventPhotographyShell>
      <Hero>
        <div>
          <EventKicker>{copy.eyebrow}</EventKicker>
          <h1>{copy.heroTitle}<em>{copy.heroAccent}</em></h1>
          <p className="intro">{copy.introduction}</p>
          <EventTextLink href="#event-stories">{copy.explore}<span aria-hidden="true">&darr;</span></EventTextLink>
        </div>
        <figure>
          <div>
            <SecureImage src={hero.src} alt={hero.alt[locale]} fill priority
              sizes="(max-width: 800px) 90vw, (max-width: 1280px) 44vw, 540px"
              style={{ objectPosition: hero.position || 'center' }} />
          </div>
          <figcaption>{copy.eyebrow}</figcaption>
        </figure>
      </Hero>
      <EventSection aria-labelledby="event-coverage-title">
        <SectionIntro>
          <h2 id="event-coverage-title">{copy.coverageTitle}</h2>
          <p>{copy.coverageIntro}</p>
        </SectionIntro>
        <Coverage>
          {eventPhotography.categories.map(category => (
            <article key={category.id}>
              <h3>{category.title[locale]}</h3>
              <p>{category.description[locale]}</p>
            </article>
          ))}
        </Coverage>
      </EventSection>
      <EventSection id="event-stories" aria-labelledby="event-stories-title">
        <StoriesHeader>
          <SectionIntro>
            <h2 id="event-stories-title">{copy.storiesTitle}</h2>
            <p>{copy.storiesIntro}</p>
          </SectionIntro>
          <EventTextLink href="/photography/events/gallery/">{copy.allStories}<span aria-hidden="true">&rarr;</span></EventTextLink>
        </StoriesHeader>
        <EventStoryGrid events={featured} />
        {featured.some(event => event.isSample) && <SampleNote>{copy.sampleNote}</SampleNote>}
      </EventSection>
      <EventSection aria-labelledby="event-process-title">
        <h2 id="event-process-title">{copy.processTitle}</h2>
        <Process>
          {copy.steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}
        </Process>
      </EventSection>
      <EventSection aria-labelledby="event-faq-title">
        <h2 id="event-faq-title">{copy.faqTitle}</h2>
        <Questions>
          {copy.faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
        </Questions>
      </EventSection>
    </EventPhotographyShell>
  );
}
