import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { PROJECTS } from '../../data/projects.js';
import { ProjectSign } from './project-billboard.jsx';

const project = PROJECTS.find(({ id }) => id === 'schedule');

test('the sign face reports whether it is expanded and calls the toggle handler', async () => {
  const user = userEvent.setup();
  const onToggle = vi.fn();
  const { rerender } = render(<ProjectSign project={project} expanded={false} onToggle={onToggle} />);
  const face = screen.getByRole('button', { name: new RegExp(project.name) });

  expect(face).toHaveAttribute('aria-expanded', 'false');
  await user.click(face);
  expect(onToggle).toHaveBeenCalledTimes(1);

  rerender(<ProjectSign project={project} expanded onToggle={onToggle} />);

  expect(face).toHaveAttribute('aria-expanded', 'true');
});

test('the expanded sign exposes every project link in a new tab with noopener', () => {
  render(<ProjectSign project={project} expanded />);

  const labels = { live: 'VISIT', code: 'CODE' };
  expect(screen.getAllByRole('link')).toHaveLength(Object.keys(project.links).length);
  for (const [type, href] of Object.entries(project.links)) {
    const link = screen.getByRole('link', { name: new RegExp(`^${labels[type]} `) });

    expect(link).toHaveAttribute('href', href);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link.rel.split(/\s+/)).toContain('noopener');
  }
});

test('Read More calls the handler for opening project details', async () => {
  const user = userEvent.setup();
  const onReadMore = vi.fn();
  render(<ProjectSign project={project} expanded onReadMore={onReadMore} />);

  await user.click(screen.getByRole('button', { name: 'READ MORE' }));

  expect(onReadMore).toHaveBeenCalledTimes(1);
});
