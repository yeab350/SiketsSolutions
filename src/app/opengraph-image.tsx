import { ImageResponse } from 'next/og';

export const alt = 'Siket Solutions — Your success, built digitally.';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #071428 0%, #0F2D6B 65%, #1A3F86 100%)',
          color: '#FFFFFF',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Top bar: Node path S mark + SIKET SOLUTIONS */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <svg width="88" height="88" viewBox="0 0 100 100" fill="none">
            <path d="M72 24C30 12 24 46 50 50C76 54 70 88 28 76" fill="none" stroke="#F6F4EE" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="35.5" cy="31" r="6" fill="#F6F4EE" />
            <circle cx="50" cy="50" r="6" fill="#F6F4EE" />
            <circle cx="64.5" cy="69" r="6" fill="#F6F4EE" />
            <circle cx="28" cy="76" r="6" fill="#0E1A2B" stroke="#F6F4EE" strokeWidth="4" />
            <circle cx="72" cy="24" r="10" fill="#F5A623" />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '44px', fontWeight: 800, letterSpacing: '0.06em', lineHeight: 1 }}>
              SIKET
            </span>
            <span style={{ fontSize: '18px', fontWeight: 600, letterSpacing: '0.34em', color: '#CBD5E1' }}>
              SOLUTIONS
            </span>
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '880px' }}>
          <div style={{ fontSize: '64px', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            Your success, built digitally.
          </div>
          <div style={{ fontSize: '26px', color: '#CBD5E1', lineHeight: 1.4 }}>
            Websites, web &amp; mobile apps, Google Business Profiles, and local SEO in Addis Ababa.
          </div>
        </div>

        {/* Bottom badge */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 24px',
              borderRadius: '9999px',
              background: 'rgba(251, 191, 36, 0.16)',
              border: '2px solid #FBBF24',
              color: '#FBBF24',
              fontSize: '20px',
              fontWeight: 700,
            }}
          >
            Addis Ababa, Ethiopia
          </div>
          <div style={{ fontSize: '22px', color: '#FBBF24', fontWeight: 700 }}>
            siketsolutions.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
