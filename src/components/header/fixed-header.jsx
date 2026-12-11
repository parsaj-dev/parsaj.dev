// Pinned name + social bar. Lives at the top of the screen once the rising
// animations land. Colors come from the theme's CSS variables, so the same
// markup reads on the paper intro, the star field, and the day or night sky.
//
// Two layouts:
//   desktop - full pills with hover-reveal URL strip
//   mobile  - compact icon-only pills, no hover reveal (taps are taps)
//
// Also exports the two "rising" payloads that fly up from the spiral, since
// they are the same name block and link row at a larger size.

import { useState } from 'react';
import { SOCIALS } from '../../data/socials.js';
import { FONTS } from '../../theme.js';
import { displayUrl } from '../../lib/format.js';
import useIsMobile from '../../hooks/use-is-mobile.js';

const PILL = {
  color: 'var(--ui-ink)',
  background: 'var(--ui-pill-bg)',
  border: '1px solid var(--ui-pill-border)',
  borderRadius: 8,
  backdropFilter: 'blur(8px)',
};

export default function FixedHeader({ namePinned, linksPinned }) {
  const isMobile = useIsMobile();

  // Compact metrics for phones; the desktop side keeps its original spacing.
  const m = isMobile
    ? { padX: 14, nameTop: 14, linksTop: 16, nameSize: 15, subSize: 8.5, subGap: 4, gap: 6 }
    : { padX: 36, nameTop: 28, linksTop: 32, nameSize: 22, subSize: 11,  subGap: 8, gap: 8 };

  return (
    <header>
      <div
        style={{
          position: 'fixed',
          top: m.nameTop,
          left: m.padX,
          opacity: namePinned ? 1 : 0,
          transition: 'opacity 0.25s ease, color 0.6s ease',
          zIndex: 200,
          pointerEvents: 'none',
          color: 'var(--ui-ink)',
          fontFamily: FONTS.pixel,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: m.nameSize,
            fontWeight: 400,
            letterSpacing: '0.5px',
            textShadow: 'var(--ui-name-shadow)',
            lineHeight: 1.2,
          }}
        >
          PARSA JAFARI
        </h1>
        <div
          style={{
            marginTop: m.subGap,
            fontSize: m.subSize,
            color: 'var(--ui-sub)',
            fontFamily: FONTS.mono,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
          }}
        >
          Software Developer
        </div>
      </div>

      <nav
        aria-label="Contact"
        style={{
          position: 'fixed',
          top: m.linksTop,
          right: m.padX,
          opacity: linksPinned ? 1 : 0,
          visibility: linksPinned ? 'visible' : 'hidden',
          transition: 'opacity 0.25s ease',
          zIndex: 200,
          display: 'flex',
          gap: m.gap,
        }}
      >
        {SOCIALS.map((s) =>
          isMobile ? <MobileSocialLink key={s.id} s={s} /> : <DesktopSocialLink key={s.id} s={s} />,
        )}
      </nav>
    </header>
  );
}

// Icon-only square. No hover state because phones do not hover; the URL
// would just steal width anyway.
function MobileSocialLink({ s }) {
  const Ic = s.icon;
  return (
    <a
      href={s.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={s.label}
      title={s.label}
      style={{
        ...PILL,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 34,
        height: 34,
        textDecoration: 'none',
      }}
    >
      <Ic />
    </a>
  );
}

function DesktopSocialLink({ s }) {
  const [open, setOpen] = useState(false);
  const Ic = s.icon;

  return (
    <a
      href={s.url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      style={{
        ...PILL,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '10px 14px',
        textDecoration: 'none',
        fontFamily: FONTS.mono,
        fontSize: 12,
        letterSpacing: '0.1em',
        transform: open ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'transform 0.3s ease, background 0.3s ease',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
      }}
    >
      <Ic />
      <span style={{ display: 'inline-block' }}>{s.label}</span>
      <span
        aria-hidden="true"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          maxWidth: open ? 200 : 0,
          marginLeft: open ? 8 : 0,
          paddingLeft: open ? 8 : 0,
          borderLeft: open ? '1px solid var(--ui-pill-border)' : '1px solid transparent',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          fontSize: 11.5,
          letterSpacing: '0.04em',
          textTransform: 'lowercase',
          opacity: open ? 0.75 : 0,
          transition: open
            ? 'max-width 0.7s linear, opacity 0.6s ease 0.1s, margin-left 0.7s linear, padding-left 0.7s linear, border-color 0.6s ease'
            : 'max-width 0.35s linear, opacity 0.25s ease, margin-left 0.35s linear, padding-left 0.35s linear, border-color 0.25s ease',
        }}
      >
        {displayUrl(s.url)}
      </span>
    </a>
  );
}

// ── Rising payloads - what flies up from the spiral into the header ─────────

export function RisingNameLabel({ isMobile }) {
  return (
    <div
      style={{
        fontFamily: FONTS.pixel,
        color: 'var(--ui-ink)',
        textAlign: 'center',
        textShadow: 'var(--ui-rise-glow)',
      }}
    >
      <div style={{ fontSize: isMobile ? 18 : 26, letterSpacing: '1px' }}>PARSA JAFARI</div>
      <div
        style={{
          marginTop: isMobile ? 6 : 10,
          fontSize: isMobile ? 9 : 12,
          fontFamily: FONTS.mono,
          letterSpacing: '0.3em',
          color: 'var(--ui-sub)',
        }}
      >
        SOFTWARE DEVELOPER
      </div>
    </div>
  );
}

export function RisingLinksRow({ isMobile }) {
  const chip = { ...PILL, display: 'inline-flex', alignItems: 'center', boxShadow: 'var(--ui-rise-shadow)' };
  return (
    <div style={{ display: 'flex', gap: isMobile ? 6 : 10, color: 'var(--ui-ink)' }}>
      {SOCIALS.map((s) => {
        const Ic = s.icon;
        // On mobile we preview the same icon-only square that pins in the header.
        if (isMobile) {
          return (
            <div key={s.id} style={{ ...chip, justifyContent: 'center', width: 34, height: 34 }}>
              <Ic />
            </div>
          );
        }
        return (
          <div
            key={s.id}
            style={{
              ...chip,
              gap: 8,
              padding: '10px 14px',
              fontFamily: FONTS.mono,
              fontSize: 12,
              letterSpacing: '0.1em',
            }}
          >
            <Ic /> {s.label}
          </div>
        );
      })}
    </div>
  );
}
