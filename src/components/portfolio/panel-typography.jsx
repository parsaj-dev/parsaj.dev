// Tiny render helpers passed into the `body()` of every CLOUD_CONTENT and
// PROJECT_DETAILS entry. Centralizing them here means data files stay free of
// inline styling and look more like prose.
//
// Colors are CSS variables set on the panel (see styles/panel.css), so the
// same helpers read on the light paper panel and on the dark one.

import { FONTS } from '../../theme.js';

const ACCENT = 'var(--panel-accent)';
const ACCENT_INK = 'var(--panel-accent-ink)';
const INK = 'var(--panel-ink)';
const MUTED = 'var(--panel-muted)';

// Variations on the body paragraph: a slightly larger opening line, and the
// small grey line that sits under it.
const TONES = {
  lead: { fontSize: 14, marginBottom: 6 },
  meta: { fontSize: 11.5, color: MUTED, marginBottom: 16 },
};

export function Section({ title }) {
  return (
    <h3
      style={{
        fontFamily: FONTS.pixel,
        fontSize: 13,
        fontWeight: 400,
        color: ACCENT_INK,
        margin: '22px 0 10px 0',
        letterSpacing: '0.5px',
        textTransform: 'uppercase',
        borderBottom: `2px dashed color-mix(in srgb, ${ACCENT} 35%, transparent)`,
        paddingBottom: 8,
      }}
    >
      {title}
    </h3>
  );
}

export function P({ children, tone }) {
  return (
    <p
      style={{
        fontFamily: FONTS.mono,
        fontSize: 13,
        lineHeight: 1.75,
        color: INK,
        margin: '0 0 12px 0',
        ...TONES[tone],
      }}
    >
      {children}
    </p>
  );
}

export function A({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: ACCENT_INK, fontWeight: 700 }}>
      {children}
    </a>
  );
}

export function Row({ children }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0 16px 0' }}>{children}</div>;
}

export function Tag({ children }) {
  return (
    <span
      style={{
        fontFamily: FONTS.mono,
        fontSize: 11,
        padding: '5px 10px',
        background: 'var(--panel-tag-bg)',
        border: `1.5px solid color-mix(in srgb, ${ACCENT} 40%, transparent)`,
        color: INK,
        borderRadius: 3,
        letterSpacing: '0.04em',
        boxShadow: `0 2px 0 color-mix(in srgb, ${ACCENT} 20%, transparent)`,
      }}
    >
      {children}
    </span>
  );
}

export function Job({ company, title, when, where, children }) {
  return (
    <div
      style={{
        margin: '0 0 22px 0',
        padding: '14px 16px',
        background: 'var(--panel-card-bg)',
        border: `1.5px solid color-mix(in srgb, ${ACCENT} 20%, transparent)`,
        borderLeft: `4px solid ${ACCENT}`,
        borderRadius: 3,
      }}
    >
      <h3
        style={{
          fontFamily: FONTS.pixel,
          fontSize: 11,
          fontWeight: 400,
          lineHeight: 1.5,
          color: ACCENT_INK,
          letterSpacing: '0.5px',
          margin: '0 0 4px 0',
        }}
      >
        {company}
      </h3>
      <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: INK, marginBottom: 2 }}>
        {title}
      </div>
      <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: MUTED, marginBottom: 10 }}>
        {when} · {where}
      </div>
      <div>{children}</div>
    </div>
  );
}

export const PANEL_COMPONENTS = { Section, P, A, Row, Tag, Job };
