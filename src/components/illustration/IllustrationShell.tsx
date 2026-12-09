'use client';

import type { ReactNode } from 'react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import MobileMenuToggle from '@/components/MobileMenuToggle';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import { useMobileNavigation } from '@/hooks/useMobileNavigation';
import { illustrationCopy, illustrationPath } from '@/data/childrensIllustration';
import { illustrationBookCopy } from '@/data/illustrationBookCopy';
import { SITE_CONFIG } from '@/lib/seo';
import styles from './ChildrensIllustration.module.css';

export default function IllustrationShell({ children }: { children: ReactNode }) {
  const { locale } = useTranslation();
  const menu = useMobileNavigation(700);
  const copy = illustrationCopy[locale];
  const books = illustrationBookCopy[locale];
  const contactHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(copy.emailSubject)}&body=${encodeURIComponent(books.emailPrompts)}`;
  return <div className={styles.world}>
    <header className={styles.header} {...menu.containerProps}>
      <Link href="/" className={styles.wordmark}><span>{copy.studio}</span><span className={styles.studioLabel}>{copy.studioLabel}</span></Link>
      <div className={styles.controls}>
        <LanguageSwitcher />
        <MobileMenuToggle ref={menu.buttonRef} open={menu.open} controls="illustration-navigation" breakpoint={700} onClick={menu.toggle} />
      </div>
      <nav id="illustration-navigation" className={styles.navigation} data-open={menu.open} aria-label={copy.navigation} onClick={menu.close}>
        <Link href={`${illustrationPath}/#illustration-projects`}>{copy.work}</Link>
        <Link href={`${illustrationPath}/#illustration-process`}>{books.processNav}</Link>
        <a href="#illustration-contact">{copy.contact}</a>
      </nav>
    </header>
    {children}
    <section id="illustration-contact" className={styles.contact} aria-labelledby="illustration-contact-title">
      <p className={styles.eyebrow}>{copy.contactChapter}</p>
      <h2 id="illustration-contact-title">{copy.contactTitle}</h2>
      <p>{copy.contactText}</p>
      <a className={styles.button} href={contactHref}>{copy.emailLabel}<span aria-hidden="true">↗</span></a>
      <a className={styles.email} href={contactHref}>{SITE_CONFIG.contact.email}</a>
    </section>
    <footer className={styles.footer}>
      <Link href="/">← {copy.home}</Link><p>{copy.footer}</p><span>© Camila Londoño</span>
    </footer>
  </div>;
}
