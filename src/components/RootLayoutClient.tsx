'use client';

import React from 'react';
import { GlobalStyles } from '../styles/globalStyles';
import ThemeProvider from './ThemeProvider';
import { useTranslation } from '../i18n/TranslationContext';
import { usePathname } from 'next/navigation';
import { stripLocale } from '@/i18n/routing';
import FloatingLanguageSwitcher from './FloatingLanguageSwitcher';
import LanguagePreferenceNotice from './LanguagePreferenceNotice';
import ComingSoon from './ComingSoon';
import { getComingSoonSection } from '@/config/sectionAvailability';

interface RootLayoutClientProps {
  children: React.ReactNode;
}

export default function RootLayoutClient({ 
  children,
}: RootLayoutClientProps) {
  const { t } = useTranslation();
  const pathname = usePathname();
  const path = stripLocale(pathname || '/').replace(/\/$/, '') || '/';
  const comingSoon = getComingSoonSection(path);
  const hasHeaderLanguageControl = path === '/'
    || path === '/photography'
    || /^\/creative-services(?:\/(?:brand-identity|brand-content|ux-ui-design)(?:\/.*)?)?$/.test(path)
    || /^\/art(?:\/|$)/.test(path)
    || /^\/art-experiences(?:\/|$)/.test(path)
    || /^\/tech\/(engineering|experience|courses)$/.test(path)
    || /^\/shop(?:\/|$)/.test(path)
    || /^\/photography\/events(?:\/|$)/.test(path)
    || /^\/my-art\/everyday-photography(?:\/|$)/.test(path)
    || /^\/my-art\/wildlife-photography(?:\/|$)/.test(path)
    || /^\/my-art\/childrens-book-illustrations(?:\/|$)/.test(path)
    || /^\/photography\/(pets|wedding-couples|headshots|family-maternity)$/.test(path);

  return (
    <ThemeProvider>
      <GlobalStyles />
      <a className="skip-link" href="#main-content">{t('accessibility.skipToContent')}</a>
      <main id="main-content" tabIndex={-1} aria-label={t('accessibility.mainContent')}>
        {comingSoon ? <ComingSoon section={comingSoon} /> : children}
      </main>
      {!comingSoon && !hasHeaderLanguageControl && <FloatingLanguageSwitcher />}
      <LanguagePreferenceNotice />
    </ThemeProvider>
  );
} 