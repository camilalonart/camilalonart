'use client';

import styled from 'styled-components';
import { photographyTerms, photographyTermFields, photographyTermsLabels, validatePhotographyTerms, type PhotographyService } from '@/data/photographyTerms';
import { useTranslation } from '@/i18n/TranslationContext';

// Explicit local foreground/background pairs also work inside the dark pet page.
const palettes: Record<PhotographyService, { ink: string; paper: string }> = {
  pets: { ink: '#F4E8DE', paper: '#1A140F' },
  family: { ink: '#5D4E42', paper: '#FDF8F5' },
  headshots: { ink: '#202020', paper: '#F6F6F3' },
  wedding: { ink: '#5F5146', paper: '#FDFBF9' },
  events: { ink: '#202629', paper: '#F5F4F0' },
};

const Terms = styled.section<{ $service: PhotographyService }>`
  box-sizing: border-box;
  min-width: 0;
  max-width: 70rem;
  margin: 1.5rem auto;
  padding: clamp(1rem, 3vw, 2rem);
  color: ${p => palettes[p.$service].ink};
  background: ${p => palettes[p.$service].paper};
  border-top: 1px solid currentColor;
  font-size: 0.95rem;
  line-height: 1.7;
  text-align: left;
  overflow-wrap: anywhere;

  && h2 { color: inherit; font-size: 1.25rem; line-height: 1.4; margin: 0 0 1rem; text-align: left; }
  dl { margin: 0; }
  dt { color: inherit; font-weight: 600; margin-top: 1rem; }
  dt:first-child { margin-top: 0; }
  dd { color: inherit; margin: 0.25rem 0 0; white-space: pre-line; }
`;

export default function PhotographyTerms({ service }: { service: PhotographyService }) {
  const { locale } = useTranslation();
  const terms = photographyTerms[service];
  validatePhotographyTerms(terms, `photographyTerms.${service}`);
  if (!terms || (!terms.currency && !photographyTermFields.some(field => terms[field] !== undefined))) return null;
  const copy = photographyTermsLabels[locale];

  return (
    <Terms $service={service} aria-label={copy.heading}>
      <h2>{copy.heading}</h2>
      <dl>
        {terms.currency && <><dt>{copy.currency}</dt><dd>{terms.currency}</dd></>}
        {photographyTermFields.map(field => terms[field] ? (
          <Term key={field} label={copy[field]} text={terms[field][locale]} />
        ) : null)}
      </dl>
    </Terms>
  );
}

function Term({ label, text }: { label: string; text: string }) {
  return <><dt>{label}</dt><dd>{text}</dd></>;
}
