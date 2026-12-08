import { expect, test } from '@playwright/test';
import { expectUnitsSettled, trackErrors } from './helpers';

/**
 * English site (#6) against the real course content (`E2E_REAL=1 CONTENT_ROOT=<repo>/content`).
 * Checks what must hold however far the translation is: every English page builds and settles without
 * console errors, is marked as English, and its language switch leads to an existing German page.
 */

const TOPICS = Array.from({ length: 14 }, (_, i) => `t${String(i + 1).padStart(2, '0')}`);
const EXAMS = ['e01', 'e02', 'e03', 'e04', 'e05'];

const PAGES = [
  'en/',
  'en/study-plan/',
  'en/topics/',
  ...TOPICS.map((id) => `en/topics/${id}/`),
  'en/cards/',
  'en/quiz/',
  'en/tasks/',
  'en/exams/',
  ...EXAMS.map((id) => `en/exams/${id}/`),
  'en/glossary/',
  'en/cheatsheet/',
  'en/crib-sheet/',
  'en/downloads/',
  'en/settings/',
];

for (const path of PAGES) {
  test(`/${path}: English, no console errors, every verify unit settles, the switch leads to the German page`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto(path);
    await expectUnitsSettled(page, 30_000);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toHaveCount(1);
    const toGerman = page.locator('a[data-lang-switch]');
    await expect(toGerman).toBeVisible();
    const href = (await toGerman.getAttribute('href'))!;
    expect(href).not.toMatch(/\/en\//);
    expect((await page.request.get(href)).status()).toBe(200);
    await expect(page.locator('link[rel="alternate"][hreflang="de"]')).toHaveAttribute('href', new RegExp(`${href}$`));
    // a notice about the missing translation always links to the German page
    const notice = page.locator('[data-verify-unit="translation-pending"] a[hreflang="de"]');
    if ((await notice.count()) > 0) expect((await page.request.get((await notice.getAttribute('href'))!)).status()).toBe(200);
    expect(errors).toEqual([]);
  });
}

test('every German topic, task and exam page has an English counterpart', async ({ page }) => {
  const paths = ['themen/', 'aufgaben/', 'klausur/'];
  const targets = new Set<string>();
  for (const path of paths) {
    await page.goto(path);
    const links = await page
      .locator('main a[href*="/themen/t"], main a[href*="/aufgaben/t"], main a[href*="/klausur/e"]')
      .evaluateAll((els) => els.map((e) => new URL((e as HTMLAnchorElement).href).pathname));
    for (const l of links) targets.add(l);
  }
  expect(targets.size).toBeGreaterThan(20);
  for (const target of targets) {
    await page.goto(target);
    const href = (await page.locator('a[data-lang-switch]').getAttribute('href'))!;
    expect(href, target).toMatch(/\/datenbanken-1-kurs\/en\//);
    expect((await page.request.get(href)).status(), `${target} -> ${href}`).toBe(200);
  }
});

test('the English playground settles with the translated SQL tasks', async ({ page }) => {
  test.setTimeout(150_000);
  const errors = trackErrors(page);
  await page.goto('en/playground/');
  await expect(page.locator('[data-verify-unit="playground"]')).toHaveAttribute('data-verify-state', /^(ready|empty)$/, { timeout: 90_000 });
  await expectUnitsSettled(page, 30_000);
  await expect(page.getByRole('button', { name: /^Run/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test('the English glossary lists every entry under its English term with working cross-references', async ({ page }) => {
  await page.goto('en/glossary/');
  const unit = page.locator('[data-verify-unit="glossary"]');
  await expect(unit).toHaveAttribute('data-verify-state', 'ready');
  expect(Number(await unit.getAttribute('data-verify-count'))).toBeGreaterThanOrEqual(198);
  const hrefs = await page.locator('dd a[href^="#g-"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')!.slice(1)));
  expect(hrefs.length).toBeGreaterThan(0);
  for (const id of new Set(hrefs)) await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);
  // the German term is marked as German
  expect(await page.locator('dl.glossary dt [lang="de"]').count()).toBeGreaterThan(100);
});
