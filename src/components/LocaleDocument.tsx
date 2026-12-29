import React from 'react';
import localFont from 'next/font/local';
import StyledComponentsRegistry from '@/lib/registry';
import RootLayoutClient from './RootLayoutClient';
import { TranslationProvider } from '@/i18n/TranslationContext';
import { generateLocalBusinessSchema, generatePhotographerSchema } from '@/lib/seo';
import { getMetadataCatalog } from '@/i18n/route-metadata';
import type { Locale } from '@/i18n/routing';
import LocalizedStructuredData from './LocalizedStructuredData';

const montserrat = localFont({
  src: [
    { path: '../fonts/montserrat-latin-300-normal.woff2', weight: '300' },
    { path: '../fonts/montserrat-latin-400-normal.woff2', weight: '400' },
    { path: '../fonts/montserrat-latin-500-normal.woff2', weight: '500' },
    { path: '../fonts/montserrat-latin-600-normal.woff2', weight: '600' },
    { path: '../fonts/montserrat-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-montserrat', display: 'swap',
});
const cormorant = localFont({
  src: [
    { path: '../fonts/cormorant-garamond-latin-300-normal.woff2', weight: '300' },
    { path: '../fonts/cormorant-garamond-latin-400-normal.woff2', weight: '400' },
    { path: '../fonts/cormorant-garamond-latin-500-normal.woff2', weight: '500' },
    { path: '../fonts/cormorant-garamond-latin-600-normal.woff2', weight: '600' },
    { path: '../fonts/cormorant-garamond-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-cormorant', display: 'swap',
});
const poppins = localFont({
  src: [
    { path: '../fonts/poppins-latin-300-normal.woff2', weight: '300' },
    { path: '../fonts/poppins-latin-400-normal.woff2', weight: '400' },
    { path: '../fonts/poppins-latin-500-normal.woff2', weight: '500' },
    { path: '../fonts/poppins-latin-600-normal.woff2', weight: '600' },
    { path: '../fonts/poppins-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-poppins', display: 'swap', preload: false,
});
const railey = localFont({ src: '../../public/fonts/Railey.woff2', variable: '--font-railey', display: 'swap', preload: false });

export default async function LocaleDocument({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  const metadataCatalog = await getMetadataCatalog();
  return (
    <html lang={locale} className={`${montserrat.variable} ${cormorant.variable} ${poppins.variable} ${railey.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <StyledComponentsRegistry>
          <TranslationProvider initialLocale={locale} metadataCatalog={metadataCatalog}>
            <LocalizedStructuredData
              en={[generateLocalBusinessSchema('en'), generatePhotographerSchema('en')]}
              es={[generateLocalBusinessSchema('es'), generatePhotographerSchema('es')]}
            />
            <RootLayoutClient>{children}</RootLayoutClient>
          </TranslationProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
