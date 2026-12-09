'use client';

import { useState } from 'react';
import styled from 'styled-components';
import ImageModal from '@/components/ImageModal';
import SecureImage from '@/components/SecureImage';
import { eventPhotography, type EventPhoto } from '@/data/eventPhotography';
import { useTranslation } from '@/i18n/TranslationContext';
import { GallerySortControl, photoSortMetadata, useGallerySort } from '@/components/GallerySorting';

const PhotoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(0.75rem, 2vw, 1.5rem);
  padding-block: 1.5rem clamp(3rem, 6vw, 5rem);

  @media (max-width: 600px) { grid-template-columns: minmax(0, 1fr); }
`;

const Photograph = styled.button`
  display: block;
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: 0;
  overflow: hidden;
  background: var(--event-soft);
  letter-spacing: 0;

  &:first-child { grid-column: 1 / -1; aspect-ratio: 16 / 9; }
  img { transition: transform 0.5s ease; }
  &:hover img { transform: scale(1.02); }

  @media (max-width: 600px) {
    &:first-child { aspect-ratio: 4 / 3; }
  }
`;

export default function EventPhotos({ photos }: { photos: EventPhoto[] }) {
  const { locale } = useTranslation();
  const copy = eventPhotography.copy[locale];
  const [selected, setSelected] = useState<number | null>(null);
  const current = selected === null ? null : photos[selected];
  const sorting = useGallerySort(photos.map((photo, sourceIndex) => ({ photo, sourceIndex })),
    ({ photo }) => photoSortMetadata(photo.src));
  const movePhoto = (direction: number) => setSelected(sourceIndex => {
    if (sourceIndex === null) return null;
    const position = sorting.items.findIndex(item => item.sourceIndex === sourceIndex);
    return sorting.items[(position + direction + sorting.items.length) % sorting.items.length].sourceIndex;
  });

  return (
    <>
      <GallerySortControl {...sorting} />
      <PhotoGrid>
        {sorting.items.map(({ photo, sourceIndex }, index) => (
          <Photograph key={photo.src} type="button" aria-haspopup="dialog"
            aria-label={`${copy.enlarge} ${index + 1}: ${photo.alt[locale]}`} onClick={() => setSelected(sourceIndex)}>
            <SecureImage src={photo.src} alt={photo.alt[locale]} fill priority={index === 0}
              sizes={index === 0 ? '(max-width: 1280px) 90vw, 1152px' : '(max-width: 600px) 90vw, (max-width: 1280px) 44vw, 560px'}
              style={{ objectPosition: photo.position || 'center' }} />
          </Photograph>
        ))}
      </PhotoGrid>
      {current && selected !== null && (
        <div onContextMenu={event => event.preventDefault()} onDragStart={event => event.preventDefault()}>
          <ImageModal isOpen onClose={() => setSelected(null)} src={current.src} alt={current.alt[locale]}
            onPrevious={photos.length > 1 ? () => movePhoto(-1) : undefined}
            onNext={photos.length > 1 ? () => movePhoto(1) : undefined} />
        </div>
      )}
    </>
  );
}
