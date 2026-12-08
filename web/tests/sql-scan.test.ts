import { describe, expect, it } from 'vitest';
import { stripSql } from '../src/lib/dialect';
import { transactionControl } from '../src/lib/pg-engine';
import { scanSql } from '../src/lib/sql-scan';

describe('scanSql: one pass over strings, dollar quotes, identifiers and comments', () => {
  it('masks string contents and drops comments', () => {
    expect(scanSql("SELECT 'a;b' -- c;d\nFROM t /* x; */").text).toBe("SELECT ''  \nFROM t  ");
  });

  it('splits on semicolons outside of literals only', () => {
    expect(scanSql("SELECT 'x;y'; SELECT \"a;b\"; SELECT $$;$$").statements.map((s) => s.trim())).toEqual([
      "SELECT ''",
      'SELECT "a;b"',
      "SELECT ''",
    ]);
  });

  it('a comment marker inside a string does not hide what follows', () => {
    expect(scanSql("SELECT '--'; COMMIT").statements.map((s) => s.trim())).toEqual(["SELECT ''", 'COMMIT']);
    expect(scanSql("SELECT '/*'; COMMIT; SELECT '*/'").statements.map((s) => s.trim())).toEqual(["SELECT ''", 'COMMIT', "SELECT ''"]);
  });

  it('a quote inside a comment does not open a string', () => {
    expect(scanSql("-- it's\nCOMMIT").statements.map((s) => s.trim())).toEqual(['COMMIT']);
    expect(scanSql("/* it's */ COMMIT").statements.map((s) => s.trim())).toEqual(['COMMIT']);
  });

  it('handles tagged dollar quotes, nested comments and E-strings with backslash escapes', () => {
    expect(scanSql('SELECT $f$ $$; COMMIT $f$; ABORT').statements.map((s) => s.trim())).toEqual(["SELECT ''", 'ABORT']);
    expect(scanSql('/* a /* b */ COMMIT; */ SELECT 1').statements.map((s) => s.trim())).toEqual(['SELECT 1']);
    expect(scanSql("SELECT E'\\'; COMMIT; '").statements.map((s) => s.trim())).toEqual(["SELECT E''"]);
    expect(scanSql("SELECT 'it''s; COMMIT'").statements.map((s) => s.trim())).toEqual(["SELECT ''"]);
  });

  it('does not take $ inside identifiers or $1 parameters for a dollar quote', () => {
    expect(scanSql('SELECT RDB$RELATION_NAME FROM RDB$RELATIONS; COMMIT').statements.map((s) => s.trim())).toEqual([
      'SELECT RDB$RELATION_NAME FROM RDB$RELATIONS',
      'COMMIT',
    ]);
    expect(scanSql('SELECT $1; COMMIT').statements.map((s) => s.trim())).toEqual(['SELECT $1', 'COMMIT']);
  });

  it('treats an unterminated literal or comment as running to the end', () => {
    expect(scanSql("SELECT 'abc; COMMIT").statements.map((s) => s.trim())).toEqual(["SELECT ''"]);
    expect(scanSql('SELECT 1 /* ; COMMIT').statements.map((s) => s.trim())).toEqual(['SELECT 1']);
  });
});

describe('transactionControl uses the scanner', () => {
  it('finds COMMIT behind a string that contains a comment marker', () => {
    expect(transactionControl("SELECT '--'; COMMIT")).toBe(true);
    expect(transactionControl("SELECT '/*'; COMMIT; SELECT '*/'")).toBe(true);
    expect(transactionControl("SELECT $$ ' $$; COMMIT; SELECT ' x'")).toBe(true);
    expect(transactionControl("-- it's\nCOMMIT")).toBe(true);
  });

  it('still ignores transaction keywords inside literals and comments', () => {
    expect(transactionControl('SELECT $f$ $$; COMMIT $f$')).toBe(false);
    expect(transactionControl('/* a /* b */ COMMIT; */ SELECT 1')).toBe(false);
    expect(transactionControl('SELECT 1 AS "x; commit"')).toBe(false);
  });
});

describe('transactionControl: bypass attempts of the auto-check guard (#18)', () => {
  const flagged = [
    'COMMIT; BEGIN; SELECT 1',
    "INSERT INTO t VALUES (1); COMMIT; BEGIN; INSERT INTO t VALUES (2)",
    'END; START TRANSACTION',
    'end transaction;start transaction isolation level serializable',
    'ROLLBACK AND CHAIN',
    'rollback and no chain',
    'COMMIT AND CHAIN',
    'ABORT AND CHAIN',
    'Begin Work',
    'bEgIn TrAnSaCtIoN',
    'COMMIT PREPARED \'x\'',
    'ROLLBACK PREPARED \'x\'',
    '/* vorher */ COMMIT',
    '/*a*/COMMIT/*b*/;BEGIN',
    '-- Kommentar\nCOMMIT',
    'SELECT 1 -- ; nur Kommentar\n; COMMIT',
    '/* a /* geschachtelt */ b */ END',
    'START/**/TRANSACTION',
    'START\n\tTRANSACTION',
    'ROLLBACK /* x */ AND CHAIN',
    "SELECT ';'; COMMIT",
    "SELECT 'a;b', 'c'';d'; BEGIN",
    "SELECT E'x\\';y'; COMMIT",
    'SELECT $$;$$; COMMIT',
    'SELECT $tag$ $$ ; $tag$; COMMIT',
    'SELECT \"x;y\"; END',
    ';;COMMIT',
    'SELECT 1;\n\n  commit  ;',
  ];
  it.each(flagged)('flags %j', (sql) => {
    expect(transactionControl(sql)).toBe(true);
  });

  const allowed = [
    'ROLLBACK TO SAVEPOINT a',
    'rollback work to a',
    'ROLLBACK TRANSACTION TO SAVEPOINT a',
    'ROLLBACK /* x */ TO a',
    "SELECT 'COMMIT; BEGIN'",
    'SELECT $$ COMMIT; BEGIN $$',
    'SELECT $f$ END; START TRANSACTION $f$',
    "SELECT E'\\'; COMMIT; '",
    '/* COMMIT; BEGIN */ SELECT 1',
    '-- COMMIT\nSELECT 1',
    'SELECT "commit; begin" FROM t',
    'SELECT beginn, ende, commitment FROM t',
  ];
  it.each(allowed)('allows %j', (sql) => {
    expect(transactionControl(sql)).toBe(false);
  });
});

describe('dialect.stripSql uses the same scanner', () => {
  it('keeps keywords after a string with a comment marker', () => {
    expect(stripSql("SELECT '--' AS x, FIRST 3")).toContain('FIRST 3');
  });
});
