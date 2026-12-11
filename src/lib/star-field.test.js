import { expect, test } from 'vitest';
import {
  blastOffset,
  createStars,
  driftStar,
  hexWithAlpha,
  loadOpacity,
  WELL_RADIUS,
  wellInfluence,
  wellOffset,
} from './star-field.js';

test('the injected random sequence places the requested stars inside the field', () => {
  const width = 100;
  const height = 80;
  let sample = 0;
  const random = () => (sample++ % 20) / 20;
  const stars = createStars(12, width, height, random);

  expect(stars).toHaveLength(12);
  expect(stars[0]).toMatchObject({ x: 0, y: 4 });
  for (const { x, y } of stars) {
    expect(x).toBeGreaterThanOrEqual(0);
    expect(x).toBeLessThan(width);
    expect(y).toBeGreaterThanOrEqual(0);
    expect(y).toBeLessThan(height);
  }
});

test.each([
  ['left', { x: -10, y: 30, vx: -1, vy: 0 }, { x: 110, y: 30 }],
  ['right', { x: 110, y: 30, vx: 1, vy: 0 }, { x: -10, y: 30 }],
  ['top', { x: 40, y: -10, vx: 0, vy: -1 }, { x: 40, y: 90 }],
  ['bottom', { x: 40, y: 90, vx: 0, vy: 1 }, { x: 40, y: -10 }],
])('a drifting star wraps around the %s edge', (_, initial, wrapped) => {
  const star = { ...initial };

  driftStar(star, 100, 80, 10);

  expect(star).toMatchObject(wrapped);
});

test('the well has more influence near the pointer and none at or beyond its radius', () => {
  expect(wellInfluence(WELL_RADIUS, 1)).toBe(0);
  expect(wellInfluence(WELL_RADIUS + 1, 1)).toBe(0);

  const far = wellInfluence(WELL_RADIUS * 0.75, 1);
  const near = wellInfluence(WELL_RADIUS * 0.25, 1);

  expect(far).toBeGreaterThan(0);
  expect(near).toBeGreaterThan(far);
});

test('well influence scales with depth and activity', () => {
  const distance = WELL_RADIUS / 2;
  const full = wellInfluence(distance, 1);

  expect(wellInfluence(distance, 0.5)).toBeCloseTo(full / 2);
  expect(wellInfluence(distance, 1, 0.5)).toBeCloseTo(full / 2);
  expect(wellInfluence(distance, 0.5, 0.5)).toBeCloseTo(full / 4);
  expect(wellInfluence(distance, 1, 0)).toBe(0);
});

test('attraction pulls the star directly toward the pointer', () => {
  const { ox, oy } = wellOffset(3, 4, 1, 10, 'attract');

  expect(3 * ox + 4 * oy).toBeLessThan(0);
  expect(3 * oy - 4 * ox).toBeCloseTo(0);
});

test('repulsion pushes the star directly away from the pointer', () => {
  const { ox, oy } = wellOffset(3, 4, 1, 10, 'repel');

  expect(3 * ox + 4 * oy).toBeGreaterThan(0);
  expect(3 * oy - 4 * ox).toBeCloseTo(0);
});

test('swirl moves the star perpendicular to the pointer direction', () => {
  const { ox, oy } = wellOffset(3, 4, 1, 10, 'swirl');

  expect(Math.hypot(ox, oy)).toBeGreaterThan(0);
  expect(3 * ox + 4 * oy).toBeCloseTo(0);
});

test('the well does not move a star when influence or strength is zero', () => {
  expect(wellOffset(3, 4, 0, 10, 'attract')).toEqual({ ox: 0, oy: 0 });
  expect(wellOffset(3, 4, 1, 0, 'attract')).toEqual({ ox: 0, oy: 0 });
});

test('the blast starts at zero and pushes stars farther outward over time', () => {
  expect(blastOffset(13, 24, 10, 20, -1)).toEqual({ ex: 0, ey: 0 });
  expect(blastOffset(13, 24, 10, 20, 0)).toEqual({ ex: 0, ey: 0 });

  const early = blastOffset(13, 24, 10, 20, 0.2);
  const late = blastOffset(13, 24, 10, 20, 1);

  for (const { ex, ey } of [early, late]) {
    expect(3 * ex + 4 * ey).toBeGreaterThan(0);
    expect(3 * ey - 4 * ex).toBeCloseTo(0);
  }
  expect(Math.hypot(late.ex, late.ey)).toBeGreaterThan(Math.hypot(early.ex, early.ey));
});

test('the field starts transparent, stays within opacity bounds, and settles fully lit', () => {
  expect(loadOpacity(0)).toBe(0);
  expect(loadOpacity(0.399)).toBe(0);

  for (let frame = 0; frame <= 240; frame++) {
    const opacity = loadOpacity(frame / 60);
    expect(opacity).toBeGreaterThanOrEqual(0);
    expect(opacity).toBeLessThanOrEqual(1);
  }

  expect(loadOpacity(4)).toBe(1);
  expect(loadOpacity(10)).toBe(1);
});

test('hex colours convert to RGBA with clamped alpha and other colours pass through', () => {
  expect(hexWithAlpha('#1234ab', 0.5)).toBe('rgba(18, 52, 171, 0.5)');
  expect(hexWithAlpha('#1234ab', -0.5)).toBe('rgba(18, 52, 171, 0)');
  expect(hexWithAlpha('#1234ab', 1.5)).toBe('rgba(18, 52, 171, 1)');
  expect(hexWithAlpha('rebeccapurple', 0.5)).toBe('rebeccapurple');
});
