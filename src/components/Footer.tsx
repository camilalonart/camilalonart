'use client';

import React from 'react';
import styled from 'styled-components';
import Link from '@/i18n/LocalizedLink';
import { theme } from '../styles/theme';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation } from '../i18n/TranslationContext';
import { eventPhotography } from '@/data/eventPhotography';
import { designCopy, designServices } from '@/data/designServices';

const FooterContainer = styled.footer`
  background-color: ${theme.colors.background.dark};
  color: ${theme.colors.text.light};
  padding: ${theme.spacing['3xl']} 0;
`;

const FooterContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 ${theme.spacing['2xl']};
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${theme.spacing['2xl']};
  
  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const FooterSection = styled.div`
  h3 {
    font-size: ${theme.typography.fontSize.lg};
    margin-bottom: ${theme.spacing.lg};
    color: ${theme.colors.secondary.light};
  }
  
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  
  li {
    margin-bottom: ${theme.spacing.md};
  }
  
  a {
    color: ${theme.colors.text.light};
    opacity: 0.8;
    transition: ${theme.transitions.default};
    
    &:hover {
      opacity: 1;
      color: ${theme.colors.secondary.light};
      text-decoration: underline;
    }

    a:focus-visible { opacity: 1; }
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.lg};
  flex-wrap: wrap;

  a {
    min-width: 44px;
    min-height: 44px;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background-color: ${theme.colors.background.light};
    display: flex;
    align-items: center;
    justify-content: center;
    transition: ${theme.transitions.default};
    font-size: 0.7rem;
    text-decoration: none;
    color: ${theme.colors.text.primary};

    &:hover {
      background-color: ${theme.colors.primary.main};
      transform: translateY(-3px);
      color: white;
    }
  }
`;

const Copyright = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.lg};
  margin-top: ${theme.spacing['3xl']};
  padding: ${theme.spacing.xl} ${theme.spacing['2xl']};
  border-top: 1px solid ${theme.colors.background.light};
  color: ${theme.colors.text.light};
  opacity: 0.8;
  flex-wrap: wrap;
`;

const CopyrightText = styled.span`
  text-align: center;
`;

const LanguageWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  color: ${theme.colors.text.light};
  font-size: ${theme.typography.fontSize.sm};
  
  span {
    opacity: 0.7;
  }
`;

interface FooterProps {
  aboutText?: string;
  aboutTextKey?: string;
}

export default function Footer({ aboutTextKey = 'footer.aboutText' }: FooterProps) {
  const { t, locale } = useTranslation();

  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <h3>{t('footer.about')}</h3>
          <p>{t(aboutTextKey)}</p>
        </FooterSection>

        <FooterSection>
          <h3>{t('footer.photography')}</h3>
          <ul>
            <li><Link href="/photography/wedding-couples">{t('nav.wedding')}</Link></li>
            <li><Link href="/photography/pets">{t('nav.pets')}</Link></li>
            <li><Link href="/photography/headshots">{t('nav.headshots')}</Link></li>
            <li><Link href="/photography/family-maternity">{t('nav.family')}</Link></li>
            <li><Link href="/photography/events/">{eventPhotography.directory[locale].title}</Link></li>
            <li><Link href="/my-art/wildlife-photography">{t('nav.wildlifePhotography')}</Link></li>
          </ul>
        </FooterSection>

        <FooterSection>
          <h3>{t('footer.creativeServices')}</h3>
          <ul>
            <li><Link href="/art-experiences/">{t('home.artExperiences.title')}</Link></li>
            <li><Link href="/creative-services/">{designCopy[locale].title}</Link></li>
            {designServices.map(service => (
              <li key={service.id}><Link href={service.href}>{service.title[locale]}</Link></li>
            ))}
          </ul>
        </FooterSection>

        <FooterSection>
          <h3>{t('footer.myArt')}</h3>
          <ul>
            <li><Link href="/art/">{t('nav.art')}</Link></li>
            <li><Link href="/art/collections/">{t('nav.collections')}</Link></li>
            <li><Link href="/art/about/">{t('nav.about')}</Link></li>
          </ul>
        </FooterSection>

        <FooterSection>
          <h3>{t('footer.contact')}</h3>
          <ul>
            <li>{t('footer.email')}: <a href="mailto:bycamilalonart@gmail.com">bycamilalonart@gmail.com</a></li>
            <li>{t('footer.phone')}: <a href="tel:+16723389307">+1 (672) 338 - 9307</a></li>
            <li>{t('footer.location')}: {t('sharedContent.navigation.location')}</li>
          </ul>
          <SocialLinks>
            <a href="https://instagram.com/camilalonart" target="_blank" rel="noopener noreferrer" aria-label="Instagram @camilalonart">📷</a>
            <a href="https://instagram.com/camilonart" target="_blank" rel="noopener noreferrer" aria-label="Instagram @camilonart">📸</a>
            <a href="https://www.behance.net/camilalonart" target="_blank" rel="noopener noreferrer" aria-label={t('sharedContent.navigation.behance')}>🎨</a>
          </SocialLinks>
        </FooterSection>
      </FooterContent>

      <Copyright>
        <CopyrightText>{t('footer.copyright')}</CopyrightText>
        <LanguageWrapper>
          <span>|</span>
          <LanguageSwitcher isDark />
        </LanguageWrapper>
      </Copyright>
    </FooterContainer>
  );
} 