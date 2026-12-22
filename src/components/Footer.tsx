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
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_EMAIL, SITE_PHONES } from '@/lib/site';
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
    <footer className="footer">
      <div className="container-wide">
        {/* Top section */}
        <div className="footer-grid">
          {/* Brand column */}
          <div>
            <Link href="/" aria-label="Siket Solutions home">
              <Logo variant="auto" style={{ height: '28px', width: 'auto' }} />
            </Link>
            <p className="footer-tagline">
              {t('footer.tagline')}
            </p>
            <SocialLinks variant="footer" />
          </div>

          {/* Nav links */}
          <div>
            <h3 className="footer-heading">
              {locale === 'am' ? 'ገጾች' : 'Navigation'}
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="footer-list">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="footer-heading">
              {t('contact.channels.title')}
            </h3>
            <ul className="footer-list" style={{ gap: '0.45rem' }}>
              {contactEmail && (
                <li>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="footer-link footer-meta-item"
                  >
                    <Mail size={15} className="footer-icon" aria-hidden="true" />
                    <span>{contactEmail}</span>
                  </a>
                </li>
              )}
              {SITE_PHONES.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={`tel:${phone.href}`}
                    className="footer-link footer-meta-item"
                  >
                    <Phone size={15} className="footer-icon" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
              <li className="footer-meta-item">
                <MapPin size={15} className="footer-icon" aria-hidden="true" />
                <span>{locale === 'am' ? 'አዲስ አበባ፣ ኢትዮጵያ' : 'Addis Ababa, Ethiopia'}</span>
              </li>
            </ul>
          </div>

          {/* Language switcher column */}
          <div>
            <h3 className="footer-heading">
              {t('common.language')}
            </h3>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              {(['en', 'am'] as const).map((loc) => (
                <button
                  key={loc}
                  id={`footer-lang-${loc}`}
                  onClick={() => switchLocale(loc)}
                  className={`footer-lang-btn${locale === loc ? ' is-active' : ''}`}
                >
                  {loc === 'en' ? 'English' : 'አማርኛ'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider">
          <p className="footer-copyright">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
