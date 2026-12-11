import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { ThemeProvider } from '../../hooks/use-theme.jsx';
import ThemeToggle from './theme-toggle.jsx';

test('the theme button offers night mode and then offers day mode after a click', async () => {
  const user = userEvent.setup();
  render(<ThemeToggle />, { wrapper: ThemeProvider });

  await user.click(screen.getByRole('button', { name: 'Switch to night' }));

  expect(screen.getByRole('button', { name: 'Switch to day' })).toBeInTheDocument();
});
