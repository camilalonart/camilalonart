'use client';

import { useState } from 'react';
import styled from 'styled-components';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { photographyDirectoryCopy } from '@/data/photographyDirectory';
import { useDialog } from '@/hooks/useDialog';
import { useTranslation } from '@/i18n/TranslationContext';
import { SITE_CONFIG } from '@/lib/seo';

const EmailButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  min-height: 48px;
  padding: 0.9rem 1.4rem;
  background: #292820;
  color: #fffdf8;
  font: 500 0.85rem/1.5 var(--font-montserrat), sans-serif;
  letter-spacing: 0;

  &:hover { background: #494638; }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: grid;
  place-items: center;
  padding: 1.25rem;
  background: rgba(41, 40, 32, 0.5);
`;

const Dialog = styled.div`
  width: 100%;
  max-width: 540px;
  max-height: calc(100dvh - 2.5rem);
  overflow-y: auto;
  background: #fbf8f2;
  color: #292820;
  padding: clamp(1.25rem, 5vw, 2.5rem);

  h2 { font: 500 clamp(2rem, 5vw, 2.8rem)/1.1 var(--font-cormorant), serif; }
  > p { margin: 1rem 0; color: #504b42; font-size: 0.85rem; }
  > a {
    display: inline-block;
    padding-block: 0.75rem;
    font-size: clamp(0.85rem, 3.5vw, 1rem);
    text-decoration: underline;
    text-underline-offset: 4px;
    overflow-wrap: anywhere;
    user-select: text;
  }
  a:hover { color: #625446; }
  [role='status'] { min-height: 1.8em; margin-bottom: 0; }
`;

const DialogControls = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;

  > button {
    min-height: 44px;
    padding: 0.5rem;
    color: #292820;
    font-size: 0.8rem;
    letter-spacing: 0;
    text-decoration: underline;
    text-underline-offset: 4px;
  }
`;

const EmailOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 1.25rem;

  a, button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    min-height: 48px;
    padding: 0.75rem 1rem;
    border: 1px solid #c7bdae;
    color: #292820;
    font: 500 0.8rem/1.5 var(--font-montserrat), sans-serif;
    letter-spacing: 0;
    text-align: left;
  }

  a:hover, button:hover { background: #eee7dc; color: #292820; }
`;

interface PhotographyEmailProps {
  label?: string;
  subject?: string;
  body?: string;
  className?: string;
}

export default function PhotographyEmail({ label, subject, body, className }: PhotographyEmailProps = {}) {
  const { locale } = useTranslation();
  const copy = photographyDirectoryCopy[locale];
  const [isOpen, setIsOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'copied' | 'copyFailed' | null>(null);
  const dialogRef = useDialog(isOpen, () => setIsOpen(false));
  const email = SITE_CONFIG.contact.email;
  const encodedSubject = encodeURIComponent(subject ?? copy.email.subject);
  const bodyQuery = body === undefined ? '' : `&body=${encodeURIComponent(body)}`;
  const mailto = `mailto:${email}?subject=${encodedSubject}${bodyQuery}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodedSubject}${bodyQuery}`;

  const copyEmail = () => {
    if (!navigator.clipboard?.writeText) {
      setCopyStatus('copyFailed');
      return;
    }
    navigator.clipboard.writeText(email).then(
      () => setCopyStatus('copied'),
      () => setCopyStatus('copyFailed'),
    );
  };

  return (
    <>
      <EmailButton className={className} type="button" aria-haspopup="dialog" onClick={() => {
        setCopyStatus(null);
        setIsOpen(true);
      }}>
        {label ?? copy.contactAction}<span aria-hidden="true">&rarr;</span>
      </EmailButton>
      {isOpen && (
        <Overlay onClick={event => {
          if (event.target === event.currentTarget) setIsOpen(false);
        }}>
          <Dialog data-photography-email-dialog ref={dialogRef} role="dialog" aria-modal="true" tabIndex={-1}
            aria-labelledby="photography-email-title" aria-describedby="photography-email-description">
            <DialogControls data-photography-email-controls>
              <button type="button" onClick={() => setIsOpen(false)}>{copy.email.close}</button>
              <LanguageSwitcher />
            </DialogControls>
            <h2 id="photography-email-title">{copy.email.title}</h2>
            <p id="photography-email-description">{copy.email.description}</p>
            <a href={mailto}>{email}</a>
            <EmailOptions data-photography-email-options>
              <a href={gmail} target="_blank" rel="noopener noreferrer"
                aria-label={`${copy.email.gmail} (${copy.email.newTab})`}>
                {copy.email.gmail}<span aria-hidden="true">&#8599;</span>
              </a>
              <a href={mailto}>{copy.email.app}<span aria-hidden="true">&rarr;</span></a>
              <button type="button" onClick={copyEmail}>{copy.email.copy}</button>
            </EmailOptions>
            <p role="status">{copyStatus ? copy.email[copyStatus] : ''}</p>
          </Dialog>
        </Overlay>
      )}
    </>
  );
}
