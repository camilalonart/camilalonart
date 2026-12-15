'use client';

import styled from 'styled-components';
import SecureImage from '@/components/SecureImage';
import { eventPhotography } from '@/data/eventPhotography';
import { useTranslation } from '@/i18n/TranslationContext';
import EventPhotographyShell, { EventContainer, EventKicker, EventSection, EventTextLink, SectionIntro } from './EventPhotographyShell';
import EventArchive from './EventArchive';
import PhotographyTerms from '@/components/PhotographyTerms';

const Hero = styled.header`
  position: relative;
  isolation: isolate;
  min-height: clamp(640px, 88svh, 900px);
  display: grid;
  align-items: end;
  background: var(--event-dark);
  color: var(--event-light);
  overflow: hidden;
  > .photograph { position: absolute; inset: 0; z-index: -2; }
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: linear-gradient(90deg, rgba(10, 17, 20, 0.78), rgba(10, 17, 20, 0.12)),
      linear-gradient(0deg, rgba(10, 17, 20, 0.8), transparent 70%);
  }
  > ${EventContainer} { width: 100%; padding-block: 9rem 2rem; }
  ${EventKicker} { color: inherit; margin-bottom: 1rem; }
  h1 {
    color: inherit;
    font: 500 clamp(4.5rem, 12vw, 10.5rem)/0.95 var(--font-montserrat), sans-serif;
    letter-spacing: -0.075em;
    margin-left: -0.06em;
  }
  .accent { font-size: clamp(1.05rem, 2.7vw, 2rem); margin: 1.5rem 0 0; letter-spacing: -0.025em; }
  .intro { max-width: 48ch; font-size: 0.9rem; margin: 1rem 0 1.75rem; }
  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 2rem; }
  .actions a { color: inherit; }
  .actions a:first-child { padding: 0.9rem 1.25rem; border: 1px solid currentColor; }
  .actions a:first-child:hover { background: var(--event-light); color: var(--event-dark); }
  .caption {
    margin: clamp(2rem, 5vw, 4rem) 0 0;
    padding-top: 1rem;
    border-top: 1px solid rgba(255, 253, 248, 0.4);
    font-size: 0.65rem;
  }
  a:focus-visible { outline-color: var(--event-light); }
  @media (max-width: 600px) {
    min-height: 740px;
    .intro { font-size: 0.85rem; }
    .actions { align-items: flex-start; flex-direction: column; }
  }
`;

const Coverage = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--event-line);
  article { min-width: 0; padding: 1.5rem; border-right: 1px solid var(--event-line); }
  article:first-child { padding-left: 0; }
  article:last-child { padding-right: 0; border-right: 0; }
  .number { display: block; color: var(--event-accent); font-size: 0.7rem; margin-bottom: 2rem; }
  h3 { max-width: 18ch; }
  p { margin: 1rem 0 0; font-size: 0.8rem; color: var(--event-muted); }
  @media (max-width: 950px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    article:nth-child(odd) { padding-left: 0; }
    article:nth-child(even) { border-right: 0; padding-right: 0; }
    article:nth-child(n + 3) { border-top: 1px solid var(--event-line); }
  }
  @media (max-width: 500px) {
    grid-template-columns: minmax(0, 1fr);
    article { padding-inline: 0; border-right: 0; }
    article + article { border-top: 1px solid var(--event-line); }
    .number { margin-bottom: 0.75rem; }
    h3 { max-width: none; }
  }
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

const Planning = styled.details`
  border-top: 1px solid var(--event-line);
  padding-block: 0.5rem 1.5rem;
  > summary { min-height: 56px; padding-block: 1rem; font-size: 0.9rem; cursor: pointer; }
  > div { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem, 6vw, 5rem); padding-block: 2rem; }
  h2 { font-size: 1.5rem; }
  @media (max-width: 750px) { > div { grid-template-columns: minmax(0, 1fr); } }
`;

const Process = styled.ol`
  list-style: none;
  counter-reset: steps;
  display: grid;
  gap: 1.5rem;
  padding: 0;
  margin: 2rem 0 0;
  li { counter-increment: steps; }
  li::before {
    content: counter(steps, decimal-leading-zero);
    display: block;
    margin-bottom: 0.5rem;
    font-size: 0.7rem;
    color: var(--event-accent);
  }
  p { margin: 0.5rem 0 0; font-size: 0.85rem; color: var(--event-muted); }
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
  const heroContent = (
      <Hero data-event-hero>
        <div className="photograph">
          <SecureImage src={hero.src} alt={hero.alt[locale]} fill priority showWatermark={false}
            sizes="100vw" style={{ objectPosition: hero.position || 'center' }} />
        </div>
        <EventContainer>
          <EventKicker>{copy.eyebrow}</EventKicker>
          <h1>{copy.heroTitle}</h1>
          <p className="accent">{copy.heroAccent}</p>
          <p className="intro">{copy.introduction}</p>
          <div className="actions">
            <EventTextLink href="#event-stories">{copy.explore}<span aria-hidden="true">&darr;</span></EventTextLink>
            <EventTextLink href="#event-contact">{copy.contactAction}<span aria-hidden="true">&rarr;</span></EventTextLink>
          </div>
          <p className="caption">{copy.heroCaption}</p>
        </EventContainer>
      </Hero>
  );

  return (
    <EventPhotographyShell hero={heroContent}>
      <EventSection aria-labelledby="event-coverage-title">
        <SectionIntro>
          <h2 id="event-coverage-title">{copy.coverageTitle}</h2>
          <p>{copy.coverageIntro}</p>
        </SectionIntro>
        <Coverage>
          {eventPhotography.categories.map((category, index) => (
            <article key={category.id} data-event-coverage={category.id}>
              <span className="number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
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
        <EventArchive limit={eventPhotography.featuredCount} />
      </EventSection>
      <Planning data-event-planning>
        <summary>{copy.planningTitle}</summary>
        <div>
          <section aria-labelledby="event-process-title">
            <h2 id="event-process-title">{copy.processTitle}</h2>
            <Process>
              {copy.steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}
            </Process>
          </section>
          <section aria-labelledby="event-faq-title">
            <h2 id="event-faq-title">{copy.faqTitle}</h2>
            <Questions>
              {copy.faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
            </Questions>
          </section>
        </div>
      </Planning>
      <PhotographyTerms service="events" />
    </EventPhotographyShell>
  );
}
