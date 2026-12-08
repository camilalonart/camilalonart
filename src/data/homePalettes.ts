import type { CSSProperties } from 'react';
import type { Locale } from '@/i18n/routing';

type HomeColors = Record<
  'accent' | 'accent-hover' | 'on-accent' | 'secondary' | 'tertiary' |
  'ink' | 'muted' | 'line' | 'surface' | 'background' | 'field-border',
  string
>;

interface HomePalette {
  id: string;
  name: Record<Locale, string>;
  colors: HomeColors;
  scheme: 'light' | 'dark';
}

export const homePalettes = [
  {
    id: 'tropical',
    name: { en: 'Super tropical', es: 'Súper tropical' },
    scheme: 'light',
    colors: {
      accent: '#08604d', 'accent-hover': '#064737', 'on-accent': '#ffffff',
      secondary: '#ae2457', tertiary: '#8a4d00', ink: '#193d34', muted: '#425544',
      line: '#9b845c', surface: '#ffccb8', background: '#fff3a6', 'field-border': '#69764e',
    },
  },
  {
    id: 'monochrome',
    name: { en: 'Black, white & raspberry', es: 'Blanco, negro y frambuesa' },
    scheme: 'light',
    colors: {
      accent: '#c90050', 'accent-hover': '#a30040', 'on-accent': '#ffffff',
      secondary: '#c90050', tertiary: '#c90050', ink: '#111111', muted: '#505050',
      line: '#d1d1d1', surface: '#f3f3f3', background: '#ffffff', 'field-border': '#737373',
    },
  },
  {
    id: 'multicolor',
    name: { en: 'Modern multicolor', es: 'Multicolor moderno' },
    scheme: 'light',
    colors: {
      accent: '#4f36b6', 'accent-hover': '#3c258f', 'on-accent': '#ffffff',
      secondary: '#ad254d', tertiary: '#006957', ink: '#26223c', muted: '#60586b',
      line: '#d4cde2', surface: '#efedf8', background: '#fbfaff', 'field-border': '#81758f',
    },
  },
  {
    id: 'terracotta',
    name: { en: 'Terracotta & linen', es: 'Terracota y lino' },
    scheme: 'light',
    colors: {
      accent: '#8c3e2f', 'accent-hover': '#6f2e23', 'on-accent': '#ffffff',
      secondary: '#42604e', tertiary: '#80520b', ink: '#302b26', muted: '#686051',
      line: '#d7cbbb', surface: '#eee5d8', background: '#faf4eb', 'field-border': '#857560',
    },
  },
  {
    id: 'midnight',
    name: { en: 'Midnight & champagne', es: 'Medianoche y champaña' },
    scheme: 'dark',
    colors: {
      accent: '#e2bf84', 'accent-hover': '#f4d9a8', 'on-accent': '#101d2b',
      secondary: '#9bcac8', tertiary: '#c1b3e4', ink: '#f7f0df', muted: '#b8c4ce',
      line: '#3c5062', surface: '#1c2c3e', background: '#101d2b', 'field-border': '#8799a9',
    },
  },
] as const satisfies readonly HomePalette[];

export type HomePaletteId = typeof homePalettes[number]['id'];

// Presentation preferences only: the palettes remain available when the control is hidden.
export const homeAppearance: { defaultPalette: HomePaletteId; showPaletteSelector: boolean } = {
  defaultPalette: 'tropical',
  showPaletteSelector: true,
};

export function isHomePaletteId(value: unknown): value is HomePaletteId {
  return homePalettes.some(palette => palette.id === value);
}

export function homePaletteStyle(id: HomePaletteId): CSSProperties {
  const palette = homePalettes.find(item => item.id === id)!;
  return {
    ...Object.fromEntries(Object.entries(palette.colors).map(([key, value]) => [`--${key}`, value])),
    colorScheme: palette.scheme,
  } as CSSProperties;
}
