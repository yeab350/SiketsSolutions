'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { m, useReducedMotion } from 'framer-motion';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/components/motion';
import Logo from '@/components/Logo';

interface DeviceMockupProps {
  headline: string;
  subtext: string;
  ctaLabel: string;
  desktopScreenshotSrc?: string;
  mobileScreenshotSrc?: string;
  fitScreenshots?: 'cover' | 'contain';
  compact?: boolean;
}

const KEY_ROWS: Array<Array<{ label: string; flex?: number }>> = [
  [
    { label: 'esc', flex: 1.4 },
    { label: 'F1' },
    { label: 'F2' },
    { label: 'F3' },
    { label: 'F4' },
    { label: 'F5' },
    { label: 'F6' },
    { label: 'F7' },
    { label: 'F8' },
    { label: 'F9' },
    { label: 'F10' },
    { label: 'F11' },
    { label: 'F12' },
    { label: '⏻', flex: 1.1 },
  ],
  [
    { label: '`' },
    { label: '1' },
    { label: '2' },
    { label: '3' },
    { label: '4' },
    { label: '5' },
    { label: '6' },
    { label: '7' },
    { label: '8' },
    { label: '9' },
    { label: '0' },
    { label: '-' },
    { label: '=' },
    { label: 'del', flex: 1.6 },
  ],
  [
    { label: 'tab', flex: 1.5 },
    { label: 'Q' },
    { label: 'W' },
    { label: 'E' },
    { label: 'R' },
    { label: 'T' },
    { label: 'Y' },
    { label: 'U' },
    { label: 'I' },
    { label: 'O' },
    { label: 'P' },
    { label: '[' },
    { label: ']' },
    { label: '\\', flex: 1.1 },
  ],
  [
    { label: 'caps', flex: 1.8 },
    { label: 'A' },
    { label: 'S' },
    { label: 'D' },
    { label: 'F' },
    { label: 'G' },
    { label: 'H' },
    { label: 'J' },
    { label: 'K' },
    { label: 'L' },
    { label: ';' },
    { label: "'" },
    { label: 'return', flex: 1.8 },
  ],
  [
    { label: 'shift', flex: 2.3 },
    { label: 'Z' },
    { label: 'X' },
    { label: 'C' },
    { label: 'V' },
    { label: 'B' },
    { label: 'N' },
    { label: 'M' },
    { label: ',' },
    { label: '.' },
    { label: '/' },
    { label: 'shift', flex: 2.3 },
  ],
  [
    { label: 'fn', flex: 1.1 },
    { label: 'ctrl', flex: 1.1 },
    { label: 'opt', flex: 1.1 },
    { label: '⌘', flex: 1.35 },
    { label: '', flex: 5.2 },
    { label: '⌘', flex: 1.35 },
    { label: 'opt', flex: 1.1 },
    { label: '◀' },
    { label: '▲▼' },
    { label: '▶' },
  ],
];

export default function DeviceMockup({
  headline,
  subtext,
  ctaLabel,
  desktopScreenshotSrc,
  mobileScreenshotSrc,
  fitScreenshots = 'cover',
  compact = false,
}: DeviceMockupProps) {
  const navT = useTranslations('nav');
  const miniNav = [navT('home'), navT('services'), navT('portfolio'), navT('about'), navT('contact')];
  const prefersReduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReduced]);

  return (
    <div
      ref={rootRef}
      className="project-mockup-zoom"
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: compact ? '500px' : 'clamp(460px, 47vw, 680px)',
        margin: '0 auto',
        paddingBottom: compact ? '3rem' : '3.85rem',
        paddingRight: compact ? '0.35rem' : '1.25rem',
      }}
    >
      {/* Soft Ground Shadow directly under assembled laptop + phone */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '4%',
          right: '6%',
          bottom: compact ? '0.15rem' : '0.35rem',
          height: compact ? '16px' : '26px',
          background: 'radial-gradient(ellipse at center, rgba(7, 20, 40, 0.34) 0%, rgba(7, 20, 40, 0.08) 52%, transparent 75%)',
          filter: 'blur(7px)',
          zIndex: 0,
        }}
      />

      {/* Single 3D Perspective Wrapper for Assembled Laptop (Lid + Hinge + Base move together) */}
      <m.div
        className={!compact ? 'device-float' : undefined}
        data-paused={!isInView ? 'true' : undefined}
        initial={compact && !prefersReduced ? { opacity: 0, x: -24 } : false}
        whileInView={compact && !prefersReduced ? { opacity: 1, x: 0 } : undefined}
        viewport={MOTION_VIEWPORT}
        transition={{ duration: 0.55, ease: MOTION_EASE }}
        style={{
          width: compact ? '88%' : '86%',
          perspective: '1800px',
          perspectiveOrigin: '50% 22%',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateY(-10deg) rotateX(-3deg)',
            transformOrigin: 'center center',
            width: '100%',
          }}
        >
          {/* ================= LAPTOP LID ================= */}
          <div
            style={{
              width: '100%',
              transformOrigin: 'bottom center',
              transform: 'rotateX(5deg)',
              background: 'linear-gradient(145deg, #e6ebf2 0%, #b8c2d0 55%, #8492a6 100%)',
              padding: compact ? '2px' : '3px',
              borderRadius: compact ? '10px 10px 3px 3px' : '14px 14px 4px 4px',
              boxShadow: '0 18px 40px -12px rgba(7, 20, 40, 0.38)',
              position: 'relative',
            }}
          >
            {/* Thin Black Glass Bezel */}
            <div
              style={{
                background: '#0a0f1d',
                borderRadius: compact ? '8px 8px 2px 2px' : '12px 12px 2px 2px',
                padding: '2.4% 2.4% 2.2%',
                position: 'relative',
              }}
            >
              {/* Camera housing + subtle lens */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: compact ? '2px' : '3.5px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '3px',
                }}
              >
                <span
                  style={{
                    width: compact ? '3px' : '4.5px',
                    height: compact ? '3px' : '4.5px',
                    borderRadius: '50%',
                    background: '#1e293b',
                    boxShadow: 'inset 0 0 0 1px rgba(148,163,184,0.35)',
                  }}
                />
              </div>

              {/* Laptop Screen (16:10) */}
              <div
                style={{
                  aspectRatio: '16 / 10',
                  borderRadius: compact ? '3px' : '5px',
                  overflow: 'hidden',
                  background: desktopScreenshotSrc ? '#ffffff' : '#071428',
                  position: 'relative',
                }}
              >
                {desktopScreenshotSrc ? (
                  <Image
                    src={desktopScreenshotSrc}
                    alt={`${headline} preview`}
                    fill
                    sizes="(max-width: 768px) 80vw, 440px"
                    loading="lazy"
                    style={{
                      objectFit: fitScreenshots,
                      objectPosition: fitScreenshots === 'contain' ? 'center center' : 'top center',
                      background: fitScreenshots === 'contain' ? '#faf8f5' : undefined,
                    }}
                  />
                ) : (
                  /* 2x Resolution Miniature Site (decorative) */
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '201%',
                      height: '201%',
                      transform: 'scale(0.5)',
                      transformOrigin: 'top left',
                      display: 'flex',
                      flexDirection: 'column',
                      background: '#071428',
                      userSelect: 'none',
                    }}
                  >
                    {/* Miniature Top Header Bar */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: compact ? '8px 16px' : '14px 28px',
                        background: '#ffffff',
                        borderBottom: '1.5px solid #e2e8f0',
                        gap: '16px',
                      }}
                    >
                      <Logo variant="light" style={{ height: compact ? '20px' : '30px', width: 'auto', flexShrink: 0 }} />
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: compact ? '12px' : '22px',
                          fontSize: compact ? '11px' : '14px',
                          fontWeight: 600,
                          color: '#334155',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {miniNav.map((item, idx) => (
                          <span
                            key={item}
                            style={{
                              color: idx === 0 ? '#0F2D6B' : '#475569',
                              borderBottom: idx === 0 ? '3px solid #F59E0B' : 'none',
                              paddingBottom: '2px',
                            }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Miniature Dark Navy Hero inside Laptop */}
                    <div
                      style={{
                        flex: 1,
                        background: 'linear-gradient(135deg, #071428 0%, #0F2D6B 65%, #1A3F86 100%)',
                        padding: compact ? '24px 28px' : '40px 48px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'flex-start',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      {/* Curved decorative shapes inside screen on the right */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 180 180"
                        fill="none"
                        preserveAspectRatio="none"
                        style={{
                          position: 'absolute',
                          top: 0,
                          right: 0,
                          width: '44%',
                          height: '100%',
                          pointerEvents: 'none',
                        }}
                      >
                        <path d="M180 0 C125 45 95 100 45 180 L180 180 Z" fill="#173D80" opacity="0.88" />
                        <path d="M180 95 C135 110 105 140 85 180 L180 180 Z" fill="#F59E0B" opacity="0.92" />
                        <path d="M180 8 C122 58 88 115 50 180" stroke="#FBBF24" strokeWidth="2.5" />
                      </svg>

                      <div
                        style={{
                          fontSize: compact ? '26px' : '42px',
                          fontWeight: 800,
                          color: '#ffffff',
                          lineHeight: 1.12,
                          maxWidth: '58%',
                          marginBottom: compact ? '10px' : '16px',
                          position: 'relative',
                          zIndex: 1,
                        }}
                      >
                        {headline}
                      </div>
                      <div
                        style={{
                          fontSize: compact ? '14px' : '19px',
                          color: '#e2e8f0',
                          lineHeight: 1.4,
                          maxWidth: '56%',
                          marginBottom: compact ? '16px' : '28px',
                          position: 'relative',
                          zIndex: 1,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {subtext}
                      </div>
                      <div
                        style={{
                          padding: compact ? '8px 20px' : '12px 30px',
                          borderRadius: '9999px',
                          background: 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)',
                          color: '#0F2D6B',
                          fontSize: compact ? '14px' : '18px',
                          fontWeight: 800,
                          position: 'relative',
                          zIndex: 1,
                          boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)',
                        }}
                      >
                        {ctaLabel}
                      </div>
                    </div>
                  </div>
                )}

                {/* Subtle diagonal glass reflection */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(125deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 34%, transparent 52%)',
                    pointerEvents: 'none',
                    zIndex: 2,
                  }}
                />
              </div>
            </div>
          </div>

          {/* ================= REALISTIC HINGE & ALUMINUM KEYBOARD DECK ================= */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              width: '100%',
              transformOrigin: 'top center',
              transform: 'rotateX(74deg)',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Recessed Dark Hinge Clutch Barrel */}
            <div
              style={{
                width: '100%',
                height: compact ? '6px' : '10px',
                background: 'linear-gradient(180deg, #0f172a 0%, #334155 45%, #1e293b 100%)',
                borderLeft: '6px solid #cbd5e1',
                borderRight: '6px solid #cbd5e1',
              }}
            />

            {/* Light Silver Aluminum Deck with Speaker Grilles, Real Labeled Keys, Trackpad & Thumb Notch */}
            <div
              style={{
                width: '100%',
                aspectRatio: '16 / 4.8',
                background: 'linear-gradient(180deg, #DDE3EC 0%, #CFD7E3 48%, #BFC8D6 100%)',
                borderRadius: '0 0 18px 18px',
                padding: compact ? '4px 4% 6px' : '8px 4% 11px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: 'inset 0 -2px 5px rgba(15, 23, 42, 0.14), 0 14px 24px rgba(7, 20, 40, 0.24)',
                borderLeft: '1px solid rgba(255,255,255,0.8)',
                borderRight: '1px solid rgba(148,163,184,0.65)',
                borderBottom: compact ? '7px solid #94a3b8' : '11px solid #94a3b8',
                position: 'relative',
              }}
            >
              {/* Top Section: Left Speaker Grille + Recessed Labeled Keyboard + Right Speaker Grille */}
              <div
                aria-hidden="true"
                style={{
                  width: '100%',
                  height: '62%',
                  display: 'flex',
                  alignItems: 'stretch',
                  gap: compact ? '3px' : '6px',
                  userSelect: 'none',
                }}
              >
                {/* Left Speaker Grille */}
                <div
                  style={{
                    width: '6.5%',
                    borderRadius: '3px',
                    backgroundImage: 'radial-gradient(rgba(51, 65, 85, 0.35) 0.75px, transparent 0.75px)',
                    backgroundSize: compact ? '3px 3px' : '4px 4px',
                  }}
                />

                {/* Recessed Keyboard Well with Individual Keys & Small Letters */}
                <div
                  style={{
                    flex: 1,
                    background: '#9aa5b5',
                    borderRadius: '4px',
                    padding: compact ? '2px' : '3px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: compact ? '1.5px' : '2.5px',
                    boxShadow: 'inset 0 1px 3px rgba(15, 23, 42, 0.28)',
                  }}
                >
                  {KEY_ROWS.map((row, rIdx) => (
                    <div
                      key={rIdx}
                      style={{
                        flex: 1,
                        display: 'flex',
                        gap: compact ? '1.5px' : '2.5px',
                      }}
                    >
                      {row.map((keyObj, kIdx) => (
                        <div
                          key={kIdx}
                          className="device-key"
                          data-key={keyObj.label}
                          aria-hidden="true"
                          style={{
                            flex: keyObj.flex ?? 1,
                            background: 'linear-gradient(180deg, #273244 0%, #161e2b 100%)',
                            borderRadius: '2px',
                            borderTop: '0.5px solid rgba(255, 255, 255, 0.16)',
                            boxShadow: '0 1px 0 rgba(0, 0, 0, 0.45)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#e2e8f0',
                            fontSize: compact ? '3.8px' : '5.5px',
                            fontWeight: 600,
                            letterSpacing: '0.02em',
                            lineHeight: 1,
                            userSelect: 'none',
                            overflow: 'hidden',
                          }}
                        />
                      ))}
                    </div>
                  ))}
                </div>

                {/* Right Speaker Grille */}
                <div
                  style={{
                    width: '6.5%',
                    borderRadius: '3px',
                    backgroundImage: 'radial-gradient(rgba(51, 65, 85, 0.35) 0.75px, transparent 0.75px)',
                    backgroundSize: compact ? '3px 3px' : '4px 4px',
                  }}
                />
              </div>

              {/* Centered Force Touch Trackpad with subtle bevel outline */}
              <div
                style={{
                  width: '33%',
                  height: '31%',
                  borderRadius: '5px',
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.08) 100%)',
                  border: '1px solid rgba(100, 116, 139, 0.42)',
                  boxShadow: 'inset 0 1px 2px rgba(15, 23, 42, 0.12)',
                }}
              />

              {/* Front-edge Thumb Notch */}
              <div
                style={{
                  position: 'absolute',
                  bottom: compact ? '-7px' : '-11px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '17%',
                  height: compact ? '7px' : '11px',
                  background: 'linear-gradient(180deg, #64748b 0%, #475569 100%)',
                  borderRadius: '0 0 5px 5px',
                  boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.3)',
                }}
              />
            </div>
          </div>
        </div>
      </m.div>

      {/* ================= OVERLAPPING PHONE (Bottom-Right Corner Only, ~half laptop height) ================= */}
      <m.div
        className={!compact ? 'device-float-phone' : undefined}
        data-paused={!isInView ? 'true' : undefined}
        initial={compact && !prefersReduced ? { opacity: 0, x: 24 } : false}
        whileInView={compact && !prefersReduced ? { opacity: 1, x: 0 } : undefined}
        viewport={MOTION_VIEWPORT}
        transition={{ duration: 0.45, delay: 0.08, ease: MOTION_EASE }}
        style={{
          position: 'absolute',
          right: compact ? '0.5%' : '0',
          bottom: compact ? '0.15rem' : '0.2rem',
          width: compact ? '26%' : '23.5%',
          minWidth: compact ? '82px' : '110px',
          maxWidth: compact ? '126px' : '152px',
          zIndex: 3,
        }}
      >
        <div
          style={{
            transform: 'perspective(900px) rotateY(-8deg) rotateZ(2deg)',
            background: 'linear-gradient(145deg, #334155 0%, #0b1120 100%)',
            borderRadius: compact ? '13px' : '20px',
            padding: compact ? '3.5px' : '5.5px',
            boxShadow: '0 22px 40px -8px rgba(7, 20, 40, 0.45)',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
        {/* Phone Screen */}
        <div
          style={{
            aspectRatio: '9 / 17.5',
            borderRadius: compact ? '10px' : '15px',
            overflow: 'hidden',
            background: '#ffffff',
            position: 'relative',
          }}
        >
          {/* Phone Notch */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '0',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '38%',
              height: compact ? '5px' : '8px',
              background: '#0b1120',
              borderRadius: '0 0 6px 6px',
              zIndex: 3,
            }}
          />

          {mobileScreenshotSrc ? (
            <Image
              src={mobileScreenshotSrc}
              alt={`${headline} mobile preview`}
              fill
              sizes="(max-width: 768px) 28vw, 140px"
              loading="lazy"
              style={{
                objectFit: fitScreenshots,
                objectPosition: fitScreenshots === 'contain' ? 'center center' : 'top center',
                background: fitScreenshots === 'contain' ? '#ffffff' : undefined,
              }}
            />
          ) : (
            /* 2x Resolution Phone Screen (decorative) */
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '200%',
                height: '200%',
                transform: 'scale(0.5)',
                transformOrigin: 'top left',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background: '#ffffff',
                userSelect: 'none',
              }}
            >
              {/* Top Content Area (Logo + Headline + Subtext + Gold Button) */}
              <div style={{ padding: compact ? '18px 12px 8px' : '30px 20px 14px' }}>
                <div style={{ marginBottom: compact ? '8px' : '14px' }}>
                  <Logo variant="light" style={{ height: compact ? '18px' : '24px', width: 'auto' }} />
                </div>
                <div
                  style={{
                    fontSize: compact ? '17px' : '24px',
                    fontWeight: 800,
                    color: '#0F2D6B',
                    lineHeight: 1.15,
                    marginBottom: compact ? '6px' : '10px',
                  }}
                >
                  {headline}
                </div>
                <div
                  style={{
                    fontSize: compact ? '11px' : '14px',
                    color: '#475569',
                    lineHeight: 1.35,
                    marginBottom: compact ? '10px' : '16px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {subtext}
                </div>
                <div
                  style={{
                    display: 'inline-block',
                    padding: compact ? '6px 14px' : '9px 22px',
                    borderRadius: '9999px',
                    background: 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)',
                    color: '#0F2D6B',
                    fontSize: compact ? '11px' : '15px',
                    fontWeight: 800,
                  }}
                >
                  {ctaLabel}
                </div>
              </div>

              {/* Lower Chart Card Anchored at Bottom */}
              <div
                aria-hidden="true"
                style={{
                  flex: 1,
                  marginTop: compact ? '6px' : '10px',
                  background: 'linear-gradient(180deg, #f8fafc 0%, #eef2f7 100%)',
                  borderTop: '1.5px solid #e2e8f0',
                  padding: compact ? '10px 12px 0' : '16px 18px 0',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ width: '36%', height: compact ? '6px' : '8px', borderRadius: '4px', background: '#cbd5e1' }} />
                  <span style={{ width: '20%', height: compact ? '6px' : '8px', borderRadius: '4px', background: '#F59E0B' }} />
                </div>
                <div
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    gap: compact ? '5px' : '8px',
                  }}
                >
                  {[38, 56, 46, 72, 64, 86, 98].map((pct, idx) => (
                    <div
                      key={idx}
                      style={{
                        flex: 1,
                        height: `${pct}%`,
                        borderRadius: '6px 6px 0 0',
                        background: idx >= 5 ? '#F59E0B' : '#0F2D6B',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        </div>
      </m.div>
    </div>
  );
}
