'use client';

import { useEffect, useRef, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

interface CtaBannerCardProps {
  title: string;
  subtitle: string;
  buttonLabel: string;
  buttonId: string;
}

export default function CtaBannerCard({
  title,
  subtitle,
  buttonLabel,
  buttonId,
}: CtaBannerCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [isInView, setIsInView] = useState(false);
  const [hasPulsed, setHasPulsed] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || prefersReduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasPulsed(true);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReduced]);

  return (
    <div
      ref={cardRef}
      style={{
        background: 'linear-gradient(135deg, #071428 0%, #0F2D6B 65%, #1A3F86 100%)',
        border: '1px solid rgba(251, 191, 36, 0.3)',
        borderRadius: 'var(--radius-2xl)',
        padding: 'clamp(2.5rem, 5vw, 4.5rem)',
        textAlign: 'center',
        boxShadow: '0 20px 50px -10px rgba(7, 20, 40, 0.35)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Slowly drifting decorative navy curve + gold swoosh (paused when off-screen) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 280"
        fill="none"
        preserveAspectRatio="none"
        className="cta-drift-shape"
        data-paused={!isInView ? 'true' : undefined}
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 'clamp(160px, 30vw, 340px)',
          height: '100%',
          pointerEvents: 'none',
          opacity: 0.9,
        }}
      >
        <path d="M400 0 C310 65 265 150 120 280 L400 280 Z" fill="#14336B" />
        <path d="M400 155 C325 175 270 220 230 280 L400 280 Z" fill="#D97706" opacity="0.85" />
        <path d="M400 12 C305 90 235 175 135 280" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
      </svg>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <h2
          style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
            fontWeight: '800',
            color: '#ffffff',
            marginBottom: '1rem',
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </h2>
        <p
          style={{
            color: '#E2E8F0',
            fontSize: '1.1rem',
            maxWidth: '580px',
            margin: '0 auto 2.5rem',
            lineHeight: '1.7',
          }}
        >
          {subtitle}
        </p>
        <Link
          href="/contact"
          className={`btn btn-primary btn-pill${hasPulsed && !prefersReduced ? ' cta-pulse-once' : ''}`}
          id={buttonId}
          style={{
            fontSize: '1.05rem',
            padding: '1rem 2.5rem',
          }}
        >
          <span>{buttonLabel}</span>
          <ArrowRight size={19} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
