import type { Metadata } from 'next';
import type { Locale } from '@/i18n/routing';
import { generateMetadata } from '@/lib/seo';
import { illustrationPath, illustrationProjects, illustrationSeo } from '@/data/childrensIllustration';

export function illustrationMetadata(locale: Locale): Metadata {
  const firstImage = illustrationProjects[0]?.images[0];
  const result = generateMetadata({
    ...illustrationSeo[locale],
    path: illustrationPath,
    locale,
    noIndex: illustrationProjects.length === 0,
    images: firstImage ? [{ url: firstImage.src, alt: firstImage.alt[locale] }] : [],
  });

  return {
    ...result,
    twitter: { ...result.twitter, card: firstImage ? 'summary_large_image' : 'summary' },
  };
}

export const metadata = illustrationMetadata('en');
