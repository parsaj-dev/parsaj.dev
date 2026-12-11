import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { CLOUD_CONTENT } from '../../data/content.jsx';
import { PROJECTS } from '../../data/projects.js';
import { ThemeProvider } from '../../hooks/use-theme.jsx';
import SceneDock from './scene-dock.jsx';

test('the intro dock shows Skip intro, calls its handler, and has no Guide', async () => {
  const user = userEvent.setup();
  const onSkip = vi.fn();
  render(<SceneDock inScene={false} onSkip={onSkip} />, { wrapper: ThemeProvider });

  expect(screen.queryByRole('button', { name: 'Guide' })).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Skip intro' }));

  expect(onSkip).toHaveBeenCalledTimes(1);
});

test('the Guide lists the five bio sections and five projects and closes after a choice', async () => {
  const user = userEvent.setup();
  const onOpenPanel = vi.fn();
  render(<SceneDock inScene onOpenPanel={onOpenPanel} />, { wrapper: ThemeProvider });
  const guide = screen.getByRole('button', { name: 'Guide' });
  expect(guide).toHaveAttribute('aria-expanded', 'false');

  await user.click(guide);

  expect(guide).toHaveAttribute('aria-expanded', 'true');
  const [bioList, projectList] = screen.getAllByRole('list');
  expect(within(bioList).getAllByRole('button')).toHaveLength(5);
  expect(within(projectList).getAllByRole('button')).toHaveLength(5);
  for (const { label } of Object.values(CLOUD_CONTENT)) {
    expect(within(bioList).getByRole('button', { name: label })).toBeInTheDocument();
  }
  for (const { name } of PROJECTS) {
    expect(within(projectList).getByRole('button', { name })).toBeInTheDocument();
  }

  await user.click(within(bioList).getByRole('button', { name: 'About Me' }));

  expect(onOpenPanel).toHaveBeenCalledExactlyOnceWith('about');
  expect(guide).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('list')).not.toBeInTheDocument();
});

test('Escape closes the open Guide', async () => {
  const user = userEvent.setup();
  render(<SceneDock inScene />, { wrapper: ThemeProvider });
  const guide = screen.getByRole('button', { name: 'Guide' });
  await user.click(guide);
  expect(guide).toHaveAttribute('aria-expanded', 'true');

  await user.keyboard('{Escape}');

  expect(guide).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('list')).not.toBeInTheDocument();
});
