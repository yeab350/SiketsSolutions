/**
 * ServiceCard — Interactive Service Card Component.
 * Uses Lucide SVG icons and centralized brand tokens (navy + gold).
 */
'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ArrowRight } from 'lucide-react';
import { m, useReducedMotion } from 'framer-motion';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/components/motion';
import { ServiceIcon } from '@/components/ServiceIcon';

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  href: string;
  badge: string;
  features: string[];
}

export default function ServiceCard({
  id,
  title,
  description,
  href,
  badge,
  features,
}: ServiceCardProps) {
  const locale = useLocale();
  const isAm = locale === 'am';
  const prefersReduced = useReducedMotion();

  return (
    <div
      className="tech-card service-card"
      style={{
        padding: '1.85rem',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderRadius: 'var(--radius-xl)',
        background: 'var(--bg-card)',
        position: 'relative',
      }}
    >
      <div>
        {/* Top Header: Brand Icon + Category Badge */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <div className="icon-box">
            <ServiceIcon serviceId={id} size={24} />
          </div>

          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              color: 'var(--brand-primary)',
              background: 'var(--bg-gold-soft)',
              padding: '0.28rem 0.7rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border-highlight)',
              textTransform: 'uppercase',
            }}
          >
            {badge}
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: '1.3rem',
            fontWeight: '800',
            color: 'var(--text-primary)',
            marginBottom: '0.75rem',
            letterSpacing: '-0.015em',
            lineHeight: 1.3,
          }}
        >
          {title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: '1rem',
            color: 'var(--text-secondary)',
            lineHeight: '1.65',
            marginBottom: '1.5rem',
          }}
        >
          {description}
        </p>

        {/* Feature Checkpoints */}
        <div
          style={{
            padding: '1rem',
            background: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.75rem',
            border: '1px solid var(--border-color)',
          }}
        >
          {features.map((feat, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                fontSize: '0.9rem',
                color: 'var(--text-primary)',
                marginBottom: idx < features.length - 1 ? '0.5rem' : 0,
                fontWeight: 500,
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--brand-primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <m.path
                  d="M20 6 9 17l-5-5"
                  initial={prefersReduced ? false : { pathLength: 0, opacity: 0.4 }}
                  whileInView={prefersReduced ? undefined : { pathLength: 1, opacity: 1 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{ duration: 0.45, delay: 0.1 + idx * 0.08, ease: MOTION_EASE }}
                />
              </svg>
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Explore Action */}
      <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <Link
          href={href}
          id={`service-card-${id}`}
          aria-label={isAm ? `${title} — አገልግሎቱን ይመልከቱ` : `Explore ${title}`}
          style={{
            color: 'var(--brand-primary)',
            fontWeight: '800',
            fontSize: '0.95rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'gap 0.25s ease',
          }}
        >
          <span>{isAm ? 'አገልግሎቱን ይመልከቱ' : 'Explore service'}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
