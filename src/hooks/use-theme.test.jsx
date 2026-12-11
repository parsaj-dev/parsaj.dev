import { act, renderHook } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import useTheme, { ThemeProvider } from './use-theme.jsx';

test('the default theme is light even when the system prefers dark', () => {
  vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
    matches: query === '(prefers-color-scheme: dark)',
  }));

  const { result } = renderHook(useTheme, { wrapper: ThemeProvider });

  expect(result.current.theme).toBe('light');
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
});

test('toggling to dark updates the theme and saves it for the next visit', () => {
  const { result } = renderHook(useTheme, { wrapper: ThemeProvider });

  act(() => result.current.toggleTheme());

  expect(result.current.theme).toBe('dark');
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  expect(localStorage.getItem('pixel-theme')).toBe('dark');
});

test('the provider uses a saved dark theme on mount', () => {
  localStorage.setItem('pixel-theme', 'dark');

  const { result } = renderHook(useTheme, { wrapper: ThemeProvider });

  expect(result.current.theme).toBe('dark');
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
});
