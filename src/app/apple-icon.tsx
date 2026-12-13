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
          background: '#0E1A2B',
          borderRadius: '36px',
        }}
      >
        <svg width="124" height="124" viewBox="0 0 100 100" fill="none">
          <path d="M72 24C30 12 24 46 50 50C76 54 70 88 28 76" fill="none" stroke="#F6F4EE" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="35.5" cy="31" r="6" fill="#F6F4EE" />
          <circle cx="50" cy="50" r="6" fill="#F6F4EE" />
          <circle cx="64.5" cy="69" r="6" fill="#F6F4EE" />
          <circle cx="28" cy="76" r="6" fill="#0E1A2B" stroke="#F6F4EE" strokeWidth="4" />
          <circle cx="72" cy="24" r="10" fill="#F5A623" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
