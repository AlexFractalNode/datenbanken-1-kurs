---
title: Cheat Sheet Databases 1 (A4)
lang: en
status: draft
---

# Cheat Sheet Databases 1

Compact overview of t01–t13. Details and reasoning are in the topic texts, terms in the glossary. SQL applies to Firebird 3 (FB3); PostgreSQL (PG) only where it differs.

## 1. Basic concepts and architecture (t01–t03)

- DBS = DBMS + database (application data + data dictionary). Schema = structure (rarely changed), instance = data at a point in time.
- ANSI-SPARC: external (many views) – conceptual (one overall schema; narrow sense: tables, broad sense: also the ER schema) – internal (files, indexes). Physical data independence = internal change, logical = conceptual change without effect on the views.
- Design phases (6): requirements analysis → conceptual → logical → data definition → physical → implementation/maintenance. Validation accompanies all phases.
- View integration: naming (synonym/homonym), type, domain, constraint, structural conflict.
- View in design (user view) ≠ SQL view.

## 2. Notations (t04)

| Element | Chen | Note |
|---|---|---|
| Entity type / relationship type / attribute | rectangle / diamond / ellipse | key underlined |
| multivalued / derived / composite | double / dashed ellipse / sub-ellipses | |
| weak type | double border, double diamond | partial key underlined with a dashed line |
| mandatory participation | double line | corresponds to min ≥ 1 |
| specialization | triangle “is-a” | total/partial × disjoint/overlapping |

**Reading cardinality.** Chen: on the opposite side (look-across), upper bounds only. (min,max): at the own type. Converting (binary): max at A = Chen value at B.

| Chen (A : B) | (min,max) at A | (min,max) at B |
|---|---|---|
| 1 : 1 | (0,1) | (0,1) |
| 1 : n | (0,*) | (1,1) |
| m : n | (0,*) | (0,*) |

Convention of this course, only when there is no text, double line or MC symbols; otherwise the task text applies. 1:n: parent side on the left, child side on the right. Hierarchical recursion: both roles min = 0. Alternatives: crow's foot, UML multiplicity (0..1, 1..*, noted on the opposite side).

## 3. Relational model and integrity (t05)

Relation r ⊆ D₁ × … × Dₙ. Degree = number of columns, cardinality = number of rows. SQL tables: duplicates, column order and NULL possible.

| Type of integrity | Question | Means |
|---|---|---|
| Entity | uniquely identifiable? | PRIMARY KEY (unique, never NULL) |
| Referential | reference to nothing? | FOREIGN KEY → PK or UNIQUE; NULL allowed unless NOT NULL |
| Domain | value in range? | type, NOT NULL, CHECK, DOMAIN |
| User-defined | business rule? | CHECK (one row), trigger (multiple rows, old/new) |

Referential actions: NO ACTION (default), CASCADE, SET NULL, SET DEFAULT. FB3 has no RESTRICT. CHECK lets UNKNOWN pass.

## 4. ERM → relations (t06)

- Entity type → table; composite attribute → component columns; multivalued attribute → separate table; derived attribute → do not store.
- 1:n → FK on the n side; NOT NULL if the n side has (1,1). 1:1 → FK with UNIQUE. m:n → junction table, PK = both FKs.
- Ternary: table with three FKs; FKs of the participants with Chen 1 do not belong in the PK; repeatable combination → time attribute in the PK.
- Recursive: 1:n → FK to the same table (nullable, column name = role); m:n → junction table with two FKs to the same table.
- Weak type: PK = owner FK + partial key (ON DELETE CASCADE).
- Generalization: vertical fragmentation (super + sub, sub PK = FK); horizontal fragmentation (subtypes only, only if total and disjoint); virtual fragmentation (one combined table with a type column, NULL columns).
- Creating: parents before children; deleting in reverse order; cycles with ALTER TABLE … ADD CONSTRAINT.

## 5. Normalization (t07)

| Form | Condition | Decomposition step |
|---|---|---|
| 1NF | atomic values, no repeating groups | resolve the group into rows |
| 2NF | no non-key attribute depends on part of the key | move out the partial determinant + dependent attributes |
| 3NF | no transitive dependency | move out the intermediate link + dependent attributes |
| BCNF | every determinant of a non-trivial FD is a superkey | outlook |
| 4NF | no independent multivalued facts | outlook |

3NF quick test: for every non-trivial FD X → A, X is a superkey or A is a prime attribute. A decomposition is lossless if the common attributes are a superkey of one part. FDs are rules of the mini-world, not observations. Anomalies: insertion, update, deletion anomaly.

## 6. Relational algebra (t08)

| Operator | Symbol | SQL equivalent |
|---|---|---|
| Selection / projection | σ_{θ}(R) / π_{A}(R) | WHERE / SELECT DISTINCT |
| Rename | ρ_{new←old}(R) | AS |
| Product | R × S | CROSS JOIN |
| Theta / natural join | R ⋈_{θ} S / R ⋈ S | JOIN … ON / NATURAL JOIN |
| Outer joins | ⟕ ⟖ ⟗ | LEFT / RIGHT / FULL OUTER JOIN |
| Semi-/anti-join | R ⋉ S / R ▷ S | EXISTS / NOT EXISTS |
| ∪ / ∩ / − | | UNION / (FB3: EXISTS) / (FB3: NOT EXISTS) |
| Division | R ÷ S | nested subqueries |

∪, ∩, − only when union-compatible. Relations are sets, SQL results are multisets. Read an operator tree from bottom to top, selection early.

## 7. SQL templates (t09–t11, FB3)

```sql
CREATE TABLE kurs (
  kurs_id   INTEGER GENERATED BY DEFAULT AS IDENTITY,   -- identity is implicitly NOT NULL
  titel     VARCHAR(60) DEFAULT 'neu' NOT NULL,
  raum_id   INTEGER,
  gebuehr   NUMERIC(8,2) CHECK (gebuehr >= 0),
  CONSTRAINT pk_kurs PRIMARY KEY (kurs_id),
  CONSTRAINT fk_kurs_raum FOREIGN KEY (raum_id)
    REFERENCES raum (raum_id) ON DELETE SET NULL
);
ALTER TABLE kurs ADD niveau VARCHAR(16);          -- FB3: without COLUMN
INSERT INTO kurs (titel, gebuehr) VALUES ('Gitarre', 25.00);
UPDATE kurs SET gebuehr = gebuehr * 1.1 WHERE niveau = 'Anfaenger';
DELETE FROM kurs WHERE kurs_id = 7;
```

```sql
SELECT k.titel, COUNT(b.kurs_id) AS belegungen
FROM kurs k LEFT JOIN belegung b ON b.kurs_id = k.kurs_id
WHERE k.gebuehr > 10
GROUP BY k.kurs_id, k.titel
HAVING COUNT(b.kurs_id) > 2
ORDER BY belegungen DESC, k.titel
OFFSET 0 ROWS FETCH NEXT 5 ROWS ONLY;   -- FB3 alternatively SELECT FIRST 5 …
```

Subqueries: `WHERE x IN (SELECT …)`, `WHERE NOT EXISTS (SELECT 1 FROM … WHERE …)`, `WHERE g > (SELECT AVG(g) FROM kurs)`.

**Order of evaluation:** FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → row limiting. Column aliases are unknown in WHERE and HAVING, known in ORDER BY.

**NULL:** Comparison with NULL = UNKNOWN, test with IS NULL. WHERE/HAVING/ON keep only TRUE. `NOT IN` with NULL in the list never yields TRUE. COUNT(*) counts rows, COUNT(x) only values.

**Dialect notes (FB3 ↔ PG)**

| Topic | FB3 | PG |
|---|---|---|
| INTERSECT, EXCEPT | missing (EXISTS / NOT EXISTS) | available |
| LIMIT n | missing (FIRST / ROWS / FETCH) | available |
| NULL with ORDER BY ASC | first | last → specify NULLS FIRST/LAST |
| AVG over integer | truncated | NUMERIC → CAST beforehand |
| NUMERIC(p,s), p ≤ 9 | precision not enforced | enforced |
| DEFAULT / NOT NULL | DEFAULT first | any order |
| UNIQUE (a,b) with (1,NULL) | only once | any number of times |
| Date literal | DATE '2025-12-24' | same |
| ORDER BY after UNION | column numbers only | names allowed |
| INSERT … VALUES | one row per statement; no DEFAULT in the value list (INSERT … SELECT for several) | several rows |
| ADD / DROP with ALTER TABLE | without COLUMN, without parentheses | with COLUMN |
| TRUNCATE | missing (DELETE) | available |
| SELECT without FROM | FROM RDB$DATABASE | works |
| RETURNING | at most one row | several |
| Upsert | UPDATE OR INSERT … MATCHING | INSERT … ON CONFLICT; MERGE from PG 15 |

Further one-liners: language classes DDL (CREATE/ALTER/DROP), DML (INSERT/UPDATE/DELETE), DQL (SELECT), DCL (GRANT/REVOKE), TCL (COMMIT/ROLLBACK/SAVEPOINT). `CREATE DOMAIN d AS NUMERIC(8,2) CHECK (VALUE >= 0)`; `CREATE SEQUENCE s`, `NEXT VALUE FOR s`. Dates: `EXTRACT(YEAR FROM d)`, `DATEDIFF(DAY FROM a TO b)` or `b - a`, `DATEADD(DAY, 1, d)` or `d + 1`. MC symbols (t04): 1 exactly one, c none or one, m/n at least one, mc/nc any number; check the legend of the source.

## 8. Views, triggers, procedures, index (t12)

- View: stored query (external level); automatically updatable only on a single table without join, aggregate, GROUP BY, DISTINCT, computed columns, set operations, FIRST/SKIP. Once the view has its own triggers, Firebird no longer passes changes through automatically. WITH CHECK OPTION prevents rows from dropping out of the view.
- Trigger: BEFORE (check, set NEW) / AFTER (log); OLD readable, NEW changeable only in BEFORE. FB3: PSQL, `SET TERM ^ ;`, errors with `EXCEPTION`.
- Procedure: `EXECUTE PROCEDURE p(…)` or `SELECT … FROM p(…)` with SUSPEND.
- Index: B-tree, internal level, speeds up selective searches, costs on writes; does not change results.

## 9. Application access and privileges (t13)

- Three tiers: presentation – logic – data storage. ODBC/JDBC interfaces: connect, statement, execute, read result, commit/rollback.
- SQL injection: concatenation of input. Protection: prepared statements (placeholders only for values), least privilege.
- `GRANT recht ON objekt TO empfänger [WITH GRANT OPTION]`, `REVOKE recht ON objekt FROM empfänger`. Privileges add up from direct grants, the active role and PUBLIC. FB3: exactly one active role per session (specify it when connecting or `SET ROLE r`).
- Roles: `CREATE ROLE r; GRANT SELECT ON t TO ROLE r; GRANT r TO USER u;`
