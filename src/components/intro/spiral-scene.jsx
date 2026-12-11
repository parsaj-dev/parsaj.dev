// The spiral the player walks along. Geometry comes from lib/spiral.js: the
// path is sampled into points and the character moves by arc length, so the
// pace is even from the outer turn to the center.
//
// Three milestones along the path report back up to App:
//    0.32  → name reveal
//    0.66  → links reveal
//    0.985 → mystery box reached → opens after a short shake
//
// One requestAnimationFrame loop does everything that changes per frame: it
// advances the walk, moves the character with a transform, and redraws the
// star trail. Progress lives in a ref, so React only re-renders for the few
// things that are real state (walk frame, facing, the box shaking).

import { useEffect, useMemo, useRef, useState } from 'react';
import { Character } from '../pixel/character.jsx';
import { MysteryBox } from '../pixel/mystery-box.jsx';
import { CANVAS_THEMES, FONTS } from '../../theme.js';
import { MILESTONES, buildSpiral, positionAt, trailAlpha } from '../../lib/spiral.js';
import useHoldToWalk from '../../hooks/use-hold-to-walk.js';
import useViewportSize from '../../hooks/use-viewport-size.js';
import useTheme from '../../hooks/use-theme.jsx';
import useTimers from '../../hooks/use-timers.js';

const LOOK_UP_MS = 1400;
const BOX_SHAKE_DELAY_MS = 600;
const BOX_OPEN_DELAY_MS = 1700;

export default function SpiralScene({
  active,
  onNameReveal,
  onLinksReveal,
  onBoxOpen,
  walkSpeed = 0.085,
}) {
  const { theme } = useTheme();
  const dims = useViewportSize();
  const spiral = useMemo(() => buildSpiral(dims.w, dims.h), [dims]);
  const holding = useHoldToWalk(active);

  const [lookUp, setLookUp] = useState(false);
  const [boxOpening, setBoxOpening] = useState(false);
  const [flip, setFlip] = useState(false);
  const [started, setStarted] = useState(false);

  const canvasRef = useRef(null);
  const charRef = useRef(null);
  const progressRef = useRef(0);
  const firedRef = useRef({ name: false, links: false, box: false });
  const { later } = useTimers();

  // Everything the frame loop reads that can change between renders. Keeping
  // it in a ref means the loop is only restarted when the geometry changes.
  const live = useRef({});
  useEffect(() => {
    live.current = { holding, active, walkSpeed, theme, onNameReveal, onLinksReveal, onBoxOpen };
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = dims.w * dpr;
    canvas.height = dims.h * dpr;
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const glance = () => {
      setLookUp(true);
      later(() => setLookUp(false), LOOK_UP_MS);
    };

    // Milestones fire once each, in order.
    const checkMilestones = (p, pos) => {
      const fired = firedRef.current;
      const now = live.current;
      if (!fired.name && p >= MILESTONES.name) {
        fired.name = true;
        glance();
        now.onNameReveal({ x: pos.x, y: pos.y });
      }
      if (!fired.links && p >= MILESTONES.links) {
        fired.links = true;
        glance();
        now.onLinksReveal({ x: pos.x, y: pos.y });
      }
      if (!fired.box && p >= MILESTONES.box) {
        fired.box = true;
        later(() => setBoxOpening(true), BOX_SHAKE_DELAY_MS);
        later(() => live.current.onBoxOpen(), BOX_OPEN_DELAY_MS);
      }
    };

    const drawTrail = (t, walked) => {
      if (!ctx) return;
      const look = CANVAS_THEMES[live.current.theme] || CANVAS_THEMES.dark;
      ctx.clearRect(0, 0, dims.w, dims.h);
      ctx.globalCompositeOperation = look.blend;
      for (const s of spiral.stars) {
        const lit = trailAlpha(s.arc, walked);
        if (lit <= 0) continue;
        const a = lit * (0.55 + 0.45 * Math.sin(t * s.speed + s.phase));
        for (const [radius, strength] of look.trailPasses) {
          ctx.fillStyle = `rgba(${look.trail}, ${strength * a})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    let raf;
    let last = performance.now();
    const start = last;
    let facingLeft = false;
    let hasWalked = false;
    const frame = (now) => {
      // Clamp the step so a background tab does not teleport the walker.
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;

      const { holding: held, active: on, walkSpeed: speed } = live.current;
      if (held && on) {
        progressRef.current = Math.min(1, progressRef.current + dt * speed);
        if (!hasWalked) {
          hasWalked = true;
          setStarted(true);
        }
      }
      const p = progressRef.current;
      const pos = positionAt(spiral, p);

      if (charRef.current) {
        charRef.current.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -100%)`;
      }
      if (Math.cos(pos.angle) < 0 !== facingLeft) {
        facingLeft = !facingLeft;
        setFlip(facingLeft);
      }
      checkMilestones(p, pos);
      drawTrail((now - start) / 1000, p * spiral.totalLen);

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [dims, spiral, later]);

  const walkFrame = useWalkCycle(holding);
  const charFrame = lookUp ? 'lookUp' : holding ? walkFrame : 'idle';
  const [endX, endY] = spiral.endPoint;

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: active ? 'auto' : 'none',
        cursor: holding ? 'grabbing' : 'grab',
        // the whole surface is the walk button on touch screens, so the
        // browser must not treat a long press as a scroll or a zoom
        touchAction: 'none',
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      />

      {/* tiny golden marker dot under the box */}
      <div
        style={{
          position: 'absolute',
          left: endX - 3,
          top: endY - 3,
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: 'rgba(255,220,120,0.9)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: endX,
          top: endY,
          transform: 'translate(-50%, calc(-100% + 12px))',
        }}
      >
        <MysteryBox scale={4} shake={boxOpening} />
      </div>

      <div
        ref={charRef}
        data-walker
        style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none', willChange: 'transform' }}
      >
        <Character frame={charFrame} scale={3} flip={flip} />
      </div>

      <HoldHint visible={!started} />
    </div>
  );
}

// Two-frame walk cycle while holding, idle otherwise.
function useWalkCycle(holding) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!holding) return;
    const iv = setInterval(() => setStep((s) => 1 - s), 180);
    return () => clearInterval(iv);
  }, [holding]);
  return step === 0 ? 'walkA' : 'walkB';
}

function HoldHint({ visible }) {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: '12%',
        left: 0,
        right: 0,
        textAlign: 'center',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.5s ease',
        color: 'var(--ui-ink)',
        fontFamily: FONTS.mono,
        fontSize: 13,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        pointerEvents: 'none',
      }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '8px 18px',
          border: '1px solid var(--ui-pill-border)',
          borderRadius: 999,
          background: 'var(--ui-pill-bg)',
          backdropFilter: 'blur(6px)',
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: 4,
            background: 'var(--ui-accent)',
            animation: 'blink 1.6s infinite',
          }}
        />
        Hold to walk
      </span>
      <div style={{ marginTop: 10, fontSize: 10, letterSpacing: '0.12em', opacity: 0.7 }}>
        mouse, touch or space bar
      </div>
    </div>
  );
}
