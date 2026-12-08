import { afterEach, describe, expect, it, vi } from 'vitest';

const before = process.env.CI;
afterEach(() => {
  if (before === undefined) delete process.env.CI;
  else process.env.CI = before;
  vi.resetModules();
});

/** The config reads `process.env.CI` when it is loaded, so every case loads it afresh. */
async function load(ci: boolean) {
  if (ci) process.env.CI = '1';
  else delete process.env.CI;
  vi.resetModules();
  return (await import('../playwright.config')).default;
}

describe('playwright.config', () => {
  it('retries twice in CI (cold starts under load), never locally', async () => {
    expect((await load(true)).retries).toBe(2);
    expect((await load(false)).retries).toBe(0);
  });

  it('keeps traces and screenshots of failed tests and writes an HTML report in CI', async () => {
    const ci = await load(true);
    expect(ci.use?.trace).toBe('retain-on-failure');
    expect(ci.use?.screenshot).toBe('only-on-failure');
    const reporters = ci.reporter as ReadonlyArray<readonly [string, Record<string, unknown>?]>;
    expect(reporters.map((r) => r[0])).toEqual(['github', 'html']);
    expect(reporters[1][1]).toMatchObject({ open: 'never', outputFolder: 'playwright-report' });
    expect(ci.outputDir).toBe('test-results');
    expect((await load(false)).reporter).toBe('list');
  });

  it('writes the real-content run to separate folders', async () => {
    process.env.E2E_REAL = '1';
    try {
      const ci = await load(true);
      const reporters = ci.reporter as ReadonlyArray<readonly [string, Record<string, unknown>?]>;
      expect(reporters[1][1]).toMatchObject({ outputFolder: 'playwright-report-real' });
      expect(ci.outputDir).toBe('test-results-real');
    } finally {
      delete process.env.E2E_REAL;
    }
  });
});
