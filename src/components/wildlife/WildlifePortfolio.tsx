'use client';

import { useState } from 'react';
import styled from 'styled-components';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import SecureImage from '@/components/SecureImage';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import PhotographyContactFooter from '@/components/photography/PhotographyContactFooter';
import { SITE_CONFIG, jsonLdScript } from '@/lib/seo';
import { localizedPath } from '@/i18n/routing';
import { filterWildlifePhotos, wildlifeCollections, wildlifeCopy, wildlifePhotos, wildlifePhotoTitle } from '@/data/wildlifePhotography';
import WildlifeLightbox from './WildlifeLightbox';
import { GallerySortControl, photoSortMetadata, useGallerySort } from '@/components/GallerySorting';
import { imageAsset } from '@/lib/responsiveImages';

const Page = styled.div`
  background: #111111;
  color: #f3eee7;
  min-height: 100vh;
  display: flow-root;
  font: 400 0.95rem/1.75 var(--font-montserrat), sans-serif;
  letter-spacing: normal;
  *, *::before, *::after { box-sizing: border-box; }
  h1, h2, h3 { color: inherit; margin: 0; font-family: var(--font-cormorant), serif; text-transform: none; font-weight: 400; letter-spacing: -0.02em; }
  p { font-weight: 400; }
  a { color: inherit; }
  a:focus-visible, button:focus-visible { outline: 2px solid #d5bb94; outline-offset: 5px; }
  [id] { scroll-margin-top: 2rem; }
`;
const Width = styled.div`
  width: min(1600px, calc(100% - 8rem));
  margin-inline: auto;
  @media (max-width: 800px) { width: calc(100% - 2.5rem); }
`;
const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  min-height: 84px;
  border-bottom: 1px solid #393630;
  .brand { font: 400 1.6rem/1.2 var(--font-cormorant), serif; }
  nav { display: flex; align-items: center; gap: 1.25rem; }
  a { display: inline-flex; align-items: center; min-height: 44px; font-size: 0.8rem; }
  a:hover { color: #d5bb94; }
`;
const Hero = styled.section<{ $compact: boolean }>`
  display: grid;
  grid-template-columns: ${({ $compact }) => $compact ? 'minmax(0, 1fr)' : 'minmax(0, 1fr) minmax(0, 1fr)'};
  align-items: center;
  gap: clamp(2rem, 5vw, 5rem);
  padding-block: clamp(2.5rem, 6vw, 5rem);
  h1 { font-size: clamp(3rem, 5.5vw, 5.5rem); line-height: 1.03; max-width: 15ch; }
  .eyebrow { color: #d5bb94; font-size: 0.65rem; letter-spacing: 0.14em; text-transform: uppercase; margin: 0 0 1.25rem; }
  .intro { max-width: 48ch; color: #c5beb4; font-size: 0.9rem; margin-block: 1.5rem; }
  .hero-image { position: relative; min-width: 0; }
  @media (max-width: 800px) { grid-template-columns: minmax(0, 1fr); }
`;
const TextLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  min-height: 44px;
  text-decoration: underline;
  text-underline-offset: 6px;
  font-size: 0.8rem;
  &:hover { color: #d5bb94; }
`;
const Gallery = styled.section`
  padding-block: 2rem 4rem;
  border-top: 1px solid #393630;
  h2 { font-size: clamp(2.2rem, 4vw, 3.2rem); }
  .count { color: #c5beb4; font-size: 0.75rem; margin-block: 1.5rem; }
`;
const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 1.5rem;
  button {
    min-height: 44px;
    padding: 0.65rem 1rem;
    border: 1px solid #625a4f;
    border-radius: 24px;
    background: transparent;
    color: #f3eee7;
    font: 400 0.75rem/1.5 var(--font-montserrat), sans-serif;
    letter-spacing: normal;
    cursor: pointer;
  }
  button[aria-pressed='true'] { background: #d5bb94; border-color: #d5bb94; color: #111111; }
  button:hover:not([aria-pressed='true']) { background: #29251f; }
  span { margin-left: 0.5rem; font-variant-numeric: tabular-nums; }
`;
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: start;
  gap: 2rem 1.25rem;
  @media (max-width: 1000px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 560px) { grid-template-columns: minmax(0, 1fr); }
`;
const Photo = styled.button`
  min-width: 0;
  display: block;
  padding: 0;
  border: 0;
  background: transparent;
  color: #f3eee7;
  text-align: left;
  cursor: pointer;
  font: inherit;
  letter-spacing: normal;
  .image { display: block; position: relative; overflow: hidden; background: #25221e; }
  .label { display: block; margin-top: 0.65rem; font-size: 0.75rem; }
  .location { display: block; color: #c5beb4; font-size: 0.7rem; }
  &:hover .label { text-decoration: underline; text-underline-offset: 4px; }
`;
const More = styled.button`
  display: block;
  min-height: 48px;
  margin: 2rem auto 0;
  padding: 0.75rem 1.5rem;
  background: transparent;
  border: 1px solid #d5bb94;
  color: #f3eee7;
  font-size: 0.8rem;
  &:hover { background: #29251f; }
`;
const Footer = styled(PhotographyContactFooter)`
  color: #c5beb4;
  border-color: #393630;
  ul { padding: 0; margin: 0; }
  a { color: #c5beb4; }
  a:hover { color: #f3eee7; }
`;

const PAGE_SIZE = 48;

function photoAspectRatio(src: string): string {
  const asset = imageAsset(src);
  if (!asset || asset.width <= 0 || asset.height <= 0) {
    throw new Error(`Wildlife: missing image dimensions for "${src}". Regenerate responsive images.`);
  }
  return `${asset.width} / ${asset.height}`;
}

export default function WildlifePortfolio({ compact = false }: { compact?: boolean }) {
  const { locale } = useTranslation();
  const copy = wildlifeCopy[locale];
  const [collection, setCollection] = useState('all');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<string | null>(null);
  const sorting = useGallerySort(filterWildlifePhotos(wildlifePhotos, collection), photo => ({
    ...photoSortMetadata(photo.src), title: photo.title?.[locale], caption: photo.caption?.[locale], animal: photo.animal?.[locale],
    location: photo.location?.[locale], camera: photo.camera, lens: photo.lens, date: photo.date,
    collection: photo.collections.map(id => wildlifeCollections.find(group => group.id === id)?.title[locale])
      .filter(Boolean).sort((a, b) => (a || '').localeCompare(b || '', locale)).join(', '),
  }));
  const photos = sorting.items;
  const index = photos.findIndex(photo => photo.id === selected);
  const groups = [
    { id: 'all', title: copy.all },
    ...wildlifeCollections.map(item => ({ id: item.id, title: item.title[locale] })),
    { id: 'unclassified', title: copy.unclassified },
  ];
  const chooseCollection = (id: string) => {
    setCollection(id);
    setLimit(PAGE_SIZE);
    setSelected(null);
  };
  const navigate = (direction: number) => setSelected(current => {
    const position = photos.findIndex(photo => photo.id === current);
    return photos[(position + direction + photos.length) % photos.length].id;
  });
  const heroPhoto = wildlifePhotos.find(photo => photo.id === 'A7T00531.webp') ?? wildlifePhotos[0];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: copy.title,
    description: copy.intro,
    url: `${SITE_CONFIG.url}${localizedPath(`/my-art/wildlife-photography/${compact ? 'gallery/' : ''}`, locale)}`,
    creator: { '@type': 'Person', name: 'Camila Londoño' },
    image: wildlifePhotos.slice(0, PAGE_SIZE).map(photo => ({
      '@type': 'ImageObject',
      contentUrl: `${SITE_CONFIG.url}${encodeURI(photo.src)}`,
      name: wildlifePhotoTitle(photo, locale),
    })),
  };

  return (
    <Page data-wildlife-portfolio>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <Width>
        <Header>
          <Link className="brand" href="/">camilalonart.</Link>
          <nav aria-label={copy.home}>
            <Link href={compact ? '/my-art/wildlife-photography/' : '/'}>{compact ? copy.back : copy.home}</Link>
            <LanguageSwitcher isDark />
          </nav>
        </Header>
        <Hero $compact={compact || !heroPhoto}>
          <div>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1>{copy.title}</h1>
            <p className="intro">{copy.intro}</p>
            <TextLink href="#wildlife-collection">{copy.browse}<span aria-hidden="true">↓</span></TextLink>
          </div>
          {!compact && heroPhoto && <div className="hero-image" style={{ aspectRatio: photoAspectRatio(heroPhoto.src) }}>
            <SecureImage src={heroPhoto.src} alt={heroPhoto.alt?.[locale] || wildlifePhotoTitle(heroPhoto, locale)}
              fill objectFit="contain" priority sizes="(max-width: 800px) calc(100vw - 40px), 45vw" />
          </div>}
        </Hero>
        <Gallery id="wildlife-collection" aria-labelledby="wildlife-heading">
          <h2 id="wildlife-heading">{copy.gallery}</h2>
          <Filters role="group" aria-label={copy.collections}>
            {groups.map(group => <button key={group.id} type="button" aria-pressed={collection === group.id}
              onClick={() => chooseCollection(group.id)}>
              {group.title}{' '}<span>{filterWildlifePhotos(wildlifePhotos, group.id).length}</span>
            </button>)}
          </Filters>
          <p className="count" role="status">{photos.length} {copy.photographs}</p>
          <GallerySortControl {...sorting} dark onChange={sort => { sorting.onChange(sort); setLimit(PAGE_SIZE); }} />
          <Grid>
            {photos.slice(0, limit).map((photo, photoIndex) => {
              const title = wildlifePhotoTitle(photo, locale);
              return <Photo key={photo.id} type="button" aria-haspopup="dialog" aria-label={`${copy.open}: ${title}`}
                data-wildlife-photo={photo.id} onClick={() => setSelected(photo.id)}>
                <div className="image" style={{ aspectRatio: photoAspectRatio(photo.src) }}>
                  <SecureImage src={photo.src} alt={photo.alt?.[locale] || title} fill objectFit="contain"
                  priority={compact && photoIndex === 0} sizes="(max-width: 560px) 95vw, (max-width: 1000px) 45vw, 30vw" /></div>
                <span className="label">{title}</span>
                {photo.location && <span className="location">{photo.location[locale]}</span>}
              </Photo>;
            })}
          </Grid>
          {photos.length === 0 && <div><p>{copy.empty}</p><More type="button" onClick={() => chooseCollection('all')}>{copy.reset}</More></div>}
          {photos.length > limit && <More type="button" onClick={() => setLimit(current => current + PAGE_SIZE)}>{copy.more}</More>}
        </Gallery>
        <p style={{ color: '#c5beb4', fontSize: '0.75rem', paddingBottom: '1rem' }}>{copy.footer}</p>
        <Footer />
      </Width>
      {index >= 0 && <WildlifeLightbox photos={photos} index={index} onClose={() => setSelected(null)} onNavigate={navigate} />}
    </Page>
  );
}
