'use client';

import { Children, useRef, type CSSProperties, type ReactNode } from 'react';
import { m, useInView, useReducedMotion } from 'framer-motion';
import { MOTION_EASE, MOTION_VIEWPORT } from './Reveal';

interface StaggerProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  staggerDelay?: number;
}

export function Stagger({
  children,
  className = '',
  style,
  staggerDelay = 0.06,
}: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const inView = useInView(ref, MOTION_VIEWPORT);
  const count = Math.max(Children.count(children), 1);
  const stepDelay = Math.min(staggerDelay, 0.36 / count);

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
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stepDelay,
          },
        },
      }}
    >
      {children}
    </m.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function StaggerItem({ children, className = '', style }: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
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
      variants={{
        hidden: { opacity: 0.001, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.45,
            ease: MOTION_EASE,
          },
        },
      }}
    >
      {children}
    </m.div>
  );
}
