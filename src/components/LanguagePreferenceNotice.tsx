'use client';

import styled from 'styled-components';
import { useTranslation } from '@/i18n/TranslationContext';
import type { Locale } from '@/i18n/routing';

const Notice = styled.aside`
  position: fixed;
  bottom: max(1rem, env(safe-area-inset-bottom));
  left: max(1rem, env(safe-area-inset-left));
  z-index: 110;
  width: 320px;
  max-width: calc(100% - 2rem);
  padding: 1.25rem;
  border: 1px solid #d7d4cc;
  border-radius: 16px;
  background: #fffefa;
  color: #252625;
  font: 400 0.8rem/1.6 var(--font-montserrat), sans-serif;
  letter-spacing: 0;
  box-shadow: 0 8px 28px #0002;
  h2 {
    margin: 0 2rem 0.4rem 0;
    font: 600 0.95rem/1.4 var(--font-montserrat), sans-serif;
    text-transform: none;
    letter-spacing: 0;
  }
  p { color: #595b57; margin: 0 0 0.8rem; }
  > div { display: flex; gap: 0.5rem; }
  button {
    min-height: 44px;
    color: inherit;
    padding: 0.5rem 0.75rem;
    border: 1px solid #a4a89f;
    border-radius: 8px;
    font-weight: 500;
    letter-spacing: 0;
  }
  > div button { flex: 1; }
  button[aria-pressed="true"] { background: #252625; color: #fffefa; border-color: #252625; }
  button:hover { background: #e8ecdf; color: #252625; }
  button:focus-visible { outline: 3px solid #375844; outline-offset: 3px; box-shadow: none; }
  > button {
    position: absolute;
    right: 0.35rem;
    top: 0.35rem;
    width: 44px;
    border: 0;
    font-size: 1.4rem;
    font-weight: 400;
  }
`;

export default function LanguagePreferenceNotice() {
  const { locale, suggestedLocale, setLocale } = useTranslation();
  if (!suggestedLocale) return null;
  const choose = (language: Locale) => {
    setLocale(language);
    document.getElementById('main-content')?.focus({ preventScroll: true });
  };
  const closeLabel = locale === 'es' ? 'Cerrar y continuar en español' : 'Close and continue in English';

  return (
    <Notice role="dialog" aria-modal="false" aria-labelledby="language-welcome-title"
      aria-describedby="language-welcome-description"
      onKeyDown={event => {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          choose(locale);
        }
      }}>
      <button type="button" aria-label={closeLabel} onClick={() => choose(locale)}>&times;</button>
      <h2 id="language-welcome-title">
        <span lang="en">Your language?</span><br /><span lang="es">¿Tu idioma?</span>
      </h2>
      <p id="language-welcome-description">
        {locale === 'es' ? 'Recordaré tu elección. Puedes cambiarla en el menú.' : 'I’ll remember your choice. You can change it in the menu.'}
      </p>
      <div>
        <button type="button" lang="en" aria-pressed={locale === 'en'} onClick={() => choose('en')}>English</button>
        <button type="button" lang="es" aria-pressed={locale === 'es'} onClick={() => choose('es')}>Español</button>
      </div>
    </Notice>
  );
}
