import { expect, test } from 'vitest';
import { buildSpiral, MILESTONES, positionAt, STAR_SPACING, trailAlpha } from './spiral.js';

const spiral = buildSpiral(1440, 900);

test('the accumulated arc length increases along the spiral', () => {
  const { cumLen, totalLen } = spiral;

  expect(cumLen[0]).toBe(0);
  expect(cumLen.at(-1)).toBe(totalLen);
  for (let index = 1; index < cumLen.length; index++) {
    expect(cumLen[index]).toBeGreaterThan(cumLen[index - 1]);
  }
});

test('the walk starts at the outer point and ends at the viewport centre', () => {
  const start = positionAt(spiral, 0);
  const end = positionAt(spiral, 1);

  expect([start.x, start.y]).toEqual(spiral.points[0]);
  expect([end.x, end.y]).toEqual(spiral.endPoint);
  expect(spiral.endPoint).toEqual([720, 450]);
  expect(Math.hypot(start.x - end.x, start.y - end.y)).toBeGreaterThan(0);
});

test('progress outside the walk is clamped to the endpoints', () => {
  expect(positionAt(spiral, -0.5)).toEqual(positionAt(spiral, 0));
  expect(positionAt(spiral, 1.5)).toEqual(positionAt(spiral, 1));
});

test('equal progress steps cover nearly equal distances before the tight inner turn', () => {
  const steps = 50;
  const positions = Array.from({ length: steps + 1 }, (_, index) =>
    positionAt(spiral, index / steps),
  );
  const stepLength = spiral.totalLen / steps;

  for (let index = 1; index <= steps - 2; index++) {
    const start = positions[index - 1];
    const end = positions[index];
    const distance = Math.hypot(end.x - start.x, end.y - start.y);
    expect(Math.abs(distance / stepLength - 1)).toBeLessThan(0.035);
  }
});

test.each([
  ['wide', 1440, 900],
  ['tall', 390, 844],
])('the spiral path fits inside a %s viewport', (_, width, height) => {
  const { points } = buildSpiral(width, height);

  for (const [x, y] of points) {
    expect(x).toBeGreaterThanOrEqual(0);
    expect(x).toBeLessThanOrEqual(width);
    expect(y).toBeGreaterThanOrEqual(0);
    expect(y).toBeLessThanOrEqual(height);
  }
});

test('trail stars are evenly spaced in arc length and repeat across builds', () => {
  expect(buildSpiral(1440, 900)).toEqual(spiral);
  expect(spiral.stars).toHaveLength(Math.floor(spiral.totalLen / STAR_SPACING) + 1);
  spiral.stars.forEach(({ arc }, index) => {
    expect(arc).toBe(index * STAR_SPACING);
  });
});

test('trail stars stay lit ahead of the walker and fade over the next sixty pixels', () => {
  const starArc = 120;

  expect(trailAlpha(starArc, 110)).toBe(1);
  expect(trailAlpha(starArc, 120)).toBe(1);
  expect(trailAlpha(starArc, 135)).toBe(0.75);
  expect(trailAlpha(starArc, 150)).toBe(0.5);
  expect(trailAlpha(starArc, 165)).toBe(0.25);
  expect(trailAlpha(starArc, 180)).toBe(0);
  expect(trailAlpha(starArc, 181)).toBe(0);
});

test('the name, links, and box milestones occur in order before the end', () => {
  const { name, links, box } = MILESTONES;

  expect(name).toBeGreaterThan(0);
  expect(links).toBeGreaterThan(name);
  expect(box).toBeGreaterThan(links);
  expect(box).toBeLessThan(1);
});
