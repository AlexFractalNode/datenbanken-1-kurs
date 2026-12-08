---
id: t09
lang: en
title: SQL Basics & DDL
order: 9
status: draft
reviews: []
sources:
  - id: firebird-30-language-reference
    ref: "Ch. 2 SQL Language Structure (unquoted identifiers in upper case, comments); syntax notation of the reference with [ ] and { | }; Ch. 3 Character Data Types (collations, e.g. UNICODE_CI); Ch. 3 Data Types and Subtypes (SMALLINT/INTEGER/BIGINT, NUMERIC/DECIMAL up to 18 digits stored as an integer type, FLOAT/DOUBLE PRECISION, CHAR/VARCHAR/NCHAR with a byte limit of 32,767 or 32,765, DATE/TIME/TIMESTAMP with 1/10,000 s, BOOLEAN since 3.0, BLOB subtypes TEXT/BINARY, character set OCTETS); Ch. 5.3 CREATE/ALTER DOMAIN (DEFAULT, NOT NULL cannot be overridden, one CHECK with VALUE without a name; recommendation of a nullable domain); Ch. 5 CREATE DATABASE (CREATE SCHEMA as a synonym); Ch. 5.4.1 CREATE TABLE (column and table constraints, constraint names up to 31 characters, associated indexes with a database-wide unique name, UNIQUE with NULL in multi-column keys, DEFAULT only literal/NULL/context variable, identity without DEFAULT/COMPUTED and without conversion, START WITH as the value before the first number, FK actions NO ACTION/CASCADE/SET DEFAULT/SET NULL with the default at the time the FK was defined, CHECK with subqueries); Ch. 5.4.2 ALTER TABLE (ADD without COLUMN, DROP, DROP CONSTRAINT, ALTER COLUMN TO/TYPE/POSITION/SET DEFAULT/DROP DEFAULT/SET or DROP NOT NULL/RESTART; no renaming of columns used in constraints, triggers, procedures, views; NOT NULL without DEFAULT fails on a populated table; no identity added to a populated table; a new CHECK does not check existing data; no type change for PK/UNIQUE/FK columns or with possible data loss; RESTART with a next value one higher); Ch. 5.4.3 DROP TABLE (fails with dependencies, no options); Ch. 5.14 SEQUENCE (CREATE SEQUENCE/GENERATOR, start value 0, INCREMENT, GEN_ID, bug with START WITH)"
  - id: postgresql-17-docs-sql
    ref: "4.1 Lexical Structure (case sensitivity, comments, semicolon); 5.2 Default Values; 5.5 Constraints (CHECK with NULL and without subqueries, NOT NULL, UNIQUE with NULLS DISTINCT also for several columns, PRIMARY KEY enforces NOT NULL, FOREIGN KEY with NO ACTION/RESTRICT/CASCADE/SET NULL/SET DEFAULT, difference between NO ACTION and RESTRICT): https://www.postgresql.org/docs/17/ddl-constraints.html ; 5.7 Modifying Tables; Ch. 8 Data Types (numeric: precision up to 1000, slower than integer and floating point, overflow with too many digits; real/double precision as approximate types; bytea; bit strings; time with microseconds; the database's character set applies to all text types; FLOAT without a precision = double precision)"
  - id: postgresql-17-docs-sql-commands
    ref: "CREATE TABLE (GENERATED ALWAYS/BY DEFAULT AS IDENTITY, DEFAULT expressions), CREATE DOMAIN (several nameable domain constraints; recommendation of a nullable domain), CREATE SEQUENCE (nextval, no return on rollback), ALTER TABLE (ADD [COLUMN] with a default for existing rows, RENAME COLUMN, RENAME TO, ALTER COLUMN TYPE, SET/DROP NOT NULL, ADD/DROP IDENTITY, RESTART, ALTER CONSTRAINT only for foreign keys, NOT VALID, RENAME cannot be combined with other subcommands), CREATE INDEX (index name unique within the schema), CREATE DATABASE, CREATE SCHEMA, DROP TABLE (RESTRICT/CASCADE), TRUNCATE; synopsis notation [ ], { | }, … (explained in the Preface, section 3 Conventions: https://www.postgresql.org/docs/17/notation.html)"
  - id: wp-sql
    ref: "Geschichte und Normversionen (history and versions of the standard, SQL-86 to SQL:2016), Sprachbestandteile (DQL as a subset of DML, DCL as privilege management, TCL), Datentypen (FLOAT, REAL, CLOB, BLOB) (German page): https://de.wikipedia.org/wiki/SQL"
  - id: wp-data-control-language
    ref: "DCL = granting and revoking privileges, in German Datenkontroll- or Datenüberwachungssprache (German page): https://de.wikipedia.org/wiki/Data_Control_Language"
  - id: wikibooks-einfuehrung-in-sql
    ref: "Chapters “SQL-Befehle” (DML (1) Daten abfragen, DML (2) Daten speichern, DDL, TCL, DCL); “DDL – Einzelheiten” (column definition, DEFAULT, automatic counters with SEQUENCE in Firebird, ALTER TABLE without COLUMN in Firebird, constraints); “Fremdschlüssel-Beziehungen” (options NO ACTION, RESTRICT, CASCADE, SET NULL, SET DEFAULT; order of inserting and deleting) (German page): https://de.wikibooks.org/wiki/Einführung_in_SQL:_Fremdschlüssel-Beziehungen"
  - id: oer-informatik-datenbanken
    ref: "SQL DDL (https://oer-informatik.de/sql-ddl-basics): classification DDL/DML/DQL/DCL (DQL often counted as part of DML), CREATE TABLE with named constraints, “Die Reihenfolge zählt” (creating and deleting), auto-value syntax per DBMS (German page)"
  - id: sqlite-documentation
    ref: "Foreign Key Support, section 4.3 (NO ACTION as the default, RESTRICT checked immediately, SET NULL, SET DEFAULT, CASCADE): https://www.sqlite.org/foreignkeys.html ; CREATE TABLE (INTEGER PRIMARY KEY, AUTOINCREMENT)"
---

# SQL Basics & DDL

## Learning objectives

After this topic you can …

- assign SQL statements to the sublanguages DDL, DML, DQL, DCL and TCL and name the common variants of this classification,
- choose suitable data types in Firebird 3 for attributes and name the most important differences from PostgreSQL,
- write `CREATE TABLE` statements with named constraints (PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK, NOT NULL) and defaults by hand – in a valid order,
- predict the effect of `ON DELETE` and `ON UPDATE` on sample data,
- create identity columns and sequences and tell them apart,
- modify tables with `ALTER TABLE`, remove them with `DROP` and define value ranges with `CREATE DOMAIN`.

## SQL and its sublanguages

SQL (*Structured Query Language*) is **declarative** (you describe the result, the DBMS chooses the way) and **set-oriented** (`UPDATE fahrstunde SET dauer_min = 90 WHERE schueler_id = 7` changes all matching rows at once). The core language is standardized by ANSI and ISO, but every DBMS speaks its own **dialect**. The reference in this course is Firebird 3, with PostgreSQL for comparison.

**Writing rules.** Unquoted identifiers are case-insensitive, text literals in `'…'` are not; an apostrophe inside one is doubled (`'Rock''n''Roll'`). Comments: `-- …`, `/* … */`. Statements end with `;`. In this course: keywords in upper case, names in lower case.

| Class | Purpose | Commands |
| --- | --- | --- |
| **DDL** (*Data Definition Language*) | create, change, delete structure | `CREATE`, `ALTER`, `DROP` |
| **DML** (*Data Manipulation Language*) | insert, change, delete rows | `INSERT`, `UPDATE`, `DELETE` |
| **DQL** (*Data Query Language*) | read data | `SELECT` |
| **DCL** (*Data Control Language*) | grant and revoke privileges | `GRANT`, `REVOKE` |
| **TCL** (*Transaction Control Language*) | control transactions | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

> **Variants of the classification:**
>
> - Many sources count `SELECT` as part of DML (DML = querying *and* changing data) and have no separate DQL.
> - TCL is not listed as a class of its own everywhere. Some presentations assign `COMMIT` and `ROLLBACK` to DCL.
> - In the open sources of this course, **DCL** (German *Datenkontrollsprache* or *Datenüberwachungssprache*) is the granting of privileges with `GRANT` and `REVOKE`. Some textbooks define it more broadly. Then integrity rules, storage and access structures (e.g. indexes), transactions and data backup also belong to it. Such presentations also relate the sublanguages to the three-level architecture (topic t02).
>
> In an exam, state which classification you are using.

Rule of thumb: if the statement changes the **schema**, it is DDL; if it changes the **content**, it is DML (`DROP TABLE kunde` versus `DELETE FROM kunde`). DDL acts on named schema objects: database, table, domain and sequence (this topic), view, index, trigger and procedure (topic t12).

## Data types

The data type determines a column's range of values and the operations that make sense on it.

| Group | Firebird 3 | Content | PostgreSQL |
| --- | --- | --- | --- |
| exact number | `SMALLINT` / `INTEGER` / `BIGINT` | integer with 16 / 32 / 64 bits | same |
| exact number | `NUMERIC(p,s)`, `DECIMAL(p,s)` | fixed point: p digits, s of them after the decimal point, p ≤ 18 | p up to 1000 |
| approximate number | `FLOAT` / `DOUBLE PRECISION` | floating point with 32 bits (approx. 7 digits) / 64 bits (approx. 15 digits) | `REAL` / same (`FLOAT` without a precision is 64 bits there) |
| text | `CHAR(n)` / `VARCHAR(n)` | fixed length, padded with spaces on the right / variable length; n counts characters and is mandatory | `VARCHAR` also without n |
| large object | `BLOB SUB_TYPE TEXT` / `BINARY` | long text (standard: *CLOB*) / binary data such as an image or PDF (standard: *BLOB*) | `TEXT` / `BYTEA` |
| time | `DATE` / `TIME` / `TIMESTAMP` | date / time of day / both | same |
| truth value | `BOOLEAN` (since 3.0) | `TRUE`, `FALSE`, `UNKNOWN` (= NULL) | same |

**Exact or approximate.** Integers and `NUMERIC` store every value exactly; floating-point types compute quickly over huge ranges, but represent many decimal fractions only approximately: **accuracy versus speed and range**. Firebird 3 stores `NUMERIC` as a scaled integer, so exactness costs hardly any speed there. So: **money** as `NUMERIC`, measured values as floating point, **codes** such as postal codes as text (`CHAR(5)` for 01067), otherwise the smallest suitable type (`SMALLINT` for minutes).

**NUMERIC(p,s)**: p is the total number of digits (*precision*), s the number of digits after the decimal point (*scale*). According to the declaration and the standard, `NUMERIC(6,2)` holds at most 9,999.99; PostgreSQL rejects anything larger.

> **Dialect:** Firebird 3 does **not** enforce the precision; only s is fixed. Internally it stores an integer (`SMALLINT`, `INTEGER` or `BIGINT`, depending on p) and also accepts 99,999.99 in `NUMERIC(6,2)`. A business upper limit is secured by a CHECK that works the same in both systems: `CHECK (betrag BETWEEN 0 AND 9999.99)`.

Each vendor sets the maximum precision itself (Firebird 3: 18, PostgreSQL: 1000, other sources give other values). The Firebird documentation distinguishes `NUMERIC` (exactly as declared) and `DECIMAL` (at least as declared); in behavior the two are almost the same.

## CREATE TABLE with constraints

The running example is a driving school: driving instructors give driving lessons, and each driving lesson belongs to a student driver.

```sql
CREATE TABLE fahrlehrer (
    fahrlehrer_id INTEGER GENERATED BY DEFAULT AS IDENTITY,
    vorname       VARCHAR(30) NOT NULL,
    nachname      VARCHAR(30) NOT NULL,
    lizenz_nr     VARCHAR(12) NOT NULL,
    CONSTRAINT pk_fahrlehrer PRIMARY KEY (fahrlehrer_id),
    CONSTRAINT uq_fahrlehrer_lizenz UNIQUE (lizenz_nr)
);

CREATE TABLE fahrschueler (
    schueler_id   INTEGER GENERATED BY DEFAULT AS IDENTITY,
    vorname       VARCHAR(30) NOT NULL,
    nachname      VARCHAR(30) NOT NULL,
    klasse        VARCHAR(3) DEFAULT 'B' NOT NULL,
    angemeldet_am DATE DEFAULT CURRENT_DATE NOT NULL,
    CONSTRAINT pk_fahrschueler PRIMARY KEY (schueler_id),
    CONSTRAINT ck_fahrschueler_klasse CHECK (klasse IN ('A', 'A2', 'B', 'BE'))
);

CREATE TABLE fahrstunde (
    stunde_id     INTEGER GENERATED BY DEFAULT AS IDENTITY,
    schueler_id   INTEGER NOT NULL,
    fahrlehrer_id INTEGER,
    beginn        TIMESTAMP NOT NULL,
    dauer_min     SMALLINT DEFAULT 45 NOT NULL,
    CONSTRAINT pk_fahrstunde PRIMARY KEY (stunde_id),
    CONSTRAINT fk_fahrstunde_schueler FOREIGN KEY (schueler_id)
        REFERENCES fahrschueler (schueler_id) ON DELETE CASCADE,
    CONSTRAINT fk_fahrstunde_lehrer FOREIGN KEY (fahrlehrer_id)
        REFERENCES fahrlehrer (fahrlehrer_id) ON DELETE SET NULL,
    CONSTRAINT uq_fahrstunde_termin UNIQUE (schueler_id, beginn),
    CONSTRAINT ck_fahrstunde_dauer CHECK (dauer_min BETWEEN 45 AND 180)
);
```

- **`NOT NULL`**: every row needs a value; only as a column constraint.
- **`PRIMARY KEY`** (PK): unique and never NULL, at most one per table, with an automatic index.
- **`UNIQUE`**: no value or combination occurs twice (alternate keys such as `lizenz_nr`). For a single column, NULL is allowed any number of times. For several columns with some of them NULL, Firebird 3 deviates: `(1, NULL)` may occur only once there, but any number of times in PostgreSQL. That is why `uq_fahrstunde_termin` is on mandatory columns and not on the nullable `fahrlehrer_id`.
- **`CHECK (bedingung)`**: a row is rejected only on FALSE; UNKNOWN caused by NULL passes.
- **`DEFAULT wert`**: substitute value used when an INSERT does not name the column. In Firebird it comes **before** `NOT NULL` and may only be a literal, `NULL` or a context variable such as `CURRENT_DATE`; PostgreSQL allows expressions without column references and any order.
- **`FOREIGN KEY … REFERENCES ziel (spalten)`** (FK): every value is NULL or occurs in the target. The target is a PK or UNIQUE and already exists (exception: self-reference). Without a column list, the target's PK applies.

> **Is DEFAULT a constraint? Two points of view.** The Firebird and PostgreSQL documentation list DEFAULT separately from the constraints, because it does not forbid anything but only supplies a substitute value. It can therefore never be violated. Other presentations count DEFAULT as a column constraint among the declarative integrity rules, because it determines in the schema which values a column gets. Both classifications are defensible. In an exam, state the classification and the difference.

**Column or table constraint.** A column constraint is part of the column definition; a table constraint is a separate entry. Composite keys and foreign keys as well as CHECKs over several columns are only possible as table constraints. The referenced table is called the *parent* or *master table*, the one with the FK the *child* or *detail table*.

**Naming and order.** With `CONSTRAINT name`, error messages become understandable, and the constraint can be dropped specifically. This course uses `pk_`, `fk_`, `uq_`, `ck_` plus the table name, because Firebird requires constraint names to be unique across the database. Referenced tables are created first; if two tables refer to each other, one FK is added later via `ALTER TABLE … ADD CONSTRAINT`.

## Referential actions ON DELETE / ON UPDATE

A referential action determines what happens to the **child rows** when the parent row is deleted (`ON DELETE`) or its key changes (`ON UPDATE`).

| Action | Effect on the child rows | Prerequisite, otherwise error |
| --- | --- | --- |
| `NO ACTION` (default) | none – the statement is rejected as long as child rows exist | – |
| `CASCADE` | DELETE: are deleted as well. UPDATE: take over the new key | – |
| `SET NULL` | FK column becomes NULL | column nullable |
| `SET DEFAULT` | FK column is set to its default | default refers to an existing parent row |
| `RESTRICT` | like NO ACTION, but checked immediately | **not in Firebird 3** |

Example: instructor 1 has lessons 31 and 33, student 7 has lessons 31 and 32. If you delete instructor 1, lessons 31 and 33 remain with `fahrlehrer_id = NULL` (SET NULL). If you delete student 7, lessons 31 and 32 disappear with it (CASCADE). Without an action, the second DELETE would be rejected and **nothing** would change.

If one step in a chain over several levels fails, the **entire** statement is rolled back. `ON DELETE` and `ON UPDATE` apply separately: if you write only `ON DELETE CASCADE`, you have `NO ACTION` for key changes. SET DEFAULT needs a placeholder parent row with the default key (for instance vehicle 0 “none”); in return, the FK column may stay `NOT NULL`.

> **Source variants:** PostgreSQL and SQLite distinguish `NO ACTION` and `RESTRICT` only by the time of the check (`NO ACTION` may wait until the end of the transaction for deferred constraints, `RESTRICT` checks immediately). Firebird 3 knows only the four actions without RESTRICT – instead of `ON DELETE RESTRICT` you write `NO ACTION` or nothing there. Firebird 3 and PostgreSQL both offer `ON UPDATE CASCADE`.

## Automatic key values

**Identity columns** according to the SQL standard: `stunde_id INTEGER GENERATED BY DEFAULT AS IDENTITY [(START WITH n)]`. If an INSERT omits the column, the DBMS assigns the next value; your own values are allowed, but do not advance the counter and lead to collisions later. **Watch out, dialect:** In Firebird 3, n is the value **before** the first number; the first ID is n + 1 (PostgreSQL: n). The same applies to `ALTER COLUMN … RESTART WITH n`. Firebird 3 knows only `BY DEFAULT`, PostgreSQL also `GENERATED ALWAYS`.

**Sequences (generators)** are schema objects of their own for consecutive numbers: `CREATE SEQUENCE seq_beleg`, value in Firebird with `NEXT VALUE FOR seq_beleg` or `GEN_ID(seq_beleg, 1)`, in PostgreSQL with `nextval('seq_beleg')`. Only PostgreSQL allows a sequence as a column default. In Firebird you fetch the value in the INSERT or via a trigger (topic t12).

Identity suits the key of *one* table; a sequence suits a shared number range (invoices and credit notes) or a number that must be known before the INSERT. **Gaps are normal**, because assigned values do not come back even on `ROLLBACK`.

## ALTER TABLE and DROP

`ALTER TABLE` changes an existing table; several subcommands are joined with commas. `ADD` is followed by the column definition **without parentheses**.

```sql
ALTER TABLE fahrstunde
    ADD km SMALLINT,
    ALTER COLUMN dauer_min SET DEFAULT 90,
    DROP CONSTRAINT ck_fahrstunde_dauer;
```

| Purpose | Firebird 3 | PostgreSQL |
| --- | --- | --- |
| add / drop a column | `ADD spalte typ …` / `DROP spalte` (without `COLUMN`) | also with `COLUMN` |
| add / drop a constraint | `ADD CONSTRAINT name …` / `DROP CONSTRAINT name` | same |
| change a constraint | does not exist: `DROP`, then `ADD CONSTRAINT` | `ALTER CONSTRAINT` only for FK properties |
| change the type | `ALTER COLUMN spalte TYPE typ` | same |
| rename a column | `ALTER COLUMN alt TO neu` | `RENAME COLUMN alt TO neu` |
| default / mandatory value | `ALTER COLUMN spalte SET DEFAULT wert`, `DROP DEFAULT`, `SET NOT NULL`, `DROP NOT NULL` | same |

Pitfalls in Firebird 3:

- `ADD x … NOT NULL` without `DEFAULT` fails on a populated table.
- Firebird rejects type changes with possible data loss (`VARCHAR(40)` → `VARCHAR(20)`) or on columns in a PK, UNIQUE or FK.
- Columns used in constraints, triggers, procedures or views cannot be renamed.
- A PK added later requires `NOT NULL` columns; a CHECK added later does not check existing data (PostgreSQL does).

> **Source variant: adding NOT NULL and UNIQUE later.** Some presentations say that NOT NULL and UNIQUE cannot be added to an existing column later. There are two aspects to the reasoning:
>
> - The existing data can violate the new rule (NULL values or duplicates). Then the command fails, and you have to clean up the data first.
> - Firebird has had `SET NOT NULL` only since version 3.0.
>
> In Firebird 3 and PostgreSQL, `ALTER COLUMN … SET NOT NULL` and `ADD CONSTRAINT … UNIQUE (…)` work as long as the data fit. With `SET NOT NULL`, Firebird checks all existing rows. In an exam, add which system your command applies to.

**DROP.** `DROP TABLE t` removes the table together with its data, indexes and triggers; `DELETE FROM t` removes only the rows. Firebird rejects `DROP TABLE` as long as anything depends on the table. Tables are therefore dropped **in the reverse order of creation**; cycles are broken beforehand with `DROP CONSTRAINT`. Analogously, there are `DROP DOMAIN` and `DROP SEQUENCE`.

The standard provides the options `RESTRICT` (abort if there are dependencies) and `CASCADE`. PostgreSQL knows both (default `RESTRICT`), Firebird 3 neither, and it always behaves like `RESTRICT`. In PostgreSQL, `CASCADE` removes the dependent **objects** (other tables' FK constraints, views), not their rows. Some presentations describe it as deleting the referencing rows. That confuses it with `ON DELETE CASCADE`.

## Domains (CREATE DOMAIN)

A domain is a named, user-defined data type: base type plus optionally a default, `NOT NULL` and a CHECK. It implements domain integrity (topic t05) in the schema.

```sql
CREATE DOMAIN d_minuten AS SMALLINT CHECK (VALUE > 0);

CREATE TABLE theoriestunde (
    theorie_id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    thema      VARCHAR(60) NOT NULL,
    dauer_min  d_minuten DEFAULT 90 NOT NULL
);
```

`VALUE` stands for the value being checked. Type and rule are in **one** place, and `ALTER DOMAIN` affects all columns (this is how the sample databases use `d_betrag` with `NUMERIC(8,2)` and `VALUE >= 0`, as well as `d_gehalt`). A column may add its own constraints and its own default. A `NOT NULL` domain cannot be relaxed at the column, which is why you write `NOT NULL` at the column. The domain is created before the first table that uses it and dropped only when no column uses it any more. Firebird 3 allows only one unnamed CHECK per domain (several rules with `AND`), PostgreSQL several named ones.

## Cheat sheet: syntax templates

**How to read the templates:** `[ … ]` is optional, `{ a | b }` means “exactly one of the alternatives”, `…` means “more like the preceding”. The Firebird and PostgreSQL documentation write it this way too. **Watch out, notation variant:** In EBNF-style grammars, by contrast, curly braces `{ … }` mean “repeat any number of times (including zero)”, and the choice is written there without brackets using `|` or in parentheses. For every template, check which convention applies.

```
CREATE DOMAIN d_name AS typ [DEFAULT wert] [NOT NULL] [CHECK (… VALUE …)];

CREATE TABLE t (
  id   INTEGER GENERATED BY DEFAULT AS IDENTITY [(START WITH n)],
  sp   typ [DEFAULT wert] [NOT NULL] [[CONSTRAINT name] UNIQUE] [[CONSTRAINT name] CHECK (…)],
  CONSTRAINT pk_t PRIMARY KEY (id),
  CONSTRAINT uq_t_x UNIQUE (sp1, sp2),
  CONSTRAINT fk_t_z FOREIGN KEY (z_id) REFERENCES z (z_id)
      [ON DELETE {NO ACTION | CASCADE | SET NULL | SET DEFAULT}]
      [ON UPDATE {NO ACTION | CASCADE | SET NULL | SET DEFAULT}],
  CONSTRAINT ck_t_y CHECK (bedingung)
);

ALTER TABLE t teilbefehl [, teilbefehl …];   -- subcommands:
  ADD sp typ [DEFAULT wert] [NOT NULL]  |  DROP sp
  ADD CONSTRAINT name …  |  DROP CONSTRAINT name
  ALTER COLUMN sp {TYPE typ | TO neu | POSITION n}       -- POSITION only FB
  ALTER COLUMN sp {SET DEFAULT wert | DROP DEFAULT | SET NOT NULL | DROP NOT NULL}
  ALTER COLUMN id RESTART [WITH n]

CREATE SEQUENCE s;    NEXT VALUE FOR s    GEN_ID(s, k)    -- PG: nextval('s')
DROP TABLE t;    DROP DOMAIN d_name;    DROP SEQUENCE s;  -- PG additionally [RESTRICT | CASCADE]
```

## At a glance

- DDL changes the schema, DML the rows; how the remaining classes are classified varies by source.
- Money as `NUMERIC`, codes as text. Firebird 3 does not enforce the precision: upper limits via CHECK.
- Firebird: `DEFAULT` before `NOT NULL`, no `RESTRICT`, after `START WITH n` comes n + 1.
- Single-column UNIQUE and CHECK let NULL through; only `NOT NULL` forbids NULL.
- `ALTER TABLE` in Firebird without `COLUMN` and parentheses; changing a constraint = dropping and re-creating it.
- Create from parents to children, drop in reverse.
