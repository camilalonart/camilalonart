'use client';

import styled from 'styled-components';
import SecureImage from '@/components/SecureImage';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import { weddingEditorial, weddingPalette as palette } from '@/data/weddingEditorial';

const Invitation = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  max-width: 1280px;
  margin: 0 auto;
  padding: clamp(1.5rem, 5vw, 4rem) clamp(1rem, 4vw, 3rem);
  gap: clamp(2rem, 6vw, 6rem);
  align-items: center;
  color: ${palette.ink};

  .invitation-image { position: relative; aspect-ratio: 4 / 5; }
  .invitation-copy { padding-block: 1rem; }
  .eyebrow {
    color: ${palette.burgundy};
    font: 500 0.75rem/1.6 var(--font-montserrat), sans-serif;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    margin-bottom: 1.5rem;
  }
  h2 {
    color: ${palette.burgundy};
    font: 400 clamp(2.6rem, 4.5vw, 4.5rem)/1.08 var(--font-cormorant), serif;
    letter-spacing: 0.015em;
    text-transform: none;
    margin: 0 0 1.5rem;
    scroll-margin-top: 6rem;
  }
  p { color: ${palette.muted}; font-size: 0.95rem; line-height: 1.9; margin: 0; }
  .actions { display: flex; flex-direction: column; align-items: flex-start; gap: 1rem; margin-top: 2rem; }
  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: ${palette.burgundy};
    font-size: 0.85rem;
    text-underline-offset: 6px;
  }
  .primary { padding: 1rem 1.5rem; background: ${palette.burgundy}; color: ${palette.paper}; text-decoration: none; }
  .primary:hover { background: ${palette.deep}; }
  a:focus-visible { outline: 3px solid ${palette.burgundy}; outline-offset: 5px; }

  @media (max-width: 700px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
    .invitation-image { aspect-ratio: 4 / 3; }
  }
`;

export default function WeddingInvitation() {
  const { locale, t } = useTranslation();
  const copy = weddingEditorial[locale];

  return (
    <Invitation aria-labelledby="service-guide-wedding">
      <div className="invitation-image">
        <SecureImage src="/images/wedding/A7T00021.webp" alt={t('photographyContent.wedding.couple')} fill sizes="(max-width: 700px) 100vw, 50vw" />
      </div>
      <div className="invitation-copy">
        <p className="eyebrow">{copy.invitationEyebrow}</p>
        <h2 id="service-guide-wedding">{copy.invitationTitle}</h2>
        <p>{copy.invitationBody}</p>
        <div className="actions">
          <a className="primary" href="#wedding-inquiry">{copy.invitationAction}<span aria-hidden="true">&nbsp; &darr;</span></a>
          <Link href="/photography/wedding-couples/gallery/">{copy.galleryAction}</Link>
        </div>
      </div>
    </Invitation>
  );
}
