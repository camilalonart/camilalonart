import type { CSSProperties } from 'react';
import type { Locale } from '@/i18n/routing';

type HomeColors = Record<
  'accent' | 'accent-hover' | 'on-accent' | 'secondary' | 'tertiary' |
  'ink' | 'muted' | 'line' | 'surface' | 'background' | 'field-border',
  string
> & Partial<Record<'action' | 'action-hover', string>>;

interface HomePalette {
  id: string;
  name: Record<Locale, string>;
  colors: HomeColors;
  scheme: 'light' | 'dark';
  swatches: readonly string[];
  backgroundName: Record<Locale, string>;
  sourceUrl: string | null;
}

const tropicalBliss = ['#227c9d', '#17c3b2', '#ffcb77', '#fef9ef', '#fe6d73'] as const;
const tropicalSunrise = ['#ff9f1c', '#ffbf69', '#ffffff', '#cbf3f0', '#2ec4b6'] as const;
const blissUrl = 'https://coolors.co/palette/227c9d-17c3b2-ffcb77-fef9ef-fe6d73';
const sunriseUrl = 'https://coolors.co/palette/ff9f1c-ffbf69-ffffff-cbf3f0-2ec4b6';

// Source colors shape the backgrounds and buttons; darker text keeps vivid surfaces readable.
const tropicalText = {
  accent: '#102a35', 'accent-hover': '#071b24', ink: '#102a35', muted: '#183843',
  secondary: '#431b36', tertiary: '#12323a', line: '#314e57', 'field-border': '#314e57',
} as const;

export const homePalettes = [
  {
    id: 'tropical',
    name: { en: 'Caribbean', es: 'Caribe' },
    backgroundName: { en: 'Turquoise background', es: 'Fondo turquesa' },
    sourceUrl: blissUrl,
    swatches: tropicalBliss,
    scheme: 'light',
    colors: {
      ...tropicalText,
      background: '#17c3b2', surface: '#ffcb77', action: '#fe6d73',
      'action-hover': '#ff969a', 'on-accent': '#102a35',
    },
  },
  {
    id: 'coral',
    name: { en: 'Guava & ocean', es: 'Guayaba y océano' },
    backgroundName: { en: 'Coral background', es: 'Fondo coral' },
    sourceUrl: blissUrl,
    swatches: tropicalBliss,
    scheme: 'light',
    colors: {
      ...tropicalText,
      background: '#fe6d73', surface: '#fef9ef', action: '#227c9d',
      'action-hover': '#195b74', 'on-accent': '#ffffff',
    },
  },
  {
    id: 'mango',
    name: { en: 'Mango & lagoon', es: 'Mango y laguna' },
    backgroundName: { en: 'Mango background', es: 'Fondo mango' },
    sourceUrl: blissUrl,
    swatches: tropicalBliss,
    scheme: 'light',
    colors: {
      ...tropicalText,
      background: '#ffcb77', surface: '#17c3b2', action: '#fe6d73',
      'action-hover': '#ff969a', 'on-accent': '#102a35',
    },
  },
  {
    id: 'ocean',
    name: { en: 'Deep Caribbean', es: 'Caribe profundo' },
    backgroundName: { en: 'Ocean-blue background', es: 'Fondo azul océano' },
    sourceUrl: blissUrl,
    swatches: tropicalBliss,
    scheme: 'dark',
    colors: {
      accent: '#ffffff', 'accent-hover': '#fef9ef', 'on-accent': '#102a35',
      secondary: '#ffffff', tertiary: '#ffffff', ink: '#ffffff', muted: '#fef9ef',
      line: '#fef9ef', surface: '#17556c', background: '#227c9d', 'field-border': '#fef9ef',
      action: '#ffcb77', 'action-hover': '#ffe1ac',
    },
  },
  {
    id: 'papaya',
    name: { en: 'Papaya sunrise', es: 'Amanecer papaya' },
    backgroundName: { en: 'Orange background', es: 'Fondo naranja' },
    sourceUrl: sunriseUrl,
    swatches: tropicalSunrise,
    scheme: 'light',
    colors: {
      ...tropicalText,
      background: '#ff9f1c', surface: '#cbf3f0', action: '#2ec4b6',
      'action-hover': '#74dfd4', 'on-accent': '#102a35',
    },
  },
  {
    id: 'mint',
    name: { en: 'Mint & tangerine', es: 'Menta y mandarina' },
    backgroundName: { en: 'Mint background', es: 'Fondo menta' },
    sourceUrl: sunriseUrl,
    swatches: tropicalSunrise,
    scheme: 'light',
    colors: {
      ...tropicalText,
      background: '#cbf3f0', surface: '#ffffff', action: '#ff9f1c',
      'action-hover': '#ffbf69', 'on-accent': '#102a35',
    },
  },
  {
    id: 'seafoam',
    name: { en: 'Seafoam & citrus', es: 'Mar y cítricos' },
    backgroundName: { en: 'Aqua background', es: 'Fondo aguamarina' },
    sourceUrl: sunriseUrl,
    swatches: tropicalSunrise,
    scheme: 'light',
    colors: {
      ...tropicalText,
      background: '#2ec4b6', surface: '#ffbf69', action: '#ff9f1c',
      'action-hover': '#ffcb77', 'on-accent': '#102a35',
    },
  },
  {
    id: 'monochrome',
    name: { en: 'Black, white & raspberry', es: 'Blanco, negro y frambuesa' },
    backgroundName: { en: 'White background', es: 'Fondo blanco' },
    sourceUrl: null,
    swatches: ['#ffffff', '#111111', '#c90050', '#f3f3f3', '#505050'],
    scheme: 'light',
    colors: {
      accent: '#c90050', 'accent-hover': '#a30040', 'on-accent': '#ffffff',
      secondary: '#c90050', tertiary: '#c90050', ink: '#111111', muted: '#505050',
      line: '#d1d1d1', surface: '#f3f3f3', background: '#ffffff', 'field-border': '#737373',
    },
  },
  {
    id: 'multicolor',
    name: { en: 'Lilac pop', es: 'Lila pop' },
    backgroundName: { en: 'Lilac background', es: 'Fondo lila' },
    sourceUrl: null,
    swatches: ['#d7c2ff', '#4f36b6', '#ad254d', '#006957', '#f6def1'],
    scheme: 'light',
    colors: {
      accent: '#4f36b6', 'accent-hover': '#3c258f', 'on-accent': '#ffffff',
      secondary: '#8a153b', tertiary: '#005343', ink: '#26223c', muted: '#4c3b65',
      line: '#81758f', surface: '#f6def1', background: '#d7c2ff', 'field-border': '#71617e',
    },
  },
  {
    id: 'noir',
    name: { en: 'Black & pigment', es: 'Negro y pigmento' },
    backgroundName: { en: 'Black background', es: 'Fondo negro' },
    sourceUrl: null,
    swatches: ['#111111', '#f3eee7', '#d99a86', '#c9b477', '#91b6a0'],
    scheme: 'dark',
    colors: {
      accent: '#d99a86', 'accent-hover': '#e5b3a3', 'on-accent': '#111111',
      secondary: '#c9b477', tertiary: '#91b6a0', ink: '#f3eee7', muted: '#c0bab3',
      line: '#595550', surface: '#252525', background: '#111111', 'field-border': '#8d8780',
    },
  },
  {
    id: 'neon',
    name: { en: 'Neon after dark', es: 'Noche neón' },
    backgroundName: { en: 'Black background', es: 'Fondo negro' },
    sourceUrl: null,
    swatches: ['#111111', '#ffffff', '#ff5c9e', '#dcff62', '#78e5db'],
    scheme: 'dark',
    colors: {
      accent: '#ff5c9e', 'accent-hover': '#ff91bb', 'on-accent': '#111111',
      secondary: '#dcff62', tertiary: '#78e5db', ink: '#ffffff', muted: '#dedede',
      line: '#8d8d8d', surface: '#252525', background: '#111111', 'field-border': '#8d8d8d',
    },
  },
  {
    id: 'terracotta',
    name: { en: 'Terracotta & linen', es: 'Terracota y lino' },
    backgroundName: { en: 'Linen background', es: 'Fondo lino' },
    sourceUrl: null,
    swatches: ['#faf4eb', '#8c3e2f', '#42604e', '#80520b', '#eee5d8'],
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
    backgroundName: { en: 'Midnight-blue background', es: 'Fondo azul noche' },
    sourceUrl: null,
    swatches: ['#101d2b', '#e2bf84', '#9bcac8', '#c1b3e4', '#f7f0df'],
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
  defaultPalette: 'noir',
  showPaletteSelector: false,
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
