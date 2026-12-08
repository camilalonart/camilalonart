'use client';

import type { ReactNode } from 'react';
import styled from 'styled-components';
import Link from '@/i18n/LocalizedLink';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import PhotographyContactFooter from '@/components/photography/PhotographyContactFooter';
import { everydayCopy } from '@/data/everydayCopy';
import { useTranslation } from '@/i18n/TranslationContext';

export const everydayPalette = {
  background: '#191c1b',
  foreground: '#f2eee5',
  muted: '#bbbcb2',
  line: 'rgba(242, 238, 229, 0.2)',
};

const Shell = styled.div`
  position: relative;
  min-height: 100vh;
  background: ${everydayPalette.background};
  color: ${everydayPalette.foreground};
  font-family: var(--font-montserrat), sans-serif;
  letter-spacing: normal;

  *, *::before, *::after { box-sizing: border-box; }
  h1, h2, h3 { text-transform: none; letter-spacing: normal; }
  a { color: inherit; }
  button { font: inherit; }
  :where(a, button, [tabindex]):focus-visible {
    outline: 2px solid ${everydayPalette.foreground};
    outline-offset: 6px;
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation: none !important;
      transition: none !important;
      scroll-behavior: auto !important;
    }
  }
`;

const Header = styled.header<{ $overlay: boolean }>`
  position: ${({ $overlay }) => $overlay ? 'absolute' : 'relative'};
  inset: 0 0 auto;
  z-index: 20;
  width: 100%;
  padding: 1.25rem clamp(1.25rem, 5vw, 5rem);
  background: transparent;
  nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
`;

const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  text-decoration: none;
  font-family: var(--font-cormorant), serif;
  font-size: clamp(1.6rem, 4vw, 2rem);
  letter-spacing: 0.035em;
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: clamp(0.5rem, 3vw, 2rem);
  > a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-size: 0.75rem;
    text-decoration: none;
    text-underline-offset: 6px;
    &:hover { text-decoration: underline; }
  }
`;

const SkipLink = styled.a`
  position: absolute;
  top: 0.75rem;
  left: 1rem;
  z-index: 30;
  padding: 0.8rem 1rem;
  background: ${everydayPalette.background};
  transform: translateY(-200%);
  &:focus { transform: translateY(0); }
`;

export const PageWidth = styled.div`
  width: min(100% - clamp(2.5rem, 10vw, 10rem), 1440px);
  margin-inline: auto;
`;

export const Eyebrow = styled.p`
  margin: 0;
  color: ${everydayPalette.muted};
  font-size: 0.65rem;
  font-weight: 400;
  letter-spacing: 0.18em;
  line-height: 1.8;
  text-transform: uppercase;
`;

export const TextLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  min-height: 44px;
  font-size: 0.75rem;
  line-height: 1.7;
  text-decoration: none;
  text-underline-offset: 7px;
  &:hover { text-decoration: underline; }
`;

const Footer = styled(PhotographyContactFooter)`
  margin-top: clamp(4rem, 9vw, 8rem);
  border-color: ${everydayPalette.line};
  ul { margin: 0; padding: 0; }
  a { color: ${everydayPalette.muted}; }
  a:hover { color: ${everydayPalette.foreground}; }
`;

export default function EverydayShell({ children, overlayHeader = false }: {
  children: ReactNode;
  overlayHeader?: boolean;
}) {
  const { locale } = useTranslation();
  const copy = everydayCopy[locale];

  return (
    <Shell>
      <SkipLink href="#everyday-content">{copy.skipToContent}</SkipLink>
      <Header $overlay={overlayHeader}>
        <nav aria-label={copy.navigation}>
          <Brand href="/" aria-label={`Camilalonart · ${copy.home}`}>Camilalonart</Brand>
          <HeaderActions>
            <Link href="/">{copy.home}</Link>
            <LanguageSwitcher isDark />
          </HeaderActions>
        </nav>
      </Header>
      {children}
      <PageWidth><Footer /></PageWidth>
    </Shell>
  );
}
