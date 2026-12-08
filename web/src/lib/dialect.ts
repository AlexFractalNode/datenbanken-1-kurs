/**
 * Hints for Firebird syntax in the PostgreSQL playground (spec §13, db/DIALECT-NOTES.md).
 *
 * The tasks show the Firebird solution, the playground runs PostgreSQL (PGlite). When a statement
 * fails and its text contains a typical Firebird construct, `hint` names the PostgreSQL equivalent.
 * Detection looks at the SQL (without strings and comments), not at the wording of the error message,
 * because PostgreSQL reports most of these only as a generic syntax error.
 */

import { ui, type Dict, type Lang } from './i18n';
import { scanSql } from './sql-scan';

/** Removes comments and the content of string literals, so keywords inside them do not count (see `scanSql`). */
export function stripSql(sql: string): string {
  return scanSql(sql).text;
}

interface Rule {
  test: RegExp;
  text: (m: RegExpExecArray, t: Dict['dialect']) => string;
}

const RULES: Rule[] = [
  // SELECT [DISTINCT] FIRST n [SKIP m]
  { test: /\bselect\s+(?:distinct\s+)?first\s+(\d+)(?:\s+skip\s+(\d+))?/i, text: (m, t) => t.firstSkip(m[1], m[2]) },
  { test: /\bskip\s+(\d+)/i, text: (m, t) => t.skip(m[1]) },
  {
    // ROWS m [TO n] at the end of a statement
    test: /\brows\s+(\d+)(?:\s+to\s+(\d+))?\s*(?:;|$)/i,
    text: (m, t) => (m[2] === undefined ? t.rows(Number(m[1])) : t.rowsTo(Number(m[1]), Number(m[2]))),
  },
  { test: /\bgen_id\s*\(/i, text: (_, t) => t.genId },
  { test: /\bnext\s+value\s+for\s+([a-z_][\w$]*)/i, text: (m, t) => t.nextValue(m[1]) },
  { test: /\b(?:create|alter|drop)\s+generator\b|\bset\s+generator\b/i, text: (_, t) => t.generator },
  { test: /\brdb\$database\b/i, text: (_, t) => t.rdbDatabase },
  { test: /\brdb\$\w+/i, text: (_, t) => t.rdbTables },
  { test: /\blist\s*\(/i, text: (_, t) => t.list },
  { test: /\bcontaining\b/i, text: (_, t) => t.containing },
  { test: /\bdate(?:add|diff)\s*\(/i, text: (_, t) => t.dateAdd },
  { test: /\bextract\s*\(\s*(?:weekday|yearday)\b/i, text: (_, t) => t.extract },
  { test: /\biif\s*\(/i, text: (_, t) => t.iif },
  { test: /\bdecode\s*\(/i, text: (_, t) => t.decode },
  { test: /\bexecute\s+block\b|\bset\s+term\b/i, text: (_, t) => t.psql },
  { test: /\bblob\s+sub_type\b/i, text: (_, t) => t.blob },
  { test: /\brecreate\s+(?:table|view|procedure|trigger)\b/i, text: (_, t) => t.recreate },
  { test: /\balter\s+column\s+[\w"$]+\s+to\s+[\w"$]+/i, text: (_, t) => t.renameColumn },
  { test: /\bupdate\s+or\s+insert\b/i, text: (_, t) => t.updateOrInsert },
];

/**
 * PostgreSQL equivalent for Firebird syntax in `sql`, or null.
 * Only used for failed statements: without an error message the result is null.
 */
export function hint(errorMsg: string, sql: string, lang: Lang = 'de'): string | null {
  if (errorMsg.trim() === '') return null;
  const text = stripSql(sql);
  const t = ui(lang).dialect;
  for (const rule of RULES) {
    const m = rule.test.exec(text);
    if (m) return rule.text(m, t);
  }
  return null;
}
