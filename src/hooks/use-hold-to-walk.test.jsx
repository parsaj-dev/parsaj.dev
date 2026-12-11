import { fireEvent, render, renderHook, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import useHoldToWalk from './use-hold-to-walk.js';

test('the walker is idle before any input', () => {
  const { result } = renderHook(() => useHoldToWalk(true));

  expect(result.current).toBe(false);
});

test('a primary press on the body starts walking and releasing it stops walking', () => {
  const { result } = renderHook(() => useHoldToWalk(true));

  fireEvent.pointerDown(document.body, { button: 0 });
  expect(result.current).toBe(true);

  fireEvent.pointerUp(window);
  expect(result.current).toBe(false);
});

test('a secondary pointer button does not start walking', () => {
  const { result } = renderHook(() => useHoldToWalk(true));

  fireEvent.pointerDown(document.body, { button: 2 });

  expect(result.current).toBe(false);
});

test('pressing a button does not start walking', () => {
  render(<button type="button">Skip</button>);
  const { result } = renderHook(() => useHoldToWalk(true));

  fireEvent.pointerDown(screen.getByRole('button', { name: 'Skip' }), { button: 0 });

  expect(result.current).toBe(false);
});

test.each([
  ['Space', ' '],
  ['Enter', 'Enter'],
  ['ArrowRight', 'ArrowRight'],
])('holding %s starts walking and releasing it stops walking', (_, key) => {
  const { result } = renderHook(() => useHoldToWalk(true));

  fireEvent.keyDown(window, { key });
  expect(result.current).toBe(true);

  fireEvent.keyUp(window, { key });
  expect(result.current).toBe(false);
});

test('losing window focus stops a held walk', () => {
  const { result } = renderHook(() => useHoldToWalk(true));
  fireEvent.pointerDown(document.body, { button: 0 });
  expect(result.current).toBe(true);

  fireEvent.blur(window);

  expect(result.current).toBe(false);
});

test('cancelling the pointer stops a held walk', () => {
  const { result } = renderHook(() => useHoldToWalk(true));
  fireEvent.pointerDown(document.body, { button: 0 });
  expect(result.current).toBe(true);

  fireEvent.pointerCancel(window);

  expect(result.current).toBe(false);
});

test('pointer and keyboard input do not start walking while inactive', () => {
  const { result } = renderHook(() => useHoldToWalk(false));

  fireEvent.pointerDown(document.body, { button: 0 });
  expect(result.current).toBe(false);

  fireEvent.keyDown(window, { key: 'Enter' });
  expect(result.current).toBe(false);
});

test('becoming inactive resets a hold in progress', () => {
  const { result, rerender } = renderHook((active) => useHoldToWalk(active), {
    initialProps: true,
  });

  fireEvent.keyDown(window, { key: ' ' });
  expect(result.current).toBe(true);

  rerender(false);
  expect(result.current).toBe(false);
});
