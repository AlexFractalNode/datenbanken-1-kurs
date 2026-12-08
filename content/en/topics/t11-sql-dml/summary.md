---
id: t11
lang: en
title: SQL DML
order: 11
status: draft
reviews: []
sources:
  - id: firebird-30-language-reference
    ref: "Ch. 3 Data Types (dialect 3: no implicit conversion in expressions except concatenation, CAST needed); Ch. 6.2 INSERT (VALUES returns exactly one row, INSERT … SELECT zero to many rows, assignment compatibility of the values with the columns, DEFAULT VALUES); 6.2.4, 6.3.5, 6.5.5 RETURNING (at most one row; in DSQL with zero affected rows one row with NULL values, in PSQL with INTO no return; OLD/NEW with UPDATE); 6.3 UPDATE (without WHERE all rows, alias); 6.3.2 SET clause (right-hand sides with the old values, changed in 2.5; each column only once); 6.4 UPDATE OR INSERT (MATCHING); 6.5 DELETE (without WHERE all rows); 6.6 MERGE (WHEN MATCHED UPDATE/DELETE, WHEN NOT MATCHED INSERT); 5.4.1 CREATE TABLE (FK actions NO ACTION, CASCADE, SET DEFAULT, SET NULL for ON DELETE and ON UPDATE); 5.14 SEQUENCE (NEXT VALUE FOR, GEN_ID); Transaction Control (COMMIT, ROLLBACK, SAVEPOINT)"
  - id: firebird-25-release-notes
    ref: "OldSetClauseSemantics (UPDATE … SET: from Firebird 2.5 on, the right-hand sides see only the original values of the row, not new values already assigned): https://firebirdsql.org/file/documentation/release_notes/html/en/2_5/rnfb25-fbconf-oldset.html"
  - id: postgresql-17-docs-sql
    ref: "Ch. 6 Data Manipulation: 6.1 Inserting Data, 6.2 Updating Data, 6.3 Deleting Data, 6.4 Returning Data from Modified Rows: https://www.postgresql.org/docs/17/dml.html ; 5.5.5 Foreign Keys (NO ACTION, RESTRICT, CASCADE, SET NULL, SET DEFAULT; SET DEFAULT needs a matching parent row); 10.4 Value Storage (conversion to the column type when storing)"
  - id: postgresql-17-docs-sql-commands
    ref: "INSERT (several rows in VALUES, DEFAULT in the value list, DEFAULT VALUES, missing columns receive their default or NULL, RETURNING per row, ON CONFLICT DO NOTHING/DO UPDATE with EXCLUDED): https://www.postgresql.org/docs/17/sql-insert.html ; UPDATE (FROM, subquery in SET); DELETE (USING); TRUNCATE (CONTINUE/RESTART IDENTITY, no ON DELETE triggers, rejection when foreign keys of other tables reference the table, CASCADE, transactional): https://www.postgresql.org/docs/17/sql-truncate.html ; CREATE TABLE (DEFERRABLE INITIALLY DEFERRED); CREATE SEQUENCE (nextval); SAVEPOINT, ROLLBACK TO SAVEPOINT; MERGE"
  - id: sqlite-documentation
    ref: "Foreign Key Support (inserting a child row without a parent row fails; effect of CASCADE, SET NULL, SET DEFAULT and NO ACTION when deleting and updating the parent row; deferred foreign keys with DEFERRABLE INITIALLY DEFERRED): https://www.sqlite.org/foreignkeys.html"
  - id: wikibooks-einfuehrung-in-sql
    ref: "Chapter “DML (2) – Daten speichern” (INSERT of single rows and with SELECT, UPDATE and DELETE without WHERE affect all rows, TRUNCATE technically close to DDL, DML from the user's point of view): https://de.wikibooks.org/wiki/Einf%C3%BChrung_in_SQL:_DML_(2)_-_Daten_speichern ; “Fremdschlüssel-Beziehungen” (order of inserting and deleting); “TCL – Ablaufsteuerung” (German page)"
  - id: oer-informatik-datenbanken
    ref: "SQL INSERT/UPDATE/DELETE (https://oer-informatik.de/sql-dml-insert ; https://oer-informatik.de/sql-dml-update ; https://oer-informatik.de/sql-dml-delete): UPDATE without WHERE, checking beforehand with SELECT, subqueries as the new value (also correlated), conditions over other tables, setting and finding NULL; SQL DDL (https://oer-informatik.de/sql-ddl-basics): comparison of DELETE/TRUNCATE/DROP (TRUNCATE resets AUTO_INCREMENT, fails with referencing foreign keys; in MariaDB/MySQL an implicit COMMIT, cannot be rolled back) (German page)"
  - id: wp-data-manipulation-language
    ref: "INSERT, UPDATE, DELETE; distinction from DQL; TRUNCATE (counter is reset) (German page)"
  - id: wp-referentielle-integritaet
    ref: "Foreign key condition on inserting and updating; Löschweitergabe and Änderungsweitergabe (cascading delete and update), rejection, multi-level propagation, rollback on a violation (German page)"
  - id: wp-transaktion-informatik
    ref: "Transaction as a unit, ACID, COMMIT and ROLLBACK (German page)"
---

# SQL DML

## Learning objectives

After this topic you can …

- write `INSERT` with and without a column list as well as `INSERT … SELECT` and predict which values default and identity columns receive,
- formulate `UPDATE` and `DELETE` with computed values, conditions and subqueries and distinguish `DELETE` from `TRUNCATE` and `DROP`,
- predict which statements the DBMS rejects (type, NOT NULL, PRIMARY KEY, UNIQUE, CHECK, foreign key) and what the table looks like afterwards,
- predict the effect of `CASCADE`, `SET NULL`, `SET DEFAULT` and `NO ACTION` for `ON DELETE` and `ON UPDATE` across several tables,
- insert in a valid order and reuse automatically assigned keys,
- explain how `COMMIT` and `ROLLBACK` finalize or discard changes.

## Overview

DML (*Data Manipulation Language*) changes the **content** of tables, not their structure: `INSERT` inserts rows, `UPDATE` changes them, `DELETE` removes them. Some sources also count `SELECT` as part of it (see t09). Instead of “row” you often read “record” or “tuple”. The table that a foreign key points to is called the parent table here, the referencing one the child table (elsewhere master/detail or father/son table).

All three act on **one** target table, but on a set of rows; with `UPDATE` and `DELETE` only on rows for which the WHERE yields TRUE. If one row violates a rule, the **whole statement** is rejected; nothing remains half changed. Hitting no row is not an error (“0 rows affected”).

**When a statement is rejected.** For every affected row, the DBMS checks:

| Check | rejected if … |
| --- | --- |
| data type | a value cannot be converted to the column type, a string is longer than `VARCHAR(n)` or a number is outside the range (e.g. 40000 in `SMALLINT`) |
| NOT NULL | the column would get NULL: value missing without a default, or NULL written explicitly |
| PRIMARY KEY, UNIQUE | the value (or the combination) already exists in another row. Single-column UNIQUE allows NULL several times (multi-column: dialect difference, see t09) |
| CHECK | the condition yields FALSE. UNKNOWN (e.g. caused by NULL) counts as satisfied |
| FOREIGN KEY | the value is neither NULL nor present in the parent table |

On assignment (`VALUES`, `SET`), the DBMS converts literals to the column type if possible: `'2.20'` becomes 2.20 in `NUMERIC`, `'2025-03-01'` becomes the date in `DATE` (tested on Firebird 3); `'zwei Euro'` or `'2025-13-01'` fail (card t11-c025). In arithmetic expressions such as `'2.20' * 2`, by contrast, Firebird 3 (dialect 3) requires `CAST`.

> **Dialect difference in the number of digits:** PostgreSQL rejects too many digits before the decimal point for `NUMERIC(p,s)`; Firebird 3 does not enforce the precision for `p` up to 9 (99999.99 fits into `NUMERIC(6,2)`). So secure upper limits with `CHECK`.

The running example is a farm shop with online ordering:

```sql
CREATE TABLE kunde (
    kunde_id   INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    name       VARCHAR(40) NOT NULL,
    email      VARCHAR(60) UNIQUE,
    stammkunde BOOLEAN DEFAULT FALSE NOT NULL
);
CREATE TABLE produkt (
    produkt_id  INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    bezeichnung VARCHAR(40) NOT NULL UNIQUE,
    preis       NUMERIC(6,2) NOT NULL,
    vorrat      INTEGER DEFAULT 0 NOT NULL
);
CREATE TABLE bestellung (
    bestellung_id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    kunde_id      INTEGER REFERENCES kunde (kunde_id) ON DELETE SET NULL,
    datum         DATE NOT NULL
);
CREATE TABLE bestellposten (
    bestellung_id INTEGER NOT NULL REFERENCES bestellung (bestellung_id) ON DELETE CASCADE,
    produkt_id    INTEGER NOT NULL REFERENCES produkt (produkt_id),
    menge         SMALLINT NOT NULL CHECK (menge > 0),
    PRIMARY KEY (bestellung_id, produkt_id)
);
```

## INSERT

Abbreviated grammar (Firebird 3):

```
INSERT INTO tabelle [(spalte, …)]
  { VALUES (wert, …) | select-anweisung | DEFAULT VALUES }
  [RETURNING spalte, …]
```

**With a column list** (recommended), you name only the columns for which you have a value:

```sql
INSERT INTO produkt (bezeichnung, preis)
VALUES ('Honig 500 g', 6.50);
```

Missing columns receive the next identity value (`produkt_id`), otherwise their default (`vorrat = 0`), otherwise NULL, which fails for `NOT NULL`. An explicit `NULL` overrides the default: `vorrat` = `NULL` fails because of `NOT NULL` instead of inserting 0.

**A sequence of INSERTs.** `produkt` is empty; each statement runs on its own:

| Statement | Result |
| --- | --- |
| `INSERT INTO produkt (bezeichnung, preis) VALUES ('Quark', '2.20')` | succeeds: ID from the counter, price 2.20 (converted), stock 0 (default) |
| `INSERT INTO produkt (bezeichnung, preis) VALUES ('Quark', 2.50)` | rejected: `bezeichnung` is UNIQUE |
| `INSERT INTO produkt (bezeichnung) VALUES ('Butter')` | rejected: `preis` is NOT NULL without a default |
| `INSERT INTO produkt (bezeichnung, preis) VALUES ('Butter', 'zwei Euro')` | rejected: not a valid numeric value |
| `INSERT INTO produkt (bezeichnung, preis, vorrat) VALUES ('Butter', 2.90, 12)` | succeeds |

Afterwards there are exactly two rows: Quark and Butter.

**Without a column list**, every column needs a value in definition order, without defaults (card t11-c004). That only suits tables without identity, such as `INSERT INTO bestellposten VALUES (17, 3, 2);`.

**Several rows.** In Firebird 3, `VALUES` returns exactly **one** row and does not allow `DEFAULT` as a value (tested); PostgreSQL can do both (cards t11-c005, t11-c006). `INSERT INTO t DEFAULT VALUES` fills one row with defaults only in both.

**INSERT … SELECT** inserts every result row of a query (zero to many), without `VALUES`. The SELECT list may contain constants and expressions and must match in the number of columns and the types:

```sql
-- For the farm festival, every regular customer gets an (initially empty) order
INSERT INTO bestellung (kunde_id, datum)
SELECT kunde_id, DATE '2025-09-06'
FROM kunde
WHERE stammkunde = TRUE;
```

For **one** value from another table, a scalar subquery in `VALUES` also works. It may return at most one row; what applies if it finds nothing is in card t11-c031.

## UPDATE

```
UPDATE tabelle
SET spalte = ausdruck [, spalte = ausdruck …]
[WHERE bedingung]
```

**Without WHERE, all rows are changed**, without asking. The old value may appear on the right in the SET, and several columns can be changed at once:

```sql
-- products running low: 5 % more expensive, 20 units reordered
UPDATE produkt
SET preis  = preis * 1.05,
    vorrat = vorrat + 20
WHERE vorrat < 10;
```

All expressions of a row compute with the values **before** the change, so `SET a = b, b = a` swaps (standard, PostgreSQL, Firebird since 2.5; tested on Firebird 3). Each column may appear only **once** in the SET.

**Subqueries.** If the condition lies in another table, `WHERE … IN (SELECT …)` or `EXISTS` selects the rows (example under DELETE). In the SET, a scalar subquery supplies the new value, also **correlated** with the row currently being changed:

```sql
-- Order 42 is delivered: reduce the stock of the products it contains
UPDATE produkt
SET vorrat = vorrat - (SELECT b.menge
                       FROM bestellposten b
                       WHERE b.bestellung_id = 42
                         AND b.produkt_id = produkt.produkt_id)
WHERE produkt_id IN (SELECT produkt_id FROM bestellposten WHERE bestellung_id = 42);
```

More than one row from the subquery aborts the UPDATE; none yields NULL. Without the second WHERE, it would also hit products without an item in order 42; `vorrat - NULL` violates NOT NULL, and the **whole** UPDATE fails (nullable: value silently lost). `SUM` over no rows is NULL as well; `COUNT` returns 0 (common mistake no. 8).

Only PostgreSQL knows `UPDATE … FROM`; the subquery works in both systems. **Tip:** first run a `SELECT` with the same WHERE condition (card t11-c023).

**Changing a primary key.** If foreign keys point to the key, their `ON UPDATE` rule decides (see below). Without `CASCADE`: insert a parent row with the new key, re-point the child rows, delete the old parent row (cards t11-c018, t11-c032).

## DELETE

```
DELETE FROM tabelle [WHERE bedingung]
```

Without WHERE, **all** rows are deleted; the table itself remains (card t11-c012). A subquery selects rows via another table:

```sql
-- remove sold-out products that were never ordered from the product range
DELETE FROM produkt
WHERE vorrat = 0
  AND NOT EXISTS (SELECT 1 FROM bestellposten b
                  WHERE b.produkt_id = produkt.produkt_id);
```

`NOT IN (SELECT …)` returns not a single row as soon as the subquery contains a NULL (see t10). PostgreSQL additionally knows `DELETE … USING`.

**DELETE, TRUNCATE, DROP.**

| Statement | Effect | afterwards |
| --- | --- | --- |
| `DELETE FROM t [WHERE …]` | deletes row by row, actions and triggers per row | table exists, possibly empty |
| `TRUNCATE TABLE t` | empties everything at once, without WHERE, usually faster | table exists, empty |
| `DROP TABLE t` | removes the table itself (DDL) | table gone |

In PostgreSQL, `TRUNCATE` fires no `ON DELETE` triggers and no row-by-row actions, is rejected as soon as foreign keys of **other** tables point to `t` (`… CASCADE` empties those **completely** as well), is transactional and lets the identity counter continue, except with `RESTART IDENTITY` (cards t11-c027, t11-c033).

> **Variants:** Counter and transaction behave differently depending on the system. In MariaDB and MySQL, `TRUNCATE` resets the `AUTO_INCREMENT` counter. In addition, like every DDL statement there, it triggers an implicit `COMMIT` and cannot be undone with `ROLLBACK`. PostgreSQL keeps the counter without an addition and can roll TRUNCATE back. The classification varies too: technically, `TRUNCATE` is close to DDL; from the application's point of view it only empties content and is therefore often listed under DML. Firebird 3 does not know `TRUNCATE` (tested on a Firebird 3 server). There you write `DELETE FROM t`.

## Effect of referential actions

The DBMS checks foreign keys from both sides: on an INSERT into the child table and on an UPDATE of its FK column, the value must be NULL or exist in the parent table. On a DELETE of a parent row or an UPDATE of its key, the `ON DELETE` or `ON UPDATE` rule decides. The actions are defined in t09 (CASCADE is sometimes called cascading delete or cascading update); what matters for the prediction:

| Action | ON DELETE (parent row deleted) | ON UPDATE (parent key changed) | fails if … |
| --- | --- | --- | --- |
| `NO ACTION` (default) | rejection | rejection | only if child rows actually reference the old value |
| `CASCADE` | delete child rows as well | child rows take over the new value | a rule further down the chain rejects |
| `SET NULL` | FK of the child rows becomes NULL | likewise | the FK column is NOT NULL (for instance because it belongs to the primary key) |
| `SET DEFAULT` | FK of the child rows gets the default | likewise | there is no row with the default key in the parent table, or the new value violates a PRIMARY KEY, UNIQUE or CHECK of the child table |

Since SET NULL and SET DEFAULT also change child rows, all rules of the child table continue to apply to them.

In the farm shop:

- `DELETE FROM bestellung WHERE bestellung_id = 42` deletes all items as well via CASCADE.
- `DELETE FROM kunde WHERE kunde_id = 3`: orders remain with `kunde_id` NULL (SET NULL), items are untouched.
- `DELETE FROM produkt WHERE produkt_id = 5` is rejected as long as an item contains it (`NO ACTION`); a product that was never ordered can be deleted.
- SET DEFAULT would need a placeholder row in the parent (card t11-c034).

**Multi-level effect.** When deleting, only CASCADE continues a chain: for deleted child rows, their rules apply in turn. SET NULL and SET DEFAULT change only the FK column; the row remains, nothing happens to its children, unless the changed column is itself referenced again. Follow every chain to the end: a single block rejects the **whole** statement (music school example: common mistake no. 7).

**Order.** Inserting: parents first, then children (`kunde` → `bestellung` → `bestellposten`, `produkt` before `bestellposten`). Deleting without CASCADE: the other way around. With mutual references (company database: department with a head, employees in departments), you insert one side with NULL and add the reference later with `UPDATE` (card t11-c015).

> **Variant:** PostgreSQL and SQLite can defer the check of a foreign key until the end of the transaction (`DEFERRABLE INITIALLY DEFERRED`). Then two rows that reference each other may be inserted in any order within one transaction. The check happens only at `COMMIT`. Firebird 3 does not know deferred foreign keys; there the route via NULL and `UPDATE` remains.

## Automatic key values on insert

You **omit** an identity column in the INSERT. The counter only moves forward (gaps after DELETE and ROLLBACK); values you enter yourself do not advance it and collide later (see t09). You get the new ID like this:

```sql
-- 1. RETURNING returns the assigned ID (Firebird 3 and PostgreSQL)
INSERT INTO kunde (name, email)
VALUES ('Jara Lenz', 'jara.lenz@example.org')
RETURNING kunde_id;

-- 2. look it up via a unique business value
INSERT INTO bestellung (kunde_id, datum)
SELECT kunde_id, DATE '2025-09-06'
FROM kunde
WHERE email = 'jara.lenz@example.org';
```

Firebird 3 allows at most **one** affected row with `RETURNING`. With zero rows, a client statement (DSQL) returns, without an error, one row consisting entirely of NULL; in PSQL (triggers, procedures) with `RETURNING … INTO`, nothing comes back and the variables keep their value (version-dependent according to the reference). PostgreSQL returns one row per affected row. For UPDATE, `RETURNING` returns the new values (Firebird also `OLD.spalte`), for DELETE the deleted ones (card t11-c020).

`SELECT MAX(kunde_id) + 1` is wrong: concurrent users get the same number, and the counter does not know the value. A sequence is queried explicitly: Firebird 3 `NEXT VALUE FOR seq` (older `GEN_ID(seq, 1)`), PostgreSQL `nextval('seq')` (card t11-c029).

## Insert or update (Firebird note)

For an *upsert* (“create if new, otherwise change”), there is no uniform form:

- **Firebird:** `UPDATE OR INSERT INTO produkt (bezeichnung, preis) VALUES ('Honig 500 g', 6.90) MATCHING (bezeichnung);` In the update case, all named columns are overwritten; without `MATCHING`, the primary key applies.
- **PostgreSQL:** `INSERT … ON CONFLICT (bezeichnung) DO UPDATE SET preis = EXCLUDED.preis;` requires a UNIQUE constraint on the column.
- **SQL standard:** `MERGE INTO ziel USING quelle ON … WHEN MATCHED THEN UPDATE … WHEN NOT MATCHED THEN INSERT …` (Firebird 3, PostgreSQL from 15).

## Transactions: COMMIT and ROLLBACK

DML always runs in a **transaction**, a sequence of statements that takes effect completely or not at all – for instance order, items and stock change.

- `COMMIT` ends the transaction and makes its changes permanent and visible to others.
- `ROLLBACK` discards all changes since its start, and with `SAVEPOINT name` and `ROLLBACK TO SAVEPOINT name` also partially.
- Many tools confirm every statement automatically (*autocommit*). In PostgreSQL, without `BEGIN` every statement is a transaction of its own; Firebird starts transactions via the client, usually automatically.
- A ROLLBACK does not give back counter values of identity columns and sequences.

**If a statement fails in the middle of the transaction**, only that statement is undone; there is no automatic ROLLBACK. In **Firebird**, the transaction continues (tested on Firebird 3). In **PostgreSQL**, it is aborted: further statements are rejected, a `COMMIT` acts like `ROLLBACK`, and only `ROLLBACK TO SAVEPOINT` can rescue anything (card t11-c030).

> **Variant:** Some presentations describe that the whole transaction is rolled back on a violation of referential integrity. That is a common procedure of the application, which reacts to the error with `ROLLBACK`. Firebird and PostgreSQL do not do it on their own.

Isolation, locks and the individual ACID properties are advanced material.

## Cheat sheet: syntax templates

```
INSERT INTO t (a, b) VALUES (w1, w2);              -- FB 3: one row per INSERT
INSERT INTO t (a, b) SELECT x, y FROM q WHERE …;   -- without VALUES
INSERT INTO t DEFAULT VALUES;
INSERT INTO t (a) VALUES (w) RETURNING id;          -- FB 3: at most one row
INSERT INTO t (id, a) VALUES (NEXT VALUE FOR s, w);  -- FB; PG: nextval('s')

UPDATE t SET a = ausdruck, b = ausdruck WHERE …;     -- right-hand side: old values
UPDATE t SET a = (SELECT … WHERE q.k = t.k) WHERE …; -- scalar, possibly correlated

DELETE FROM t WHERE …;                              -- without WHERE: all rows
DELETE FROM t WHERE k IN (SELECT k FROM q WHERE …);

UPDATE OR INSERT INTO t (k, a) VALUES (…) MATCHING (k);   -- Firebird only
COMMIT;   ROLLBACK;   SAVEPOINT s;   ROLLBACK TO SAVEPOINT s;
```

## At a glance

- If a row violates type, NOT NULL, PK/UNIQUE, CHECK (FALSE) or a foreign key, the whole statement fails.
- Missing columns receive an identity value, their default or NULL. Firebird 3: one row per `VALUES`, several via `INSERT … SELECT`.
- UPDATE and DELETE without WHERE hit **all** rows. The right-hand side of SET sees the old values; an empty scalar subquery yields NULL.
- `DELETE` row by row, `TRUNCATE` everything at once without triggers and actions (not in Firebird 3), `DROP TABLE` removes the table.
- Insert parents before children. Only CASCADE continues a delete; a single block topples the whole statement.
- Omit identity, get the new ID via `RETURNING` or a unique value, never via `MAX + 1`. ROLLBACK does not give back counter values.
