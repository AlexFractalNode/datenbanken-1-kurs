/** English messages of the libraries behind the islands (#6); the German ones are covered by their own tests. */
import { describe, expect, it } from 'vitest';
import { hint } from '../src/lib/dialect';
import { localizeEngineError, NO_WORKER_ERROR, QUERY_TIMEOUT_ERROR, TRANSACTION_BLOCKED, WORKER_CRASH_ERROR } from '../src/lib/pg-engine';
import { REBUILT_AFTER_TRANSACTION_END } from '../src/lib/pg-core';
import { storageNotice } from '../src/lib/progress';
import { formatInterval, gradeLabels } from '../src/lib/srs';
import { equal } from '../src/lib/sqlcheck';
import { importError, importErrorText, importProgress } from '../src/lib/storage';

const MIN = 60_000;
const DAY = 24 * 60 * MIN;

describe('srs labels', () => {
  it('formats intervals and grades in English', () => {
    expect(formatInterval(10 * MIN, 'en')).toBe('10 min.');
    expect(formatInterval(3 * 60 * MIN, 'en')).toBe('3 h');
    expect(formatInterval(DAY, 'en')).toBe('1 day');
    expect(formatInterval(5 * DAY, 'en')).toBe('5 days');
    expect(formatInterval(400 * DAY, 'en')).toBe('1.1 yr.');
    expect(formatInterval(400 * DAY)).toBe('1,1 J.');
    expect(gradeLabels('en')).toEqual({ again: 'Again', hard: 'Hard', good: 'Good', easy: 'Easy' });
    expect(gradeLabels('de').again).toBe('Nochmal');
  });
});

describe('sqlcheck reasons', () => {
  const exp = { cols: ['a'], rows: [[1], [2]], ordered: false };
  it('explains a mismatch in English', () => {
    expect(equal({ cols: ['a', 'b'], rows: [] }, exp, { lang: 'en' }).reason).toBe('Number of columns: expected 1, got 2.');
    expect(equal({ cols: ['a'], rows: [[1]] }, exp, { lang: 'en' }).reason).toBe('Number of rows: expected 2, got 1.');
    expect(equal({ cols: ['a'], rows: [[1], [3]] }, exp, { lang: 'en' }).reason).toBe(
      'The rows do not match: 1 expected row is missing, 1 row is extra.',
    );
    expect(equal({ cols: ['a'], rows: [[2], [1]] }, { ...exp, ordered: true }, { lang: 'en' }).reason).toBe('Row 1 differs (order or values).');
    expect(equal({ cols: ['a'], rows: [[1], [3]] }, exp).reason).toMatch(/^Die Zeilen stimmen nicht überein/);
  });
});

describe('dialect hints', () => {
  it('names the PostgreSQL equivalent in English', () => {
    expect(hint('syntax error', 'SELECT FIRST 3 x FROM t', 'en')).toBe(
      'FIRST 3 is Firebird syntax. In PostgreSQL the limit goes at the end of the query: `LIMIT 3` or, closer to the standard, `FETCH FIRST 3 ROWS ONLY`.',
    );
    expect(hint('err', 'SELECT * FROM t ROWS 2 TO 4', 'en')).toBe('ROWS 2 TO 4 is Firebird syntax. In PostgreSQL you write `LIMIT 3 OFFSET 1` (rows 2 to 4).');
    expect(hint('err', 'SELECT IIF(a, 1, 2) FROM t', 'en')).toMatch(/^IIF\(condition, a, b\) does not exist/);
    expect(hint('err', 'SELECT IIF(a, 1, 2) FROM t')).toMatch(/gibt es in PostgreSQL nicht/);
    expect(hint('', 'SELECT IIF(a, 1, 2) FROM t', 'en')).toBeNull();
  });
});

describe('engine messages', () => {
  it('translates the known engine messages and keeps PostgreSQL errors as they are', () => {
    expect(localizeEngineError(TRANSACTION_BLOCKED, 'en')).toMatch(/^Transaction commands/);
    expect(localizeEngineError(REBUILT_AFTER_TRANSACTION_END, 'en')).toMatch(/^The statement ended the check transaction/);
    expect(localizeEngineError(QUERY_TIMEOUT_ERROR, 'en')).toMatch(/^Aborted: the statement ran for more than 10 seconds/);
    expect(localizeEngineError(WORKER_CRASH_ERROR, 'en')).toMatch(/^The background database crashed/);
    expect(localizeEngineError(NO_WORKER_ERROR, 'en')).toMatch(/^Your browser cannot start/);
    expect(localizeEngineError('Die Prüf-Datenbank ist nicht mehr nutzbar (boom). Bitte lade die Seite neu.', 'en')).toBe(
      'The check database can no longer be used (boom). Please reload the page.',
    );
    expect(localizeEngineError('Prüf-Datenbank: relation "x" does not exist', 'en')).toBe('Check database: relation "x" does not exist');
    expect(localizeEngineError('Beispieldatenbank konnte nicht aufgebaut werden: boom', 'en')).toBe('The sample database could not be built: boom');
    expect(localizeEngineError('relation "x" does not exist', 'en')).toBe('relation "x" does not exist');
    expect(localizeEngineError(TRANSACTION_BLOCKED, 'de')).toBe(TRANSACTION_BLOCKED);
  });
});

describe('storage messages', () => {
  it('reports import errors with a code that the UI can show in English', () => {
    const result = importProgress('{"format":"db1-progress","version":1,"data":{"x":"1"}}');
    expect(result).toMatchObject({ ok: false, code: 'unexpectedKey', detail: 'x', error: 'Unerwarteter Schlüssel „x“.' });
    expect(importErrorText('unexpectedKey', 'x', 'en')).toBe('Unexpected key “x”.');
    expect(importErrorText('notJson', undefined, 'en')).toBe('The file does not contain JSON.');
    expect(importError('notJson')).toEqual({ ok: false, error: 'Die Datei enthält kein JSON.', code: 'notJson' });
  });

  it('words the storage notice in English', () => {
    expect(storageNotice({ writable: false, unknownVersion: false }, 'en')).toBe('Storage not available – progress is only kept in this tab.');
    expect(storageNotice({ writable: true, unknownVersion: true }, 'en')).toMatch(/^The stored progress comes from an unknown version/);
    expect(storageNotice({ writable: true, unknownVersion: false }, 'en')).toBeNull();
  });
});
