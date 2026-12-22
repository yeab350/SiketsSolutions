/**
 * Circular avatar for team members.
 * Renders the member's portrait from /Images when available, falling back to initials.
 */
import type { CSSProperties } from 'react';
import Image from 'next/image';

const TEAM_PHOTOS: Record<string, { src: string; objectPosition: string }> = {
  hasset: { src: '/Images/Hasset.JPG', objectPosition: '50% 52%' },
  arsema: { src: '/Images/Arsema.JPG', objectPosition: '46% 38%' },
  noah: { src: '/Images/Noah.jpeg', objectPosition: '50% 35%' },
  redeat: { src: '/Images/Redeat.jpg', objectPosition: '48% 40%' },
  yeab: { src: '/Images/Yeab.jpg', objectPosition: '50% 38%' },
  stefan: { src: '/Images/Stef.jpg', objectPosition: '50% 36%' },
};

interface TeamAvatarProps {
  id: string;
  name: string;
  size: number;
  fontSize?: string;
  style?: CSSProperties;
}

export default function TeamAvatar({ id, name, size, fontSize = '1rem', style }: TeamAvatarProps) {
  const photo = TEAM_PHOTOS[id];
  const initials = name
    .split(/\s+/)
    .map((part) => [...part][0] ?? '')
    .join('')
    .toUpperCase();

  return (
    <div
      aria-hidden={photo ? undefined : true}
      className="team-avatar-badge"
      style={{
        position: 'relative',
        width: `${size}px`,
        height: `${size}px`,
        aspectRatio: '1',
        borderRadius: '50%',
        overflow: 'hidden',
        background: 'linear-gradient(145deg, #0F2D6B, #173D80)',
        border: '2px solid #D97706',
        color: '#FBBF24',
        display: 'grid',
        placeItems: 'center',
        fontSize,
        fontWeight: 800,
        margin: '0 auto',
        ...style,
      }}
    >
      {photo ? (
        <Image
          src={photo.src}
          alt={name}
          fill
          sizes={`${size}px`}
          loading="lazy"
          style={{
            objectFit: 'cover',
            objectPosition: photo.objectPosition,
          }}
        />
      ) : (
        initials
      )}
    </div>
  );
}
