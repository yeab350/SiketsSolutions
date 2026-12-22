'use client';

import { m, useReducedMotion, useScroll } from 'framer-motion';

/**
 * 3px gold scroll-progress bar fixed at the very top of the viewport.
 */
export function ScrollProgress() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  if (prefersReduced) {
    return null;
  }

  return (
    <m.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, #D97706 0%, #F59E0B 50%, #FBBF24 100%)',
        transformOrigin: '0% 50%',
        scaleX: scrollYProgress,
        zIndex: 110,
        pointerEvents: 'none',
      }}
    />
  );
}
