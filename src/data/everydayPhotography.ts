import generated from './everydayPhotography.generated.json';

export type EverydayText = { en: string; es: string };

export type EverydayPhoto = {
  src: string;
  alt: EverydayText;
  width: number;
  height: number;
  caption: EverydayText | null;
};

export type EverydayCollection = {
  slug: string;
  title: EverydayText;
  description: EverydayText;
  location: EverydayText | null;
  date: string | null;
  order: number;
  cover: EverydayPhoto;
  photos: EverydayPhoto[];
};

export const EMPTY_EVERYDAY_SLUG = '__empty';
export const everydayCollections: EverydayCollection[] = generated.collections;
