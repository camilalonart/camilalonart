import type { Locale } from '@/i18n/routing';

export interface GallerySortMetadata {
  filename?: string | null;
  title?: string | null;
  caption?: string | null;
  date?: string | null;
  year?: number | null;
  location?: string | null;
  animal?: string | null;
  camera?: string | null;
  lens?: string | null;
  collection?: string | null;
  medium?: string | null;
  width?: number | null;
  height?: number | null;
}

const textFields = ['filename', 'title', 'caption', 'location', 'animal', 'camera', 'lens', 'collection', 'medium'] as const;
type TextField = typeof textFields[number];
export type GallerySort = 'curated' | 'reverse' | 'date-desc' | 'date-asc' | 'year-desc' | 'year-asc'
  | 'landscape' | 'portrait' | `${TextField}-asc` | `${TextField}-desc`;

export function galleryFilename(src: string): string {
  return src.slice(src.lastIndexOf('/') + 1);
}

// Only explicit ISO calendar dates qualify; file numbers and file modification times do not.
export function galleryDate(value: string | null | undefined): number | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const timestamp = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value ? timestamp : undefined;
}

function valueFor(metadata: GallerySortMetadata, sort: GallerySort): string | number | undefined {
  if (sort === 'date-asc' || sort === 'date-desc') return galleryDate(metadata.date);
  if (sort === 'year-asc' || sort === 'year-desc') {
    return metadata.year != null && Number.isInteger(metadata.year) && metadata.year > 0 ? metadata.year : undefined;
  }
  if (sort === 'landscape' || sort === 'portrait') {
    return metadata.width && metadata.height && Number.isFinite(metadata.width) && Number.isFinite(metadata.height)
      && metadata.width > 0 && metadata.height > 0 ? metadata.width / metadata.height : undefined;
  }
  const field = textFields.find(key => sort === `${key}-asc` || sort === `${key}-desc`);
  return field ? metadata[field]?.trim() || undefined : undefined;
}

export function availableGallerySorts(metadata: readonly GallerySortMetadata[]): GallerySort[] {
  if (metadata.length < 2) return ['curated'];
  const options: GallerySort[] = ['curated', 'reverse'];
  const useful = (sort: GallerySort) => {
    const values = metadata.map(item => valueFor(item, sort));
    return values.some(value => value !== undefined) && new Set(values).size > 1;
  };
  for (const field of textFields) {
    if (useful(`${field}-asc`)) options.push(`${field}-asc`, `${field}-desc`);
  }
  if (useful('date-desc')) options.push('date-desc', 'date-asc');
  if (useful('year-desc')) options.push('year-desc', 'year-asc');
  if (useful('landscape')) options.push('landscape', 'portrait');
  return options;
}

export function sortGalleryItems<T>(
  items: readonly T[], metadata: (item: T) => GallerySortMetadata, sort: GallerySort, locale: Locale,
): T[] {
  if (sort === 'curated') return [...items];
  if (sort === 'reverse') return [...items].reverse();
  const collator = new Intl.Collator(locale, { numeric: true, sensitivity: 'base' });
  const direction = sort.endsWith('-desc') || sort === 'landscape' ? -1 : 1;
  return items.map((item, index) => ({ item, index, value: valueFor(metadata(item), sort) }))
    .sort((a, b) => {
      // Missing metadata stays last in both directions; ties keep the curated order.
      if (a.value === undefined) return b.value === undefined ? a.index - b.index : 1;
      if (b.value === undefined) return -1;
      const comparison = typeof a.value === 'number' && typeof b.value === 'number'
        ? a.value - b.value : collator.compare(String(a.value), String(b.value));
      return comparison * direction || a.index - b.index;
    }).map(entry => entry.item);
}
