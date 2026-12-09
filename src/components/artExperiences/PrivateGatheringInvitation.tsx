'use client';

import styled from 'styled-components';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import { serviceGuides, serviceGuideLabels } from '@/data/serviceGuides';
import { SITE_CONFIG } from '@/lib/seo';
import { AE, SmallFlower, ConnectionDoodle, PublicEventIcon, PaletteDoodle, WavyUnderline } from './Doodles';

const Section = styled.section`
  background: ${AE.cream};
  color: ${AE.ink};
  padding: clamp(3rem, 7vw, 6rem) clamp(1.25rem, 5vw, 4rem);
  font: 400 0.9rem/1.8 var(--font-poppins), sans-serif;
  letter-spacing: normal;
  *, *::before, *::after { box-sizing: border-box; }
  h2, h3 { margin: 0; text-transform: none; letter-spacing: normal; color: ${AE.blueDark}; }
  h2 { font: 400 clamp(2.5rem, 4.5vw, 4rem)/1.08 var(--font-cormorant), serif; }
  h3 { font: 500 1.65rem/1.2 var(--font-cormorant), serif; }
  p { margin: 1rem 0 0; font-size: 0.9rem; font-weight: 400; color: ${AE.warmBrown}; }
  a:focus-visible, summary:focus-visible { outline: 3px solid ${AE.blueDark}; outline-offset: 5px; }
`;

const Inner = styled.div`
  max-width: 1200px;
  margin: auto;
`;

const Spread = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;
  @media (max-width: 850px) { grid-template-columns: minmax(0, 1fr); }
`;

const Invitation = styled.div`
  position: relative;
  background: #fffaf0;
  border: 1px solid #d5c9b0;
  padding: clamp(1.5rem, 4vw, 3rem);
  box-shadow: 8px 8px 0 ${AE.paper};
  > svg { margin-bottom: 1.5rem; }
  .eyebrow { color: ${AE.blueDark}; font-size: 0.7rem; letter-spacing: 0.14em; text-transform: uppercase; margin: 0 0 1rem; }
  h2 + svg { margin-top: 1.25rem; }
  .inquiry {
    display: inline-flex;
    align-items: center;
    min-height: 48px;
    margin-top: 1.75rem;
    padding: 0.85rem 1.25rem;
    border-radius: 6px;
    background: ${AE.blueDark};
    color: #fffaf0;
    text-decoration: none;
    font-size: 0.85rem;
    line-height: 1.5;
  }
  .inquiry:hover { background: ${AE.ink}; }
  .email-note { font-size: 0.72rem; line-height: 1.7; }
`;

const Notes = styled.div`
  display: grid;
  gap: 1.4rem;
  padding: 0.75rem;
  article {
    position: relative;
    display: grid;
    grid-template-columns: 44px minmax(0, 1fr);
    gap: 1rem;
    padding: 1.75rem;
    background: ${AE.blueTint};
    border: 1px solid #cad6e1;
    transform: rotate(-1deg);
  }
  article::before {
    content: '';
    position: absolute;
    width: 64px;
    height: 18px;
    top: -9px;
    left: calc(50% - 32px);
    background: #dfcda8;
    opacity: 0.8;
    transform: rotate(-4deg);
  }
  article:nth-child(2) { background: #f0dfd4; border-color: #dfc6b7; transform: rotate(1deg); margin-left: 1rem; }
  article:nth-child(3) { background: ${AE.paper}; border-color: #d5c9b0; }
  p { margin-top: 0.65rem; font-size: 0.83rem; }
  @media (max-width: 450px) {
    article { grid-template-columns: minmax(0, 1fr); padding: 1.25rem; }
    article:nth-child(2) { margin-left: 0; }
  }
`;

const Details = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem 3rem;
  margin-top: 3rem;
  details { border-bottom: 1px solid #c9bea9; }
  summary { cursor: pointer; min-height: 48px; padding-block: 0.85rem; color: ${AE.blueDark}; font-size: 0.85rem; }
  p { margin: 0 0 1rem; font-size: 0.83rem; }
  .event-links { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 0.5rem 2rem; }
  a { display: inline-flex; align-items: center; min-height: 44px; color: ${AE.blueDark}; font-size: 0.85rem; text-decoration: underline; text-underline-offset: 5px; }
  a:hover { color: ${AE.ink}; }
  @media (max-width: 700px) { grid-template-columns: minmax(0, 1fr); }
`;

const noteIcons = [ConnectionDoodle, PublicEventIcon, PaletteDoodle];

export default function PrivateGatheringInvitation() {
  const { locale } = useTranslation();
  const copy = serviceGuides.experiences[locale];
  const labels = serviceGuideLabels[locale];
  const emailHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(copy.prompts.join('\n\n'))}`;

  return (
    <Section aria-labelledby="service-guide-experiences" data-private-gathering>
      <Inner>
        <Spread>
          <Invitation>
            <SmallFlower size={48} />
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2 id="service-guide-experiences">{copy.title}</h2>
            <WavyUnderline width={100} />
            <p>{copy.intro}</p>
            <a className="inquiry" href={emailHref}>{copy.action}</a>
            <p className="email-note">{labels.emailNote}</p>
          </Invitation>
          <Notes>
            {copy.steps.map((step, index) => {
              const Icon = noteIcons[index];
              return <article key={step.title}>
                <Icon />
                <div><h3>{step.title}</h3><p>{step.text}</p></div>
              </article>;
            })}
          </Notes>
        </Spread>
        <Details role="group" aria-label={labels.questions}>
          {copy.questions.map(question => (
            <details key={question.title}><summary>{question.title}</summary><p>{question.text}</p></details>
          ))}
          <div className="event-links">
            {copy.links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          </div>
        </Details>
      </Inner>
    </Section>
  );
}
