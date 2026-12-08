import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/** Grouped main navigation (#10): four labelled groups, keyboard and mobile use, active entry, axe. */

const GROUPS: [string, string[]][] = [
  ['Lernen', ['Dashboard', 'Lernplan', 'Themen']],
  ['Üben', ['Karten', 'Quiz', 'Aufgaben', 'Klausur', 'Playground']],
  ['Nachschlagen', ['Glossar', 'Cheatsheet', 'Spickzettel']],
  ['Mehr', ['Downloads', 'Einstellungen']],
];
const LABELS = GROUPS.flatMap(([, items]) => items);

async function axe(page: Page): Promise<string[]> {
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
}

async function openMenu(page: Page, isMobile: boolean): Promise<void> {
  if (!isMobile) return;
  await page.getByRole('button', { name: 'Menü' }).click();
  await expect(page.getByRole('button', { name: 'Menü' })).toHaveAttribute('aria-expanded', 'true');
}

function label(text: string): string {
  return text.replace(/^\s*\d+\s*/, '').trim();
}

test('the thirteen entries are grouped into four labelled lists', async ({ page, isMobile }) => {
  await page.goto('');
  await openMenu(page, isMobile);
  const nav = page.getByRole('navigation', { name: 'Hauptnavigation' });
  await expect(nav).toHaveAttribute('data-verify-unit', 'site-nav');
  await expect(nav).toHaveAttribute('data-verify-state', 'ready');
  await expect(nav).toHaveAttribute('data-verify-count', '13');
  for (const [group, items] of GROUPS) {
    const list = nav.getByRole('list', { name: group, exact: true });
    await expect(list).toBeVisible();
    const links = list.getByRole('link');
    expect((await links.allTextContents()).map(label)).toEqual(items);
    for (const href of await links.evaluateAll((els) => els.map((e) => e.getAttribute('href')))) {
      expect(href).toMatch(/^\/datenbanken-1-kurs\//);
    }
  }
});

test('the current section is marked inside its group, also on nested pages', async ({ page, isMobile }) => {
  await page.goto('klausur/e01/');
  await openMenu(page, isMobile);
  const nav = page.getByRole('navigation', { name: 'Hauptnavigation' });
  await expect(nav.locator('[aria-current]')).toHaveCount(1);
  await expect(nav.getByRole('list', { name: 'Üben', exact: true }).getByRole('link', { name: /Klausur/ })).toHaveAttribute('aria-current', 'page');
});

test('Tab walks through the entries in group order', async ({ page, isMobile }) => {
  await page.goto('glossar/');
  await openMenu(page, isMobile);
  await page.getByRole('navigation', { name: 'Hauptnavigation' }).getByRole('link', { name: /Dashboard/ }).focus();
  // Arrive by keyboard so :focus-visible applies, as for a real keyboard user.
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  const seen: string[] = [];
  for (let i = 0; i < LABELS.length; i++) {
    seen.push(label(await page.evaluate(() => document.activeElement?.textContent ?? '')));
    const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
    expect(outline).not.toBe('none');
    await page.keyboard.press('Tab');
  }
  expect(seen).toEqual(LABELS);
});

test('mobile: Tab moves from the menu button into the first group, Escape closes and returns focus', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'menu toggle only exists on small screens');
  await page.goto('');
  const toggle = page.getByRole('button', { name: 'Menü' });
  const nav = page.locator('#site-nav');
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(nav).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(nav.getByRole('link', { name: /Dashboard/ })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
});

test('mobile: the open menu fits the screen and every entry is reachable, also in landscape', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'menu toggle only exists on small screens');
  const portrait = page.viewportSize()!;
  for (const size of [portrait, { width: portrait.height, height: portrait.width }]) {
    await page.setViewportSize(size);
    await page.goto('');
    await openMenu(page, true);
    const box = (await page.locator('.rail').boundingBox())!;
    expect(box.y + box.height).toBeLessThanOrEqual(size.height + 1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  }
  // In landscape the list scrolls inside the menu: the last entry can still be reached and opened.
  await page.getByRole('navigation', { name: 'Hauptnavigation' }).getByRole('link', { name: /Einstellungen/ }).click();
  await expect(page).toHaveURL(/\/einstellungen\/$/);
});

test('passes axe with the navigation visible, light and dark', async ({ page, isMobile }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto('themen/t04/');
    await openMenu(page, isMobile);
    await expect(page.locator('#site-nav')).toBeVisible();
    expect(await axe(page)).toEqual([]);
  }
});
