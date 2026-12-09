'use client';

import React from 'react';
import styled from 'styled-components';
import { usePathname } from 'next/navigation';
import { photographyDirectoryCopy, photographyDirectoryServices } from '@/data/photographyDirectory';
import LocalizedLink from '@/i18n/LocalizedLink';
import { localizedPath, routeKey } from '@/i18n/routing';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation } from '../i18n/TranslationContext';
import MobileMenuToggle from './MobileMenuToggle';
import { useMobileNavigation } from '@/hooks/useMobileNavigation';

const ReturnNav = styled.nav<{ $overlay: boolean }>`
  position: ${({ $overlay }) => $overlay ? 'absolute' : 'relative'};
  top: 0;
  left: 0;
  z-index: 100;
  width: 100%;
  background: ${({ $overlay }) => $overlay ? 'linear-gradient(180deg, rgba(0, 0, 0, 0.45), transparent)' : 'transparent'};
  color: ${({ $overlay }) => $overlay ? '#fffdf8' : '#432c34'};
  font: 400 0.8rem/1.5 var(--font-montserrat), sans-serif;
  letter-spacing: 0;

  > div {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    max-width: 1280px;
    min-height: 76px;
    padding: 0.75rem clamp(1.25rem, 5vw, 4rem);
    margin-inline: auto;
  }

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.85rem;
    min-height: 44px;
    color: inherit;
    text-underline-offset: 5px;
    text-shadow: ${({ $overlay }) => $overlay ? '0 1px 5px #000' : 'none'};
  }

  a:hover { color: inherit; text-decoration: underline; }
  button[aria-controls] > svg {
    filter: ${({ $overlay }) => $overlay ? 'drop-shadow(0 1px 3px #000)' : 'none'};
  }

  a:focus-visible, button:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
    box-shadow: none;
  }

  > div > div { flex-shrink: 0; }
`;

const MinimalNav = styled.nav`
  position: relative;
  z-index: 100;
  color: #292820;
  font: 500 0.75rem/1.5 var(--font-montserrat), sans-serif;
  letter-spacing: 0;

  > div {
    max-width: 1280px;
    margin-inline: auto;
    padding: 1.25rem clamp(1.25rem, 5vw, 4rem);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem 2rem;
  }

  @media (max-width: 1250px) {
    > div {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 0 0.75rem;
      padding-block: 1rem;
    }
  }

  a { color: inherit; }
  a:hover { color: #625446; }
  a:focus-visible, button:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 4px;
    box-shadow: none;
  }
`;

const Brand = styled(LocalizedLink)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 44px;
  flex-shrink: 0;

  span:first-child {
    font: 500 1.9rem/1.1 var(--font-cormorant), serif;
    letter-spacing: -0.035em;
  }

  span:last-child {
    margin-top: 0.25rem;
    font-size: 0.58rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
  }

  @media (max-width: 400px) {
    span:first-child { font-size: 1.65rem; }
  }
`;

const MinimalLinks = styled.ul<{ $open: boolean }>`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  list-style: none;
  min-width: 0;
  gap: 0.25rem 1.3rem;
  padding: 0;
  margin: 0;

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    text-underline-offset: 6px;
  }
  a:hover, a[aria-current] { text-decoration: underline; }

  @media (max-width: 1250px) {
    display: ${({ $open }) => $open ? 'flex' : 'none'};
    order: 3;
    grid-column: 1 / -1;
    grid-row: 2;
    width: 100%;
    align-items: stretch;
    flex-direction: column;
    gap: 0;
    margin-top: 1rem;
    padding-top: 0.75rem;
    border-top: 1px solid #d8cfc2;
    a { width: 100%; padding-block: 0.6rem; }
  }
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

interface PhotographyNavProps {
  appearance?: 'standalone' | 'overlay' | 'minimal';
  contactHref?: string;
}

export default function PhotographyNav({ appearance = 'standalone', contactHref = '#photography-contact' }: PhotographyNavProps) {
  const { locale } = useTranslation();
  const pathname = usePathname();
  const currentRoute = routeKey(pathname || '/');
  const copy = photographyDirectoryCopy[locale];
  const mobileNavigation = useMobileNavigation(1250);

  if (appearance === 'minimal') {
    return (
      <MinimalNav aria-label={copy.navigation} {...mobileNavigation.containerProps}>
        <div>
          <Brand href="/" aria-label={`Camilalonart: ${copy.home}`}>
            <span>Camilalonart</span>
            <span>{copy.photography}</span>
          </Brand>
          <MinimalLinks id="photography-navigation-links" $open={mobileNavigation.open}>
            {photographyDirectoryServices.map(service => {
              const serviceRoute = `/photography/${service.id}`;
              return (
                <li key={service.id}>
                  <LocalizedLink href={`${serviceRoute}/`}
                    aria-current={currentRoute === serviceRoute ? 'page' : currentRoute.startsWith(`${serviceRoute}/`) ? 'location' : undefined}
                    onClick={mobileNavigation.close}>
                    {copy.services[service.id].title}
                  </LocalizedLink>
                </li>
              );
            })}
            <li><a href={localizedPath(contactHref, locale)} onClick={mobileNavigation.close}>{copy.contactNav}</a></li>
          </MinimalLinks>
          <Controls>
            <LanguageSwitcher />
            <MobileMenuToggle ref={mobileNavigation.buttonRef} open={mobileNavigation.open}
              controls="photography-navigation-links" breakpoint={1250} onClick={mobileNavigation.toggle} />
          </Controls>
        </div>
      </MinimalNav>
    );
  }

  return (
    <ReturnNav $overlay={appearance === 'overlay'} aria-label={copy.navigation} data-home-navigation>
      <div>
        <LocalizedLink href="/" aria-label={locale === 'es' ? 'Volver al inicio de Camilalonart' : 'Back to Camilalonart home'}>
          <span aria-hidden="true">&larr;</span> Camilalonart
        </LocalizedLink>
        <LanguageSwitcher isDark={appearance === 'overlay'} />
      </div>
    </ReturnNav>
  );
}
