import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { expectUnitsSettled, trackErrors } from './helpers';

/**
 * English site (#6) against the web fixture: t04 is translated in part (`translation: pending`: 2 cards,
 * 1 quiz question, 2 tasks, 1 SQL task), t01 has no English text, exam e01 and the cheat sheet are translated,
 * the crib sheet only exists in German.
 */

async function axe(page: Page): Promise<string[]> {
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
}

/** `pending`: the page shows the translation notice (unit `translation-pending`) with a link to the German page. */
const PAGES: { path: string; de: string; unit: string; state: string; pending?: boolean; timeout?: number }[] = [
  { path: 'en/', de: '', unit: 'dashboard', state: 'ready', pending: true },
  { path: 'en/study-plan/', de: 'lernplan/', unit: 'study-plan', state: 'ready' },
  { path: 'en/topics/', de: 'themen/', unit: 'topic-list', state: 'ready' },
  { path: 'en/topics/t04/', de: 'themen/t04/', unit: 'topic-page', state: 'ready', pending: true },
  { path: 'en/topics/t01/', de: 'themen/t01/', unit: 'topic-page', state: 'empty' },
  { path: 'en/cards/', de: 'karten/', unit: 'flashcards', state: 'ready', pending: true },
  { path: 'en/quiz/', de: 'quiz/', unit: 'quiz', state: 'ready', pending: true },
  { path: 'en/tasks/', de: 'aufgaben/', unit: 'task-list', state: 'ready' },
  { path: 'en/tasks/t04/', de: 'aufgaben/t04/', unit: 'topic-tasks', state: 'ready' },
  { path: 'en/exams/', de: 'klausur/', unit: 'exam', state: 'ready' },
  { path: 'en/exams/e01/', de: 'klausur/e01/', unit: 'exam-runner', state: 'ready' },
  { path: 'en/playground/', de: 'playground/', unit: 'playground', state: 'ready', pending: true, timeout: 60_000 },
  { path: 'en/glossary/', de: 'glossar/', unit: 'glossary', state: 'ready' },
  { path: 'en/cheatsheet/', de: 'cheatsheet/', unit: 'cheatsheet', state: 'ready' },
  { path: 'en/crib-sheet/', de: 'spickzettel/', unit: 'spickzettel', state: 'empty', pending: true },
  { path: 'en/downloads/', de: 'downloads/', unit: 'downloads', state: 'ready' },
  { path: 'en/settings/', de: 'einstellungen/', unit: 'progress-transfer', state: 'empty' },
];

for (const { path, de, unit, state, pending, timeout } of PAGES) {
  test(`/${path} is English, links its German counterpart and passes axe (WCAG AA)`, async ({ page }) => {
    if (timeout) test.setTimeout(timeout + 30_000);
    const errors = trackErrors(page);
    await page.goto(path);
    await expect(page.locator(`[data-verify-unit="${unit}"]`).first()).toHaveAttribute('data-verify-state', state, { timeout });
    await expectUnitsSettled(page, timeout);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator(`[data-verify-unit="${unit}"]`)).toHaveCount(1);
    await expect(page.locator('link[rel="alternate"][hreflang="de"]')).toHaveAttribute('href', new RegExp(`/datenbanken-1-kurs/${de}$`));
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', new RegExp(`/datenbanken-1-kurs/${path}$`));
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', new RegExp(`/datenbanken-1-kurs/${de}$`));
    // the language switch is visible on every page (also on small screens, outside the menu)
    const toGerman = page.getByRole('link', { name: 'Diese Seite auf Deutsch' });
    await expect(toGerman).toBeVisible();
    // nothing (e.g. the navigation of the desktop rail) covers it
    const box = (await toGerman.boundingBox())!;
    const hit = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('a')?.getAttribute('hreflang') ?? null, [box.x + box.width / 2, box.y + box.height / 2]);
    expect(hit).toBe('de');
    await expect(toGerman).toHaveAttribute('href', `/datenbanken-1-kurs/${de}`);
    await expect(toGerman).toHaveAttribute('hreflang', 'de');
    await expect(toGerman).toHaveAttribute('lang', 'de');
    const notice = page.locator('[data-verify-unit="translation-pending"]');
    if (pending) {
      await expect(notice).toHaveCount(1);
      await expect(notice).toContainText('Translation in progress');
      await expect(notice.locator('a[hreflang="de"][lang="de"]')).toHaveAttribute('href', `/datenbanken-1-kurs/${de}`);
    } else {
      await expect(notice).toHaveCount(0);
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    await expect(page.locator('footer')).toContainText('Unofficial course written by students');
    expect(await axe(page)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('English pages pass axe in dark mode', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'dark' });
  const page = await context.newPage();
  for (const path of ['en/', 'en/topics/t04/', 'en/glossary/', 'en/crib-sheet/']) {
    await page.goto(path);
    await expectUnitsSettled(page);
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(17, 22, 27)');
    expect(await axe(page), path).toEqual([]);
  }
  await context.close();
});

test('the language switch leads to the same page in the other language, with the keyboard', async ({ page }) => {
  await page.goto('themen/t04/');
  const toEnglish = page.getByRole('link', { name: 'This page in English' });
  await expect(toEnglish).toHaveAttribute('hreflang', 'en');
  await expect(toEnglish).toHaveAttribute('lang', 'en');
  await toEnglish.focus();
  await expect(toEnglish).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/datenbanken-1-kurs\/en\/topics\/t04\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('ER Modeling');
  const toGerman = page.getByRole('link', { name: 'Diese Seite auf Deutsch' });
  await toGerman.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/datenbanken-1-kurs\/themen\/t04\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
});

test('the language switch keeps the topic filter and the anchor', async ({ page }) => {
  await page.goto('karten/?thema=t04');
  await expect(page.locator('[data-verify-unit="flashcards"]')).toHaveAttribute('data-verify-state', 'ready', { timeout: 15_000 });
  await page.getByRole('link', { name: 'This page in English' }).click();
  await expect(page).toHaveURL(/\/en\/cards\/\?thema=t04$/);
  await expect(page.getByRole('combobox', { name: 'Topic' })).toHaveValue('t04');
  await page.goto('en/glossary/#g-join');
  await page.getByRole('link', { name: 'Diese Seite auf Deutsch' }).click();
  await expect(page).toHaveURL(/\/glossar\/#g-join$/);
});

test('English navigation: thirteen English entries, the current one marked', async ({ page, isMobile }) => {
  await page.goto('en/topics/t04/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  if (isMobile) await page.getByRole('button', { name: 'Menu' }).click();
  const links = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link');
  await expect(links).toHaveCount(13);
  for (const href of await links.evaluateAll((els) => els.map((e) => e.getAttribute('href')))) {
    expect(href).toMatch(/^\/datenbanken-1-kurs\/en\//);
  }
  await expect(page.locator('[aria-current="page"]')).toHaveText(/Topics/);
});

test('English glossary: English terms and definitions, sorted in English, German term marked as German', async ({ page }) => {
  await page.goto('en/glossary/');
  const unit = page.locator('[data-verify-unit="glossary"]');
  await expect(unit).toHaveAttribute('data-verify-state', 'ready');
  await expect(page.locator('dl.glossary dt')).toHaveText([/^cardinality/, /^entity type/, /^join/]);
  await expect(page.locator('dt#g-kardinalitaet [lang="de"]')).toHaveText('Kardinalität');
  await expect(page.locator('dt#g-kardinalitaet + dd')).toContainText('States with how many entities');
  await page.getByLabel('Search for a term').fill('Kardinalität');
  await expect(unit).toHaveAttribute('data-verify-count', '1');
  await expect(page.getByRole('status')).toHaveText('1 of 3 entries');
});

test('progress is shared: a card rated on the German page is not due on the English page', async ({ page }) => {
  await page.goto('en/cards/?thema=t04');
  const unit = page.locator('[data-verify-unit="flashcards"]');
  await expect(unit).toHaveAttribute('data-verify-state', 'ready', { timeout: 15_000 });
  await expect(unit).toHaveAttribute('data-verify-count', '2');
  await page.goto('karten/?thema=t04');
  await expect(unit).toHaveAttribute('data-verify-state', 'ready', { timeout: 15_000 });
  await page.getByRole('button', { name: 'Antwort zeigen' }).click();
  await page.getByRole('button', { name: /^Gut/ }).click();
  await expect(unit).toHaveAttribute('data-verify-count', '2');
  await page.goto('en/cards/?thema=t04');
  await expect(unit).toHaveAttribute('data-verify-state', 'ready', { timeout: 15_000 });
  await expect(unit).toHaveAttribute('data-verify-count', '1');
  await page.getByRole('button', { name: 'Show answer' }).click();
  await expect(page.getByRole('group', { name: 'How well did you know it?' })).toBeVisible();
});

test('the playground runs SQL on the English page and answers in English', async ({ page, isMobile }) => {
  test.setTimeout(150_000);
  const errors = trackErrors(page);
  await page.goto('en/playground/');
  const root = page.locator('[data-verify-unit="playground"]');
  const result = page.locator('[data-verify-unit="sql-result"]');
  await expect(root).toHaveAttribute('data-verify-state', 'ready', { timeout: 60_000 });
  await expect(page.locator('.sql-editor')).toHaveAttribute('data-editor', 'cm', { timeout: 60_000 });
  await page.getByRole('textbox', { name: 'SQL statement' }).click();
  await page.keyboard.type('SELECT titel FROM kurs ORDER BY kurs_id');
  const run = page.getByRole('button', { name: /^Run/ });
  await expect(run).toBeEnabled();
  await run.focus();
  await page.keyboard.press('Enter');
  await expect(result).toHaveAttribute('data-verify-state', 'ready');
  await expect(result).toHaveAttribute('data-verify-count', '13');
  await expect(result).toContainText('13 rows, 1 column');
  if (!isMobile) expect(await axe(page)).toEqual([]);
  expect(errors).toEqual([]);
});

test('an untranslated exam file name redirects to the English exam page', async ({ page }) => {
  await page.goto('en/exams/exam-01/');
  await expect(page).toHaveURL(/\/en\/exams\/e01\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mock exam 1');
});

test('the 404 page speaks both languages', async ({ page }) => {
  const response = await page.goto('en/does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  const english = page.locator('section[lang="en"]');
  await expect(english.getByRole('heading', { name: 'This page does not exist' })).toBeVisible();
  await expect(english.getByRole('link', { name: 'To the dashboard' })).toHaveAttribute('href', '/datenbanken-1-kurs/en/');
});
