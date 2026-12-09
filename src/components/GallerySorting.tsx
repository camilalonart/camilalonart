'use client';

import { useState, type ReactNode } from 'react';
import styled from 'styled-components';
import { useTranslation } from '@/i18n/TranslationContext';
import { availableGallerySorts, galleryFilename, sortGalleryItems, type GallerySort, type GallerySortMetadata } from '@/utils/gallerySorting';
import { imageAsset } from '@/lib/responsiveImages';

export function photoSortMetadata(src: string): GallerySortMetadata {
  const asset = imageAsset(src);
  return { filename: galleryFilename(src), width: asset?.width, height: asset?.height };
}

const copy = {
  en: {
    label: 'Sort by', curated: 'Curated order', reverse: 'Reverse order',
    filename: 'File name', title: 'Title', caption: 'Caption', location: 'Location', animal: 'Animal',
    camera: 'Camera', lens: 'Lens', collection: 'Collection', medium: 'Medium',
    'date-desc': 'Date: newest first', 'date-asc': 'Date: oldest first',
    'year-desc': 'Year: newest first', 'year-asc': 'Year: oldest first',
    landscape: 'Widest first', portrait: 'Tallest first',
  },
  es: {
    label: 'Ordenar por', curated: 'Orden de la galería', reverse: 'Orden inverso',
    filename: 'Nombre del archivo', title: 'Título', caption: 'Pie de foto', location: 'Lugar', animal: 'Animal',
    camera: 'Cámara', lens: 'Lente', collection: 'Colección', medium: 'Técnica',
    'date-desc': 'Fecha: más recientes', 'date-asc': 'Fecha: más antiguas',
    'year-desc': 'Año: más recientes', 'year-asc': 'Año: más antiguos',
    landscape: 'Más horizontales primero', portrait: 'Más verticales primero',
  },
};

const Control = styled.label<{ $dark: boolean }>`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-block: 1rem 1.5rem;
  max-width: 100%;
  color: inherit;
  font: 400 0.75rem/1.5 var(--font-montserrat), sans-serif;
  letter-spacing: normal;
  select {
    color-scheme: ${({ $dark }) => $dark ? 'dark' : 'light'};
    min-height: 44px;
    max-width: 100%;
    padding: 0.6rem 0.8rem;
    border: 1px solid currentColor;
    border-radius: 4px;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  select:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
`;

export function useGallerySort<T>(items: readonly T[], getMetadata: (item: T) => GallerySortMetadata) {
  const { locale } = useTranslation();
  const [requestedSort, setSort] = useState<GallerySort>('curated');
  const options = availableGallerySorts(items.map(getMetadata));
  const value = options.includes(requestedSort) ? requestedSort : 'curated';
  return { items: sortGalleryItems(items, getMetadata, value, locale), options, value, onChange: setSort };
}

export function GallerySortControl({ options, value, onChange, dark = false }: {
  options: GallerySort[];
  value: GallerySort;
  onChange: (value: GallerySort) => void;
  dark?: boolean;
}) {
  const { locale } = useTranslation();
  const text = copy[locale];
  if (options.length < 2) return null;
  const label = (sort: GallerySort) => {
    if (sort in text) return text[sort as keyof typeof text];
    const field = sort.slice(0, sort.lastIndexOf('-')) as keyof typeof text;
    return `${text[field]}: ${sort.endsWith('-asc') ? 'A–Z' : 'Z–A'}`;
  };
  return <Control $dark={dark} data-gallery-sort>
    <span>{text.label}</span>
    <select value={value} onChange={event => {
      const next = options.find(option => option === event.target.value);
      if (next) onChange(next);
    }}>
      {options.map(option => <option key={option} value={option}>{label(option)}</option>)}
    </select>
  </Control>;
}

export function SortableGallery<T>({ items, getMetadata, children, dark = false }: {
  items: readonly T[];
  getMetadata: (item: T) => GallerySortMetadata;
  children: (items: T[]) => ReactNode;
  dark?: boolean;
}) {
  const sorting = useGallerySort(items, getMetadata);
  return <><GallerySortControl {...sorting} dark={dark} />{children(sorting.items)}</>;
}
