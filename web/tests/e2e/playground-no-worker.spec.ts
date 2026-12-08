import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers';

/**
 * Browsers without module Web Workers (#18): the playground cannot start PGlite and must say so in plain
 * German instead of leaving the area empty. The stub stands in for such a browser: `new Worker(url,
 * { type: 'module' })` throws, like browsers that do not support module scripts in workers.
 */
test.describe('sql playground without module workers', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(90_000);
    await page.addInitScript(() => {
      const Original = window.Worker;
      class ClassicOnlyWorker extends Original {
        constructor(url: string | URL, options?: WorkerOptions) {
          if (options?.type === 'module') throw new TypeError('Module scripts are not supported on DedicatedWorker yet.');
          super(url, options);
        }
      }
      Object.defineProperty(window, 'Worker', { value: ClassicOnlyWorker, configurable: true, writable: true });
    });
  });

  test('shows an accessible German notice instead of an empty area', async ({ page }) => {
    const errors = trackErrors(page);
    const workers: string[] = [];
    page.on('worker', (w) => workers.push(w.url()));
    await page.goto('playground/');

    const root = page.locator('[data-verify-unit="playground"]');
    await expect(root).toHaveAttribute('data-verify-state', 'error', { timeout: 30_000 });
    await expect(root).toHaveAttribute('data-verify-error', /Modul-Web-Worker/);

    const notice = page.locator('[data-verify-reason="no-module-worker"]');
    await expect(notice).toBeVisible();
    await expect(notice).toHaveAttribute('role', 'alert');
    await expect(notice).toContainText('Playground in diesem Browser nicht verfügbar.');
    await expect(notice).toContainText('aktuellen Version von Firefox, Chrome, Edge oder Safari');
    await expect(page.getByRole('alert').filter({ hasText: 'Modul-Web-Worker' })).toHaveCount(1);

    // nothing to retry, nothing to run; the tasks stay readable
    await expect(page.getByRole('button', { name: 'Erneut laden' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: /^Ausführen/ })).toBeDisabled();
    await expect(page.getByRole('combobox', { name: 'Aufgabe' })).toBeVisible();
    expect(workers).toEqual([]);

    const axe = await new AxeBuilder({ page }).include('[data-verify-unit="playground"]').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
});
