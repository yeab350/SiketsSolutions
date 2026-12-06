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
        {/* Top bar: S mark + SIKET SOLUTIONS */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <svg width="76" height="76" viewBox="0 0 48 48" fill="none">
            <defs>
              <linearGradient id="og-g" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="55%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
            </defs>
            <path d="M42 4H19L4 17L23 25.5L29 20.5L15.5 16.5L23 11H35L42 4Z" fill="url(#og-g)" />
            <path d="M6 44H29L44 31L25 22.5L19 27.5L32.5 31.5L25 37H13L6 44Z" fill="url(#og-g)" />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '42px', fontWeight: 900, letterSpacing: '0.16em', lineHeight: 1 }}>
              SIKET
            </span>
            <div style={{ width: '260px', height: '3px', background: '#FBBF24', margin: '8px 0 6px' }} />
            <span style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '0.42em', color: '#F8FAFC' }}>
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
