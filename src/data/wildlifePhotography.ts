import images from './wildlifeImages.json';
import catalog from './wildlifeCatalog.json';
import type { Locale } from '@/i18n/routing';
import { galleryDate } from '@/utils/gallerySorting';

export type WildlifeText = Record<Locale, string>;
export interface WildlifeDetails {
  collections?: string[];
  title?: WildlifeText;
  animal?: WildlifeText;
  location?: WildlifeText;
  camera?: string;
  lens?: string;
  date?: string;
  caption?: WildlifeText;
  alt?: WildlifeText;
}
export interface WildlifeCatalog {
  collections: { id: string; title: WildlifeText }[];
  photos: Record<string, WildlifeDetails>;
}
export interface WildlifePhoto extends WildlifeDetails {
  id: string;
  src: string;
  number: number;
  collections: string[];
}

function requireText(value: unknown, field: string): void {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`Wildlife: ${field} must be a non-empty string.`);
}

function requireLocalized(value: unknown, field: string): void {
  if (!value || typeof value !== 'object' || !('en' in value) || !('es' in value)) {
    throw new Error(`Wildlife: ${field} needs en and es text.`);
  }
  requireText(value.en, `${field}.en`);
  requireText(value.es, `${field}.es`);
}

export function buildWildlifePhotos(sources: readonly string[], input: WildlifeCatalog): WildlifePhoto[] {
  const collectionIds = new Set<string>();
  for (const collection of input.collections) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(collection.id) || ['all', 'unclassified'].includes(collection.id) || collectionIds.has(collection.id)) {
      throw new Error(`Wildlife: invalid, reserved or duplicate collection "${collection.id}".`);
    }
    requireLocalized(collection.title, `collections.${collection.id}.title`);
    collectionIds.add(collection.id);
  }
  const filenames = new Set<string>();
  const photos = sources.map((src, index) => {
    if (!/^\/images\/wildlife\/gallery\/[^/\\]+\.webp$/i.test(src)) throw new Error(`Wildlife: invalid image path "${src}".`);
    const id = src.slice(src.lastIndexOf('/') + 1);
    if (filenames.has(id.toLowerCase())) throw new Error(`Wildlife: duplicate photo "${id}".`);
    filenames.add(id.toLowerCase());
    const details = input.photos[id] ?? {};
    for (const key of Object.keys(details)) {
      if (!['collections', 'title', 'animal', 'location', 'camera', 'lens', 'date', 'caption', 'alt'].includes(key)) {
        throw new Error(`Wildlife: unknown field "${id}.${key}".`);
      }
    }
    for (const key of ['title', 'animal', 'location', 'caption', 'alt'] as const) {
      if (details[key] !== undefined) requireLocalized(details[key], `${id}.${key}`);
    }
    for (const key of ['camera', 'lens'] as const) {
      if (details[key] !== undefined) requireText(details[key], `${id}.${key}`);
    }
    if (details.date !== undefined && galleryDate(details.date) === undefined) {
      throw new Error(`Wildlife: "${id}.date" must be a valid YYYY-MM-DD calendar date.`);
    }
    const memberships = details.collections ?? [];
    if (!Array.isArray(memberships) || memberships.some(key => !collectionIds.has(key)) || new Set(memberships).size !== memberships.length) {
      throw new Error(`Wildlife: "${id}" has an unknown or duplicate collection.`);
    }
    return { ...details, id, src, number: index + 1, collections: memberships };
  });
  const exactNames = new Set(photos.map(photo => photo.id));
  for (const filename of Object.keys(input.photos)) {
    if (!exactNames.has(filename)) throw new Error(`Wildlife: metadata references missing photo "${filename}". Use the exact WebP filename.`);
  }
  return photos;
}

export const wildlifeCollections = catalog.collections;
export const wildlifePhotos = buildWildlifePhotos(images, catalog);

export function filterWildlifePhotos(photos: readonly WildlifePhoto[], collection: string): WildlifePhoto[] {
  if (collection === 'all') return [...photos];
  if (collection === 'unclassified') return photos.filter(photo => photo.collections.length === 0);
  return photos.filter(photo => photo.collections.includes(collection));
}

export function wildlifePhotoTitle(photo: WildlifePhoto, locale: Locale): string {
  return photo.title?.[locale] || photo.animal?.[locale] || `${locale === 'es' ? 'Fotografía' : 'Photograph'} ${String(photo.number).padStart(3, '0')}`;
}

export function wildlifePhotoFacts(photo: WildlifePhoto, locale: Locale) {
  const copy = wildlifeCopy[locale];
  const facts = [
    { label: copy.animal, value: photo.animal?.[locale] },
    { label: copy.location, value: photo.location?.[locale] },
    { label: copy.camera, value: photo.camera },
    { label: copy.lens, value: photo.lens },
    { label: copy.date, value: photo.date && new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${photo.date}T00:00:00Z`)) },
  ];
  return facts.filter((fact): fact is { label: string; value: string } => Boolean(fact.value));
}

export const wildlifeCopy = {
  en: {
    title: 'Wildlife, through my lens.',
    eyebrow: 'Camila Londoño / Wildlife photography',
    intro: 'A personal collection of encounters with birds, insects and the animals around us. Small gestures, textures and moments worth looking at a little longer.',
    browse: 'Explore the photographs', collections: 'Collections', all: 'All photographs',
    unclassified: 'Unsorted', photographs: 'photographs', gallery: 'The collection',
    open: 'View photograph', close: 'Close photograph', previous: 'Previous photograph', next: 'Next photograph',
    animal: 'Animal', location: 'Location', camera: 'Camera', lens: 'Lens', date: 'Date taken',
    home: 'Home', back: 'Wildlife portfolio', more: 'Show more photographs',
    empty: 'No photographs in this collection yet.', reset: 'See all photographs',
    details: 'About this photograph', of: 'of', footer: 'Photographs by Camila Londoño',
  },
  es: {
    title: 'Fauna, a través de mi lente.',
    eyebrow: 'Camila Londoño / Fotografía de fauna',
    intro: 'Una colección personal de encuentros con aves, insectos y los animales que nos rodean. Gestos, texturas y momentos que invitan a mirar un poco más.',
    browse: 'Explora las fotografías', collections: 'Colecciones', all: 'Todas las fotografías',
    unclassified: 'Sin clasificar', photographs: 'fotografías', gallery: 'La colección',
    open: 'Ampliar fotografía', close: 'Cerrar fotografía', previous: 'Fotografía anterior', next: 'Fotografía siguiente',
    animal: 'Animal', location: 'Lugar', camera: 'Cámara', lens: 'Lente', date: 'Fecha de la toma',
    home: 'Inicio', back: 'Portafolio de fauna', more: 'Ver más fotografías',
    empty: 'Esta colección todavía no tiene fotografías.', reset: 'Ver todas las fotografías',
    details: 'Sobre esta fotografía', of: 'de', footer: 'Fotografías de Camila Londoño',
  },
};
