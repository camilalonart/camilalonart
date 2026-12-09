'use client';

import { forwardRef } from 'react';
import styled from 'styled-components';
import { useTranslation } from '@/i18n/TranslationContext';

const Button = styled.button<{ $breakpoint: number }>`
  display: none;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  padding: 10px;
  border: 1px solid currentColor;
  border-radius: 4px;
  background: transparent;
  color: inherit;
  cursor: pointer;

  @media (max-width: ${({ $breakpoint }) => $breakpoint}px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  &:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
  svg { width: 22px; height: 22px; }
`;

interface MobileMenuToggleProps {
  open: boolean;
  controls: string;
  breakpoint: number;
  onClick: () => void;
}

const MobileMenuToggle = forwardRef<HTMLButtonElement, MobileMenuToggleProps>(
  function MobileMenuToggle({ open, controls, breakpoint, onClick }, ref) {
    const { locale } = useTranslation();
    const label = locale === 'es'
      ? open ? 'Cerrar menú' : 'Abrir menú'
      : open ? 'Close menu' : 'Open menu';

    return (
      <Button ref={ref} type="button" $breakpoint={breakpoint} onClick={onClick}
        aria-expanded={open} aria-controls={controls} aria-label={label}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
          strokeLinecap="round" aria-hidden="true" focusable="false">
          <path d={open ? 'M5 5l14 14M5 19L19 5' : 'M3 6h18M3 12h18M3 18h18'} />
        </svg>
      </Button>
    );
  },
);

export default MobileMenuToggle;
