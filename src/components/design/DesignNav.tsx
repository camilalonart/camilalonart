'use client';

import styled from 'styled-components';
import { usePathname } from 'next/navigation';
import Link from '@/i18n/LocalizedLink';
import { routeKey } from '@/i18n/routing';
import { useTranslation } from '@/i18n/TranslationContext';
import { designCopy, designServices } from '@/data/designServices';
import { useMobileNavigation } from '@/hooks/useMobileNavigation';
import MobileMenuToggle from '@/components/MobileMenuToggle';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const Nav = styled.nav<{ $dark: boolean }>`
  position: relative;
  z-index: 300;
  background: ${({ $dark }) => $dark ? '#0a0a0a' : '#f4f4f0'};
  color: ${({ $dark }) => $dark ? '#fafafa' : '#171717'};
  font: 500 0.75rem/1.5 var(--font-montserrat), sans-serif;
  letter-spacing: normal;

  > div {
    width: min(1280px, calc(100% - 2.5rem));
    margin-inline: auto;
    min-height: 80px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.25rem;
    padding-block: 1rem;
  }
  a { color: inherit; text-decoration: none; min-height: 44px; display: inline-flex; align-items: center; }
  a:hover, a[aria-current] { text-decoration: underline; text-underline-offset: 6px; }
  a:focus-visible, button:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }

  @media (max-width: 1000px) {
    > div { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 0.75rem; }
  }
`;

const Brand = styled(Link)`
  font: 500 1.6rem/1 var(--font-cormorant), serif;
  letter-spacing: -0.025em;
`;

const Links = styled.div<{ $open: boolean }>`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  @media (max-width: 1000px) {
    display: ${({ $open }) => $open ? 'flex' : 'none'};
    grid-column: 1 / -1;
    grid-row: 2;
    align-items: stretch;
    flex-direction: column;
    gap: 0;
    margin-top: 1rem;
    padding-top: 0.5rem;
    border-top: 1px solid currentColor;
    a { padding-block: 0.6rem; }
  }
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export default function DesignNav({ dark = false }: { dark?: boolean }) {
  const { locale } = useTranslation();
  const path = routeKey(usePathname() || '/');
  const menu = useMobileNavigation(1000);
  const copy = designCopy[locale];

  return (
    <Nav $dark={dark} aria-label={copy.navigation} {...menu.containerProps}>
      <div>
        <Brand href="/" aria-label={`Camilalonart: ${copy.home}`}>camilalonart.</Brand>
        <Links id="design-navigation-links" $open={menu.open} onClick={menu.close}>
          <Link href="/creative-services/" aria-current={path === '/creative-services' ? 'page' : undefined}>{copy.title}</Link>
          {designServices.map(service => (
            <Link key={service.id} href={service.href}
              aria-current={path === routeKey(service.href) || path.startsWith(`${routeKey(service.href)}/`) ? 'page' : undefined}>
              {service.title[locale]}
            </Link>
          ))}
        </Links>
        <Controls>
          <LanguageSwitcher isDark={dark} />
          <MobileMenuToggle ref={menu.buttonRef} open={menu.open} controls="design-navigation-links"
            breakpoint={1000} onClick={menu.toggle} />
        </Controls>
      </div>
    </Nav>
  );
}
