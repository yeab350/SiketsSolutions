/**
 * Navbar — Sticky top navigation bar.
 * Uses next-intl's Link and routing for proper locale-aware navigation.
 * Features:
 *  - Logo
 *  - Desktop nav links (locale-aware via next-intl Link)
 *  - Language switcher (EN / አማ)
 *  - Dark mode toggle
 *  - Mobile hamburger menu
 *  - Subtle bottom shadow at top, stronger shadow while scrolled
 */
'use client';

import { useState, useEffect } from 'react';
import { Link, useRouter, usePathname } from '@/i18n/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Sun, Moon, ArrowRight } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import { useTheme } from './ThemeProvider';
import { SlidingUnderline } from './motion';
import Logo from './Logo';

interface NavLink {
  href: string;
  label: string;
  id: string;
}

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Nav links — href is locale-agnostic, next-intl Link handles the prefix
  const navLinks: NavLink[] = [
    { href: '/', label: t('home'), id: 'nav-home' },
    { href: '/services', label: t('services'), id: 'nav-services' },
    { href: '/portfolio', label: t('portfolio'), id: 'nav-portfolio' },
    { href: '/about', label: t('about'), id: 'nav-about' },
    { href: '/contact', label: t('contact'), id: 'nav-contact' },
  ];

  // Strengthen header shadow once page is scrolled
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    const id = requestAnimationFrame(() => setIsMobileOpen(false));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  // Language switch — next-intl router handles locale prefix and cookie automatically
  const switchLocale = (newLocale: 'en' | 'am') => {
    router.replace(pathname, { locale: newLocale });
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav
        className={`navbar ${isScrolled ? 'scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container-wide">
          <div className="navbar-inner">
            {/* Logo: ~180px wide on desktop, S mark only on very small screens */}
            <Link href="/" aria-label="Siket Solutions home" style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>
              <Logo className="nav-logo-full" style={{ width: '180px', height: 'auto' }} />
              <Logo className="nav-logo-mark" full={false} style={{ height: '34px', width: 'auto' }} />
            </Link>

            {/* Desktop Nav Links */}
            <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.id}
                    id={link.id}
                    href={link.href}
                    style={{
                      position: 'relative',
                      padding: '0.5rem 0.85rem',
                      borderRadius: '0.5rem',
                      fontSize: '0.92rem',
                      fontWeight: active ? '700' : '500',
                      color: active ? 'var(--brand-primary)' : 'var(--text-primary)',
                      transition: 'color 0.2s ease',
                      display: 'block',
                    }}
                  >
                    {link.label}
                    {active && <SlidingUnderline />}
                  </Link>
                );
              })}
            </div>

            {/* Right side: language + theme + CTA */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              {/* Language Switcher with Pill Styling */}
              <div
                style={{
                  display: 'flex',
                  borderRadius: 'var(--radius-full)',
                  padding: '3px',
                  background: 'var(--bg-secondary)',
                  border: '1.5px solid var(--border-color)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                {(['en', 'am'] as const).map((loc) => (
                  <button
                    key={loc}
                    id={`lang-switch-${loc}`}
                    onClick={() => switchLocale(loc)}
                    aria-pressed={locale === loc}
                    style={{
                      position: 'relative',
                      padding: '0.35rem 0.85rem',
                      fontSize: '0.8rem',
                      fontWeight: '700',
                      borderRadius: 'var(--radius-full)',
                      background: 'transparent',
                      color: locale === loc ? '#ffffff' : 'var(--text-secondary)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'color 0.2s ease',
                      zIndex: 1,
                    }}
                  >
                    {locale === loc && (
                      <m.span
                        layoutId="nav-lang-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: 'var(--radius-full)',
                          background: 'linear-gradient(135deg, var(--kd-navy-700), var(--kd-navy-800))',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.22)',
                          zIndex: -1,
                        }}
                      />
                    )}
                    {loc === 'en' ? 'EN' : 'አማ'}
                  </button>
                ))}
              </div>

              {/* Theme toggle — Round navy/gold pill */}
              <button
                id="theme-toggle"
                onClick={() => toggleTheme()}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                style={{
                  width: '38px',
                  height: '38px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 'var(--radius-full)',
                  background: theme === 'dark' ? 'rgba(251, 191, 36, 0.14)' : '#0F2D6B',
                  border: `1.5px solid ${theme === 'dark' ? 'rgba(251, 191, 36, 0.4)' : '#0F2D6B'}`,
                  cursor: 'pointer',
                  transition: 'border-color 0.25s ease, transform 0.2s ease, background 0.25s ease',
                  color: '#FBBF24',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <m.span
                    key={theme}
                    initial={{ rotate: -30, opacity: 0, scale: 0.75 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 30, opacity: 0, scale: 0.75 }}
                    transition={{ duration: 0.18 }}
                    style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    {theme === 'dark' ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
                  </m.span>
                </AnimatePresence>
              </button>

              {/* CTA Button — Gold pill with arrow */}
              <Link
                href="/contact"
                id="nav-cta"
                className="btn btn-primary btn-pill"
                style={{
                  padding: '0.58rem 1.3rem',
                  fontSize: '0.88rem',
                }}
              >
                <span>{t('getStarted')}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>

              {/* Mobile hamburger */}
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                aria-label="Toggle mobile menu"
                aria-expanded={isMobileOpen}
                className="mobile-hamburger"
                style={{
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    style={{
                      display: 'block',
                      width: '22px',
                      height: '2px',
                      background: 'var(--text-primary)',
                      borderRadius: '2px',
                      transition: 'all 0.3s ease',
                      transform: isMobileOpen
                        ? i === 0 ? 'rotate(45deg) translate(5px, 5px)'
                        : i === 1 ? 'scaleX(0)'
                        : 'rotate(-45deg) translate(5px, -5px)'
                        : 'none',
                    }}
                  />
                ))}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`mobile-menu ${isMobileOpen ? 'open' : ''}`}
        aria-hidden={!isMobileOpen}
        style={{ paddingTop: '76px' }}
      >
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingTop: '2rem' }}>
          {navLinks.map((link, idx) => (
            <Link
              key={link.id}
              href={link.href}
              style={{
                display: 'block',
                padding: '1rem 1.25rem',
                fontSize: '1.15rem',
                fontWeight: isActive(link.href) ? '700' : '500',
                color: isActive(link.href) ? 'var(--brand-primary)' : 'var(--text-primary)',
                borderRadius: '0.75rem',
                background: isActive(link.href) ? 'var(--bg-secondary)' : 'transparent',
                borderLeft: isActive(link.href) ? '3px solid var(--brand-primary)' : '3px solid transparent',
                animation: `fade-up 0.4s ease-out ${idx * 0.05}s both`,
              }}
            >
              {link.label}
            </Link>
          ))}

          {/* Mobile CTA */}
          <div style={{ marginTop: '1.5rem', padding: '0 0.25rem' }}>
            <Link
              href="/contact"
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', display: 'flex' }}
            >
              {t('getStarted')}
            </Link>
          </div>
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        .nav-logo-mark { display: none !important; }
        .nav-logo-full { display: inline-flex !important; }
        @media (max-width: 419px) {
          .nav-logo-full { display: none !important; }
          .nav-logo-mark { display: inline-flex !important; }
        }
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-hamburger { display: none !important; }
          #nav-cta { display: flex !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          #nav-cta { display: none !important; }
        }
      `}</style>
    </>
  );
}
