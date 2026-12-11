// Geometry for the intro spiral. Pure functions, no DOM, so the walk can be
// tested without a browser.
//
// The spiral is an Archimedean curve wound inward to the screen center. It is
// sampled into points, and a running arc length is kept alongside so that
// "progress" means distance walked, not angle. Without that the character
// would crawl on the outer turns and sprint near the middle.

export const TURNS = 2.5;
export const STAR_SPACING = 14;
const STEPS = 480;

// Walk progress (0..1) at which each reveal fires.
export const MILESTONES = { name: 0.32, links: 0.66, box: 0.985 };

export function buildSpiral(width, height) {
  const cx = width / 2;
  const cy = height / 2;
  const maxR = Math.min(width, height) * 0.32;
  const totalTheta = TURNS * 2 * Math.PI;
  const a = maxR / totalTheta;

  const points = [];
  for (let i = 0; i <= STEPS; i++) {
    const theta = (1 - i / STEPS) * totalTheta;
    const r = a * theta;
    points.push([
      cx + r * Math.cos(theta + Math.PI / 2),
      cy + r * Math.sin(theta + Math.PI / 2),
    ]);
  }

  const cumLen = [0];
  for (let i = 1; i < points.length; i++) {
    const dx = points[i][0] - points[i - 1][0];
    const dy = points[i][1] - points[i - 1][1];
    cumLen.push(cumLen[i - 1] + Math.hypot(dx, dy));
  }
  const totalLen = cumLen[cumLen.length - 1];

  const spiral = { points, cumLen, totalLen, endPoint: points[points.length - 1] };
  return { ...spiral, stars: placeStars(spiral) };
}

// Index of the first sample whose arc length reaches `target`, never below 1
// so callers can always read the segment [i - 1, i].
function segmentAt(cumLen, target) {
  let lo = 0;
  let hi = cumLen.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (cumLen[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return Math.max(1, lo);
}

// Point and heading at a given distance along the path.
function sampleAt({ points, cumLen }, arc) {
  const i = segmentAt(cumLen, arc);
  const span = Math.max(0.001, cumLen[i] - cumLen[i - 1]);
  const t = (arc - cumLen[i - 1]) / span;
  const [x1, y1] = points[i - 1];
  const [x2, y2] = points[i];
  return {
    x: x1 + (x2 - x1) * t,
    y: y1 + (y2 - y1) * t,
    dx: x2 - x1,
    dy: y2 - y1,
  };
}

// Where the walker stands at progress p (clamped to 0..1), and which way the
// path is heading there.
export function positionAt(spiral, p) {
  const arc = Math.max(0, Math.min(1, p)) * spiral.totalLen;
  const s = sampleAt(spiral, arc);
  return { x: s.x, y: s.y, angle: Math.atan2(s.dy, s.dx) };
}

// Trail markers every STAR_SPACING px of path. Size, twinkle phase and a small
// sideways jitter come from the marker's index, so the trail is identical on
// every visit and nothing here needs a random source.
function placeStars(spiral) {
  const stars = [];
  for (let id = 0, arc = 0; arc <= spiral.totalLen; id++, arc += STAR_SPACING) {
    const s = sampleAt(spiral, arc);
    const len = Math.hypot(s.dx, s.dy) + 0.001;
    const jitter = Math.sin(id * 1.317) * Math.cos(id * 0.713) * 2;
    stars.push({
      x: s.x + (s.dy / len) * jitter,
      y: s.y - (s.dx / len) * jitter,
      arc,
      size: 1 + (((id * 37) % 100) / 100) * 1.8 + (id % 11 === 0 ? 1.6 : 0),
      phase: (id * 0.583) % (Math.PI * 2),
      speed: 1.5 + (((id * 13) % 100) / 100) * 2,
    });
  }
  return stars;
}

// Opacity of a trail marker given how far the walker has gone. Markers ahead
// are fully lit; the ones just passed fade out over FADE_BEHIND px.
const FADE_BEHIND = 60;
export function trailAlpha(starArc, walkedArc) {
  const dist = starArc - walkedArc;
  if (dist > 0) return 1;
  return Math.max(0, (dist + FADE_BEHIND) / FADE_BEHIND);
}
