import type { Locale } from '@/i18n/routing';
import { imageAsset } from '@/lib/responsiveImages';

export type IllustrationText = Record<Locale, string>;
export const illustrationCategories = ['picture-book', 'illustrated-story', 'characters'] as const;
export const illustrationSections = ['cover', 'pages', 'characters', 'process'] as const;
export type IllustrationCategory = typeof illustrationCategories[number];
export type IllustrationSection = typeof illustrationSections[number];

export interface IllustrationImageInput {
  src: `/images/illustration/${string}.webp`;
  alt: IllustrationText;
  caption?: IllustrationText;
  section?: IllustrationSection;
}

export interface IllustrationProjectInput {
  id: string;
  title: IllustrationText;
  description: IllustrationText;
  category: IllustrationCategory;
  kind: 'personal' | 'commissioned';
  role: IllustrationText;
  author?: string;
  publisher?: string;
  year?: number;
  ageRange?: IllustrationText;
  languages?: string[];
  credits?: IllustrationText;
  synopsis?: IllustrationText;
  rights?: IllustrationText;
  cover?: string;
  links?: { label: IllustrationText; url: string }[];
  images: IllustrationImageInput[];
}

export interface IllustrationImage extends IllustrationImageInput {
  width: number;
  height: number;
  section: IllustrationSection;
}

export interface IllustrationProject extends Omit<IllustrationProjectInput, 'images' | 'cover'> {
  cover: IllustrationImage;
  images: IllustrationImage[];
}

function requireText(value: IllustrationText | undefined, field: string) {
  if (!value || typeof value !== 'object' || ['en', 'es'].some(locale => {
    const text = value[locale as Locale];
    return typeof text !== 'string' || !text.trim();
  })) throw new Error(`Illustration: ${field} needs non-empty en and es text.`);
}

export function buildIllustrationProjects(
  input: readonly IllustrationProjectInput[],
  dimensions: (src: string) => { width: number; height: number } | undefined = imageAsset,
): IllustrationProject[] {
  const ids = new Set<string>();
  return input.map(book => {
    const fail = (message: string): never => { throw new Error(`Illustration "${book.id}": ${message}`); };
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(book.id) || ['all', 'gallery', 'index', '__empty'].includes(book.id) || ids.has(book.id)) {
      fail('id must be a unique, non-reserved lowercase slug.');
    }
    ids.add(book.id);
    if (!illustrationCategories.includes(book.category)) fail('unknown category.');
    if (!['personal', 'commissioned'].includes(book.kind)) fail('kind must be personal or commissioned.');
    for (const field of ['title', 'description', 'role'] as const) requireText(book[field], `${book.id}.${field}`);
    for (const field of ['ageRange', 'credits', 'synopsis', 'rights'] as const) {
      if (book[field] !== undefined) requireText(book[field], `${book.id}.${field}`);
    }
    for (const field of ['author', 'publisher'] as const) {
      if (book[field] !== undefined && (typeof book[field] !== 'string' || !book[field].trim())) fail(`${field} must be non-empty text or omitted.`);
    }
    if (book.year !== undefined && (!Number.isInteger(book.year) || book.year < 1 || book.year > 9999)) fail('year must be an integer from 1 to 9999.');
    if (book.languages !== undefined && (!Array.isArray(book.languages) || !book.languages.length ||
      book.languages.some(language => typeof language !== 'string' || !language.trim()) ||
      new Set(book.languages).size !== book.languages.length)) fail('languages must contain distinct, non-empty language names.');
    if (book.links !== undefined && !Array.isArray(book.links)) fail('links must be an array.');
    for (const link of book.links ?? []) {
      requireText(link.label, `${book.id}.links.label`);
      if (typeof link.url !== 'string' || !/^https:\/\/[^\s]+$/i.test(link.url)) fail('links must be absolute HTTPS URLs.');
      const url = new URL(link.url);
      if (!url.hostname || url.username || url.password) fail('links must not contain credentials.');
    }
    if (!Array.isArray(book.images) || !book.images.length) fail('add at least one illustration before adding a public project.');
    const sources = new Set<string>();
    const images = book.images.map(image => {
      if (typeof image.src !== 'string' || !/^\/images\/illustration\/[^?#\\]+\.webp$/i.test(image.src) ||
        /%|[\u0000-\u001f]/.test(image.src) || image.src.split('/').some(part => part === '..' || part === '.') ||
        image.src.includes('//') || sources.has(image.src.toLowerCase())) fail('images need unique local WebP paths under /images/illustration/, without traversal or encoded segments.');
      sources.add(image.src.toLowerCase());
      requireText(image.alt, `${book.id}.images.alt`);
      if (image.caption !== undefined) requireText(image.caption, `${book.id}.images.caption`);
      const section = image.section ?? 'pages';
      if (!illustrationSections.includes(section)) fail('unknown illustration section.');
      const size = dimensions(image.src);
      if (!size || !Number.isSafeInteger(size.width) || size.width < 1 || !Number.isSafeInteger(size.height) || size.height < 1) {
        return fail(`missing image dimensions for ${image.src}; add the WebP file and run npm run generate-responsive-images.`);
      }
      return { ...image, width: size.width, height: size.height, section };
    });
    const cover = book.cover === undefined ? images[0] : images.find(image => image.src === book.cover);
    if (!cover) return fail('cover must reference an image in this project.');
    return { ...book, images, cover };
  });
}
