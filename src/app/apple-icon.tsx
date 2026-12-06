import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0F2D6B',
          borderRadius: '36px',
        }}
      >
        <svg width="116" height="116" viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient id="g" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="55%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <path d="M42 4H19L4 17L23 25.5L29 20.5L15.5 16.5L23 11H35L42 4Z" fill="url(#g)" />
          <path d="M6 44H29L44 31L25 22.5L19 27.5L32.5 31.5L25 37H13L6 44Z" fill="url(#g)" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
