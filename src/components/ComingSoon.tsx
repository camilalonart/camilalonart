'use client';

import styled from 'styled-components';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { comingSoonCopy, sectionAvailability, type SectionId } from '@/config/sectionAvailability';
import { SITE_CONFIG } from '@/lib/seo';

const Page = styled.div`
  min-height: 100svh;
  background: #10110f;
  color: #f3efe5;
  padding: clamp(20px, 5vw, 72px);
  display: flex;
  flex-direction: column;
  font-family: var(--font-montserrat), sans-serif;

  a { color: inherit; }
  a:focus-visible, button:focus-visible {
    outline: 2px solid #c8a87a;
    outline-offset: 6px;
  }
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding-bottom: 24px;
    border-bottom: 1px solid #44463e;
  }
  .brand { font-size: 1rem; text-decoration: none; letter-spacing: .04em; }
  .brand span { color: #c8a87a; }
  section {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    width: 100%;
    max-width: 1000px;
    margin: 0 auto;
    padding: clamp(64px, 12vh, 144px) 0;
  }
  .section-name {
    color: #c8a87a;
    font-size: .8rem;
    line-height: 1.6;
    letter-spacing: .16em;
    text-transform: uppercase;
    margin: 0 0 24px;
  }
  h1 {
    color: #f3efe5;
    font-family: var(--font-cormorant), serif;
    font-weight: 400;
    font-size: clamp(3rem, 11vw, 8rem);
    line-height: 1.05;
    letter-spacing: -.03em;
    overflow-wrap: anywhere;
    margin: 0 0 28px;
  }
  .description { color: #c5c6bc; max-width: 32rem; line-height: 1.8; margin: 0; }
  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 20px 32px; margin-top: 40px; }
  .actions a { min-height: 48px; display: inline-flex; align-items: center; font-size: .875rem; }
  .home { background: #f3efe5; color: #10110f; padding: 14px 24px; text-decoration: none; }
  .contact { text-underline-offset: 6px; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { transition: none !important; }
  }
`;

export default function ComingSoon({ section }: { section: SectionId }) {
  const { locale } = useTranslation();
  const copy = comingSoonCopy[locale];
  return (
    <Page data-coming-soon={section}>
      <header>
        <Link className="brand" href="/" aria-label={copy.homeLabel}>camilalonart<span aria-hidden="true">.</span></Link>
        <LanguageSwitcher isDark />
      </header>
      <section aria-labelledby="coming-soon-heading">
        <p className="section-name">{sectionAvailability[section].title[locale]}</p>
        <h1 id="coming-soon-heading">{copy.heading}</h1>
        <p className="description">{copy.description}</p>
        <div className="actions">
          <Link className="home" href="/">{copy.home}</Link>
          <a className="contact" href={`mailto:${SITE_CONFIG.contact.email}`}>{copy.contact}</a>
        </div>
      </section>
    </Page>
  );
}
