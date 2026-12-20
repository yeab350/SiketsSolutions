/**
 * Footer component.
 * Uses next-intl Link and router for locale-aware navigation.
 * Features:
 *  - Logo + tagline
 *  - Quick nav links
 *  - Language switcher
 *  - Copyright + legal links
 */
'use client';

import { Link, useRouter, usePathname } from '@/i18n/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Mail, MapPin } from 'lucide-react';
import { SITE_EMAIL } from '@/lib/site';
import Logo from './Logo';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const contactEmail = SITE_EMAIL;

  const switchLocale = (newLocale: 'en' | 'am') => {
    router.replace(pathname, { locale: newLocale });
  };

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/services', label: t('nav.services') },
    { href: '/portfolio', label: t('nav.portfolio') },
    { href: '/about', label: t('nav.about') },
    { href: '/contact', label: t('nav.contact') },
  ];

  return (
    <footer className="footer" style={{ padding: '4rem 0 2rem' }}>
      <div className="container-wide">
        {/* Top section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem',
        }}>
          {/* Brand column */}
          <div>
            <Link href="/" aria-label="Siket Solutions home">
              <Logo variant="dark" style={{ height: '34px', width: 'auto' }} />
            </Link>
            <p style={{ color: '#CBD5E1', fontSize: '0.95rem', lineHeight: '1.65', marginTop: '1rem', marginBottom: '1.25rem', maxWidth: '260px' }}>
              {t('footer.tagline')}
            </p>
            <SocialLinks variant="footer" />
          </div>

          {/* Nav links */}
          <div>
            <h3 style={{ color: '#FBBF24', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              {locale === 'am' ? 'ገጾች' : 'Navigation'}
            </h3>
            <nav aria-label="Footer navigation">
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} style={{ color: '#CBD5E1', fontSize: '0.95rem', transition: 'color 0.2s' }}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact info */}
          <div>
            <h3 style={{ color: '#FBBF24', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              {t('contact.channels.title')}
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {contactEmail && (
                <li>
                  <a
                    href={`mailto:${contactEmail}`}
                    style={{ color: '#CBD5E1', fontSize: '0.95rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                  >
                    <Mail size={16} color="#FBBF24" aria-hidden="true" />
                    <span>{contactEmail}</span>
                  </a>
                </li>
              )}
              <li style={{ color: '#CBD5E1', fontSize: '0.95rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={16} color="#FBBF24" aria-hidden="true" />
                <span>{locale === 'am' ? 'አዲስ አበባ፣ ኢትዮጵያ' : 'Addis Ababa, Ethiopia'}</span>
              </li>
            </ul>
          </div>

          {/* Language switcher column */}
          <div>
            <h3 style={{ color: '#FBBF24', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              {t('common.language')}
            </h3>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {(['en', 'am'] as const).map((loc) => (
                <button
                  key={loc}
                  id={`footer-lang-${loc}`}
                  onClick={() => switchLocale(loc)}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.88rem',
                    fontWeight: '700',
                    background: locale === loc ? '#FBBF24' : 'rgba(255,255,255,0.08)',
                    color: locale === loc ? '#0F2D6B' : '#E2E8F0',
                    border: `1.5px solid ${locale === loc ? '#FBBF24' : 'rgba(255,255,255,0.18)'}`,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {loc === 'en' ? 'English' : 'አማርኛ'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.12)',
          paddingTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <p style={{ color: '#94A3B8', fontSize: '0.9rem', margin: 0 }}>
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
