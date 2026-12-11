import { render } from '@testing-library/react';
import { expect, test } from 'vitest';
import { PANEL_COMPONENTS } from '../components/portfolio/panel-typography.jsx';
import { CLOUD_CONTENT, PROJECT_DETAILS } from './content.jsx';
import { PROJECTS } from './projects.js';
import { SOCIALS } from './socials.js';

test('every project has a matching details panel and every details panel has a project', () => {
  const projectIds = PROJECTS.map(({ id }) => id);

  expect([...projectIds].sort()).toEqual(Object.keys(PROJECT_DETAILS).sort());
});

test('bio sections and project details use distinct panel IDs', () => {
  const ids = [...Object.keys(CLOUD_CONTENT), ...Object.keys(PROJECT_DETAILS)];

  expect(new Set(ids).size).toBe(ids.length);
});

test('every project supplies its billboard copy, screenshot, tech list, and links', () => {
  for (const project of PROJECTS) {
    for (const field of ['name', 'tagline', 'description', 'shot']) {
      expect(project[field], `${project.id} ${field}`).toMatch(/\S/);
    }

    expect(project.tech, project.id).toBeInstanceOf(Array);
    expect(project.tech.length, project.id).toBeGreaterThan(0);
    expect(Object.keys(project.links).length, project.id).toBeGreaterThan(0);
  }
});

test('project links are absolute HTTPS URLs labelled live or code', () => {
  for (const project of PROJECTS) {
    for (const [key, href] of Object.entries(project.links)) {
      expect(['live', 'code'], project.id).toContain(key);
      expect(href, project.id).toMatch(/^https:\/\//i);
      expect(new URL(href).hostname, project.id).not.toBe('');
    }
  }
});

test('every social link uses HTTPS or mailto', () => {
  for (const { id, url } of SOCIALS) {
    expect(['https:', 'mailto:'], id).toContain(new URL(url).protocol);
  }
});

test('every bio and project panel renders its body with the shared typography', () => {
  const panels = [...Object.values(CLOUD_CONTENT), ...Object.values(PROJECT_DETAILS)];

  for (const { label, body } of panels) {
    const { container, unmount } = render(body(PANEL_COMPONENTS));
    expect(container.textContent, label).toMatch(/\S/);
    unmount();
  }
});
