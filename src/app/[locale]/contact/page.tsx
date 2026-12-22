/** Contact page backed by /api/contact (Web3Forms) with an email-composer fallback. */
'use client';

import { useState, Suspense, FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { CheckCircle2, Loader2, Send, MapPin, Mail, Phone } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import ScrollReveal from '@/components/ScrollReveal';
import SocialLinks from '@/components/SocialLinks';
import { SITE_EMAIL, SITE_PHONES } from '@/lib/site';

const MAILTO_FALLBACK = `mailto:${SITE_EMAIL}?subject=Contact%20Siket%20Solutions`;

type FormState = 'idle' | 'sending' | 'success' | 'error';

function ContactFormFields() {
  const t = useTranslations('contact.form');
  const locale = useLocale();
  const isAm = locale === 'am';
  const searchParams = useSearchParams();
  const [state, setState] = useState<FormState>('idle');
  const service = searchParams.get('service');
  const serviceNames: Record<string, { en: string; am: string }> = {
    website: { en: 'website design', am: 'የድረ-ገጽ ዲዛይን' },
    ecommerce: { en: 'an online store', am: 'የመስመር ላይ መደብር' },
    webapp: { en: 'a web application', am: 'የድር መተግበሪያ' },
    mobile: { en: 'a mobile application', am: 'የሞባይል መተግበሪያ' },
    'gmb-seo': { en: 'Google Business Profile and local SEO', am: 'Google Business Profile እና አካባቢያዊ SEO' },
  };
  const serviceName = service ? serviceNames[service] : undefined;
  const initialMessage = serviceName
    ? isAm
      ? `ሰላም የስኬት ሶሉሽንስ ቡድን፣ ስለ ${serviceName.am} ማወቅ እፈልጋለሁ።`
      : `Hello Siket Solutions, I would like to ask about ${serviceName.en}.`
    : '';
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: initialMessage, botcheck: '' });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setState('sending');
    setErrorMessage(null);

    try {
      const validateRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...formData, locale }),
      });

      const validateData = (await validateRes.json().catch(() => null)) as {
        success?: boolean;
        accessKey?: string;
        code?: string;
        message?: string;
      } | null;

      if (!validateRes.ok || !validateData?.success || !validateData.accessKey) {
        if (isAm && validateData?.code === 'INVALID_EMAIL') {
          setErrorMessage('እባክዎ ትክክለኛ እና የሚሰራ የኢሜይል አድራሻ ያስገቡ።');
        } else {
          setErrorMessage(validateData?.message || null);
        }
        setState('error');
        return;
      }

      // Web3Forms free plan requires submitting directly from the browser client
      const w3fRes = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: validateData.accessKey,
          subject: `New Inquiry from ${formData.name.trim()} — Siket Solutions`,
          from_name: 'Siket Solutions Website',
          replyto: formData.email.trim(),
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() || 'Not provided',
          message: formData.message.trim(),
          locale,
          botcheck: false,
        }),
      });

      const w3fData = (await w3fRes.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (w3fRes.ok && w3fData?.success) {
        setState('success');
        setFormData({ name: '', email: '', phone: '', message: '', botcheck: '' });
      } else {
        setErrorMessage(w3fData?.message || null);
        setState('error');
      }
    } catch {
      setErrorMessage(null);
      setState('error');
    }
  };

  if (state === 'success') {
    return (
      <div style={{
        padding: '3rem 2rem',
        textAlign: 'center',
        background: 'rgba(16,185,129,0.08)',
        border: '1px solid rgba(16,185,129,0.25)',
        borderRadius: '1rem',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', color: '#10b981' }}>
          <CheckCircle2 size={44} aria-hidden="true" />
        </div>
        <p style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>{t('success')}</p>
        <button
          type="button"
          onClick={() => setState('idle')}
          className="btn btn-outline btn-pill"
          style={{ fontSize: '0.9rem', padding: '0.6rem 1.35rem' }}
        >
          {isAm ? 'ሌላ መልእክት ላክ' : 'Send another message'}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'relative' }}>
      <input
        type="text"
        name="botcheck"
        value={formData.botcheck}
        onChange={(e) => setFormData({ ...formData, botcheck: e.target.value })}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0, pointerEvents: 'none' }}
      />
      <div>
        <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '0.45rem' }}>
          {t('name')} *
        </label>
        <input
          id="contact-name"
          type="text"
          required
          className="input"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div>
          <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '0.45rem' }}>
            {t('email')} *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            className="input"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="contact-phone" style={{ display: 'block', fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '0.45rem' }}>
            {t('phone')}
          </label>
          <input
            id="contact-phone"
            type="tel"
            className="input"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '0.45rem' }}>
          {t('message')} *
        </label>
        <textarea
          id="contact-message"
          required
          className="input"
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          style={{ resize: 'vertical', minHeight: '140px' }}
        />
      </div>

      {state === 'error' && (
        <div style={{ padding: '0.85rem 1rem', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '0.5rem' }}>
          <p style={{ color: '#ef4444', fontSize: '0.88rem', margin: 0 }}>
            {errorMessage || t('error')}{' '}
            <a href={MAILTO_FALLBACK} style={{ textDecoration: 'underline', color: '#ef4444' }}>
              {isAm ? 'ኢሜይል መተግበሪያን ይክፈቱ' : 'Open your email app'}
            </a>
          </p>
        </div>
      )}

      <button
        id="contact-submit"
        type="submit"
        disabled={state === 'sending'}
        className="btn btn-primary btn-pill"
        style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.9rem', opacity: state === 'sending' ? 0.7 : 1 }}
      >
        {state === 'sending' ? (
          <>
            <Loader2 size={18} aria-hidden="true" style={{ animation: 'spin 1s linear infinite' }} />
            <span>{t('sending')}</span>
          </>
        ) : (
          <>
            <span>{t('submit')}</span>
            <Send size={17} aria-hidden="true" />
          </>
        )}
      </button>

    </form>
  );
}

function ContactForm() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading form...</div>}>
      <ContactFormFields />
    </Suspense>
  );
}

export default function ContactPage() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const isAm = locale === 'am';

  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Hero */}
        <PageHero
          badge={isAm ? 'ያግኙን' : 'Get in touch'}
          title={t('title')}
          subtitle={t('subtitle')}
        />

        <section className="section">
          <div className="container-wide">
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '3rem',
              alignItems: 'start',
            }}>
              {/* Form */}
              <ScrollReveal>
                <div className="tech-card" style={{ padding: '2.5rem', borderRadius: 'var(--radius-xl)' }}>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                    {isAm ? 'መልእክት ይላኩልን' : 'Send us a message'}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1rem' }}>
                    {isAm ? 'በሥራ ቀናት በ24 ሰዓት ውስጥ ምላሽ እንሰጣለን።' : 'We reply within 24 hours on business days.'}
                  </p>
                  <ContactForm />
                </div>
              </ScrollReveal>

              {/* Details Card */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <ScrollReveal delay={80}>
                  <div className="tech-card" style={{ padding: '2.25rem', borderRadius: 'var(--radius-xl)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0 }}>
                      {t('channels.title')}
                    </h2>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div className="icon-box" style={{ width: '44px', height: '44px' }}>
                        <Mail size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          {t('form.email')}
                        </div>
                        <a href={`mailto:${SITE_EMAIL}`} style={{ color: 'var(--brand-primary)', fontWeight: 700, fontSize: '1rem' }}>
                          {SITE_EMAIL}
                        </a>
                      </div>
                    </div>

                    {SITE_PHONES.map((phone) => (
                      <div key={phone.href} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div className="icon-box" style={{ width: '44px', height: '44px' }}>
                          <Phone size={20} aria-hidden="true" />
                        </div>
                        <div>
                          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {t('form.phone')}
                          </div>
                          <a href={`tel:${phone.href}`} style={{ color: 'var(--brand-primary)', fontWeight: 700, fontSize: '1rem' }}>
                            {phone.display}
                          </a>
                        </div>
                      </div>
                    ))}

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div className="icon-box" style={{ width: '44px', height: '44px' }}>
                        <MapPin size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          {t('location.title')}
                        </div>
                        <p style={{ color: 'var(--text-primary)', margin: 0, fontWeight: 600, fontSize: '1rem' }}>
                          {t('location.address')}
                        </p>
                      </div>
                    </div>

                    <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                        {isAm ? 'ማህበራዊ ገጾች' : 'Follow us'}
                      </div>
                      <SocialLinks variant="card" />
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
