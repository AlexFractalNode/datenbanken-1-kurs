---
id: t12
lang: en
title: Views, Triggers, Stored Procedures, Indexes
order: 12
status: draft
reviews: []
sources:
  - id: firebird-30-language-reference
    ref: "Ch. 5.5 INDEX (CREATE [UNIQUE] [ASC|DESC] INDEX, COMPUTED BY, automatic index for PRIMARY KEY, UNIQUE and FOREIGN KEY, UNIQUE allows several NULLs, up to 16 columns); Ch. 5.6 VIEW (CREATE VIEW with a column list, conditions for automatically updatable views, read-only views made updatable via triggers, WITH CHECK OPTION passing NULL instead of defaults); Ch. 5.7 TRIGGER (legacy and SQL:2003 form, ACTIVE/INACTIVE, BEFORE/AFTER, events combined with OR, POSITION, INSERTING/UPDATING/DELETING); Ch. 5.8 PROCEDURE; Ch. 5.9 FUNCTION; Ch. 7.6 Triggers (7.6.2 OLD and NEW: availability per event, NEW writable only in BEFORE); Ch. 6.7 EXECUTE PROCEDURE (only the first row for a selectable procedure); Ch. 7.1 PSQL elements (colon before variables in DML, SET TERM in isql); Ch. 7.2 Stored Procedures (advantages, executable vs. selectable, SUSPEND)"
  - id: postgresql-17-docs-sql
    ref: "Ch. 11 Indexes (11.1 benefit, maintenance overhead, the planner decides, ANALYZE; 11.2 B-tree as the default, LIKE with a fixed prefix; 11.3 multicolumn indexes, leading columns); 5.5 Constraints (PRIMARY KEY and UNIQUE create a B-tree index, FOREIGN KEY does not); Ch. 37.1 Overview of Trigger Behavior (BEFORE/AFTER/INSTEAD OF, row-level and statement-level triggers, NEW/OLD, return value of BEFORE triggers)"
  - id: postgresql-17-docs-sql-commands
    ref: "CREATE VIEW (not materialized, Updatable Views, WITH LOCAL/CASCADED CHECK OPTION with CASCADED as the default, INSTEAD OF triggers); CREATE TRIGGER (synopsis with REFERENCING, FOR EACH ROW/STATEMENT with STATEMENT as the default, WHEN; section Compatibility: standard with REFERENCING OLD ROW/NEW ROW, several events with OR as an extension); CREATE PROCEDURE (CALL); CREATE INDEX; Ch. 11.2 Index Types (hash); Ch. 11.8 Partial Indexes (partial UNIQUE index)"
  - id: sqlite-documentation
    ref: "CREATE VIEW (views are read-only, INSTEAD OF as the workaround): https://www.sqlite.org/lang_createview.html ; CREATE TRIGGER (only FOR EACH ROW, NEW/OLD per event): https://www.sqlite.org/lang_createtrigger.html ; CREATE INDEX (UNIQUE, multicolumn, NULL in UNIQUE indexes, partial index with WHERE): https://www.sqlite.org/lang_createindex.html"
  - id: wp-sicht-datenbank
    ref: "Sections Funktion (simplification, access protection), Arten (selection, projection, join and aggregation views), Updates (problems per type of view, WITH CHECK OPTION, updates via triggers), Materialized View (German page)"
  - id: wp-datenbanktrigger
    ref: "Section Eigenschaften (firing on INSERT/UPDATE/DELETE, before or after the change, INSTEAD OF, row-level vs. statement-level triggers, integrity checking, chain reactions, procedural languages) (German page)"
  - id: wp-gespeicherte-prozedur
    ref: "Definition, Implementierung (advantages: less network load, performance, clients without direct write privileges), vendor-specific languages (PL/SQL, PL/pgSQL, Transact-SQL) (German page)"
  - id: wp-datenbankindex
    ref: "Definition, logarithmic search in the B+ tree instead of sequential search, automatic index on the primary key, composite indexes, CREATE INDEX not part of the SQL standard (German page)"
  - id: wp-datenunabhaengigkeit
    ref: "logical and physical data independence; hiding a schema change from the application program through the view definition (German page)"
  - id: wp-ansi-sparc-architektur
    ref: "three-level architecture (external, conceptual, internal level), data independence (German page)"
  - id: wpen-transition-constraint
    ref: "Short article: a transition constraint checks the transition from the previous state (example: marital status); complements criteria on individual states (dynamic vs. static, without using these terms)"
  - id: hsqldb-guide-schemas
    ref: "Section “Assertions” (ASSERTION as an independent schema object, not bound to a table, not supported in HyperSQL) and CREATE ASSERTION (syntax with CHECK): https://hsqldb.org/doc/guide/databaseobjects-chapt.html#dbc_assertions"
---

# Views, Triggers, Stored Procedures, Indexes

## Learning objectives

After this topic you can …

- write a view with `CREATE VIEW` by hand, explain its purposes using an example of your own and justify whether it is updatable,
- predict the effect of `WITH CHECK OPTION` on concrete statements,
- assign views to the external level and indexes to the internal level and use them to explain logical and physical data independence,
- write a BEFORE or AFTER trigger in standard form or in Firebird PSQL and use `NEW` and `OLD` correctly,
- explain when a rule must be enforced procedurally (via a trigger) instead of declaratively (via a constraint), including transition rules between the old and the new state,
- distinguish and call executable and selectable stored procedures in Firebird,
- justify when an index is worthwhile, what it costs and in which column order a composite index is created.

## Running example

A small online tea shop stores in Firebird 3:

- `kunde (kunde_id, vorname, nachname, email, geburtsdatum, ort, newsletter)`
- `tee (tee_id, name, sorte, preis_100g, bestand_g)`
- `bestellung (bestellung_id, kunde_id, bestellt_am, status)`
- `bestellposten (bestellung_id, tee_id, menge_g, preis_100g)`

`bestellposten` records the price at the time of ordering, so that later price changes do not distort old orders.

**Classification** in the ANSI/SPARC architecture (topic t02) and the design phases (topic t03):

| Tool | Level | Phase |
| --- | --- | --- |
| View | external (building block of an external schema) | data definition |
| Trigger, stored procedure | conceptual | data definition |
| Index | internal (access path, storage organization) | physical design |

This course counts triggers and procedures as part of the conceptual schema (rules and operations on the tables, not a user view); some presentations rather assign procedures with pure application logic to the application. `CREATE INDEX` is DDL syntax, but in terms of content it is physical design.

## Views and their updatability

A **view** (German *Sicht*) is a virtual table, defined by a stored query (`CREATE VIEW name [(spalte, ...)] AS select [WITH CHECK OPTION]`). The DBMS stores only the definition and evaluates it on the current **base tables** at every access; the view is never out of date and may appear in `FROM` like a table.

```sql
CREATE VIEW v_newsletter AS
SELECT kunde_id, vorname, nachname, email
FROM kunde
WHERE newsletter = TRUE;

CREATE VIEW v_kundenumsatz (kunde_id, nachname, bestellungen, umsatz) AS
SELECT k.kunde_id, k.nachname,
       COUNT(DISTINCT b.bestellung_id),
       SUM(p.menge_g * p.preis_100g / 100)
FROM kunde k
JOIN bestellung b    ON b.kunde_id = k.kunde_id
JOIN bestellposten p ON p.bestellung_id = b.bestellung_id
GROUP BY k.kunde_id, k.nachname;
```

`v_newsletter` is a selection and projection view, `v_kundenumsatz` a join and aggregation view. Computed columns need a name from the column list or an alias. Changing: `CREATE OR ALTER VIEW` (PostgreSQL: `CREATE OR REPLACE VIEW`), deleting: `DROP VIEW`.

### What are views for?

| Purpose | Example in the tea shop |
| --- | --- |
| **Simplification** | The revenue join is written once, in `v_kundenumsatz`. |
| **Data protection** | Marketing gets read privileges only on `v_newsletter` (topic t13), without date of birth and town. |
| **Logical data independence** | If the e-mail addresses move into a table `kontakt`, you redefine `v_newsletter` with a join; programs remain unchanged. |

A view does not enforce integrity: anyone allowed to write directly to the table bypasses it. A **materialized view** stores its result and has to be refreshed (PostgreSQL: `CREATE`/`REFRESH MATERIALIZED VIEW`); Firebird 3 does not have them.

### When is a view updatable?

A change through the view can only be translated if every view row corresponds to **exactly one** table row. Firebird 3 requires: exactly **one** table or updatable view, no procedure calls, no columns from subqueries or expressions, no aggregates, window functions, `GROUP BY`, `HAVING`, `ORDER BY`, `DISTINCT` or row limiting (`FIRST`, `SKIP`, `ROWS`, `OFFSET … FETCH`), and every hidden column allows NULL, has a default or is filled by a trigger. So `v_newsletter` is updatable provided the hidden columns are optional; with `UPDATE v_kundenumsatz SET umsatz = 0` it would remain open which items change.

> **Variant per DBMS:** PostgreSQL likewise requires exactly one table in `FROM` and forbids `DISTINCT`, `GROUP BY`, `HAVING`, `LIMIT`/`OFFSET`, set operations and aggregates. It does allow computed columns, though: they are then read-only, and the remaining columns stay updatable. If a mandatory column is missing, only the concrete INSERT fails there. SQLite views are not updatable at all. Set operations (`UNION` etc.) rule out updatability in Firebird, PostgreSQL and SQLite; the standard, by contrast, also knows updatable `UNION ALL` views, which a few other systems implement. For non-updatable views, PostgreSQL and SQLite offer `INSTEAD OF` triggers. In Firebird, you make a read-only view updatable with ordinary triggers on the view.

> **Caution, Firebird:** According to the reference, Firebird **no longer automatically** passes changes made through a view that has its own triggers on to the base table, even if the view would be updatable in itself; the triggers then have to change the base tables themselves (so a mere logging trigger can cost you the pass-through). Whether this applies only to the events that have a trigger has not been tested in this course; the safe way is to handle all events yourself.

### WITH CHECK OPTION

Without this clause, an UPDATE may push a row out of the view and an INSERT may create rows that the view does not show. `WITH CHECK OPTION` (only for automatically updatable views) rejects this.

```sql
CREATE VIEW v_angebot AS
SELECT tee_id, name, preis_100g, bestand_g
FROM tee
WHERE bestand_g > 0
WITH CHECK OPTION;

UPDATE v_angebot SET preis_100g = 7.90 WHERE tee_id = 3;   -- allowed
UPDATE v_angebot SET bestand_g = 0 WHERE tee_id = 3;       -- rejected
```

An UPDATE through the view only hits rows that it shows; for a sold-out tea it silently changes 0 rows.

> **Variants:** PostgreSQL distinguishes `WITH LOCAL CHECK OPTION` (only the condition of this view) and `WITH CASCADED CHECK OPTION` (also the conditions of underlying views); without a specification, CASCADED applies. Firebird 3 does not know these additions.
>
> **Firebird peculiarities of the check option:**
> - The view needs a WHERE condition of its own. PostgreSQL also allows the check option without one, for example to enforce conditions of underlying views.
> - Firebird checks the input against the WHERE condition **before** anything goes to the base table. If the check fails, the defaults and triggers of the base table never come into play and can no longer “repair” the input. If it passes, the triggers fire as usual.
> - View columns missing from the INSERT are passed to the table as NULL by Firebird for a view **with** check option; the table's defaults then do not take effect. **Without** check option, missing columns are not passed on at all, and the defaults take effect.

## Triggers (BEFORE/AFTER) and procedural integrity

A **trigger** (German *Auslöser*) is a program stored in the DBMS that runs **automatically** when data is changed. It has a **name**, a **triggering operation** (`INSERT`, `UPDATE` or `DELETE` on a table or view), a **timing** (`BEFORE` or `AFTER` the row is written) and **follow-up actions** (the body).

A **row-level trigger** (`FOR EACH ROW`) runs once per affected row, a **statement-level trigger** (`FOR EACH STATEMENT`) once per statement, even when no row is hit. Firebird and SQLite DML triggers are always row-level triggers. In PostgreSQL and the standard, **`FOR EACH STATEMENT` applies without a specification**, i.e. silently without `NEW` and `OLD`.

| Event | `OLD` (row before) | `NEW` (row after) |
| --- | --- | --- |
| INSERT | not present | new row |
| UPDATE | old version | new version |
| DELETE | deleted row | not present |

`OLD` is read-only; `NEW` can only be changed in a **BEFORE** trigger (except computed columns, `COMPUTED BY`); what it contains there is stored. With several events (`AFTER INSERT OR UPDATE OR DELETE`), `INSERTING`, `UPDATING` and `DELETING` show which row exists. A missing `OLD`/`NEW` is NULL in PostgreSQL; in Firebird you do not access it.

> **Variant:** `INSTEAD OF` triggers, which run instead of the change, exist in PostgreSQL and SQLite for views. Firebird does not have them.

### Declarative or procedural?

> **Terminology variant:** In many textbooks, “static” and “declarative” as well as “dynamic” and “procedural” each form **one** pair of terms. *Declarative* (static) integrity rules are specified in the table definition and apply to every state. *Procedural* (dynamic) integrity rules compare the state before and after a change and can only be checked at run time. You should know this equation. In what follows, the course distinguishes more finely, because in practice the two pairs do not always coincide.

More finely (topic t05), **static/dynamic** describes the condition: it holds in every state (“price not negative”) or compares before and after (“status not from `'versandt'` back to `'offen'`”, checkable only during the change). **Declarative/procedural** describes the implementation: as a constraint (`NOT NULL`, `CHECK`, `UNIQUE`, `FOREIGN KEY`, topic t09) or as a program, usually a trigger, that sees `OLD` and `NEW`.

Constraints come first: the DBMS checks them reliably without any code of your own. A rule needs a trigger if it compares old and new, triggers an action (log, adjusting the stock, deriving a value) or involves other rows or tables (“only order what is in stock”) and is supposed to hold **reliably**. The standard would provide `CREATE ASSERTION` for this, which Firebird and PostgreSQL do not implement. Firebird 3 allows `CHECK (menge_g <= (SELECT bestand_g FROM tee WHERE tee_id = bestellposten.tee_id))`, but checks it only when **its own row** changes: if the stock drops later, the violation goes unnoticed. PostgreSQL forbids subqueries in CHECK. The rule only becomes reliable with triggers on **all** tables involved.

Some rules across several rows of one table can be handled with a **unique index**: `UNIQUE (bestellung_id, tee_id)`, or “at most one open entry per key” in PostgreSQL and SQLite as a partial index `CREATE UNIQUE INDEX … ON t (schluessel) WHERE offen`.

Triggers act invisibly, can fire further triggers and slow down every change; what a constraint can do does not belong in a trigger.

### Standard form of a trigger

The standard form, here with the transition constraint from the tea shop (`OF spalte`, `REFERENCING`, `FOR EACH {ROW | STATEMENT}` and `WHEN` are optional):

```sql
CREATE TRIGGER trg_status_pruefen
  BEFORE UPDATE OF status ON bestellung
  REFERENCING OLD ROW AS alt NEW ROW AS neu
  FOR EACH ROW
  WHEN (alt.status = 'versandt' AND neu.status = 'offen')
  BEGIN ATOMIC
    SIGNAL SQLSTATE '45000';     -- reject the change with an error
  END
```

Firebird fixes the names `OLD`/`NEW` and has no `WHEN`; PostgreSQL likewise has fixed names, `REFERENCING` only for transition tables (`OLD TABLE`/`NEW TABLE`), and the action is always a function. On paper, what counts is that event, timing, level and follow-up action are correct.

### Syntax in Firebird PSQL

In Firebird, triggers, procedures and blocks are written in **PSQL** (*Procedural SQL*). Because isql ends statements at the semicolon, but the body contains semicolons, you change the terminator:

```sql
CREATE EXCEPTION ex_bestand 'Nicht genug Tee auf Lager.';

SET TERM ^ ;

CREATE TRIGGER trg_bestellposten_bi FOR bestellposten
ACTIVE BEFORE INSERT POSITION 0
AS
DECLARE VARIABLE v_preis   NUMERIC(6,2);
DECLARE VARIABLE v_bestand INTEGER;
BEGIN
  SELECT preis_100g, bestand_g FROM tee
  WHERE tee_id = NEW.tee_id
  INTO :v_preis, :v_bestand;

  IF (NEW.preis_100g IS NULL) THEN      -- derived value
    NEW.preis_100g = v_preis;

  IF (v_bestand < NEW.menge_g) THEN     -- check involving another table
    EXCEPTION ex_bestand;
END^

SET TERM ; ^
```

- `SET TERM` is an isql command, not SQL; tools that send a statement in one piece do not need it.
- Header: `FOR tabelle [ACTIVE | INACTIVE] {BEFORE | AFTER} ereignis [OR ereignis …] [POSITION n]` or the SQL:2003 form `… BEFORE INSERT ON tabelle AS …`.
- Assignment with `=`; in DML statements, variables with a colon (`:v_preis`), `NEW`/`OLD` without. `IF (…) THEN` without `END IF`, several statements in `BEGIN … END`.
- `EXCEPTION name` undoes the triggering statement and reports the error to the application.

A **log** belongs in an AFTER trigger; there you check for a change of value with `IS DISTINCT FROM`, because `<>` would yield UNKNOWN for a change from or to NULL.

### Difference from PostgreSQL (PL/pgSQL)

In PostgreSQL, the logic lives in a separate **trigger function** (`CREATE FUNCTION f() RETURNS trigger LANGUAGE plpgsql AS $$ … $$`), which the trigger refers to (`CREATE TRIGGER … FOR EACH ROW EXECUTE FUNCTION f();`). Further differences: `:=`, `IF … END IF`, `RAISE EXCEPTION '…'`. A BEFORE row-level trigger returns the row to continue with (`RETURN NEW` for INSERT/UPDATE, `RETURN OLD` for DELETE); `NULL` silently discards the change of the row; for AFTER, the return value is ignored.

## Stored procedures (basic idea)

A **stored procedure** (German *gespeicherte Prozedur*) is a named program with parameters that resides in the database, runs **on the server** and is called by applications, triggers or procedures. Advantages: several steps with one call (less network traffic), logic centralized for all applications, privileges only on the procedure (`EXECUTE`; in Firebird, the procedure itself receives the table privileges, topic t13). Disadvantages: vendor-specific language (PSQL, PL/pgSQL, PL/SQL, Transact-SQL), harder to test and to version.

| Firebird | executable procedure | selectable procedure |
| --- | --- | --- |
| Purpose | get something done, usually changes | return rows, acts like a table |
| Output | at most one set of output values | any number of rows, one per `SUSPEND` |
| Call | `EXECUTE PROCEDURE p(…);` | `SELECT … FROM p(…);` |

Selectable, revenue per type of tea:

```sql
SET TERM ^ ;

CREATE PROCEDURE umsatz_je_sorte (p_jahr INTEGER)
RETURNS (sorte VARCHAR(20), umsatz NUMERIC(12,2))
AS
BEGIN
  FOR SELECT t.sorte, SUM(p.menge_g * p.preis_100g / 100)
      FROM bestellposten p
      JOIN tee t        ON t.tee_id = p.tee_id
      JOIN bestellung b ON b.bestellung_id = p.bestellung_id
      WHERE EXTRACT(YEAR FROM b.bestellt_am) = :p_jahr
      GROUP BY t.sorte
      INTO :sorte, :umsatz
  DO
    SUSPEND;
END^

SET TERM ; ^

SELECT sorte, umsatz FROM umsatz_je_sorte(2025) ORDER BY umsatz DESC;
```

`SUSPEND` passes the current output values as a row to the caller and waits until it fetches them; with `EXECUTE PROCEDURE` only the first row would come back. An executable procedure, such as a cancellation, is called with `EXECUTE PROCEDURE bestellung_stornieren(4711);`. The call runs in the caller's transaction and counts as **one** statement: if a later step fails, Firebird undoes the whole call, while the transaction and earlier statements in it remain (topic t11). Changing: `CREATE OR ALTER PROCEDURE`, deleting: `DROP PROCEDURE`. **Stored functions** (`CREATE FUNCTION`) return exactly one value for expressions (`SELECT netto(preis_100g) FROM tee`).

> **PostgreSQL:** `CREATE PROCEDURE … LANGUAGE plpgsql AS $$ … $$;`, called with `CALL p(…)`. A selectable procedure is written there as a function with `RETURNS TABLE (…)`, called with `SELECT * FROM f(…)`.

## Indexes (purpose, primary key index)

An **index** links every value of a column or column combination, the **search key**, to the locations of the rows. Instead of checking every row for `WHERE nachname = 'Mohr'` (*full table scan*), the DBMS reads only the hits. Creating or dropping an index changes neither tables, views nor results: **physical data independence**.

![B-tree index on nachname: root with separator keys, three linked leaves with pointers to rows](diagrams/btree-nachname.dot)

**B-tree:** The standard is a balanced multiway tree; if all keys are in the linked leaves, it is called a B+ tree (in German textbooks also B* tree). Even with millions of rows, a search needs only a few steps. It supports `=`, `<`, `>`, `BETWEEN`, `IS NULL`, sorting and `LIKE 'Mo%'`, but not `LIKE '%hr'`.

For every `PRIMARY KEY` and `UNIQUE` constraint, the DBMS **automatically** creates a unique index in order to check uniqueness quickly.

> **Variant:** Firebird also automatically creates an index for every `FOREIGN KEY`. PostgreSQL does not; there you index foreign key columns yourself when needed, for example for joins or cascading deletes. Several NULLs in a UNIQUE index are allowed in both; with partly NULL values in multi-column keys they behave differently (see topic t09).

**Syntax** (not covered by today's SQL standard, but almost the same everywhere):

```sql
CREATE INDEX ix_kunde_ort_name ON kunde (ort, nachname);
CREATE UNIQUE INDEX ix_tee_name ON tee (name);
CREATE DESCENDING INDEX ix_bestellung_datum ON bestellung (bestellt_am);  -- Firebird
CREATE INDEX ix_kunde_mail_gross ON kunde COMPUTED BY (UPPER(email));     -- Firebird
DROP INDEX ix_kunde_ort_name;
```

In Firebird, the direction applies to the whole index; PostgreSQL writes it per column (`(bestellt_am DESC)`) and indexes expressions directly (`(UPPER(email))`).

**Cost and benefit:** An index is deliberate redundancy that every change to its columns has to keep up to date: faster reading, slower writing, more space. Whether it is used is decided by the optimizer based on statistics (Firebird: `SET STATISTICS INDEX name`, PostgreSQL: `ANALYZE`). It pays off for frequent searches on large tables, high **selectivity** (with `newsletter = TRUE`, about every second row, reading through the table is cheaper) and a moderate write load.

**Composite index:** `(ort, nachname)` sorts first by `ort`, and within that by `nachname`. It helps with `WHERE ort = 'Kiel'` and `WHERE ort = 'Kiel' AND nachname = 'Mohr'`, hardly with `WHERE nachname = 'Mohr'` alone. Rule of thumb: equality columns first, one range condition after them.

## At a glance

- View: stored query (external) for simplification, data protection, logical data independence; updatable only without join, aggregate, GROUP BY, DISTINCT, set operation; `WITH CHECK OPTION` keeps rows in the view.
- Trigger: name, operation, timing, follow-up actions; Firebird per row, PostgreSQL without `FOR EACH ROW` per statement; `NEW` changeable only in BEFORE.
- Constraints before triggers; triggers for dynamic conditions, actions and reliable cross-table rules.
- Procedure: executable via `EXECUTE PROCEDURE`, selectable with `SUSPEND` via `SELECT … FROM p(…)`.
- Index: internal level, B-tree; faster reading, slower writing, same results. PK and UNIQUE automatically (Firebird also FK). Equality columns first.
