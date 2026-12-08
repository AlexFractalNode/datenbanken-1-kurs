import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { openCore, REBUILT_AFTER_TRANSACTION_END, type Database } from '../src/lib/pg-core';

const dbDir = resolve(process.cwd(), '..', 'db', 'firma');
const source = {
  schema: readFileSync(resolve(dbDir, 'schema.pg.sql'), 'utf8'),
  seed: readFileSync(resolve(dbDir, 'seed.sql'), 'utf8'),
};

/**
 * The transaction guard (`transactionControl`) is the first line; the core additionally checks after every
 * check() that its own transaction was still open and is closed afterwards. To reach that second line the
 * guard is switched off here.
 * Checks that rebuild the database take several seconds under load, hence the longer per-test timeout.
 */
describe('pg-core: check() notices a transaction the statement ended (G1)', { timeout: 30_000 }, () => {
  let db: Database;
  beforeAll(async () => {
    db = await openCore(source, { blocked: () => false });
  }, 60_000);
  afterAll(async () => {
    await db.close();
  });

  const count = "SELECT count(*) FROM abteilung WHERE bezeichnung = 'Leck'";

  it('reports the run as invalid and rebuilds the database from schema and seed', async () => {
    const r = await db.check({ sql: "INSERT INTO abteilung (bezeichnung, standort) VALUES ('Leck', 'Ost'); COMMIT", kind: 'dml', check: count });
    expect(r.user.error).toBe(REBUILT_AFTER_TRANSACTION_END);
    expect(r.after).toBeNull();
    // the committed row is gone: the next check starts from the seed state again
    const next = await db.check({ sql: count, kind: 'query' });
    expect(next.user).toMatchObject({ error: null, rows: [[0]] });
  });

  it('also rebuilds if the statement opens a new transaction behind its COMMIT', async () => {
    const r = await db.check({ sql: "INSERT INTO abteilung (bezeichnung, standort) VALUES ('Leck', 'Ost'); COMMIT; BEGIN", kind: 'dml', check: count });
    expect(r.user.error).toBe(REBUILT_AFTER_TRANSACTION_END);
    expect((await db.check({ sql: count, kind: 'query' })).user.rows).toEqual([[0]]);
    expect((await db.check({ sql: 'SELECT count(*) FROM abteilung', kind: 'query' })).user.rows).toEqual([[6]]);
  });

  /** Every check after a run that ended the check transaction must see the seed state again (#18). */
  async function expectSeedState() {
    expect((await db.check({ sql: count, kind: 'query' })).user).toMatchObject({ error: null, rows: [[0]] });
    expect((await db.check({ sql: 'SELECT count(*) FROM abteilung', kind: 'query' })).user.rows).toEqual([[6]]);
  }
  const leak = "INSERT INTO abteilung (bezeichnung, standort) VALUES ('Leck', 'Ost')";

  it.each([
    ['COMMIT; BEGIN; …', `${leak}; COMMIT; BEGIN; SELECT 1`],
    ['END; START TRANSACTION', `${leak}; END; START TRANSACTION`],
    ['COMMIT AND CHAIN', `${leak}; COMMIT AND CHAIN`],
    ['ROLLBACK; then a write outside the check transaction', `ROLLBACK; ${leak}`],
    ['ROLLBACK AND CHAIN, then a write in the chained transaction', `ROLLBACK AND CHAIN; ${leak}`],
    ['lower case with comments', `${leak}; /* x */ commit /* y */; -- z\nbegin`],
  ])('rebuilds after %s', async (_name, sql) => {
    const r = await db.check({ sql, kind: 'dml', check: count });
    expect(r.user.error).toBe(REBUILT_AFTER_TRANSACTION_END);
    expect(r.after).toBeNull();
    await expectSeedState();
  });

  it('rebuilds if the statement fails after COMMIT; BEGIN (the new transaction is aborted, not ours)', async () => {
    const r = await db.check({ sql: `${leak}; COMMIT; BEGIN; SELECT 1/0`, kind: 'dml', check: count });
    expect(r.user.error).toBe(REBUILT_AFTER_TRANSACTION_END);
    await expectSeedState();
  });

  it('cannot be fooled by a new transaction that imitates the check transaction', async () => {
    const forged =
      `${leak}; SELECT set_config('my.copy', current_setting('db1.check_guard', true), false); COMMIT; BEGIN; ` +
      "SELECT set_config('db1.check_guard', 'on', true); SAVEPOINT db1_check";
    const r = await db.check({ sql: forged, kind: 'dml', check: count });
    expect(r.user.error).toBe(REBUILT_AFTER_TRANSACTION_END);
    await expectSeedState();
    const failing = `${leak}; COMMIT; BEGIN; SELECT set_config('db1.check_guard', 'on', true); SAVEPOINT db1_check; SELECT 1/0`;
    expect((await db.check({ sql: failing, kind: 'dml', check: count })).user.error).toBe(REBUILT_AFTER_TRANSACTION_END);
    await expectSeedState();
  });

  it('keeps savepoints of the statement working and does not rebuild for them', async () => {
    const r = await db.check({
      sql: `SAVEPOINT a; ${leak}; ROLLBACK TO SAVEPOINT a; INSERT INTO abteilung (bezeichnung, standort) VALUES ('Neu', 'Ost')`,
      kind: 'dml',
      check: "SELECT bezeichnung FROM abteilung WHERE bezeichnung IN ('Leck', 'Neu')",
    });
    expect(r.user.error).toBeNull();
    expect(r.after?.rows).toEqual([['Neu']]);
    await expectSeedState();
  });

  it('a runtime error inside the check transaction is reported as such, without a rebuild', async () => {
    const r = await db.check({ sql: `${leak}; SELECT 1/0`, kind: 'dml', check: count });
    expect(r.user.error).toMatch(/division by zero/);
    await expectSeedState();
  });

  it('leaves ordinary checks alone', async () => {
    const r = await db.check({ sql: "INSERT INTO abteilung (bezeichnung, standort) VALUES ('Neu', 'Ost')", kind: 'dml', check: "SELECT abteilung_id FROM abteilung WHERE bezeichnung = 'Neu'" });
    expect(r.user.error).toBeNull();
    expect(r.after?.rows).toEqual([[7]]);
  });
});
