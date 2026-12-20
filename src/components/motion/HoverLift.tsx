'use client';

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from './Reveal';

interface HoverLiftProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  y?: number;
}

export function HoverLift({ children, className = '', style, y = -6 }: HoverLiftProps) {
  const prefersReduced = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(mq.matches);
    const id = requestAnimationFrame(update);
    mq.addEventListener('change', update);
    return () => {
      cancelAnimationFrame(id);
      mq.removeEventListener('change', update);
    };
  }, []);

  if (prefersReduced || !canHover) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <m.div
      className={className}
      style={style}
      whileHover={{ y }}
      transition={{ duration: 0.2, ease: MOTION_EASE }}
    >
      {children}
    </m.div>
  );
}
