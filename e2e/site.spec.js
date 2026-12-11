// End-to-end checks in a real browser. The first one is the reason this file
// exists: it walks the whole spiral, which exercises the animation loop, the
// canvas, the milestones and the hand-off to the scene together.

import { test, expect } from '@playwright/test';

const guide = (page) => page.getByRole('button', { name: 'Guide' });

async function skipToScene(page) {
  await page.goto('/');
  await page.getByRole('button', { name: 'Skip intro' }).click();
  await expect(guide(page)).toBeVisible();
}

test('holding Space walks the spiral to the end and opens the scene', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));

  await page.goto('/');
  await expect(page.getByText('Hold to walk')).toBeVisible();

  // The spiral accepts input about two seconds after load.
  await page.waitForTimeout(2500);
  await page.keyboard.down('Space');

  // Name and links fly up to the header on the way.
  await expect(page.getByRole('heading', { name: 'PARSA JAFARI' })).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole('link', { name: 'GitHub' })).toBeVisible({ timeout: 15_000 });

  // The box opens and the meadow takes over.
  await expect(guide(page)).toBeVisible({ timeout: 25_000 });
  await page.keyboard.up('Space');

  await expect(page.getByRole('button', { name: 'Skip intro' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /^TeamUp/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test('a pointer hold walks too, and stops on release', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(2500);
  const walker = page.locator('[data-walker]');
  const at = async () => (await walker.boundingBox()).x;

  const start = await at();
  await page.mouse.move(200, 300);
  await page.mouse.down();
  await page.waitForTimeout(1200);
  await page.mouse.up();
  const moved = await at();
  expect(Math.abs(moved - start)).toBeGreaterThan(20);

  await page.waitForTimeout(600);
  expect(await at()).toBeCloseTo(moved, 0);
});

test('Skip intro goes straight to the scene', async ({ page }) => {
  await skipToScene(page);
  await expect(page.getByRole('link', { name: 'LinkedIn' })).toBeVisible();
});

test('#scene and reduced motion both start in the scene', async ({ page, browser }) => {
  await page.goto('/#scene');
  await expect(guide(page)).toBeVisible();

  const calm = await browser.newContext({ reducedMotion: 'reduce' });
  const calmPage = await calm.newPage();
  await calmPage.goto('/');
  await expect(guide(calmPage)).toBeVisible();
  await expect(calmPage.getByRole('button', { name: 'Skip intro' })).toHaveCount(0);
  await calm.close();
});

test('opens light even on a dark system, and remembers the switch to night', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'dark' });
  const page = await context.newPage();
  await page.goto('/#scene');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  await page.getByRole('button', { name: 'Switch to night' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch to day' })).toBeVisible();
  await context.close();
});

test('a billboard opens, links out, and its panel closes with Escape', async ({ page }) => {
  await skipToScene(page);

  const sign = page.getByRole('button', { name: /^Demure/ });
  await sign.click();
  await expect(sign).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('link', { name: /VISIT Demure/ })).toHaveAttribute(
    'href',
    'https://demurecs.parsaj.dev',
  );

  await page.getByRole('button', { name: 'READ MORE' }).click();
  const dialog = page.getByRole('dialog', { name: 'Demure' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});

test('the Guide menu reaches the bio without chasing a cloud', async ({ page }) => {
  await skipToScene(page);
  await guide(page).click();
  await page.getByRole('button', { name: 'Experiences' }).last().click();
  await expect(page.getByRole('dialog', { name: 'Experiences' })).toBeVisible();
  await expect(page.getByText('Ink, Toner & Moore').first()).toBeVisible();
});

test('nothing is requested from another origin', async ({ page }) => {
  const foreign = [];
  page.on('request', (r) => {
    if (!r.url().startsWith('http://localhost') && !r.url().startsWith('data:')) foreign.push(r.url());
  });
  await skipToScene(page);
  await page.waitForLoadState('networkidle');
  expect(foreign).toEqual([]);
});
