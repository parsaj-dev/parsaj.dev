// Star field rendered into a single full-screen <canvas>.
//
// Why canvas and not SVG: at the default density (~700 stars) plus three glow
// passes per star, an SVG tree of that size kills frame rate on mid-range
// laptops. Canvas batches it into one paint per frame.
//
// The pointer acts as a moving "gravity well" - depending on `interaction`,
// stars either pull toward it, push away from it, or swirl around it. On
// `exploding`, the field is blasted outward from the screen center over ~1s,
// then fades. The math lives in lib/star-field.js; this file only draws.

import { useEffect, useRef } from 'react';
import { CANVAS_THEMES, STAR_PALETTES } from '../../theme.js';
import useTheme from '../../hooks/use-theme.jsx';
import {
  blastOffset,
  createStars,
  driftStar,
  hexWithAlpha,
  loadOpacity,
  wellInfluence,
  wellOffset,
} from '../../lib/star-field.js';

const WELL_TONES = {
  attract: '125, 249, 255',
  repel: '255, 110, 199',
  swirl: '180, 140, 255',
};

export default function GravityGrid({ exploding = false, fadeOut = false, tweaks = {} }) {
  const { theme } = useTheme();
  const canvasRef = useRef(null);

  // Props are mirrored into a ref so the draw loop below can run for the
  // whole life of the component without being torn down on every change.
  const live = useRef({ tweaks, theme });
  useEffect(() => {
    live.current = { tweaks, theme };
  }, [tweaks, theme]);

  const clock = useRef({ explodeStart: 0, fadeOutStart: 0 });
  useEffect(() => {
    if (exploding && !clock.current.explodeStart) clock.current.explodeStart = performance.now();
  }, [exploding]);
  useEffect(() => {
    if (fadeOut && !clock.current.fadeOutStart) clock.current.fadeOutStart = performance.now();
  }, [fadeOut]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // The well follows the pointer with a little lag (`smooth`) so it glides.
    const pointer = { x: W / 2, y: H / 2 };
    const smooth = { x: W / 2, y: H / 2 };
    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });

    let stars = [];
    let starCount = -1;
    const t0 = performance.now();
    let raf;

    const draw = () => {
      const now = performance.now();
      const t = (now - t0) / 1000;
      const tw = live.current.tweaks;
      const look = CANVAS_THEMES[live.current.theme] || CANVAS_THEMES.dark;

      if (tw.starDensity !== starCount) {
        starCount = tw.starDensity;
        stars = createStars(starCount, W, H);
      }

      smooth.x += (pointer.x - smooth.x) * 0.12;
      smooth.y += (pointer.y - smooth.y) * 0.12;

      const { explodeStart, fadeOutStart } = clock.current;
      const explodeT = explodeStart ? (now - explodeStart) / 1000 : 0;
      const wellActive = explodeT > 0 ? Math.max(0, 1 - explodeT * 1.4) : 1;
      let opacity = loadOpacity(t);
      if (fadeOutStart) opacity *= Math.max(0, 1 - (now - fadeOutStart) / 700);

      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = look.background;
      ctx.fillRect(0, 0, W, H);

      if (tw.showGrid) drawGrid(ctx, W, H, smooth, tw, wellActive, opacity, explodeT);

      // Soft halo around the pointer, colored by interaction mode.
      if (wellActive > 0 && opacity > 0.05) {
        const tone = look.wellTone || WELL_TONES[tw.interaction] || WELL_TONES.attract;
        const grad = ctx.createRadialGradient(smooth.x, smooth.y, 0, smooth.x, smooth.y, 280);
        grad.addColorStop(0, `rgba(${tone}, ${0.22 * opacity * wellActive})`);
        grad.addColorStop(0.45, `rgba(${tone}, ${0.06 * opacity * wellActive})`);
        grad.addColorStop(1, `rgba(${tone}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
      }

      // Stars - a few stacked discs each, per the theme's starPasses.
      const palette = STAR_PALETTES[look.palette || tw.palette] || STAR_PALETTES.cosmic;
      ctx.globalCompositeOperation = look.blend;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        driftStar(s, W, H);

        const dx = s.x - smooth.x;
        const dy = s.y - smooth.y;
        const influence = wellInfluence(Math.hypot(dx, dy), s.depth, wellActive);
        const { ox, oy } = wellOffset(dx, dy, influence, tw.mouseStrength, tw.interaction);
        const { ex, ey } = blastOffset(s.x, s.y, W / 2, H / 2, explodeT);
        const px = s.x + ox + ex;
        const py = s.y + oy + ey;

        const twinkle = tw.twinkle ? 0.55 + 0.45 * Math.sin(t * s.speed + s.phase) : 0.85;
        const alpha = Math.max(0, Math.min(1, twinkle * opacity * (1 - explodeT * 0.6)));
        const glow = 1 + influence * 1.6;
        const size = s.baseSize * (1 + influence * 0.8);
        const color = palette[s.colorIdx % palette.length];

        // Widest pass first: soft halo (the "blur" illusion), then the glow,
        // and last the small core, which is the only pass that is not boosted
        // near the pointer.
        const passes = look.starPasses;
        for (let k = 0; k < passes.length; k++) {
          const core = k === passes.length - 1;
          const [radius, strength] = passes[k];
          ctx.fillStyle = core
            ? hexWithAlpha(look.starCore || color, alpha * strength)
            : hexWithAlpha(color, alpha * strength * glow);
          ctx.beginPath();
          ctx.arc(px, py, size * radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
    />
  );
}

// Optional grid lines, bent by the same well as the stars. Off by default
// (see VISUALS.showGrid in config.js).
function drawGrid(ctx, W, H, well, tw, wellActive, opacity, explodeT) {
  const cell = 80 * (1 + Math.pow(explodeT, 2.4) * 8);
  const strength = tw.mouseStrength * wellActive * (tw.interaction === 'repel' ? -0.55 : 1);
  const distort = (x, y) => {
    const dx = x - well.x;
    const dy = y - well.y;
    const d = Math.hypot(dx, dy) + 1;
    const factor = 1 - (strength * 110) / (d + 60) / d;
    return [well.x + dx * factor, well.y + dy * factor];
  };
  const line = (from, to, step, at) => {
    ctx.beginPath();
    for (let v = from; v <= to; v += step) {
      const [px, py] = at(v);
      if (v === from) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  };

  ctx.lineWidth = 1;
  ctx.strokeStyle = `rgba(120, 150, 220, ${0.22 * opacity})`;
  for (let y = -cell * 4; y < H + cell * 4; y += cell) {
    line(-cell * 2, W + cell * 2, cell / 6, (x) => distort(x, y));
  }
  for (let x = -cell * 4; x < W + cell * 4; x += cell) {
    line(-cell * 2, H + cell * 2, cell / 6, (y) => distort(x, y));
  }
}
