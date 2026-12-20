import { ExternalLink } from 'lucide-react';
import DeviceMockup from './DeviceMockup';

interface ProjectCardProps {
  title: string;
  category: string;
  desc: string;
  tags: string[];
  icon: string;
  desktopScreenshotSrc?: string;
  mobileScreenshotSrc?: string;
  fitScreenshots?: 'cover' | 'contain';
  liveUrl?: string;
  liveLabel?: string;
}

export default function ProjectCard({
  title,
  category,
  desc,
  tags,
  icon,
  desktopScreenshotSrc,
  mobileScreenshotSrc,
  fitScreenshots = 'cover',
  liveUrl,
  liveLabel = 'View live project',
}: ProjectCardProps) {
  return (
    <article
      className="tech-card project-card"
      tabIndex={0}
      aria-label={title}
      style={{
        overflow: 'hidden',
        borderRadius: 'var(--radius-xl)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      {/* DeviceMockup Showcase Header */}
      <div
        style={{
          background: 'linear-gradient(145deg, var(--bg-secondary) 0%, var(--bg-gold-soft) 100%)',
          padding: '1.35rem 1rem 0.75rem',
          borderBottom: '1px solid var(--border-color)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-30px',
            right: '-30px',
            width: '160px',
            height: '160px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(245, 158, 11, 0.2) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '510px', margin: '0 auto' }}>
          <DeviceMockup
            headline={title}
            subtext={category}
            ctaLabel={icon}
            desktopScreenshotSrc={desktopScreenshotSrc}
            mobileScreenshotSrc={mobileScreenshotSrc}
            fitScreenshots={fitScreenshots}
            compact
          />
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '1.75rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: '800',
              color: 'var(--brand-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            {category}
          </span>
        </div>

        <h3
          style={{
            fontSize: '1.25rem',
            fontWeight: '800',
            marginBottom: '0.65rem',
            color: 'var(--text-primary)',
            letterSpacing: '-0.01em',
          }}
        >
          {title}
        </h3>

        <p
          style={{
            fontSize: '1rem',
            color: 'var(--text-secondary)',
            lineHeight: '1.65',
            flex: 1,
            marginBottom: '1.25rem',
          }}
        >
          {desc}
        </p>

        {/* Bottom-anchored tags & optional live link */}
        {(tags.length > 0 || liveUrl) && (
          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {tags.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {liveUrl && (
              <div>
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-pill"
                  style={{ fontSize: '0.88rem', padding: '0.55rem 1.15rem' }}
                >
                  <span>{liveLabel}</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
