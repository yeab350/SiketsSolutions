'use client';

import { m, useReducedMotion } from 'framer-motion';
import { Compass, PenTool, Code2, Rocket } from 'lucide-react';
import { MOTION_EASE, MOTION_VIEWPORT, Stagger, StaggerItem } from '@/components/motion';

interface Step {
  title: string;
  description: string;
}

interface HowWeWorkGridProps {
  steps: Step[];
}

const STEP_ICONS = [Compass, PenTool, Code2, Rocket];

export default function HowWeWorkGrid({ steps }: HowWeWorkGridProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div style={{ position: 'relative' }}>
      {/* Animated SVG/CSS connector line that draws as the section scrolls into view */}
      <m.div
        aria-hidden="true"
        className="steps-connector-line"
        initial={prefersReduced ? false : { scaleX: 0 }}
        whileInView={prefersReduced ? undefined : { scaleX: 1 }}
        viewport={MOTION_VIEWPORT}
        transition={{ duration: 0.75, ease: MOTION_EASE }}
        style={{ transformOrigin: 'left center' }}
      />

      <Stagger className="steps-grid-connected" staggerDelay={0.08}>
        {steps.map((step, i) => {
          const Icon = STEP_ICONS[i] || Compass;
          return (
            <StaggerItem key={step.title} style={{ position: 'relative', zIndex: 1 }}>
              <div
                className="tech-card"
                style={{
                  padding: '1.85rem',
                  height: '100%',
                  borderRadius: 'var(--radius-xl)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div className="icon-box">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <span
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      color: 'var(--brand-primary)',
                      letterSpacing: '0.08em',
                    }}
                  >
                    0{i + 1}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  );
}
