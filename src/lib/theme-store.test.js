import { expect, test } from 'vitest';
import { applyTheme, otherTheme, readTheme, writeTheme } from './theme-store.js';

test('the default theme is light when storage is empty', () => {
  expect(readTheme(localStorage)).toBe('light');
});

test('an unrecognised saved theme falls back to light', () => {
  localStorage.setItem('pixel-theme', 'sepia');

  expect(readTheme(localStorage)).toBe('light');
});

test('a saved dark theme can be read back', () => {
  writeTheme(localStorage, 'dark');

  expect(localStorage.getItem('pixel-theme')).toBe('dark');
  expect(readTheme(localStorage)).toBe('dark');
});

test('reading and writing survive blocked storage', () => {
  const blockedStorage = {
    getItem() {
      throw new DOMException('Storage is blocked', 'SecurityError');
    },
    setItem() {
      throw new DOMException('Storage is blocked', 'SecurityError');
    },
  };

  expect(readTheme(blockedStorage)).toBe('light');
  expect(() => writeTheme(blockedStorage, 'dark')).not.toThrow();
});

test('the opposite theme flips between light and dark', () => {
  expect(otherTheme('light')).toBe('dark');
  expect(otherTheme('dark')).toBe('light');
});

test('applying a theme sets the data attribute and colour scheme on the given element', () => {
  const element = document.createElement('div');

  applyTheme(element, 'dark');

  expect(element).toHaveAttribute('data-theme', 'dark');
  expect(element.style.colorScheme).toBe('dark');
});
