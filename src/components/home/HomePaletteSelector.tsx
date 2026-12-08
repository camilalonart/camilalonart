'use client';

import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { useTranslation } from '@/i18n/TranslationContext';
import { homeAppearance, homePalettes, isHomePaletteId, type HomePaletteId } from '@/data/homePalettes';

const STORAGE_KEY = 'camilalonart.home-palette';

export function useHomePalette() {
  const [palette, setPalette] = useState<HomePaletteId>(homeAppearance.defaultPalette);

  useEffect(() => {
    // Read after hydration so the server and first client render always agree.
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isHomePaletteId(saved)) setPalette(saved);
    } catch (error) {
      if (!(error instanceof DOMException)) throw error;
      console.warn('Homepage palette storage is unavailable.', error.name);
    }

    const sync = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setPalette(isHomePaletteId(event.newValue) ? event.newValue : homeAppearance.defaultPalette);
      }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const choosePalette = (id: HomePaletteId) => {
    setPalette(id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch (error) {
      if (!(error instanceof DOMException)) throw error;
      console.warn('Homepage palette could not be saved.', error.name);
    }
  };

  return { palette, choosePalette };
}

const Control = styled.div<{ $noticeHeight: number }>`
  --language-notice-clearance: 0px;
  position: fixed;
  right: max(1rem, env(safe-area-inset-right));
  bottom: calc(max(1rem, env(safe-area-inset-bottom)) + var(--language-notice-clearance));
  z-index: 111;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.75rem;
  max-width: calc(100vw - 2rem);
  font-size: 0.8125rem;

  @media (max-width: 760px) {
    --language-notice-clearance: ${({ $noticeHeight }) => $noticeHeight ? `${$noticeHeight + 12}px` : '0px'};
  }

  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    min-height: 44px;
    flex-shrink: 0;
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--field-border);
    background: var(--background);
    color: var(--ink);
    font: inherit;
    cursor: pointer;
  }
  > button { box-shadow: 0 3px 16px #0002; }
  button:hover { background: var(--surface); }
  svg { width: 18px; height: 18px; color: var(--accent); }
`;

const Options = styled.div`
  order: -1;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.5rem 0.75rem;
  width: 320px;
  max-width: 100%;
  max-height: calc(100dvh - var(--language-notice-clearance) - max(1rem, env(safe-area-inset-bottom)) - 5rem);
  overflow-y: auto;
  padding: 1rem;
  background: var(--background);
  border: 1px solid var(--field-border);
  box-shadow: 0 3px 16px #0002;
  label { color: var(--muted); }
  select {
    min-height: 44px;
    max-width: 100%;
    padding: 0.5rem;
    border: 1px solid var(--field-border);
    background: var(--surface);
    color: var(--ink);
    font: 1rem var(--font-montserrat), sans-serif;
  }
`;

export default function HomePaletteSelector({ palette, onChange }: {
  palette: HomePaletteId;
  onChange: (id: HomePaletteId) => void;
}) {
  const { locale, suggestedLocale } = useTranslation();
  const [open, setOpen] = useState(false);
  const [noticeHeight, setNoticeHeight] = useState(260);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!suggestedLocale) return;
    const notice = document.getElementById('language-welcome-title')?.closest('[role="dialog"]');
    if (!notice) return;
    const measure = () => setNoticeHeight(notice.getBoundingClientRect().height);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(notice);
    return () => observer.disconnect();
  }, [suggestedLocale, locale]);
  const text = locale === 'es'
    ? { button: 'Paleta', label: 'Colores del inicio', close: 'Ocultar selector' }
    : { button: 'Palette', label: 'Homepage colors', close: 'Hide selector' };

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <Control $noticeHeight={suggestedLocale ? noticeHeight : 0} onKeyDown={event => {
      if (event.key === 'Escape' && open) { event.preventDefault(); close(); }
    }}>
      <button ref={buttonRef} type="button" aria-expanded={open} aria-controls="home-palette-options"
        onClick={() => setOpen(value => !value)}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="9" /><circle cx="8" cy="9" r="1" /><circle cx="14" cy="7" r="1" />
          <circle cx="17" cy="12" r="1" /><path d="M8 15c0 3 5 3 5 0" />
        </svg>
        {text.button}
      </button>
      <Options id="home-palette-options" hidden={!open} style={!open ? { display: 'none' } : undefined}>
        <label htmlFor="home-palette">{text.label}</label>
        <select id="home-palette" value={palette} onChange={event => {
          if (isHomePaletteId(event.target.value)) onChange(event.target.value);
        }}>
          {homePalettes.map(item => <option key={item.id} value={item.id}>{item.name[locale]}</option>)}
        </select>
        <button type="button" onClick={close}>{text.close}</button>
      </Options>
    </Control>
  );
}
