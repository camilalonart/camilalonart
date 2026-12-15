'use client';

import styled from 'styled-components';
import SecureImage from '@/components/SecureImage';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useDialog } from '@/hooks/useDialog';
import { useTranslation } from '@/i18n/TranslationContext';
import { everydayCopy } from '@/data/everydayCopy';
import type { EverydayCollection } from '@/data/everydayPhotography';
import { everydayPalette } from './EverydayShell';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 1rem;
  height: 100vh;
  height: 100dvh;
  padding: 1rem clamp(1rem, 3vw, 3rem);
  background: #101312;
  color: ${everydayPalette.foreground};
`;

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-width: 0;
  > p {
    margin: 0;
    min-width: 0;
    font-family: var(--font-cormorant), serif;
    font-size: clamp(1.2rem, 3vw, 1.8rem);
    line-height: 1.2;
  }
  > div { display: flex; align-items: center; gap: 0.5rem; }
`;

const Control = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 1px solid ${everydayPalette.line};
  border-radius: 50%;
  background: transparent;
  color: inherit;
  font-size: 1.7rem;
  cursor: pointer;
  &:hover { background: rgba(242, 238, 229, 0.1); }
`;

const ImageStage = styled.div`
  position: relative;
  min-height: 0;
  min-width: 0;
`;

const BottomBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 48px;
  > div:first-child {
    min-width: 0;
    p { margin: 0; font-size: 0.75rem; line-height: 1.7; }
    p + p { color: ${everydayPalette.muted}; margin-top: 0.3rem; }
  }
`;

const Caption = styled.p`
  max-height: 18vh;
  overflow-y: auto;
  overflow-wrap: anywhere;
`;

const Navigation = styled.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.5rem;
`;

interface EverydayLightboxProps {
  collection: EverydayCollection;
  index: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export default function EverydayLightbox({ collection, index, onClose, onPrevious, onNext }: EverydayLightboxProps) {
  const { locale } = useTranslation();
  const copy = everydayCopy[locale];
  const dialogRef = useDialog(true, onClose);
  const photo = collection.photos[index];
  const hasNavigation = collection.photos.length > 1;

  return (
    <Overlay ref={dialogRef} role="dialog" aria-modal="true" aria-label={collection.title[locale]}
      tabIndex={-1} onContextMenu={event => event.preventDefault()} onDragStart={event => event.preventDefault()}
      onKeyDown={event => {
        if (event.defaultPrevented || !hasNavigation) return;
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          onPrevious();
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          onNext();
        }
      }}>
      <Toolbar>
        <p>{collection.title[locale]}</p>
        <div>
          <Control type="button" onClick={onClose} aria-label={copy.close}>×</Control>
          <LanguageSwitcher isDark />
        </div>
      </Toolbar>
      <ImageStage>
        <SecureImage key={photo.src} src={photo.src} alt={photo.alt[locale]} fill
          objectFit="contain" sizes="100vw" quality={90} />
      </ImageStage>
      <BottomBar>
        <div aria-live="polite" aria-atomic="true">
          <p>{(index + 1).toLocaleString(locale)} {copy.of} {collection.photos.length.toLocaleString(locale)}</p>
          {photo.caption && <Caption>{photo.caption[locale]}</Caption>}
        </div>
        {hasNavigation && (
          <Navigation>
            <Control type="button" onClick={onPrevious} aria-label={copy.previousPhoto}>←</Control>
            <Control type="button" onClick={onNext} aria-label={copy.nextPhoto}>→</Control>
          </Navigation>
        )}
      </BottomBar>
    </Overlay>
  );
}
