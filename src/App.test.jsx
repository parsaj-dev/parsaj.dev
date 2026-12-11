import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App.jsx';
import { ThemeProvider } from './hooks/use-theme.jsx';

function preferReducedMotion() {
  vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
    matches: query === '(prefers-reduced-motion: reduce)',
  }));
}

afterEach(() => {
  const { pathname, search } = window.location;
  window.history.replaceState(null, '', pathname + search);
});

test('reduced motion opens the scene with the Guide and name heading', () => {
  preferReducedMotion();

  render(<App />, { wrapper: ThemeProvider });

  expect(screen.getByRole('button', { name: 'Guide' })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'PARSA JAFARI' })).toBeVisible();
  expect(screen.queryByRole('button', { name: 'Skip intro' })).not.toBeInTheDocument();
});

test('skipping the intro reveals the Guide and makes the contact links visible', async () => {
  const user = userEvent.setup();
  render(<App />, { wrapper: ThemeProvider });

  expect(screen.queryByRole('button', { name: 'Guide' })).not.toBeInTheDocument();
  expect(screen.queryByRole('navigation', { name: 'Contact' })).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Skip intro' }));

  expect(screen.getByRole('button', { name: 'Guide' })).toBeVisible();
  const contact = within(screen.getByRole('navigation', { name: 'Contact' }));
  expect(contact.getByRole('link', { name: 'GitHub' })).toBeVisible();
  expect(contact.getByRole('link', { name: 'LinkedIn' })).toBeVisible();
});

test('the scene hash opens the scene directly', () => {
  window.location.hash = '#scene';

  render(<App />, { wrapper: ThemeProvider });

  expect(screen.getByRole('button', { name: 'Guide' })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'PARSA JAFARI' })).toBeVisible();
  expect(screen.queryByRole('button', { name: 'Skip intro' })).not.toBeInTheDocument();
});

test('choosing a project in the Guide opens a dialog with that title', async () => {
  preferReducedMotion();
  const user = userEvent.setup();
  render(<App />, { wrapper: ThemeProvider });

  await user.click(screen.getByRole('button', { name: 'Guide' }));
  await user.click(screen.getByRole('button', { name: 'Demure', exact: true }));

  await waitFor(() => {
    expect(screen.getByRole('dialog', { name: 'Demure' })).toBeVisible();
  });
});
