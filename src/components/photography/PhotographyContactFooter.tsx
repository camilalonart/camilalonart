'use client';

import styled from 'styled-components';
import { photographyDirectoryCopy } from '@/data/photographyDirectory';
import { useTranslation } from '@/i18n/TranslationContext';
import { SITE_CONFIG } from '@/lib/seo';

const ContactFooter = styled.footer`
  padding-block: 1.5rem 2rem;
  border-top: 1px solid #d8cfc2;

  ul {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.25rem 1.5rem;
    list-style: none;
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: #504b42;
    font-size: 0.72rem;
    overflow-wrap: anywhere;
    text-underline-offset: 5px;
  }

  a:hover { color: #292820; text-decoration: underline; }

  @media (max-width: 600px) {
    ul { flex-direction: column; align-items: flex-start; }
  }
`;

export default function PhotographyContactFooter({ className }: { className?: string }) {
  const { locale } = useTranslation();
  const copy = photographyDirectoryCopy[locale];

  return (
    <ContactFooter className={className} aria-label={copy.contactNav}>
      <ul>
        <li><a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a></li>
        <li><a href={SITE_CONFIG.social.instagram} target="_blank" rel="noopener noreferrer"
          aria-label={`Instagram @camilalonart (${copy.email.newTab})`}>Instagram / @camilalonart</a></li>
        <li><a href="https://instagram.com/camilonart" target="_blank" rel="noopener noreferrer"
          aria-label={`Instagram @camilonart (${copy.email.newTab})`}>Instagram / @camilonart</a></li>
        <li><a href={SITE_CONFIG.social.linkedin} target="_blank" rel="noopener noreferrer"
          aria-label={`LinkedIn (${copy.email.newTab})`}>LinkedIn</a></li>
        <li><a href={`tel:${SITE_CONFIG.contact.phone}`}>{SITE_CONFIG.contact.phone}</a></li>
      </ul>
    </ContactFooter>
  );
}
