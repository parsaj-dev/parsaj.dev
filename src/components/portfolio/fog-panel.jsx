// Reusable modal panel - used by the cloud labels (about/skills/etc), the
// project "Read More" buttons and the Guide menu. Same shape for all of them:
//
//   { label, color, accent, body: ({ Section, P, Tag, Row, Job, A }) => JSX }
//
// It is a real dialog: focus moves into it on open and back to whatever
// opened it on close, Tab stays inside, and Escape or a click on the fog
// closes it.
//
// The "fog" comes from a stack of overlapping radial gradients that drift
// across the screen via the `fogDrift` keyframe.

import { useEffect, useRef, useState } from 'react';
import { FONTS } from '../../theme.js';
import { PANEL_COMPONENTS } from './panel-typography.jsx';

const FOG_LAYERS = 6;
const CLOSE_MS = 420;
const FOCUSABLE = 'a[href], button, [tabindex="0"]';

export default function FogPanel({ data, onClose }) {
  const [mounted, setMounted] = useState(false);
  const [closing, setClosing] = useState(false);
  const panelRef = useRef(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const t = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(t);
  }, []);

  // Take focus on open, hand it back on close.
  useEffect(() => {
    const opener = document.activeElement;
    panelRef.current?.focus();
    return () => {
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);

  // Play the closing animation, then tell the parent to unmount us.
  useEffect(() => {
    if (!closing) return;
    const t = setTimeout(() => onCloseRef.current(), CLOSE_MS);
    return () => clearTimeout(t);
  }, [closing]);

  const close = () => setClosing(true);

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      close();
      return;
    }
    if (e.key !== 'Tab') return;
    // keep Tab inside the panel
    const stops = [...panelRef.current.querySelectorAll(FOCUSABLE)];
    const first = stops[0];
    const last = stops[stops.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const opening = mounted && !closing;

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- the backdrop click is a mouse shortcut; Escape and the Close button do the same job
    <div
      className="fog"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 300,
        '--panel-light': data.color,
        '--panel-accent': data.accent,
      }}
      onClick={close}
      onKeyDown={onKeyDown}
    >
      {/* darkening backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'var(--panel-backdrop)',
          backdropFilter: 'blur(2px)',
          opacity: opening ? 1 : 0,
          transition: 'opacity 0.4s ease',
        }}
      />

      {/* drifting fog gradients */}
      {Array.from({ length: FOG_LAYERS }).map((_, i) => (
        <div
          key={i}
          className="fog-layer"
          style={{
            position: 'absolute',
            top: `${-10 + (i * 18) % 100}%`,
            left: `${-30 + (i * 23) % 60}%`,
            width: '180%',
            height: '60%',
            animation: `fogDrift ${20 + i * 4}s linear infinite`,
            animationDelay: `-${i * 3}s`,
            opacity: opening ? (0.7 - i * 0.06) : 0,
            transition: 'opacity 0.5s ease',
            filter: 'blur(8px)',
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* the panel itself */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/click-events-have-key-events -- only stops clicks inside the panel from reaching the backdrop */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="fog-panel-title"
        tabIndex={-1}
        className="fog-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: opening
            ? 'translate(-50%, -50%) scale(1)'
            : 'translate(-50%, -50%) scale(0.7)',
          opacity: opening ? 1 : 0,
          transition: 'transform 0.45s cubic-bezier(.2,.9,.3,1.2), opacity 0.35s ease',
          width: 'min(720px, 92vw)',
          maxHeight: '82dvh',
          border: '3px solid var(--panel-accent)',
          borderRadius: 8,
          boxShadow: '0 12px 0 rgba(0,0,0,0.18), 0 28px 60px rgba(0,0,0,0.35)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          outline: 'none',
        }}
      >
        <div
          style={{
            padding: '12px 16px 12px 20px',
            background: 'var(--panel-bar)',
            color: '#fff',
            fontFamily: FONTS.pixel,
            fontSize: 14,
            letterSpacing: '0.5px',
            textShadow: '1px 1px 0 rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            borderBottom: '2px solid rgba(0,0,0,0.25)',
          }}
        >
          <h2 id="fog-panel-title" style={{ margin: 0, fontSize: 'inherit', fontWeight: 400, lineHeight: 1.4 }}>
            <span aria-hidden="true">☁ </span>
            {data.label}
          </h2>
          <button
            type="button"
            onClick={close}
            style={{
              background: 'rgba(0,0,0,0.22)',
              border: '2px solid rgba(0,0,0,0.35)',
              color: '#fff',
              fontFamily: FONTS.pixel,
              fontSize: 10,
              padding: '8px 10px',
              cursor: 'pointer',
              letterSpacing: '0.5px',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            <span aria-hidden="true">✕ </span>CLOSE
          </button>
        </div>

        <div
          // focusable so long panels can be scrolled from the keyboard
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          className="fog-panel-body"
          style={{ padding: '20px 28px 28px 28px', overflowY: 'auto', flex: 1, userSelect: 'text' }}
        >
          {data.body(PANEL_COMPONENTS)}
        </div>
      </div>
    </div>
  );
}
