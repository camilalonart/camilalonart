import { css } from 'styled-components';

const petControl = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  min-height: 48px;
  max-width: 100%;
  padding: 0.875rem 1.4rem;
  border: 1px solid transparent;
  border-radius: 8px;
  font: 500 0.875rem/1.5 var(--font-poppins), sans-serif;
  letter-spacing: 0;
  text-transform: none;
  text-decoration: none;
  text-align: center;
  white-space: normal;
  overflow-wrap: anywhere;
  cursor: pointer;
  box-shadow: none;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;

  &:focus-visible {
    outline: 3px solid #713823;
    outline-offset: 3px;
    box-shadow: 0 0 0 6px #f5ece2;
  }

  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
`;

export const petPrimaryControl = css`
  ${petControl}
  background: #91472e;
  color: #ffffff;

  &:hover:not(:disabled) {
    background: #713823;
    color: #ffffff;
  }
`;

export const petSecondaryControl = css`
  ${petControl}
  background: #f5ece2;
  border-color: #91472e;
  color: #713823;

  &:hover:not(:disabled) {
    background: #ead6c7;
    color: #713823;
  }
`;
