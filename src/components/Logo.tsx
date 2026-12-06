/**
 * Siket Solutions vector wordmark & interlocking rounded-chevron S mark.
 * Matches the brand mark geometry and adapts to light and dark surfaces.
 */
'use client';

import React, { useId } from 'react';
import { useTheme } from './ThemeProvider';

interface LogoProps {
  className?: string;
  style?: React.CSSProperties;
  /** If true, renders the full wordmark; if false, renders the S mark only */
  full?: boolean;
  /** Force a specific surface variant instead of reading ThemeProvider */
  variant?: 'auto' | 'light' | 'dark';
}

export default function Logo({
  className = '',
  style,
  full = true,
  variant = 'auto',
}: LogoProps) {
  const { theme } = useTheme();
  const uid = useId().replace(/:/g, '');
  const isDark = variant === 'dark' || (variant === 'auto' && theme === 'dark');
  const topGradId = `siket-top-${uid}`;
  const botGradId = `siket-bot-${uid}`;

  const wordmarkColor = isDark ? '#FFFFFF' : '#0F2D6B';
  const lineColor = isDark ? '#FBBF24' : '#D97706';

  return (
    <span className={`siket-logo-wrap ${className}`} style={style}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={full ? '0 0 280 48' : '0 0 56 48'}
        aria-label="Siket Solutions"
        role="img"
        style={{ height: '100%', width: 'auto', display: 'block' }}
        fill="none"
      >
        <defs>
          <linearGradient id={topGradId} x1="5" y1="4" x2="50" y2="25" gradientUnits="userSpaceOnUse">
            {isDark ? (
              <>
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="100%" stopColor="#FBBF24" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#0A1C38" />
                <stop offset="100%" stopColor="#0F2D6B" />
              </>
            )}
          </linearGradient>
          <linearGradient id={botGradId} x1="6" y1="23" x2="51" y2="44" gradientUnits="userSpaceOnUse">
            {isDark ? (
              <>
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#D97706" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#0F2D6B" />
                <stop offset="55%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#F59E0B" />
              </>
            )}
          </linearGradient>
        </defs>

        <g className="siket-logo-mark">
          <path
            d="M50 4H21.5C19.5 4 17.7 4.8 16.3 6.2L5.8 15.2C4.4 16.4 4.6 18.6 6.2 19.5L24.5 26.5L31.5 21L16.2 16.6L22.5 11.2H42.5L50 4Z"
            fill={`url(#${topGradId})`}
          />
          <path
            d="M6 44H34.5C36.5 44 38.3 43.2 39.7 41.8L50.2 32.8C51.6 31.6 51.4 29.4 49.8 28.5L31.5 21.5L24.5 27L39.8 31.4L33.5 36.8H13.5L6 44Z"
            fill={`url(#${botGradId})`}
          />
        </g>

        {full && (
          <>
            <text
              x="64"
              y="25"
              fontFamily="var(--font-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif"
              fontSize="24"
              fontWeight="900"
              letterSpacing="0.18em"
              fill={wordmarkColor}
            >
              SIKET
            </text>
            <line
              x1="64"
              y1="37"
              x2="96"
              y2="37"
              stroke={lineColor}
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <text
              x="106"
              y="40.5"
              fontFamily="var(--font-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.46em"
              fill={wordmarkColor}
            >
              SOLUTIONS
            </text>
          </>
        )}
      </svg>
    </span>
  );
}
