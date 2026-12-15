'use client';

import styled from 'styled-components';
import type { Painting } from '@/data/artPortfolio';
import { artworkInquiryHref, artworkInquiryLabels, validateArtworkInquiry } from '@/data/artworkInquiry';
import { useTranslation } from '@/i18n/TranslationContext';

const Inquiry = styled.section`
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #3A3835;
  min-width: 0;
  overflow-wrap: anywhere;
  color: #F0EDE8;

  h2 { margin: 0 0 1rem; font-size: 1.25rem; font-weight: 400; color: inherit; }
  p { margin: 0 0 1rem; line-height: 1.7; white-space: pre-line; color: inherit; }
  .hint { margin: 0.75rem 0 0; font-size: 0.9rem; color: #A8A196; }
  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    max-width: 100%;
    color: #C8A87A;
    text-decoration: underline;
    text-underline-offset: 0.25em;
    line-height: 1.6;
  }
  a:hover { color: #E5D4B3; }
  a:focus-visible { outline: 2px solid #C8A87A; outline-offset: 4px; }
`;

export default function ArtworkInquiry({ painting, collectionId }: { painting: Painting; collectionId: string }) {
  const { locale } = useTranslation();
  validateArtworkInquiry(painting.inquiry, `${collectionId}/${painting.id}.inquiry`);
  if (!painting.inquiry?.enabled) return null;
  const copy = artworkInquiryLabels[locale];

  return (
    <Inquiry aria-label={copy.heading}>
      <h2>{copy.heading}</h2>
      {painting.inquiry.availability && <p>{painting.inquiry.availability[locale]}</p>}
      <a href={artworkInquiryHref(painting, collectionId, locale)}>{copy.action}</a>
      <p className="hint">{copy.hint}</p>
    </Inquiry>
  );
}
