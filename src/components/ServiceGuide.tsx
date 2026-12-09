'use client';

import styled from 'styled-components';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import { SITE_CONFIG } from '@/lib/seo';
import { serviceGuides, serviceGuideLabels, type ServiceGuideId } from '@/data/serviceGuides';
import SecureImage from '@/components/SecureImage';

interface GuidePalette {
  background: string;
  text: string;
  muted: string;
  accent: string;
  buttonText: string;
  border: string;
  heading: string;
}

const serif = "var(--font-cormorant), Georgia, serif";
const sans = "var(--font-montserrat), Arial, sans-serif";
const playful = "var(--font-poppins), Arial, sans-serif";

const palettes: Record<ServiceGuideId, GuidePalette> = {
  pets: { background: '#f5ece2', text: '#33271f', muted: '#665044', accent: '#91472e', buttonText: '#ffffff', border: '#d8c3b3', heading: playful },
  family: { background: '#f8f5ed', text: '#303c32', muted: '#526152', accent: '#465b46', buttonText: '#ffffff', border: '#ccd3c4', heading: serif },
  headshots: { background: '#202020', text: '#ffffff', muted: '#d2d2d2', accent: '#ffffff', buttonText: '#202020', border: '#575757', heading: sans },
  wedding: { background: '#faf7f4', text: '#422b32', muted: '#71535c', accent: '#71334a', buttonText: '#ffffff', border: '#d9c4c6', heading: serif },
  ux: { background: '#0a0a0a', text: '#f4f4f0', muted: '#c4c4bd', accent: '#c8f135', buttonText: '#0a0a0a', border: '#4b4b46', heading: sans },
  experiences: { background: '#fff9ef', text: '#334863', muted: '#536078', accent: '#315789', buttonText: '#ffffff', border: '#cbd5df', heading: playful },
  collector: { background: '#080808', text: '#f4eee5', muted: '#c9bfb0', accent: '#c8a87a', buttonText: '#080808', border: '#514839', heading: serif },
  wildlife: { background: '#101612', text: '#f0f2eb', muted: '#bdc9ba', accent: '#d4dfc9', buttonText: '#101612', border: '#475344', heading: serif },
};

const Section = styled.section<{ $palette: GuidePalette }>`
  --guide-background: ${({ $palette }) => $palette.background};
  --guide-text: ${({ $palette }) => $palette.text};
  --guide-muted: ${({ $palette }) => $palette.muted};
  --guide-accent: ${({ $palette }) => $palette.accent};
  --guide-border: ${({ $palette }) => $palette.border};
  box-sizing: border-box;
  width: 100%;
  padding: clamp(2.5rem, 5vw, 4.5rem) clamp(1rem, 4vw, 3rem);
  background: var(--guide-background);
  color: var(--guide-text);
  font-family: var(--font-poppins), Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.65;
  text-align: left;
  overflow-wrap: anywhere;
  scroll-margin-top: 6rem;

  *, *::before, *::after { box-sizing: border-box; }
  && h2, && h3 {
    color: var(--guide-text);
    font-family: ${({ $palette }) => $palette.heading};
    font-style: normal;
    text-transform: none;
    letter-spacing: normal;
    text-align: left;
    padding: 0;
    margin: 0;
  }
  && h2 {
    max-width: 26ch;
    font-size: clamp(1.75rem, 3.5vw, 2.75rem);
    font-weight: 500;
    line-height: 1.15;
  }
  && h3 { font-size: 1.125rem; font-weight: 600; line-height: 1.35; }
  && p { margin: 0; color: var(--guide-muted); font-size: 0.9375rem; line-height: 1.7; }
  && a:focus-visible, && summary:focus-visible {
    outline: 3px solid var(--guide-accent);
    outline-offset: 5px;
  }
`;

const Inner = styled.div`
  max-width: 1080px;
  margin-inline: auto;
`;

const Eyebrow = styled.div`
  color: var(--guide-accent);
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.875rem;
`;

const Intro = styled.div`
  max-width: 65ch;
  margin-top: 1rem;
`;

const Steps = styled.ol`
  list-style: none;
  padding: 0;
  margin: 2rem 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.75rem;

  li { border-top: 1px solid var(--guide-border); padding-top: 1rem; min-width: 0; }
  span { display: block; color: var(--guide-accent); font-size: 0.875rem; margin-bottom: 0.5rem; }
  && p { margin-top: 0.5rem; }

  @media (max-width: 700px) { grid-template-columns: 1fr; gap: 1.25rem; }
`;

const Questions = styled.div`
  border-bottom: 1px solid var(--guide-border);
  details { border-top: 1px solid var(--guide-border); }
  summary {
    padding: 1rem 0.25rem;
    color: var(--guide-text);
    font-size: 0.9375rem;
    font-weight: 500;
    cursor: pointer;
  }
  summary::marker { color: var(--guide-accent); }
  && details p { padding: 0 0.25rem 1.25rem; max-width: 80ch; }
`;

const Actions = styled.div<{ $buttonText: string }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
  margin-top: 1.75rem;

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    max-width: 100%;
    color: var(--guide-accent);
    font-size: 0.9375rem;
    font-weight: 500;
    line-height: 1.5;
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  a[data-inquiry] {
    padding: 0.85rem 1.25rem;
    background: var(--guide-accent);
    color: ${({ $buttonText }) => $buttonText};
    border: 1px solid var(--guide-accent);
    text-decoration: none;
  }
  a:hover { text-decoration: underline; }
`;

const EmailNote = styled.div`
  margin-top: 0.875rem;
  && p { font-size: 0.875rem; }
`;

const FamilySection = styled(Section)`
  background: #f5ede8;
  padding-block: clamp(3rem, 7vw, 6rem);
  ${Inner} { max-width: 1200px; }
  .family-intro {
    display: grid;
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1fr);
    gap: clamp(2rem, 5vw, 5rem);
    align-items: center;
  }
  .family-photo { position: relative; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 100px 100px 12px 12px; }
  ${Eyebrow} { font-size: 0.7rem; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; }
  && h2 { font-size: clamp(2.2rem, 4vw, 3.4rem); font-weight: 400; }
  ${Steps} {
    gap: 1.25rem;
    margin-block: 2.5rem;
    li { border: 0; border-radius: 24px; padding: clamp(1.25rem, 3vw, 2rem); background: #fffaf4; }
    li:nth-child(2) { background: #e3e8da; }
    li:nth-child(3) { background: #efe0d5; }
    span { display: grid; place-items: center; width: 52px; height: 52px; border: 1px solid #879582; border-radius: 50%; margin-bottom: 1.25rem; }
    svg { width: 26px; height: 26px; }
    h3 { font: 500 1.65rem/1.2 var(--font-cormorant), serif; }
  }
  ${Questions} {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    border: 0;
    details { border: 1px solid #ccd3c4; border-radius: 16px; padding-inline: 1rem; background: #fffaf4; }
  }
  ${Actions} {
    a { border-radius: 28px; padding: 0.85rem 1.25rem; border: 1px solid var(--guide-accent); text-decoration: none; }
    a:hover { background: #e3e8da; }
    a[data-inquiry]:hover { background: #303c32; }
  }
  ${EmailNote} { max-width: 65ch; }
  @media (max-width: 700px) {
    .family-intro, ${Questions} { grid-template-columns: minmax(0, 1fr); }
    .family-photo { max-height: 320px; }
  }
`;

export default function ServiceGuide({ service }: { service: ServiceGuideId }) {
  const { locale } = useTranslation();
  const copy = serviceGuides[service][locale];
  const labels = serviceGuideLabels[locale];
  const palette = palettes[service];
  const headingId = `service-guide-${service}`;
  const emailHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(copy.prompts.join('\n\n'))}`;
  const isFamily = service === 'family';
  const GuideSection = isFamily ? FamilySection : Section;

  return (
    <GuideSection $palette={palette} aria-labelledby={headingId} data-family-guide={isFamily || undefined}>
      <Inner>
        <div className={isFamily ? 'family-intro' : undefined}>
          {isFamily && <div className="family-photo">
            <SecureImage src="/images/family/baby/A7T02099-2.webp" alt="" fill
              sizes="(max-width: 700px) 90vw, (max-width: 1300px) 42vw, 520px" />
          </div>}
          <div>
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <h2 id={headingId}>{copy.title}</h2>
            <Intro><p>{copy.intro}</p></Intro>
          </div>
        </div>
        <Steps>
          {copy.steps.map((step, index) => (
            <li key={index}>
              <span aria-hidden="true">{isFamily
                ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                    {index === 0 ? <path d="M12 20S3 14 3 8a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 6-9 12-9 12Z" />
                      : index === 1 ? <><path d="m3 11 9-8 9 8M5 10v11h14V10M9 21v-8h6v8" /></>
                        : <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></>}
                  </svg>
                : `0${index + 1}`}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </Steps>
        <Questions role="group" aria-label={labels.questions}>
          {copy.questions.map((question, index) => (
            <details key={index}>
              <summary>{question.title}</summary>
              <p>{question.text}</p>
            </details>
          ))}
        </Questions>
        <Actions $buttonText={palette.buttonText}>
          <a data-inquiry href={emailHref}>{copy.action}</a>
          {copy.links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </Actions>
        <EmailNote><p>{labels.emailNote}</p></EmailNote>
      </Inner>
    </GuideSection>
  );
}
