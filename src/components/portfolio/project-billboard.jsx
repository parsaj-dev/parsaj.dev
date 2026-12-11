// Two pieces:
//   - <ProjectPost>  the wooden post (always low z so an expanded sign never
//                    raises its post above neighbouring signs)
//   - <ProjectSign>  the actual interactive sign. Its face is one button that
//                    opens and closes it; the opened part holds the links.
//
// `kind` selects one of the five "frames" - each frame has a slightly different
// header color and shadow so the five projects feel like distinct objects in
// the world rather than a uniform UI list.

import { useId } from 'react';
import { FONTS } from '../../theme.js';

// Frame styles per `kind` from data/projects.js.
const FRAMES = {
  billboard: { head: '#7a4a26', body: '#f6e6c5', shadow: '0 8px 0 #4f2e15, 0 12px 24px rgba(0,0,0,0.25)', border: '3px solid #4f2e15' },
  shop:      { head: '#b94336', body: '#fbf2dd', shadow: '0 8px 0 #6a261c, 0 12px 24px rgba(0,0,0,0.25)', border: '3px solid #6a261c' },
  scroll:    { head: '#c79360', body: '#fdf4d4', shadow: '0 8px 0 #7a4a26, 0 12px 24px rgba(0,0,0,0.25)', border: '3px solid #7a4a26' },
  book:      { head: '#3a3a7a', body: '#e7e3ff', shadow: '0 8px 0 #20204a, 0 12px 24px rgba(0,0,0,0.30)', border: '3px solid #20204a' },
  plaque:    { head: '#5a4a2a', body: '#f4ebd1', shadow: '0 8px 0 #2e2410, 0 12px 24px rgba(0,0,0,0.25)', border: '3px solid #2e2410' },
};

// Width metrics. The mobile vignettes hand `compact` so a billboard plus its
// expanded panel still fit comfortably inside ~360px viewports. The
// `expandedPanel` value is the maxHeight cap on the expand animation; it must
// be at least as tall as the description text wraps in the given width,
// otherwise the panel's `overflow: hidden` clips the buttons.
const SIZES = {
  full:    { width: 260, expanded: 360, spacer: 230, postH: 64, expandedPanel: 300, shotOpen: 150 },
  compact: { width: 210, expanded: 290, spacer: 200, postH: 54, expandedPanel: 460, shotOpen: 120 },
};

export function ProjectPost({ project, compact }) {
  const S = compact ? SIZES.compact : SIZES.full;
  return (
    <div
      style={{
        position: 'relative',
        width: S.width,
        transform: `rotate(${project.rotate}deg)`,
        transformOrigin: 'top center',
        pointerEvents: 'none',
      }}
    >
      {/* spacer so the post hangs below the sign's bounding box */}
      <div style={{ height: S.spacer, visibility: 'hidden' }} />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '92%',
          transform: 'translateX(-50%)',
          width: 14,
          height: S.postH,
          background: 'linear-gradient(180deg, #7a4a26 0%, #4f2e15 100%)',
          borderLeft:  '2px solid #2d1809',
          borderRight: '2px solid #2d1809',
          boxShadow: '2px 2px 0 rgba(0,0,0,0.18)',
        }}
      />
    </div>
  );
}

// Labels for the entries of `project.links`.
const LINK_LABELS = { live: 'VISIT', code: 'CODE' };

const ACTION = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  fontFamily: FONTS.pixel,
  fontSize: 9,
  padding: '9px 12px',
  border: '2px solid rgba(0,0,0,0.45)',
  boxShadow: '0 3px 0 rgba(0,0,0,0.35)',
  letterSpacing: '0.5px',
  cursor: 'pointer',
  textDecoration: 'none',
};

export function ProjectSign({ project, expanded, onToggle, onReadMore, compact }) {
  const { name, tagline, description, tech, accent, kind, rotate, links, shot } = project;
  const S = compact ? SIZES.compact : SIZES.full;
  const F = FRAMES[kind] || FRAMES.billboard;
  const detailsId = useId();

  return (
    <div
      style={{
        position: 'relative',
        width: expanded ? S.expanded : S.width,
        transition: 'width 0.35s cubic-bezier(.2,.9,.3,1.2), transform 0.35s ease',
        transform: `rotate(${expanded ? 0 : rotate}deg) translateY(${expanded ? '-8px' : '0'})`,
        transformOrigin: 'top center',
        fontFamily: FONTS.mono,
      }}
    >
      <div
        className="sign-face"
        style={{
          position: 'relative',
          background: F.body,
          border: F.border,
          boxShadow: F.shadow,
          borderRadius: 4,
          overflow: 'hidden',
        }}
      >
        <button
          type="button"
          className="plain-button"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-controls={detailsId}
          style={{ width: '100%', fontFamily: FONTS.mono }}
        >
          {/* header bar - title + accent diamond */}
          <span
            style={{
              background: F.head,
              color: '#fff8e1',
              padding: '8px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              fontFamily: FONTS.pixel,
              fontSize: 10,
              lineHeight: 1.5,
              letterSpacing: '0.5px',
              textShadow: '1px 1px 0 rgba(0,0,0,0.4)',
              borderBottom: '2px solid rgba(0,0,0,0.25)',
            }}
          >
            <span>{name}</span>
            <span
              aria-hidden="true"
              style={{
                flexShrink: 0,
                width: 14,
                height: 14,
                background: accent,
                border: '2px solid rgba(0,0,0,0.4)',
                transform: expanded ? 'rotate(45deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s',
              }}
            />
          </span>

          {/* project shot, cropped to its top edge */}
          <span
            style={{
              display: 'block',
              height: expanded ? S.shotOpen : 100,
              transition: 'height 0.35s ease',
              background: accent,
              borderBottom: '2px solid rgba(0,0,0,0.18)',
            }}
          >
            <img
              src={shot}
              alt=""
              loading="lazy"
              style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
            />
          </span>

          <span style={{ display: 'block', padding: '12px 14px 0 14px' }}>
            <span style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#3a2a16', lineHeight: 1.4 }}>
              {tagline}
            </span>
            <span
              aria-hidden="true"
              style={{ display: 'block', fontSize: 10, color: '#6b4d2c', margin: '6px 0 12px', letterSpacing: '0.05em' }}
            >
              {expanded ? '▾ close' : '▸ open'}
            </span>
          </span>
        </button>

        {/* expandable section. `visibility` keeps its links out of the tab
            order while it is folded away. */}
        <div
          id={detailsId}
          style={{
            maxHeight: expanded ? S.expandedPanel : 0,
            opacity: expanded ? 1 : 0,
            visibility: expanded ? 'visible' : 'hidden',
            overflow: 'hidden',
            padding: '0 14px',
            transition: 'max-height 0.4s ease, opacity 0.3s ease, visibility 0.4s',
          }}
        >
          <div style={{ fontSize: 11, color: '#4a3a26', lineHeight: 1.6, marginBottom: 10 }}>
            {description}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 12 }}>
            {tech.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: 9,
                  padding: '3px 6px',
                  background: 'rgba(0,0,0,0.08)',
                  border: '1px solid rgba(0,0,0,0.18)',
                  color: '#3a2a16',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {t}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 14 }}>
            {Object.entries(links).map(([type, url]) => (
              <a
                key={type}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${LINK_LABELS[type]} ${name} (opens in a new tab)`}
                style={{
                  ...ACTION,
                  background: `color-mix(in srgb, ${accent} 78%, #1c1206)`,
                  color: '#fff8e1',
                  textShadow: '1px 1px 0 rgba(0,0,0,0.35)',
                }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" style={{ display: 'block' }}>
                  <path d="M4 2 H10 V8" fill="none" stroke="#fff8e1" strokeWidth="1.6" />
                  <path d="M10 2 L3 9" fill="none" stroke="#fff8e1" strokeWidth="1.6" />
                </svg>
                {LINK_LABELS[type]}
              </a>
            ))}

            <button type="button" onClick={onReadMore} style={{ ...ACTION, background: '#f4ebd1', color: '#3a2a16' }}>
              READ MORE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
