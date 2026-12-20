'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { m, useInView, useReducedMotion } from 'framer-motion';

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;
export const MOTION_VIEWPORT = { once: true, amount: 0.15, margin: '0px 0px -40px 0px' } as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  y?: number;
  duration?: number;
}

/**
 * Scroll-triggered fade + translateY reveal (16px, 0.45s, amount 0.15).
 * Uses initial={false} so SSR/slow JS never hides content and DOM never remounts.
 */
export function Reveal({
  children,
  className = '',
  style,
  delay = 0,
  y = 16,
  duration = 0.45,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const inView = useInView(ref, MOTION_VIEWPORT);

  if (prefersReduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <m.div
      ref={ref}
      className={className}
      style={style}
      initial={false}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0.001, y }}
      transition={{ duration, delay: Math.min(delay, 0.35), ease: MOTION_EASE }}
    >
      {children}
    </m.div>
  );
}
