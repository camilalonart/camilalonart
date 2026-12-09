'use client';

import styled from 'styled-components';
import { designCopy, type DesignServiceId } from '@/data/designServices';
import { useTranslation } from '@/i18n/TranslationContext';

const Canvas = styled.div<{ $kind: DesignServiceId }>`
  position: relative;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  aspect-ratio: 4 / 3;
  min-height: 240px;
  overflow: hidden;
  background: ${({ $kind }) => $kind === 'branding' ? '#d9e3cb' : $kind === 'content' ? '#e4b9a9' : '#cbdafa'};
  color: #171717;
  padding: clamp(1.5rem, 4vw, 3rem);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  .type { font: 400 clamp(4rem, 9vw, 8rem)/1 var(--font-cormorant), serif; letter-spacing: -0.06em; }
  .caption { font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.12em; }
  .swatches { display: flex; gap: 0.5rem; }
  .swatches i { width: 22px; height: 22px; border-radius: 50%; background: #171717; }
  .swatches i:nth-child(2) { background: #f4f4f0; }
  .swatches i:nth-child(3) { background: #788b69; }
  .frame { border: 1px solid #171717; padding: 1rem; flex: 1; min-height: 0; display: flex; flex-direction: column; justify-content: space-between; }
  .frame strong { max-width: 11ch; font: 500 clamp(1.6rem, 3vw, 2.6rem)/1.05 var(--font-cormorant), serif; }
  .frame span:last-child { align-self: flex-end; font-size: 1.5rem; line-height: 1; }
  .interface { display: block; width: 100%; flex: 1; min-height: 0; margin-top: 1rem; }
`;

/** Original, decorative category studies — not representations of client work. */
export default function DesignVisual({ id }: { id: DesignServiceId }) {
  const { locale } = useTranslation();
  const copy = designCopy[locale];

  return (
    <Canvas $kind={id} aria-hidden="true" data-design-visual={id} data-design-style="editorial">
      {id === 'branding' ? (
        <>
          <span className="caption">{copy.brandingVisual}</span>
          <span className="type">Aa.</span>
          <div className="swatches"><i /><i /><i /></div>
        </>
      ) : id === 'content' ? (
        <div className="frame">
          <span className="caption">{copy.visualNote}</span>
          <strong>{copy.contentVisual}</strong>
          <span>+</span>
        </div>
      ) : (
        <>
          <span className="caption">UX / UI</span>
          <svg className="interface" data-design-motif="alfred-inspired" viewBox="0 0 240 150" fill="none" stroke="currentColor" strokeWidth="1.2" focusable="false">
            <rect x="2" y="19" width="182" height="113" />
            <path d="M2 39H184" />
            <circle cx="14" cy="29" r="2" />
            <circle cx="23" cy="29" r="2" />
            <circle cx="32" cy="29" r="2" />
            <path d="M17 56H93M17 64H64" />
            <rect x="17" y="77" width="137" height="39" fill="#f4f4f0" fillOpacity=".45" stroke="none" />
            <path d="M27 104H55C66 104 66 88 78 88H117" strokeDasharray="3 4" />
            <circle cx="27" cy="104" r="3" fill="#171717" />
            <circle cx="120" cy="88" r="5" fill="#cbdafa" />
            <path d="M107 132V143M78 143H136" />
            <rect x="163" y="2" width="73" height="146" rx="8" fill="#f4f4f0" />
            <path d="M189 11H210M188 139H211" strokeLinecap="round" />
            <rect x="172" y="25" width="55" height="58" fill="#cbdafa" stroke="none" />
            <path d="M181 59L186 46H213L218 59V69H181ZM181 59H218M189 46L187 59M210 46L213 59" strokeLinejoin="round" />
            <circle cx="187" cy="64" r="1.5" fill="#171717" />
            <circle cx="212" cy="64" r="1.5" fill="#171717" />
            <path d="M184 69V73M215 69V73M174 96H222M174 103H204" strokeLinecap="round" />
            <rect x="174" y="115" width="51" height="12" rx="2" fill="#171717" stroke="none" />
            <path d="M191 121H208M205 118L208 121L205 124" stroke="#f4f4f0" />
          </svg>
        </>
      )}
    </Canvas>
  );
}
