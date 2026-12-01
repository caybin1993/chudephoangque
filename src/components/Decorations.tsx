import React from 'react';
import { DecorationTheme } from '../types';

export interface ThemeMeta {
  id: DecorationTheme;
  label: string;
  dotColor: string;
}

export const DECORATION_THEMES: ThemeMeta[] = [
  { id: 'none', label: 'Không', dotColor: '#cbd5e1' },
  { id: 'unicorn', label: 'Kỳ lân', dotColor: '#c084fc' },
  { id: 'dino', label: 'Khủng long', dotColor: '#4ade80' },
  { id: 'space', label: 'Vũ trụ', dotColor: '#60a5fa' },
  { id: 'ocean', label: 'Đại dương', dotColor: '#38bdf8' },
  { id: 'capybara', label: 'Capybara & bạn thú', dotColor: '#f59e0b' },
  { id: 'flowers', label: 'Hoa & bướm', dotColor: '#f472b6' },
];

/** Individual kawaii sticker renderer in a 0..24 x 0..24 coordinate box */
const StickerGlyph: React.FC<{ kind: string }> = ({ kind }) => {
  switch (kind) {
    /* HOA & BƯỚM */
    case 'butterfly':
      return (
        <g>
          <ellipse cx="7.5" cy="9.5" rx="5" ry="4" fill="#f9a8d4" stroke="#334155" strokeWidth="1" />
          <ellipse cx="16.5" cy="9.5" rx="5" ry="4" fill="#f9a8d4" stroke="#334155" strokeWidth="1" />
          <ellipse cx="8.5" cy="15.5" rx="3.8" ry="3.2" fill="#fdba74" stroke="#334155" strokeWidth="1" />
          <ellipse cx="15.5" cy="15.5" rx="3.8" ry="3.2" fill="#fdba74" stroke="#334155" strokeWidth="1" />
          <circle cx="7" cy="9.2" r="1.2" fill="#ffffff" />
          <circle cx="17" cy="9.2" r="1.2" fill="#ffffff" />
          <rect x="10.8" y="6.5" width="2.4" height="11" rx="1.2" fill="#475569" />
          <path d="M11 6.5 Q9 3.5 7.5 4M13 6.5 Q15 3.5 16.5 4" fill="none" stroke="#475569" strokeWidth="1" strokeLinecap="round" />
        </g>
      );
    case 'tulip':
      return (
        <g>
          <path d="M12 13v8" stroke="#15803d" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M12 19c-3 0-4.5-2-4.5-4 2 0 3.8 1.2 4.5 4z" fill="#4ade80" stroke="#15803d" strokeWidth="0.9" />
          <path d="M7.5 6.5c0 4.5 2 7 4.5 7s4.5-2.5 4.5-7l-2.3 2.5L12 5.5 9.8 9 7.5 6.5z" fill="#fb7185" stroke="#334155" strokeWidth="1" strokeLinejoin="round" />
        </g>
      );
    case 'daisy':
      return (
        <g>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="12"
              cy="6.5"
              rx="2.3"
              ry="3.6"
              fill="#ffffff"
              stroke="#475569"
              strokeWidth="0.9"
              transform={`rotate(${deg} 12 12)`}
            />
          ))}
          <circle cx="12" cy="12" r="3.4" fill="#fde047" stroke="#ca8a04" strokeWidth="0.9" />
        </g>
      );
    case 'rose':
      return (
        <g>
          <circle cx="12" cy="12" r="7.5" fill="#f9a8d4" stroke="#be185d" strokeWidth="1" />
          <path
            d="M12 12c0-1.5 1.8-2 2.6-1 1.2 1.4.4 3.8-1.6 4.2-2.6.5-4.8-1.5-4.6-4.2.2-3.2 3.2-5 6.2-4.2"
            fill="none"
            stroke="#9d174d"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
      );
    case 'bee':
      return (
        <g>
          <ellipse cx="9.5" cy="7.5" rx="3.2" ry="2.2" fill="#e0f2fe" stroke="#475569" strokeWidth="0.9" />
          <ellipse cx="14.5" cy="7.5" rx="3.2" ry="2.2" fill="#e0f2fe" stroke="#475569" strokeWidth="0.9" />
          <ellipse cx="12" cy="14" rx="6.5" ry="4.8" fill="#fde047" stroke="#334155" strokeWidth="1" />
          <path d="M9.5 9.5v9M13.5 9.3v9.4" stroke="#334155" strokeWidth="1.6" />
          <circle cx="7.5" cy="13.2" r="0.9" fill="#1e293b" />
        </g>
      );
    case 'leaf':
      return (
        <g>
          <path d="M12 4c5 3.5 6 10 0 15.5C6 14 7 7.5 12 4z" fill="#86efac" stroke="#15803d" strokeWidth="1.1" />
          <path d="M12 6v14" stroke="#15803d" strokeWidth="1" strokeLinecap="round" />
        </g>
      );

    /* KỲ LÂN */
    case 'unicorn':
      return (
        <g>
          <path d="M11 2l2.5 5.5h-5L11 2z" fill="#fde047" stroke="#b45309" strokeWidth="0.9" />
          <path d="M6 10c-2 1-2.5 4-1 6 1.2 1.5 3 1.5 4 0" fill="#c084fc" stroke="#6b21a8" strokeWidth="0.8" />
          <path d="M6.5 13.5c-1.8 1.2-1.8 3.8.5 4.8" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="0.8" />
          <ellipse cx="13" cy="13" rx="6.2" ry="5.8" fill="#ffffff" stroke="#334155" strokeWidth="1.1" />
          <ellipse cx="13" cy="16.2" rx="4.2" ry="2.6" fill="#fce7f3" stroke="#db2777" strokeWidth="0.8" />
          <circle cx="10.8" cy="12.2" r="1" fill="#1e293b" />
          <circle cx="15.2" cy="12.2" r="1" fill="#1e293b" />
        </g>
      );
    case 'rainbow':
      return (
        <g>
          <path d="M4 17a8 8 0 0 1 16 0" fill="none" stroke="#f87171" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M6.5 17a5.5 5.5 0 0 1 11 0" fill="none" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M9 17a3 3 0 0 1 6 0" fill="none" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    case 'heart':
      return (
        <path
          d="M12 20s-7-4.5-7-9.5A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7 3.3c0 5-7 9.5-7 9.5z"
          fill="#f472b6"
          stroke="#be185d"
          strokeWidth="1"
        />
      );
    case 'star':
      return (
        <path
          d="M12 3l2.6 5.4 6 .8-4.4 4.2 1.1 6L12 16.5 6.7 19.4l1.1-6L3.4 9.2l6-.8L12 3z"
          fill="#fde047"
          stroke="#ca8a04"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      );

    /* KHỦNG LONG */
    case 'dino':
      return (
        <g>
          <path d="M8 7l1.5-2.5L11 7M11 6.5L12.5 4l1.5 2.5" fill="#fb923c" stroke="#9a3412" strokeWidth="0.7" />
          <path
            d="M4 17c1.5 0 2.5-1 3-2.5 1-3.5 3.5-6.5 7.5-6.5 3.2 0 5.5 1.8 5.5 4.2 0 2-1.8 3.3-4.2 3.3h-1.8V19h-2.5v-2.2H9.5V19H7v-2H4z"
            fill="#86efac"
            stroke="#166534"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <circle cx="16.2" cy="11.2" r="0.9" fill="#14532d" />
          <path d="M16 13.5c1 .5 2 .2 2.5-.3" fill="none" stroke="#166534" strokeWidth="0.9" strokeLinecap="round" />
        </g>
      );
    case 'egg':
      return (
        <g>
          <ellipse cx="12" cy="13" rx="6" ry="7.5" fill="#fef3c7" stroke="#92400e" strokeWidth="1" />
          <path d="M6.5 12l2.5 2 3-2.5 3 2.5 2.5-2" fill="none" stroke="#d97706" strokeWidth="1" strokeLinejoin="round" />
        </g>
      );
    case 'paw':
      return (
        <g fill="#4ade80" stroke="#166534" strokeWidth="0.9">
          <ellipse cx="12" cy="15.5" rx="4.5" ry="3.5" />
          <circle cx="7.5" cy="10" r="1.7" />
          <circle cx="12" cy="8.5" r="1.8" />
          <circle cx="16.5" cy="10" r="1.7" />
        </g>
      );

    /* VŨ TRỤ */
    case 'rocket':
      return (
        <g>
          <path
            d="M12 3c3.5 2.5 5 6.5 5 11l-5 2.5L7 14c0-4.5 1.5-8.5 5-11z"
            fill="#ffffff"
            stroke="#334155"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path d="M10 5c.6-.8 1.3-1.4 2-2 .7.6 1.4 1.2 2 2h-4z" fill="#ef4444" />
          <circle cx="12" cy="10.2" r="2.2" fill="#38bdf8" stroke="#1d4ed8" strokeWidth="0.9" />
          <path d="M7 13.5L4.5 17h3M17 13.5l2.5 3.5h-3" fill="#f87171" stroke="#b91c1c" strokeWidth="0.9" />
          <path d="M10.2 16.5L12 20.5l1.8-4" fill="#fbbf24" stroke="#d97706" strokeWidth="0.9" />
        </g>
      );
    case 'planet':
      return (
        <g>
          <circle cx="12" cy="12" r="5.2" fill="#a78bfa" stroke="#4c1d95" strokeWidth="1" />
          <ellipse cx="12" cy="12" rx="9.5" ry="2.6" fill="none" stroke="#fbbf24" strokeWidth="1.5" transform="rotate(-22 12 12)" />
        </g>
      );
    case 'moon':
      return (
        <path
          d="M15.5 5.2A7.2 7.2 0 1 0 18.8 16a5.8 5.8 0 0 1-7.8-7.8 5.8 5.8 0 0 1 4.5-3z"
          fill="#fde047"
          stroke="#b45309"
          strokeWidth="1"
        />
      );

    /* ĐẠI DƯƠNG */
    case 'fish':
      return (
        <g>
          <path d="M16.5 12l4-3.8v7.6l-4-3.8z" fill="#fb923c" stroke="#9a3412" strokeWidth="1" strokeLinejoin="round" />
          <ellipse cx="11.2" cy="12" rx="6.5" ry="4.5" fill="#fb923c" stroke="#9a3412" strokeWidth="1.1" />
          <path d="M11 7.6v8.8M14 8.2v7.6" stroke="#ffffff" strokeWidth="1.6" />
          <circle cx="7.8" cy="11.3" r="1" fill="#1e293b" />
        </g>
      );
    case 'starfish':
      return (
        <path
          d="M12 3.5l2.3 5 5.4.6-4 3.7 1 5.4L12 15.6l-4.7 2.6 1-5.4-4-3.7 5.4-.6L12 3.5z"
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      );
    case 'shell':
      return (
        <g>
          <path d="M4.5 16c0-6 3.5-10 7.5-10s7.5 4 7.5 10l-3 2.5H7.5L4.5 16z" fill="#bae6fd" stroke="#0369a1" strokeWidth="1" />
          <path d="M12 6v12.5M8.5 7.5L10 18.5M15.5 7.5L14 18.5" stroke="#0284c7" strokeWidth="0.8" />
        </g>
      );
    case 'whale':
      return (
        <g>
          <path d="M4 14c0-4.2 3.5-7 8-7 4 0 6.5 2.4 7 6l2.2-1.8.8 3.2-3 .8c-1.5 2.5-4.5 3.5-8 3.5-4.2 0-7-1.8-7-4.7z" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="1" />
          <circle cx="8" cy="12.5" r="0.9" fill="#0f172a" />
        </g>
      );

    /* CAPYBARA & BẠN THÚ */
    case 'capybara':
      return (
        <g>
          <circle cx="15" cy="5.5" r="2.2" fill="#fb923c" stroke="#c2410c" strokeWidth="0.8" />
          <path d="M15 3.3c.6-.8 1.5-.8 1.8-.3" stroke="#16a34a" strokeWidth="1" strokeLinecap="round" />
          <path
            d="M5 14c0-3.5 2.5-5.5 6-5.5h5.5c2.2 0 3.5 1.5 3.5 3.8 0 2.2-1.3 3.7-3.5 3.7h-1v3h-2.4v-2.2H9.4V19H7v-2.2C5.7 16.2 5 15.2 5 14z"
            fill="#b4845c"
            stroke="#5c3d24"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <circle cx="16.2" cy="11.2" r="0.9" fill="#1e293b" />
          <ellipse cx="18.8" cy="12.6" rx="1" ry="0.7" fill="#451a03" />
        </g>
      );
    case 'bear':
      return (
        <g>
          <circle cx="7" cy="7.5" r="2.5" fill="#d97706" stroke="#78350f" strokeWidth="0.9" />
          <circle cx="17" cy="7.5" r="2.5" fill="#d97706" stroke="#78350f" strokeWidth="0.9" />
          <circle cx="12" cy="13" r="6.2" fill="#f59e0b" stroke="#78350f" strokeWidth="1" />
          <ellipse cx="12" cy="14.8" rx="2.8" ry="2" fill="#fef3c7" />
          <circle cx="10" cy="11.8" r="0.9" fill="#1e293b" />
          <circle cx="14" cy="11.8" r="0.9" fill="#1e293b" />
          <circle cx="12" cy="14" r="0.9" fill="#451a03" />
        </g>
      );
    case 'orange':
      return (
        <g>
          <circle cx="12" cy="13.5" r="6" fill="#fb923c" stroke="#c2410c" strokeWidth="1" />
          <path d="M12 7.5c1-2 3-2.5 4-1.5-1 1.5-2.5 2-4 1.5z" fill="#4ade80" stroke="#15803d" strokeWidth="0.8" />
        </g>
      );

    default:
      return null;
  }
};

/** Preview icon for the 3-column theme selector card in the sidebar */
export const ThemeCardIcon: React.FC<{ theme: DecorationTheme }> = ({ theme }) => {
  if (theme === 'none') {
    return (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 7l10 10M17 7L7 17" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  const primaryGlyph: Record<Exclude<DecorationTheme, 'none'>, string> = {
    unicorn: 'unicorn',
    dino: 'dino',
    space: 'rocket',
    ocean: 'fish',
    capybara: 'capybara',
    flowers: 'butterfly',
  };
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <StickerGlyph kind={primaryGlyph[theme]} />
    </svg>
  );
};

const THEME_STICKER_SETS: Record<Exclude<DecorationTheme, 'none'>, string[]> = {
  unicorn: ['unicorn', 'rainbow', 'star', 'heart', 'unicorn', 'star'],
  dino: ['dino', 'egg', 'leaf', 'paw', 'dino', 'star'],
  space: ['rocket', 'planet', 'star', 'moon', 'rocket', 'planet'],
  ocean: ['fish', 'starfish', 'shell', 'whale', 'fish', 'starfish'],
  capybara: ['capybara', 'orange', 'bear', 'paw', 'capybara', 'leaf'],
  flowers: ['rose', 'tulip', 'butterfly', 'bee', 'leaf', 'daisy'],
};

/** Full-page kawaii dotted border + side & corner stickers (inspired by hoclieu.app) */
export const PageBorderDecoration: React.FC<{
  theme: DecorationTheme;
  width: number;
  height: number;
}> = ({ theme, width, height }) => {
  if (theme === 'none') return null;

  const meta = DECORATION_THEMES.find((t) => t.id === theme);
  const dotColor = meta?.dotColor || '#f472b6';
  const stickers = THEME_STICKER_SETS[theme];

  const pad = 3.0;
  const stickerSize = 5.4;
  const scale = stickerSize / 24;

  // Vertical sticker positions along left & right edges
  const sideCount = Math.max(6, Math.floor((height - 28) / 26));
  const sideStep = (height - 26) / Math.max(1, sideCount - 1);

  return (
    <g aria-hidden="true">
      {/* Dotted outer frame */}
      <rect
        x={pad}
        y={pad}
        width={width - pad * 2}
        height={height - pad * 2}
        rx={3}
        fill="none"
        stroke={dotColor}
        strokeWidth={0.7}
        strokeDasharray="0.2 2.4"
        strokeLinecap="round"
        strokeOpacity={0.85}
      />

      {/* Left & Right edge alternating stickers */}
      {Array.from({ length: sideCount }).map((_, i) => {
        const cy = 13 + i * sideStep;
        const leftKind = stickers[i % stickers.length];
        const rightKind = stickers[(i + 2) % stickers.length];
        return (
          <g key={`side-${i}`}>
            <g transform={`translate(${pad + 1.1}, ${cy - stickerSize / 2}) scale(${scale})`}>
              <StickerGlyph kind={leftKind} />
            </g>
            <g
              transform={`translate(${width - pad - stickerSize - 1.1}, ${
                cy - stickerSize / 2
              }) scale(${scale})`}
            >
              <StickerGlyph kind={rightKind} />
            </g>
          </g>
        );
      })}

      {/* Top accent stickers near left & right corners */}
      <g transform={`translate(${width * 0.24}, ${pad + 0.6}) scale(${scale * 0.9})`}>
        <StickerGlyph kind={stickers[1]} />
      </g>
      <g transform={`translate(${width * 0.72}, ${pad + 0.6}) scale(${scale * 0.9})`}>
        <StickerGlyph kind={stickers[3]} />
      </g>
    </g>
  );
};
