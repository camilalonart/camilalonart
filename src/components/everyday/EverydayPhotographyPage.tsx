'use client';

import { SortableGallery } from '@/components/GallerySorting';

import styled from 'styled-components';
import SecureImage from '@/components/SecureImage';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import { everydayCollections, type EverydayCollection } from '@/data/everydayPhotography';
import { everydayCopy } from '@/data/everydayCopy';
import EverydayShell, { everydayPalette, Eyebrow, PageWidth } from './EverydayShell';

const Hero = styled.section`
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 680px;
  min-height: max(680px, 90svh);
  isolation: isolate;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: linear-gradient(180deg, rgba(10, 15, 12, 0.6), transparent 35%),
      linear-gradient(90deg, rgba(10, 15, 12, 0.6), transparent 80%),
      linear-gradient(0deg, ${everydayPalette.background}, rgba(10, 15, 12, 0.15) 70%);
  }

  @media (max-width: 600px) {
    min-height: 660px;
    min-height: max(660px, 88svh);
  }
`;

const HeroImage = styled.div`
  position: absolute;
  inset: 0;
  z-index: -2;
`;

const HeroContent = styled(PageWidth)`
  padding-top: 9rem;
  padding-bottom: clamp(3rem, 7vw, 6rem);
  ${Eyebrow} { color: ${everydayPalette.foreground}; }
  h1 {
    margin: 1.2rem 0 1.5rem;
    font-family: var(--font-cormorant), serif;
    font-size: clamp(3.4rem, 8.5vw, 8.5rem);
    font-weight: 300;
    line-height: 0.95;
    letter-spacing: -0.035em;
  }
  h1 span { display: block; }
  > p:not(${Eyebrow}) {
    max-width: 28rem;
    margin: 0 0 2rem;
    font-size: clamp(0.82rem, 1.2vw, 0.95rem);
    line-height: 1.9;
  }
`;

const Explore = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 2rem;
  min-height: 48px;
  border-bottom: 1px solid ${everydayPalette.foreground};
  text-decoration: none;
  font-size: 0.75rem;
`;

const Collections = styled.section`
  padding-top: clamp(4rem, 9vw, 8rem);
  scroll-margin-top: 2rem;
`;

const SectionHeading = styled.div`
  margin-bottom: 2.5rem;
  h2 {
    margin: 0 0 0.6rem;
    font-family: var(--font-cormorant), serif;
    font-size: clamp(2.5rem, 5vw, 4rem);
    line-height: 1.1;
    font-weight: 400;
  }
  p {
    margin: 0;
    color: ${everydayPalette.muted};
    font-size: 0.8rem;
    line-height: 1.8;
  }
`;

const CollectionGrid = styled.div<{ $single: boolean }>`
  display: grid;
  grid-template-columns: ${({ $single }) => $single ? '1fr' : 'repeat(2, minmax(0, 1fr))'};
  gap: 3.5rem 2rem;
  @media (max-width: 700px) { grid-template-columns: 1fr; }
`;

const CardImage = styled.div<{ $single: boolean }>`
  position: relative;
  aspect-ratio: ${({ $single }) => $single ? '16 / 9' : '4 / 3'};
  overflow: hidden;
  img { transition: transform 650ms ease; }
  @media (max-width: 600px) { aspect-ratio: 4 / 3; }
`;

const Card = styled(Link)`
  min-width: 0;
  display: block;
  text-decoration: none;
  &:hover ${CardImage} img { transform: scale(1.025); }
  h3 {
    margin: 0.6rem 0;
    font-family: var(--font-cormorant), serif;
    font-size: clamp(2rem, 3.5vw, 3rem);
    line-height: 1.1;
    font-weight: 400;
  }
`;

const CardDetails = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  padding-top: 1.2rem;
  p {
    max-width: 38rem;
    margin: 0;
    color: ${everydayPalette.muted};
    font-size: 0.8rem;
    line-height: 1.85;
  }
  > span {
    flex-shrink: 0;
    margin-top: 0.4rem;
    font-size: 1.7rem;
  }
`;

const EmptyState = styled.div`
  padding: clamp(2rem, 5vw, 5rem) 0;
  border-block: 1px solid ${everydayPalette.line};
  h3 {
    margin: 0 0 1rem;
    font-family: var(--font-cormorant), serif;
    font-size: 2.5rem;
    font-weight: 400;
  }
  p { color: ${everydayPalette.muted}; font-size: 0.85rem; line-height: 1.9; }
`;

export default function EverydayPhotographyPage({ collections = everydayCollections }: {
  collections?: EverydayCollection[];
}) {
  const { locale } = useTranslation();
  const copy = everydayCopy[locale];
  const cover = collections[0]?.cover;
  const single = collections.length === 1;

  return (
    <EverydayShell overlayHeader>
      <div id="everyday-content" tabIndex={-1}>
        <Hero aria-labelledby="everyday-title">
          <HeroImage>
            <SecureImage
              src={cover?.src ?? '/images/everyday/A7T04551.webp'}
              alt={cover?.alt[locale] ?? copy.fallbackAlt}
              fill
              priority
              sizes="100vw"
              showWatermark={false}
            />
          </HeroImage>
          <HeroContent>
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <h1 id="everyday-title"><span>{copy.titleFirst}</span>{' '}<span>{copy.titleSecond}</span></h1>
            <p>{copy.introduction}</p>
            {collections.length > 0 && <Explore href="#collections">{copy.explore}<span aria-hidden="true">↓</span></Explore>}
          </HeroContent>
        </Hero>
        <PageWidth>
          <Collections id="collections" aria-labelledby="collections-title">
            <SectionHeading>
              <h2 id="collections-title">{copy.collections}</h2>
              {collections.length > 0 && <p>{copy.collectionIntro}</p>}
            </SectionHeading>
            {collections.length > 0 ? (
              <SortableGallery items={collections} dark getMetadata={collection => ({
                title: collection.title[locale], date: collection.date, location: collection.location?.[locale],
              })}>{sorted => <CollectionGrid $single={single}>
                {sorted.map(collection => (
                  <Card key={collection.slug} href={`/my-art/everyday-photography/${collection.slug}/`}
                    aria-label={`${copy.viewCollection}: ${collection.title[locale]}`}>
                    <CardImage $single={single}>
                      <SecureImage src={collection.cover.src} alt={collection.cover.alt[locale]} fill
                        sizes={single ? '(max-width: 1600px) 90vw, 1440px' : '(max-width: 700px) 90vw, (max-width: 1600px) 45vw, 704px'} />
                    </CardImage>
                    <CardDetails>
                      <div>
                        <Eyebrow>{collection.photos.length} {collection.photos.length === 1 ? copy.photograph : copy.photographs}</Eyebrow>
                        <h3>{collection.title[locale]}</h3>
                        <p>{collection.description[locale]}</p>
                      </div>
                      <span aria-hidden="true">↗</span>
                    </CardDetails>
                  </Card>
                ))}
              </CollectionGrid>}</SortableGallery>
            ) : (
              <EmptyState><h3>{copy.emptyTitle}</h3><p>{copy.emptyDescription}</p></EmptyState>
            )}
          </Collections>
        </PageWidth>
      </div>
    </EverydayShell>
  );
}
