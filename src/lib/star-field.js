// The math behind the star field: how a star is born, how it drifts, and how
// far the pointer's "gravity well" shoves it. Kept apart from the canvas code
// so it can be tested with plain numbers.

// How far (px) from the pointer a star still feels it.
export const WELL_RADIUS = 340;

// `random` is injectable so tests can pass a fixed sequence.
export function createStars(count, width, height, random = Math.random) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: random() * width,
      y: random() * height,
      baseSize: 0.25 + random() * 0.45,
      phase: random() * Math.PI * 2,
      speed: 0.6 + random() * 2.4,
      colorIdx: Math.floor(random() * 6),
      vx: (random() - 0.5) * 0.05,
      vy: (random() - 0.5) * 0.05,
      depth: 0.3 + random() * 0.9, // how strongly the star reacts to the well
    });
  }
  return stars;
}

// Advance one frame of slow drift, wrapping a little past each edge so stars
// never pop in or out inside the visible area.
export function driftStar(star, width, height, margin = 10) {
  star.x += star.vx;
  star.y += star.vy;
  if (star.x < -margin) star.x = width + margin;
  if (star.x > width + margin) star.x = -margin;
  if (star.y < -margin) star.y = height + margin;
  if (star.y > height + margin) star.y = -margin;
}

// 0..1: how much a star at distance d from the pointer is affected.
export function wellInfluence(d, depth, wellActive = 1) {
  return Math.max(0, 1 - d / WELL_RADIUS) * depth * wellActive;
}

// Displacement of a star that sits (dx, dy) away from the pointer.
//   attract - pulled toward the pointer
//   repel   - pushed straight away from it
//   swirl   - pushed sideways, so stars orbit the pointer
export function wellOffset(dx, dy, influence, strength, mode) {
  if (influence <= 0 || strength <= 0) return { ox: 0, oy: 0 };
  const d = Math.hypot(dx, dy) + 0.5;
  const f = strength * influence * 0.55;
  if (mode === 'repel') return { ox: (dx / d) * f, oy: (dy / d) * f };
  if (mode === 'swirl') return { ox: (-dy / d) * f * 1.1, oy: (dx / d) * f * 1.1 };
  return { ox: -(dx / d) * f, oy: -(dy / d) * f };
}

// Outward shove applied to every star when the mystery box bursts. `t` is
// seconds since the burst began; stars near the center move the most.
export function blastOffset(x, y, cx, cy, t) {
  if (t <= 0) return { ex: 0, ey: 0 };
  const power = Math.min(1, t * 1.4) * 1400 * Math.pow(t, 1.6);
  const dx = x - cx;
  const dy = y - cy;
  const d = Math.hypot(dx, dy) + 1;
  const blast = power / (d + 30);
  return { ex: (dx / d) * blast, ey: (dy / d) * blast };
}

// Field opacity t seconds after load: dark for a beat, then an uneven,
// flickering fade-in that settles by about 3.6s.
export function loadOpacity(t) {
  if (t < 0.4) return 0;
  const base = Math.min(1, (t - 0.4) / 3.2);
  const flicker = (Math.sin(t * 11.3) * 0.5 + Math.sin(t * 5.1 + 1.4) * 0.5) * 0.35 * (1 - base);
  let opacity = Math.max(0, Math.min(1, base + flicker));
  if (t < 2.5 && Math.sin(t * 17 + Math.cos(t * 3)) > 0.92) opacity *= 0.3;
  return opacity;
}

export function hexWithAlpha(hex, a) {
  if (hex[0] !== '#') return hex;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, a))})`;
}
