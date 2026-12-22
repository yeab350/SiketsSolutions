/**
 * Siket Solutions vector wordmark & Node path S mark (from Nodes.dc.html).
 * Adapts to light and dark surfaces automatically or via explicit variant.
 */
'use client';

import React from 'react';
import { useTheme } from './ThemeProvider';

interface LogoProps {
  className?: string;
  style?: React.CSSProperties;
  /** If true, renders the full wordmark; if false, renders the Node path S mark only */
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
  const isDark = variant === 'dark' || (variant === 'auto' && theme === 'dark');

  const primaryColor = isDark ? '#F6F4EE' : '#0E1A2B';
  const ringFill = isDark ? '#0E1A2B' : '#F6F4EE';
  const goldColor = '#F5A623';
  const wordmarkColor = isDark ? '#FFFFFF' : '#0E1A2B';
  const subtitleColor = isDark ? '#CBD5E1' : '#3C4A5E';

  return (
    <span className={`siket-logo-wrap ${className}`} style={style}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={full ? '0 0 255 56' : '0 0 100 100'}
        aria-label="Siket Solutions"
        role="img"
        style={{ height: '100%', width: 'auto', display: 'block' }}
        fill="none"
      >
        <title>Siket Solutions</title>
        <g className="siket-logo-mark">
          <g transform={full ? 'scale(0.56)' : undefined}>
            <path
              d="M72 24C30 12 24 46 50 50C76 54 70 88 28 76"
              fill="none"
              stroke={primaryColor}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="35.5" cy="31" r="6" fill={primaryColor} />
            <circle cx="50" cy="50" r="6" fill={primaryColor} />
            <circle cx="64.5" cy="69" r="6" fill={primaryColor} />
            <circle cx="28" cy="76" r="6" fill={ringFill} stroke={primaryColor} strokeWidth="4" />
            <circle cx="72" cy="24" r="10" fill={goldColor} />
          </g>
        </g>

        {full && (
          <>
            <text
              x="66"
              y="28"
              fontFamily="var(--font-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif"
              fontSize="24"
              fontWeight="800"
              letterSpacing="0.06em"
              fill={wordmarkColor}
            >
              SIKET
            </text>
            <text
              x="67"
              y="45"
              fontFamily="var(--font-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif"
              fontSize="10.5"
              fontWeight="600"
              letterSpacing="0.34em"
              fill={subtitleColor}
            >
              SOLUTIONS
            </text>
          </>
        )}
      </svg>
    </span>
  );
}
