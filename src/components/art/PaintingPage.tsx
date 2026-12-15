'use client';

import React, { useState, useEffect } from 'react';
import Link from '@/i18n/LocalizedLink';
import { localizedPath } from '@/i18n/routing';
import styled from 'styled-components';
import { useRouter } from 'next/navigation';
import data, { type Painting, type Collection, type DetailVideo, localizedMaterials, localizedThoughts } from '../../data/artPortfolio';
import ArtNav from './ArtNav';
import ArtworkInquiry from './ArtworkInquiry';
import ResponsiveImage from '@/components/ResponsiveImage';
import { useTranslation } from '../../i18n/TranslationContext';

const C = {
  bg: '#080808',
  surface: '#101010',
  border: '#1E1E1E',
  gold: '#C8A87A',
  goldLight: '#E5D4B3',
  text: '#F0EDE8',
  muted: '#A8A196',
  dim: '#3A3835',
};

const Site = styled.div`
  background: ${C.bg};
  color: ${C.text};
  font-family: var(--font-cormorant), 'Cormorant Garamond', serif;
  -webkit-font-smoothing: antialiased;

  * {
    box-sizing: border-box;
  }
`;

const Content = styled.div`
  padding-top: 64px;
  min-height: 100vh;
`;

// ─── Breadcrumbs ───────────────────────────────────────────────────
const Breadcrumbs = styled.nav`
  padding: 2rem clamp(1.5rem, 5vw, 5rem);
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.58rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: ${C.muted};
  border-bottom: 1px solid ${C.border};
`;

const BreadcrumbLink = styled(Link)`
  color: ${C.gold};
  text-decoration: underline;
  text-underline-offset: 0.25em;
  margin-right: 0.5rem;

  &:hover {
    text-decoration: underline;
  }
`;

// ─── Main Grid ─────────────────────────────────────────────────────
const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 60% 40%;
  min-height: calc(100vh - 64px - 140px);
  gap: 0;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    min-height: auto;
  }
`;

// ─── Image Section ────────────────────────────────────────────────
const ImageSection = styled.section`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(2rem, 4vw, 4rem);
  position: relative;
  background: ${C.surface};

  @media (max-width: 1024px) {
    padding: clamp(2rem, 4vw, 4rem);
    min-height: 60vh;
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const MainImage = styled(ResponsiveImage)`
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 70vh;
  object-fit: contain;
  display: block;
  user-select: none;
  pointer-events: none;
  -webkit-user-drag: none;

  @media (max-width: 1024px) {
    max-height: 50vh;
  }
`;

const Watermark = styled.div`
  position: absolute;
  bottom: 0.8rem;
  right: 0.8rem;
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.5rem;
  letter-spacing: 0.2em;
  color: rgba(200, 168, 122, 0.9);
  background: rgba(0, 0, 0, 0.6);
  padding: 0.4rem 0.7rem;
  pointer-events: none;
  user-select: none;
  white-space: nowrap;
  z-index: 10;
`;

const ThumbnailRow = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const Thumb = styled.button<{ $active: boolean }>`
  width: 56px;
  height: 40px;
  padding: 0;
  border: 1px solid ${p => p.$active ? C.gold : C.dim};
  background: none;
  cursor: pointer;
  overflow: hidden;
  transition: border-color 0.2s;
  opacity: ${p => p.$active ? 1 : 0.5};

  &:hover {
    border-color: ${C.gold};
    opacity: 1;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

// ─── Info Section ─────────────────────────────────────────────────
const InfoSection = styled.section`
  padding: clamp(3rem, 4vw, 4rem);
  border-left: 1px solid ${C.border};
  overflow-y: auto;
  display: flex;
  flex-direction: column;

  @media (max-width: 1024px) {
    border-left: none;
    border-top: 1px solid ${C.border};
    padding: clamp(2rem, 4vw, 4rem);
  }
`;

const InfoHandle = styled.p`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: ${C.gold};
  margin: 0 0 2rem;
`;

const InfoTitle = styled.h1`
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 300;
  letter-spacing: 0.04em;
  text-transform: none;
  color: ${C.text};
  margin: 0 0 1.5rem;
  line-height: 1.2;
`;

const MetaGrid = styled.dl`
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: 1.5rem;
  row-gap: 0.8rem;
  margin: 0 0 2rem;
  padding: 1.5rem 0;
  border-top: 1px solid ${C.border};
  border-bottom: 1px solid ${C.border};
`;

const MetaKey = styled.dt`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.55rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: ${C.muted};
  line-height: 1.6;
`;

const MetaVal = styled.dd`
  font-size: 0.95rem;
  font-style: italic;
  color: ${C.text};
  opacity: 0.85;
  margin: 0;
  line-height: 1.6;
`;

const ThoughtsSection = styled.div`
  margin-top: auto;
  padding-top: 1.5rem;
`;

const ThoughtsTitle = styled.h3`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: ${C.gold};
  margin: 0 0 1rem;
`;

const ThoughtsText = styled.p`
  font-size: 0.95rem;
  font-style: italic;
  font-weight: 300;
  color: ${C.muted};
  line-height: 1.8;
  margin: 0;
`;

// ─── Details Collage ───────────────────────────────────────────────
const DetailsSection = styled.section`
  padding: clamp(2rem, 4vw, 4rem) clamp(1.5rem, 5vw, 5rem);
  border-top: 1px solid ${C.border};
`;

const DetailsLabel = styled.p`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: ${C.gold};
  margin: 0 0 1.5rem;
`;

const DetailsGrid = styled.div`
  columns: 3 180px;
  column-gap: 1rem;
  break-inside: avoid;

  @media (max-width: 1024px) { columns: 2 150px; }
  @media (max-width: 600px) { columns: 1; }
`;

const DetailImage = styled(ResponsiveImage)`
  width: 100%;
  height: auto;
  margin-bottom: 1rem;
  display: block;
  break-inside: avoid;
  user-select: none;
  pointer-events: none;
  -webkit-user-drag: none;

  &:last-child {
    margin-bottom: 0;
  }
`;

const DetailVideoWrapper = styled.div`
  position: relative;
  width: 100%;
  margin-bottom: 1rem;
  break-inside: avoid;
  cursor: pointer;

  &:last-child {
    margin-bottom: 0;
  }
`;

const DetailVideoPoster = styled(ResponsiveImage)`
  width: 100%;
  height: auto;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
`;

const DetailVideoEl = styled.video`
  width: 100%;
  display: block;
`;

const PlayButton = styled.button`
  width: 100%;
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.35);
  transition: background 0.2s;

  ${DetailVideoWrapper}:hover & {
    background: rgba(0, 0, 0, 0.2);
  }
`;

const PlayIcon = styled.div`
  width: 44px;
  height: 44px;
  border: 1.5px solid rgba(200, 168, 122, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(200, 168, 122, 0.9);
  font-size: 1rem;
  padding-left: 3px;
`;

// ─── Navigation ────────────────────────────────────────────────────
const NavBar = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: clamp(1.5rem, 4vw, 3rem) clamp(1.5rem, 5vw, 5rem);
  border-top: 1px solid ${C.border};
  justify-content: center;
`;

const NavBtn = styled(Link)<{ $disabled?: boolean }>`
  background: none;
  border: 1px solid ${p => p.$disabled ? C.dim : C.border};
  color: ${p => p.$disabled ? C.dim : C.muted};
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  cursor: ${p => p.$disabled ? 'not-allowed' : 'pointer'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  transition: border-color 0.2s, color 0.2s;
  text-decoration: none;

  &:hover:not(:disabled) {
    border-color: ${C.gold};
    color: ${C.gold};
  }
`;

const NavDisabledBtn = styled.button<{ $disabled: boolean }>`
  background: none;
  border: 1px solid ${C.dim};
  color: ${C.dim};
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  cursor: not-allowed;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
`;

const NavCounter = styled.span`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  color: ${C.muted};
  flex: 1;
  text-align: center;
  min-width: 100px;
`;

// ─── VideoThumb ────────────────────────────────────────────────────
function VideoThumb({ src, poster }: DetailVideo) {
  const [active, setActive] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const { locale } = useTranslation();

  return (
    <DetailVideoWrapper>
      {active && !unavailable ? (
        <DetailVideoEl
          src={src}
          poster={poster}
          preload="metadata"
          autoPlay
          onError={() => setUnavailable(true)}
          playsInline
          muted
          loop
          controls
        />
      ) : (
        <>
          <DetailVideoPoster src={poster} alt={locale === 'es' ? 'Detalle de la obra' : 'Detail of the artwork'} loading="lazy" sizes="auto, (max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw" draggable={false} onContextMenu={e => e.preventDefault()} />
          {unavailable ? (
            <p role="status">{locale === 'es' ? 'El video no está disponible. Puedes ver la imagen del detalle.' : 'This video is unavailable. The detail image is shown instead.'}</p>
          ) : (
            <PlayButton type="button" onClick={() => setActive(true)} aria-label={locale === 'es' ? 'Reproducir video del detalle' : 'Play artwork detail video'}>
              <PlayIcon aria-hidden="true">▶</PlayIcon>
            </PlayButton>
          )}
        </>
      )}
    </DetailVideoWrapper>
  );
}

// ─── Component ─────────────────────────────────────────────────────
interface PaintingPageProps {
  painting: Painting;
  collection: Collection;
  siblingIndex: number;
}

export default function PaintingPage({
  painting,
  collection,
  siblingIndex,
}: PaintingPageProps) {
  const { t, locale } = useTranslation();
  const [imageIndex, setImageIndex] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea, select, video, [contenteditable="true"]')) return;
      if (e.key === 'ArrowLeft') navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [siblingIndex, collection.id, locale]);

  const navigate = (dir: 1 | -1) => {
    const nextIndex = siblingIndex + dir;
    if (nextIndex < 0 || nextIndex >= collection.paintings.length) return;

    const nextPainting = collection.paintings[nextIndex];
    router.push(localizedPath(`/art/${collection.id}/${nextPainting.id}`, locale));
  };

  const hasPrev = siblingIndex > 0;
  const hasNext = siblingIndex < collection.paintings.length - 1;
  const prevPainting = hasPrev ? collection.paintings[siblingIndex - 1] : null;
  const nextPainting = hasNext ? collection.paintings[siblingIndex + 1] : null;

  return (
    <Site>
      <ArtNav />

      <Content>
        {/* Breadcrumbs */}
        <Breadcrumbs>
          <BreadcrumbLink href="/art/">{t('nav.art')}</BreadcrumbLink> /{' '}
          <BreadcrumbLink href={`/art/${collection.id}`}>
            {collection.name}
          </BreadcrumbLink>{' '}
          / {painting.title}
        </Breadcrumbs>

        {/* Main Content */}
        <MainGrid>
          {/* Image */}
          <ImageSection>
            <ImageContainer>
              <MainImage
                src={painting.images[imageIndex]}
                alt={`${painting.title}: ${localizedMaterials(painting.materials, locale)}`}
                sizes="(max-width: 1024px) 100vw, 60vw"
                draggable={false}
                onContextMenu={e => e.preventDefault()}
              />
              <Watermark>@camilalonart</Watermark>

              {painting.images.length > 1 && (
                <ThumbnailRow>
                  {painting.images.map((src, i) => (
                    <Thumb
                      key={i}
                      $active={i === imageIndex}
                      onClick={() => setImageIndex(i)}
                      aria-label={`${t('artContent.common.viewImage')} ${i + 1}`}
                      aria-pressed={i === imageIndex}
                    >
                      <ResponsiveImage src={src} alt="" sizes="56px" />
                    </Thumb>
                  ))}
                </ThumbnailRow>
              )}
            </ImageContainer>
          </ImageSection>

          {/* Info */}
          <InfoSection>
            <InfoHandle>@camilalonart</InfoHandle>
            <InfoTitle>{painting.title}</InfoTitle>

            <MetaGrid>
              <MetaKey>{t('art.year')}</MetaKey>
              <MetaVal>{painting.year}</MetaVal>
              <MetaKey>{t('art.materials')}</MetaKey>
              <MetaVal>{localizedMaterials(painting.materials, locale)}</MetaVal>
              <MetaKey>{t('art.size')}</MetaKey>
              <MetaVal>{painting.size}</MetaVal>
            </MetaGrid>

            {painting.thoughts && (
              <ThoughtsSection>
                <ThoughtsTitle>{t('art.artistStatement')}</ThoughtsTitle>
                <ThoughtsText>{localizedThoughts(painting, locale)}</ThoughtsText>
              </ThoughtsSection>
            )}
            <ArtworkInquiry painting={painting} collectionId={collection.id} />
          </InfoSection>
        </MainGrid>

        {/* Details Collage */}
        {painting.details && painting.details.length > 0 && (
          <DetailsSection>
            <DetailsLabel>{t('art.details')}</DetailsLabel>
            <DetailsGrid>
              {painting.details.map((item, i) =>
                typeof item === 'string' ? (
                  <DetailImage
                    key={i}
                    src={item}
                    alt={`${t('art.details')} ${i + 1}`}
                    loading="lazy"
                    sizes="auto, (max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    draggable={false}
                    onContextMenu={e => e.preventDefault()}
                  />
                ) : (
                  <VideoThumb key={i} {...item} />
                )
              )}
            </DetailsGrid>
          </DetailsSection>
        )}

        {/* Navigation */}
        <NavBar>
          {hasPrev && prevPainting ? (
            <NavBtn href={`/art/${collection.id}/${prevPainting.id}`} aria-label={t('gallery.previousPainting')}>
              ←
            </NavBtn>
          ) : (
            <NavDisabledBtn $disabled={true} disabled>
              ←
            </NavDisabledBtn>
          )}

          <NavCounter>
            {(siblingIndex + 1).toLocaleString(locale)} / {collection.paintings.length.toLocaleString(locale)}
          </NavCounter>

          {hasNext && nextPainting ? (
            <NavBtn href={`/art/${collection.id}/${nextPainting.id}`} aria-label={t('gallery.nextPainting')}>
              →
            </NavBtn>
          ) : (
            <NavDisabledBtn $disabled={true} disabled>
              →
            </NavDisabledBtn>
          )}
        </NavBar>
      </Content>
    </Site>
  );
}
