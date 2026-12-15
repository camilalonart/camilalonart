'use client';

import { useState } from 'react';
import styled from 'styled-components';
import SecureImage from '@/components/SecureImage';
import { useTranslation } from '@/i18n/TranslationContext';
import { everydayCollections, type EverydayCollection } from '@/data/everydayPhotography';
import { everydayCopy } from '@/data/everydayCopy';
import EverydayShell, { everydayPalette, Eyebrow, PageWidth, TextLink } from './EverydayShell';
import EverydayLightbox from './EverydayLightbox';
import { GallerySortControl, useGallerySort } from '@/components/GallerySorting';
import { galleryFilename } from '@/utils/gallerySorting';

const Introduction = styled.header`
  padding-block: clamp(2rem, 5vw, 5rem) clamp(2.5rem, 6vw, 5rem);
  > ${TextLink} { margin-bottom: 2rem; color: ${everydayPalette.muted}; }
  h1 {
    max-width: 1100px;
    margin: 1rem 0 1.2rem;
    font-family: var(--font-cormorant), serif;
    font-size: clamp(3.5rem, 8vw, 7.5rem);
    font-weight: 300;
    line-height: 1.02;
    letter-spacing: -0.035em;
    overflow-wrap: anywhere;
  }
`;

const Description = styled.p`
  max-width: 42rem;
  margin: 0;
  color: ${everydayPalette.muted};
  font-size: clamp(0.85rem, 1.2vw, 1rem);
  line-height: 1.9;
`;

const Details = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem 1.5rem;
  margin-top: 1.5rem;
  color: ${everydayPalette.muted};
  font-size: 0.7rem;
  line-height: 1.8;
`;

const Gallery = styled.div<{ $single: boolean }>`
  display: grid;
  grid-template-columns: ${({ $single }) => $single ? '1fr' : 'repeat(2, minmax(0, 1fr))'};
  align-items: start;
  gap: clamp(2rem, 4vw, 4rem) 2rem;
  @media (max-width: 700px) { grid-template-columns: 1fr; }
`;

const Photograph = styled.figure<{ $portrait: boolean; $single: boolean }>`
  width: 100%;
  max-width: ${({ $portrait, $single }) => $portrait && $single ? '760px' : 'none'};
  margin: 0 auto;
  min-width: 0;
  figcaption {
    margin-top: 0.8rem;
    color: ${everydayPalette.muted};
    font-size: 0.75rem;
    line-height: 1.8;
  }
`;

const PhotoButton = styled.button<{ $ratio: number }>`
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: ${({ $ratio }) => $ratio};
  padding: 0;
  border: none;
  background: transparent;
  color: inherit;
  cursor: zoom-in;
`;

const CollectionNavigation = styled.nav`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem;
  margin-top: clamp(3rem, 7vw, 6rem);
  padding-top: 2rem;
  border-top: 1px solid ${everydayPalette.line};
  a {
    display: flex;
    align-items: flex-start;
    flex-direction: column;
    gap: 0.6rem;
  }
  a[data-direction='next'] { grid-column: 2; text-align: right; align-items: flex-end; }
  strong {
    font-family: var(--font-cormorant), serif;
    font-size: clamp(1.7rem, 3vw, 2.3rem);
    font-weight: 400;
    line-height: 1.2;
  }
`;

function displayDate(date: string, locale: 'en' | 'es') {
  // Collection dates describe a calendar day, not the viewer's local timezone.
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

export default function EverydayCollectionPage({ collection }: { collection: EverydayCollection }) {
  const { locale } = useTranslation();
  const copy = everydayCopy[locale];
  const sorting = useGallerySort(collection.photos, photo => ({
    filename: galleryFilename(photo.src), caption: photo.caption?.[locale], width: photo.width, height: photo.height,
  }));
  const [activeSrc, setActiveSrc] = useState<string | null>(null);
  const activeIndex = sorting.items.findIndex(photo => photo.src === activeSrc);
  const currentIndex = everydayCollections.findIndex(item => item.slug === collection.slug);
  const previous = currentIndex > 0 ? everydayCollections[currentIndex - 1] : undefined;
  const next = currentIndex >= 0 ? everydayCollections[currentIndex + 1] : undefined;
  const single = collection.photos.length === 1;
  const movePhoto = (direction: number) => setActiveSrc(current => {
    const index = sorting.items.findIndex(photo => photo.src === current);
    return index < 0 ? null : sorting.items[(index + direction + sorting.items.length) % sorting.items.length].src;
  });

  return (
    <EverydayShell>
      <div id="everyday-content" tabIndex={-1}>
        <PageWidth>
          <Introduction>
            <TextLink href="/my-art/everyday-photography/#collections"><span aria-hidden="true">←</span>{copy.backToCollections}</TextLink>
            <Eyebrow>{copy.title}</Eyebrow>
            <h1>{collection.title[locale]}</h1>
            <Description>{collection.description[locale]}</Description>
            <Details>
              {collection.location && <span>{collection.location[locale]}</span>}
              {collection.date && <time dateTime={collection.date}>{displayDate(collection.date, locale)}</time>}
              <span>{collection.photos.length.toLocaleString(locale)} {single ? copy.photograph : copy.photographs}</span>
            </Details>
          </Introduction>
          <section aria-label={copy.gallery}>
            <GallerySortControl {...sorting} dark />
            <Gallery $single={single}>
              {sorting.items.map((photo, index) => (
                <Photograph key={photo.src} $portrait={photo.height > photo.width} $single={single}>
                  <PhotoButton type="button" $ratio={photo.width / photo.height} onClick={() => setActiveSrc(photo.src)}
                    aria-haspopup="dialog" aria-label={`${copy.openPhoto} ${(index + 1).toLocaleString(locale)}: ${photo.alt[locale]}`}>
                    <SecureImage src={photo.src} alt={photo.alt[locale]} fill objectFit="contain" priority={index === 0}
                      sizes={single
                        ? photo.height > photo.width ? '(max-width: 844px) 90vw, 760px' : '(max-width: 1600px) 90vw, 1440px'
                        : '(max-width: 700px) 90vw, (max-width: 1600px) 45vw, 704px'} />
                  </PhotoButton>
                  {photo.caption && <figcaption>{photo.caption[locale]}</figcaption>}
                </Photograph>
              ))}
            </Gallery>
          </section>
          {(previous || next) && (
            <CollectionNavigation aria-label={copy.collections}>
              {previous && (
                <TextLink href={`/my-art/everyday-photography/${previous.slug}/`}>
                  <span>← {copy.previousCollection}</span><strong>{previous.title[locale]}</strong>
                </TextLink>
              )}
              {next && (
                <TextLink data-direction="next" href={`/my-art/everyday-photography/${next.slug}/`}>
                  <span>{copy.nextCollection} →</span><strong>{next.title[locale]}</strong>
                </TextLink>
              )}
            </CollectionNavigation>
          )}
        </PageWidth>
      </div>
      {activeIndex >= 0 && (
        <EverydayLightbox collection={{ ...collection, photos: sorting.items }} index={activeIndex} onClose={() => setActiveSrc(null)}
          onPrevious={() => movePhoto(-1)} onNext={() => movePhoto(1)} />
      )}
    </EverydayShell>
  );
}
