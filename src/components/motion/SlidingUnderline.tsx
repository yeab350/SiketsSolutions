'use client';

import { m, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from './Reveal';

interface SlidingUnderlineProps {
  layoutId?: string;
}

/**
 * Gold underline that slides smoothly between active navigation items.
 */
export function SlidingUnderline({ layoutId = 'nav-active-underline' }: SlidingUnderlineProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '0.85rem',
          right: '0.85rem',
          bottom: '2px',
          height: '2px',
          borderRadius: '9999px',
          background: 'linear-gradient(90deg, var(--kd-amber-500), var(--kd-amber-400))',
        }}
      />
    );
  }

  return (
    <m.span
      layoutId={layoutId}
      aria-hidden="true"
      transition={{ duration: 0.28, ease: MOTION_EASE }}
      style={{
        position: 'absolute',
        left: '0.85rem',
        right: '0.85rem',
        bottom: '2px',
        height: '2px',
        borderRadius: '9999px',
        background: 'linear-gradient(90deg, var(--kd-amber-500), var(--kd-amber-400))',
      }}
    />
  );
}
