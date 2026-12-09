'use client';

import type { ReactNode } from 'react';
import styled from 'styled-components';
import PhotographyNav from '@/components/PhotographyNav';
import PhotographyContactFooter from '@/components/photography/PhotographyContactFooter';
import PhotographyEmail from '@/components/photography/PhotographyEmail';
import { eventPhotography } from '@/data/eventPhotography';
import LocalizedLink from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';

const Site = styled.div`
  --event-bg: #f5f4f0;
  --event-ink: #202629;
  --event-muted: #586165;
  --event-accent: #405d68;
  --event-line: #cdd1ce;
  --event-soft: #e9ece8;
  --event-dark: #171d20;
  --event-light: #fffdf8;
  position: relative;
  min-height: 100vh;
  background: var(--event-bg);
  color: var(--event-ink);
  font: 400 1rem/1.7 var(--font-montserrat), sans-serif;
  letter-spacing: 0;

  h1, h2, h3 { margin: 0; text-transform: none; letter-spacing: -0.035em; }
  *, *::before, *::after { box-sizing: border-box; }
  h1 { font: 500 clamp(2.6rem, 5vw, 4.8rem)/1.08 var(--font-montserrat), sans-serif; }
  h2 { font: 500 clamp(1.8rem, 3.5vw, 3rem)/1.15 var(--font-montserrat), sans-serif; }
  h3 { font: 600 clamp(1.05rem, 1.8vw, 1.3rem)/1.35 var(--font-montserrat), sans-serif; }
  p { font-weight: 400; }
  a:hover { color: var(--event-accent); }
  a:focus-visible, button:focus-visible, select:focus-visible, summary:focus-visible {
    outline: 2px solid var(--event-accent);
    outline-offset: 5px;
    box-shadow: none;
  }
`;

export const EventContainer = styled.div`
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: clamp(1.25rem, 5vw, 4rem);
`;

export const EventSection = styled.section`
  padding-block: clamp(3rem, 7vw, 6rem);
  border-top: 1px solid var(--event-line);
  scroll-margin-top: 2rem;
`;

export const EventKicker = styled.p`
  margin: 0 0 1.25rem;
  color: var(--event-accent);
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.13em;
`;

export const EventTextLink = styled(LocalizedLink)`
  display: inline-flex;
  align-items: center;
  gap: 1.5rem;
  min-height: 44px;
  padding-block: 0.65rem;
  border-bottom: 1px solid currentColor;
  color: var(--event-accent);
  font-size: 0.8rem;
  font-weight: 600;
`;

export const SectionIntro = styled.div`
  max-width: 700px;
  margin-bottom: 2.5rem;

  > p { margin: 1rem 0 0; color: var(--event-muted); font-size: 0.95rem; }
`;

const Contact = styled(EventSection)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem 3rem;

  > div:first-child { max-width: 620px; }
  > div:first-child > p { margin: 1.25rem 0 0; font-size: 0.95rem; color: var(--event-muted); }
  > button { background: var(--event-accent); }
  > button:hover { background: var(--event-ink); }
`;

export default function EventPhotographyShell({ children, hero }: { children: ReactNode; hero?: ReactNode }) {
  const { locale } = useTranslation();
  const copy = eventPhotography.copy[locale];

  return (
    <Site>
      <PhotographyNav appearance={hero ? 'overlay' : 'standalone'} />
      {hero}
      <EventContainer>
        {children}
        <Contact id="event-contact" aria-labelledby="event-contact-title">
          <div>
            <h2 id="event-contact-title">{copy.contactTitle}</h2>
            <p>{copy.contactIntro}</p>
          </div>
          <PhotographyEmail label={copy.contactAction} subject={copy.contactSubject}
            body={copy.contactPrompts.join('\n\n')} />
        </Contact>
        <PhotographyContactFooter />
      </EventContainer>
    </Site>
  );
}
