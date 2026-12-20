/**
 * ScrollReveal — Lightweight scroll reveal wrapper backed by Reveal (framer-motion LazyMotion).
 * Visible by default before hydration so slow/failed JS never hides content.
 */
'use client';

import { type CSSProperties, type ReactNode } from 'react';
import { Reveal } from '@/components/motion';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number; // delay in ms
  style?: CSSProperties;
}

export default function ScrollReveal({ children, className = '', delay = 0, style }: ScrollRevealProps) {
  return (
    <Reveal className={className} style={style} delay={delay / 1000}>
      {children}
    </Reveal>
  );
}
