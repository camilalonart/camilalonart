'use client';

import styled from 'styled-components';
import { designCaseStudySections, type DesignCaseStudy as CaseStudy } from '@/data/designCaseStudy';
import type { Locale } from '@/i18n/routing';

const Sections = styled.div`
  display: grid;
  gap: clamp(1.5rem, 4vw, 3rem);
  margin-block: 3rem;
  max-width: 75ch;
  overflow-wrap: anywhere;
  h2 { margin: 0 0 .75rem; }
  p { margin: 0; white-space: pre-line; }
`;

export default function DesignCaseStudy({ caseStudy, locale }: { caseStudy?: CaseStudy | null; locale: Locale }) {
  const sections = designCaseStudySections.filter(({ key }) => caseStudy?.[key]?.[locale]?.trim());
  if (!sections.length) return null;
  return (
    <Sections data-design-case-study>
      {sections.map(({ key, label }) => (
        <section key={key} data-case-study-section={key}>
          <h2>{label[locale]}</h2>
          <p>{caseStudy?.[key]?.[locale]}</p>
        </section>
      ))}
    </Sections>
  );
}
