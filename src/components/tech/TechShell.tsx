'use client';

import type { ReactNode } from 'react';
import styled from 'styled-components';
import LocalizedLink from '@/i18n/LocalizedLink';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useTranslation } from '@/i18n/TranslationContext';
import { techPortfolio } from '@/data/techPortfolio';
import { Container, TechSurface } from './styles';

const Header = styled.header`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  padding-block: 1.5rem;
  border-bottom: 1px solid var(--tech-line);
  .brand { display: flex; align-items: center; gap: 0.8rem; min-height: 44px; margin-right: auto; }
  .mark { color: var(--tech-accent); font: 1.7rem Consolas, monospace; }
  .name { font-size: 0.95rem; font-weight: 500; letter-spacing: -0.03em; }
  nav { display: flex; gap: 0.4rem 1.3rem; flex-wrap: wrap; }
  nav a { display: inline-flex; align-items: center; min-height: 44px; font-size: 0.8rem; color: var(--tech-muted); }
  nav a[aria-current="page"] { color: var(--tech-ink); text-decoration: underline; text-underline-offset: 8px; text-decoration-color: var(--tech-accent); }
  @media (max-width: 1000px) {
    nav { order: 3; width: 100%; }
  }
`;

const Footer = styled.footer`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding-block: 2rem;
  border-top: 1px solid var(--tech-line);
  color: var(--tech-muted);
  font-size: 0.75rem;
  a { display: inline-flex; align-items: center; min-height: 44px; text-decoration: underline; text-underline-offset: 5px; }
`;

const destinations = [
  { id: 'engineering', href: '/tech/engineering/', key: 'techContent.nav.engineering' },
  { id: 'experience', href: '/tech/experience/', key: 'techContent.nav.experience' },
  { id: 'courses', href: '/tech/courses/', key: 'techContent.nav.courses' },
] as const;

export default function TechShell({ current, children }: {
  current: typeof destinations[number]['id'];
  children: ReactNode;
}) {
  const { t } = useTranslation();
  return (
    <TechSurface>
      <Container>
        <Header>
          <LocalizedLink className="brand" href="/tech/engineering/">
            <span className="mark" aria-hidden="true">{'{ }'}</span>
            <span className="name">{techPortfolio.name}</span>
          </LocalizedLink>
          <nav aria-label={t('techContent.nav.label')}>
            {destinations.map(item => (
              <LocalizedLink key={item.id} href={item.href} aria-current={current === item.id ? 'page' : undefined}>
                {t(item.key)}
              </LocalizedLink>
            ))}
          </nav>
          <LanguageSwitcher isDark />
        </Header>
        {children}
        <Footer>
          <div>{techPortfolio.name}<br />{t('techContent.footer')}</div>
          <LocalizedLink href="/">{t('techContent.nav.home')}</LocalizedLink>
        </Footer>
      </Container>
    </TechSurface>
  );
}
