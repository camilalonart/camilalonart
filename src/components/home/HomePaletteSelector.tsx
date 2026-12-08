'use client';

import { useEffect, useId, useState } from 'react';
import styled from 'styled-components';
import { useTranslation } from '@/i18n/TranslationContext';
import { homeAppearance, homePalettes, isHomePaletteId, type HomePaletteId } from '@/data/homePalettes';

const STORAGE_KEY = 'camilalonart.home-palette';

export function useHomePalette() {
  const [palette, setPalette] = useState<HomePaletteId>(homeAppearance.defaultPalette);

  useEffect(() => {
    if (!homeAppearance.showPaletteSelector) return;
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

  return {
    palette: homeAppearance.showPaletteSelector ? palette : homeAppearance.defaultPalette,
    choosePalette,
  };
}

const Control = styled.section`
  padding-block: 1.25rem;
  border-bottom: 1px solid var(--line);
  fieldset { min-width: 0; margin: 0; padding: 0; border: 0; }
  legend { padding: 0; color: var(--ink); font-size: 0.95rem; font-weight: 600; }
  > p { margin-top: 0.75rem; color: var(--muted); font-size: 0.75rem; line-height: 1.5; }
  .source-link { display: inline-block; min-height: 44px; padding-block: 0.65rem; font-size: 0.75rem; text-decoration: underline; text-underline-offset: 4px; }
`;

const Options = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.75rem;
  margin-top: 0.75rem;
  @media (max-width: 1000px) { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  @media (max-width: 650px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`;

const Choice = styled.label<{ $selected: boolean }>`
  position: relative;
  min-width: 0;
  min-height: 84px;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 0.7rem;
  border: 2px solid ${({ $selected }) => $selected ? 'var(--accent)' : 'var(--field-border)'};
  border-radius: 10px;
  background: ${({ $selected }) => $selected ? 'var(--surface)' : 'var(--background)'};
  color: var(--ink);
  cursor: pointer;
  &:hover { background: var(--surface); }
  &:focus-within { outline: 3px solid var(--accent); outline-offset: 3px; }
  input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    overflow: hidden;
  }
  .swatches { display: flex; height: 26px; overflow: hidden; border-radius: 4px; }
  .swatches span { flex: 1; }
  .name { display: flex; justify-content: space-between; align-items: baseline; gap: 0.3rem; font-size: 0.75rem; line-height: 1.4; font-weight: 500; }
  .background { display: flex; align-items: center; gap: 0.4rem; color: var(--muted); font-size: 0.7rem; line-height: 1.4; }
  .background i { flex-shrink: 0; width: 14px; height: 14px; border: 1px solid var(--field-border); border-radius: 50%; }
  .check { flex-shrink: 0; color: var(--accent); visibility: ${({ $selected }) => $selected ? 'visible' : 'hidden'}; }
`;

export default function HomePaletteSelector({ palette, onChange }: {
  palette: HomePaletteId;
  onChange: (id: HomePaletteId) => void;
}) {
  const { locale } = useTranslation();
  const groupName = useId();
  const selected = homePalettes.find(item => item.id === palette)!;
  const text = locale === 'es'
    ? { label: 'Elige una paleta para probar', hint: 'Prueba fondos, paneles y acentos diferentes. Solo cambia el inicio; las fotos siguen en blanco y negro. Se guarda en este navegador.', source: 'Ver combinación original en Coolors', newTab: 'abre en otra pestaña' }
    : { label: 'Choose a palette to try', hint: 'Try different backgrounds, panels and accents. Only the homepage changes; photos stay black and white. Saved in this browser.', source: 'See the original combination on Coolors', newTab: 'opens in a new tab' };

  return (
    <Control id="home-palettes" data-home-palette-selector aria-labelledby="home-palette-heading">
      <fieldset aria-describedby="home-palette-hint">
        <legend id="home-palette-heading">{text.label}</legend>
        <Options>
          {homePalettes.map(item => (
            <Choice key={item.id} $selected={palette === item.id} data-palette-choice={item.id}>
              <input type="radio" name={groupName} value={item.id} checked={palette === item.id}
                onChange={() => onChange(item.id)} />
              <span className="swatches" aria-hidden="true">
                {item.swatches
                  .map((color, index) => <span key={index} style={{ backgroundColor: color }} />)}
              </span>
              <span className="name">{item.name[locale]}<span className="check" aria-hidden="true">✓</span></span>
              <span className="background"><i aria-hidden="true" style={{ backgroundColor: item.colors.background }} />{item.backgroundName[locale]}</span>
            </Choice>
          ))}
        </Options>
      </fieldset>
      <p id="home-palette-hint">{text.hint}</p>
      {selected.sourceUrl && <a className="source-link" href={selected.sourceUrl} target="_blank" rel="noopener noreferrer"
        aria-label={`${text.source} (${text.newTab})`}>{text.source} ↗</a>}
    </Control>
  );
}
