'use client';

import styled from 'styled-components';
import SecureImage from '@/components/SecureImage';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useDialog } from '@/hooks/useDialog';
import { useTranslation } from '@/i18n/TranslationContext';
import { wildlifeCollections, wildlifeCopy, wildlifePhotoFacts, wildlifePhotoTitle, type WildlifePhoto } from '@/data/wildlifePhotography';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  height: 100dvh;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 1rem;
  padding: 1rem clamp(1rem, 3vw, 2.5rem);
  background: #101010;
  color: #f3eee7;
  font: 400 0.85rem/1.6 var(--font-montserrat), sans-serif;
  letter-spacing: normal;
  *, *::before, *::after { box-sizing: border-box; }
  button:focus-visible, a:focus-visible { outline: 2px solid #d5bb94; outline-offset: 4px; }
`;
const Bar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-width: 0;
  > div { display: flex; align-items: center; gap: 0.5rem; }
  p { margin: 0; font-size: 0.8rem; }
`;
const Control = styled.button`
  flex-shrink: 0;
  min-width: 44px;
  min-height: 44px;
  padding: 0.5rem;
  border: 1px solid #615a51;
  border-radius: 50%;
  background: transparent;
  color: #f3eee7;
  font-size: 1.4rem;
  &:hover { background: #2a2723; }
`;
const Content = styled.div<{ $details: boolean }>`
  display: grid;
  grid-template-columns: ${({ $details }) => $details ? 'minmax(0, 1fr) minmax(240px, 300px)' : 'minmax(0, 1fr)'};
  gap: 2rem;
  min-height: 0;
  .image { position: relative; min-width: 0; min-height: 0; }
  .notes { min-height: 0; overflow-y: auto; overflow-wrap: anywhere; padding: 0.5rem; }
  h2 { font: 400 2rem/1.15 var(--font-cormorant), serif; text-transform: none; letter-spacing: normal; margin: 0 0 1.5rem; }
  dl { margin: 0; }
  dl > div { border-top: 1px solid #3c3731; padding-block: 0.85rem; }
  dt { color: #c6b296; font-size: 0.68rem; text-transform: uppercase; letter-spacing: 0.1em; }
  dd { margin: 0.3rem 0 0; }
  p { color: #c5beb4; margin-top: 1rem; font-size: 0.85rem; }
  @media (max-width: 800px) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: ${({ $details }) => $details ? 'minmax(0, 1fr) auto' : 'minmax(0, 1fr)'};
    gap: 1rem;
    .notes { max-height: 30dvh; }
    h2 { font-size: 1.5rem; margin-bottom: 0.75rem; }
    dl { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 1rem; }
  }
`;

export default function WildlifeLightbox({ photos, index, onClose, onNavigate }: {
  photos: readonly WildlifePhoto[];
  index: number;
  onClose: () => void;
  onNavigate: (direction: number) => void;
}) {
  const { locale } = useTranslation();
  const copy = wildlifeCopy[locale];
  const photo = photos[index];
  const title = wildlifePhotoTitle(photo, locale);
  const facts = wildlifePhotoFacts(photo, locale);
  const hasDetails = facts.length > 0 || Boolean(photo.caption);
  const dialogRef = useDialog(true, onClose);
  const memberships = wildlifeCollections.filter(collection => photo.collections.includes(collection.id));

  return (
    <Overlay ref={dialogRef} role="dialog" aria-modal="true" aria-label={`${copy.open}: ${title}`} tabIndex={-1}
      onKeyDown={event => {
        if (event.defaultPrevented || photos.length < 2) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          onNavigate(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <Bar>
        <p>{title}</p>
        <div>
          <Control type="button" onClick={onClose} aria-label={copy.close}>×</Control>
          <LanguageSwitcher isDark />
        </div>
      </Bar>
      <Content $details={hasDetails}>
        <div className="image">
          <SecureImage key={photo.src} src={photo.src} alt={photo.alt?.[locale] || title} fill
            objectFit="contain" sizes="(max-width: 800px) 100vw, 80vw" />
        </div>
        {hasDetails && <aside className="notes" aria-label={copy.details}>
          <h2>{title}</h2>
          {facts.length > 0 && <dl>{facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>}
          {photo.caption && <p>{photo.caption[locale]}</p>}
        </aside>}
      </Content>
      <Bar>
        <div aria-live="polite" aria-atomic="true" style={{ display: 'block' }}>
          <p>{index + 1} {copy.of} {photos.length}</p>
          {memberships.length > 0 && <p>{memberships.map(collection => collection.title[locale]).join(' · ')}</p>}
        </div>
        {photos.length > 1 && <div>
          <Control type="button" onClick={() => onNavigate(-1)} aria-label={copy.previous}>←</Control>
          <Control type="button" onClick={() => onNavigate(1)} aria-label={copy.next}>→</Control>
        </div>}
      </Bar>
    </Overlay>
  );
}
