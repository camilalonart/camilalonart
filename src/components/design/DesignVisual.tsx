'use client';

import styled from 'styled-components';
import type { DesignServiceId } from '@/data/designServices';

const Canvas = styled.div<{ $kind: DesignServiceId }>`
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 24px;
  isolation: isolate;
  background: ${({ $kind }) => $kind === 'branding' ? '#e4dbff' : $kind === 'content' ? '#ffdbce' : '#d6edff'};
  svg { display: block; width: 100%; height: 100%; }
`;

/** Original, decorative category studies — not representations of client work. */
export default function DesignVisual({ id }: { id: DesignServiceId }) {
  return (
    <Canvas $kind={id} aria-hidden="true" data-design-visual={id}>
      <svg viewBox="0 0 480 360" fill="none" focusable="false">
        <circle cx="410" cy="45" r="145" fill="white" fillOpacity=".3" />
        <circle cx="42" cy="355" r="135" fill="white" fillOpacity=".25" />
        {id === 'branding' ? (
          <g>
            <rect x="95" y="70" width="265" height="235" rx="28" fill="#3f2368" transform="rotate(-8 95 70)" />
            <rect x="130" y="52" width="265" height="235" rx="28" fill="#faf6ed" transform="rotate(8 130 52)" />
            <path d="M200 213L247 99L294 213H264L247 165L229 213Z" fill="#7944cf" />
            <circle cx="305" cy="211" r="18" fill="#ed8065" />
            <rect x="163" y="260" width="47" height="12" rx="6" fill="#3f2368" />
            <rect x="221" y="260" width="47" height="12" rx="6" fill="#ad8fe4" />
            <rect x="279" y="260" width="47" height="12" rx="6" fill="#ed8065" />
          </g>
        ) : id === 'content' ? (
          <g>
            <rect x="80" y="78" width="218" height="235" rx="28" fill="#b83140" transform="rotate(-10 80 78)" />
            <rect x="165" y="42" width="228" height="270" rx="28" fill="#fff8ed" transform="rotate(8 165 42)" />
            <rect x="192" y="95" width="157" height="149" rx="18" fill="#ff937a" />
            <circle cx="270" cy="152" r="35" fill="#f7fba4" />
            <path d="M199 236L241 188L274 216L311 179L343 236Z" fill="#b83140" />
            <rect x="192" y="263" width="103" height="10" rx="5" fill="#b83140" />
            <circle cx="130" cy="132" r="29" fill="#e6f58a" />
          </g>
        ) : (
          <g>
            <rect x="83" y="76" width="302" height="219" rx="28" fill="#2350a0" transform="rotate(-7 83 76)" />
            <rect x="95" y="55" width="302" height="219" rx="28" fill="#f4faff" transform="rotate(5 95 55)" />
            <circle cx="125" cy="85" r="5" fill="#6d9cf1" />
            <circle cx="142" cy="86" r="5" fill="#99c1ff" />
            <rect x="120" y="116" width="89" height="130" rx="16" fill="#386ddb" />
            <rect x="225" y="121" width="135" height="54" rx="14" fill="#bfd7ff" />
            <rect x="225" y="190" width="58" height="55" rx="14" fill="#8fe1cf" />
            <rect x="299" y="190" width="61" height="55" rx="14" fill="#9faff7" />
            <path d="M322 236L337 283L349 268L370 265Z" fill="#17376e" stroke="#f4faff" strokeWidth="4" strokeLinejoin="round" />
          </g>
        )}
      </svg>
    </Canvas>
  );
}
