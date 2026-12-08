---
id: t10
lang: en
title: SQL DQL
order: 10
status: draft
reviews: []
sources:
  - id: postgresql-17-docs-sql
    ref: "4.1.1 Identifiers and Key Words (double quotation marks for identifiers, single ones for strings); Chapter 7 Queries: 7.2.1.1 Joined Tables (CROSS, INNER, LEFT/RIGHT/FULL, NATURAL without common columns = cross product, USING; ON vs. WHERE with the outer join), 7.2.1.3 Subqueries (derived table; alias required by the standard, optional in PostgreSQL as of version 16), 7.2.2 WHERE, 7.2.3 GROUP BY and HAVING (non-grouped columns, functional dependency, HAVING without GROUP BY = one group), 7.4 Combining Queries, 7.5 Sorting Rows (NULLS FIRST/LAST, NULL larger than all values by default, alias and column number in ORDER BY), 7.6 LIMIT and OFFSET (unique sort order required); 8.5.1 Date/Time Input (ISO 8601 recommended, interpretation of day/month dependent on DateStyle); 9.1 Logical Operators (truth tables with NULL); 9.3 Mathematical Functions (round with a number of decimal places only for numeric, ceil, floor, trunc, mod, abs, sqrt, power); 9.4 String Functions (left, right, lpad/rpad, trim with leading/trailing/both, position); 9.9 Date/Time Functions (EXTRACT incl. DOY, CURRENT_DATE, CURRENT_TIME, CURRENT_TIMESTAMP); 9.21 Aggregate Functions (COUNT(*) vs. COUNT(x), NULL for empty input, COALESCE); 9.24 Subquery Expressions (EXISTS, IN, NOT IN with NULL, ANY/SOME, ALL, empty subquery, NULL result for IN/ANY/ALL without a decisive comparison)"
  - id: postgresql-17-docs-sql-commands
    ref: "SELECT: section Description (processing steps FROM, WHERE, GROUP BY/HAVING, SELECT list, DISTINCT, UNION/INTERSECT/EXCEPT, ORDER BY, LIMIT/OFFSET/FETCH); output names allowed in ORDER BY and GROUP BY, not in WHERE and HAVING"
  - id: firebird-30-language-reference
    ref: "Chapter 6.1 SELECT: 6.1.1 FIRST, SKIP (non-standard); 6.1.2 column list (ALL/DISTINCT); 6.1.4 Joins (inner, outer, natural, named columns, cross, implicit; IS NOT DISTINCT FROM); 6.1.5 WHERE (only TRUE); 6.1.6 GROUP BY and HAVING (non-aggregated columns, alias/position in GROUP BY, not in HAVING; HAVING is described in connection with GROUP BY, also permitted without GROUP BY according to testing); 6.1.8 UNION (DISTINCT/ALL; ORDER BY only with column positions according to this section); 6.1.9 ORDER BY (NULLS FIRST/LAST; with UNION also names/aliases of the first subquery according to this section); 6.1.10 ROWS (cannot be combined with FIRST/SKIP or OFFSET/FETCH in the same SELECT); 6.1.11 OFFSET, FETCH; Chapter 8 Built-in Scalar Functions: 8.2 Mathematical Functions (ROUND with a number of decimal places, also negative, half values away from zero; TRUNC; CEIL/CEILING; FLOOR; MOD rounds non-integer arguments; ABS; SQRT and POWER return DOUBLE PRECISION), 8.3 String Functions (LEFT, RIGHT, LPAD/RPAD, TRIM with LEADING/TRAILING/BOTH, POSITION returns 0 without a match, CHAR_LENGTH with CHAR), 8.4 Date and Time Functions (DATEADD and DATEDIFF in FROM/TO or TO form and comma form, EXTRACT with WEEKDAY 0–6 and YEARDAY 0–365); date literals in the form DD.MM.YYYY in the DDL examples; Chapter 9 Aggregate Functions"
  - id: sqlite-documentation
    ref: "NULL Handling in SQLite (comparison of several DBMSs: NULL not distinct in DISTINCT and UNION, NULL OR TRUE, CASE WHEN NULL); SELECT"
  - id: wikibooks-einfuehrung-in-sql
    ref: "Chapters “Ausführliche SELECT-Struktur” (writing order, set quantifiers, FIRST/LIMIT as non-standard), “WHERE-Klausel im Detail” (LIKE with % and _, date values as strings DD.MM.YYYY in the examples), “Einfache Tabellenverknüpfung”, “Arbeiten mit JOIN”, “OUTER JOIN”, “Mehr zu JOIN”, “Berechnete Spalten”, “Gruppierungen”, “Unterabfragen” (result as a single value, as a list of several values, as a table in FROM), “Funktionen” (German page)"
  - id: oer-informatik-datenbanken
    ref: "Selection/projection (DISTINCT, alias, LIKE with % and _, BETWEEN, IN, IS NULL); aggregate functions (COUNT(*) vs. COUNT(column), NULL in AVG, GROUP BY rule, HAVING vs. WHERE, logical order of evaluation, LEFT JOIN and NULL); JOIN; subqueries (classification scalar / list or column / table, subquery in the SELECT list and FROM, IN/NOT IN with the NULL trap, <> ALL like NOT IN, ANY/SOME/ALL, ALL over an empty set, correlated, EXISTS/NOT EXISTS) (German page)"
  - id: inf-schule-datenbanksysteme
    ref: "Datenbank für Geodaten (terra): chapters “Verbessern der Ausgabe” (alias, DISTINCT), “Ergebnisse zusammenfassen” (aggregation, subselect), “Beziehungen innerhalb von Tabellen” (self-reference, table alias) (German page)"
  - id: wp-join-sql
    ref: "Sections “Kartesisches Produkt (CROSS JOIN)” incl. SQL-89 comma notation, “Innerer Verbund” (NATURAL JOIN, JOIN … USING, JOIN … ON with equi-join and theta join), “Äußerer Verbund (OUTER JOIN)” (LEFT, RIGHT, FULL), “Self Join” (German page)"
  - id: wpen-join-sql
    ref: "Sections “Cross join”, “Inner join” (equi-join, natural join), “Outer join” (left, right, full), “Self-join”"
  - id: wp-sql
    ref: "Section “Sprachelemente und Beispiele” (NULL distinct from all values, COUNT and NULL, LEFT OUTER JOIN pads with NULL); classification of the DQL as part of the DML (German page)"
  - id: wp-dreiwertige-logik
    ref: "Section “Ł3 und K3” (Kleene truth tables for ∧, ∨, ¬ with the third value ½; conjunction as minimum, disjunction as maximum) (German page)"
  - id: wp-aggregatfunktion
    ref: "Section “Unterteilungen” (COUNT, SUM, MIN, MAX distributive; AVG algebraic from SUM and COUNT) (German page)"
  - id: wikibooks-relationenalgebra-und-sql
    ref: "Subpages “Projektion”, “Selektion”, “Join”, “Mengenoperationen”, “Gruppierungsoperator und Aggregatfunktionen” (correspondence algebra ↔ SQL) (German page)"
---

# SQL DQL

## Learning objectives

- You write queries with projection, filters, functions, sorting and row limiting by hand in Firebird 3 syntax and know the PostgreSQL deviations.
- You determine the result of queries with NULL values reliably – including three-valued logic and the NULL rules of the aggregate functions.
- You group with GROUP BY and distinguish conditions for WHERE from those for HAVING.
- You choose the appropriate join (inner, outer, natural, cross, self) and recognize when an outer join unnoticeably turns into an inner one.
- You formulate set operations and subqueries (IN, EXISTS, ANY/ALL, correlated, in the SELECT list and FROM) and replace INTERSECT/EXCEPT in Firebird 3.
- You explain the logical order of evaluation, derive from it where aliases and aggregates are allowed, and classify deviating presentations.

## Basic structure of a query

The *data query language (DQL)* is the reading part of SQL (many sources count it as part of the DML) with the single statement `SELECT`. A query computes a result table from tables; writing order:

```sql
SELECT [DISTINCT] spaltenliste
FROM tabellen
[WHERE zeilenbedingung]
[GROUP BY gruppierung]
[HAVING gruppenbedingung]
[ORDER BY sortierung]
```

In Firebird, only `SELECT` and `FROM` are mandatory; `SELECT 1` without a table needs `FROM RDB$DATABASE` there. We write keywords in uppercase and identifiers in lowercase. The SELECT list, WHERE, join and `FROM a, b` correspond to π, σ, ⋈ and × of relational algebra; unlike there, SQL returns **multisets**: identical rows remain until `DISTINCT` removes them.

## Projection, DISTINCT, alias, computed columns

The SELECT list determines the output columns (projection; `*` = all), also as a **computed column**: `gebuehr_monat * 12 AS jahresgebuehr`. `AS` before the **alias** is optional. A table alias (`FROM kurs k`, then `k.titel`) is mandatory when the same table occurs in two roles (`person` as student and as teacher). `DISTINCT` refers to the **entire result row**; two NULLs count as equal here.

## WHERE: comparisons, LIKE, BETWEEN, IN

`WHERE` keeps only rows for which the condition is **TRUE**. Comparisons (`=`, `<>`, `<`, `<=`, `>`, `>=`; `!=` also works, the standard is `<>`) and predicates are combined with `AND`, `OR`, `NOT`; `AND` binds more tightly than `OR` – when in doubt, use parentheses.

- `LIKE` with the wildcards `%` (any number of characters, including none) and `_` (exactly one): `vorname LIKE 'L___'` matches “Lina”, not “Lukas”; case matters.
- `BETWEEN a AND b` includes **both** bounds; `IN ('Streich', 'Zupf')` stands for equality conditions combined with `OR`.

Text goes in **single** quotation marks, identifiers (*delimited identifiers*) in double ones; the only wildcards are `%` and `_`, not `*` and `?`. Date values are written portably as `DATE '2025-03-01'` (ISO). In a comparison with a DATE column, Firebird also interprets `'01.03.2025'` as day.month.year, and many Firebird examples write date values this way; in PostgreSQL, this depends on `DateStyle`.

## NULL and three-valued logic

`NULL` is a marker (*null value*) for a missing, unknown or inapplicable value. Every comparison with NULL, including `NULL = NULL`, yields **UNKNOWN**. SQL calculates with **three-valued logic**, the Kleene logic K3 with UNKNOWN as “½”:

| AND | T | F | U |
| --- | --- | --- | --- |
| **T** | T | F | U |
| **F** | F | F | F |
| **U** | U | F | U |

| OR | T | F | U |
| --- | --- | --- | --- |
| **T** | T | T | T |
| **F** | T | F | U |
| **U** | T | U | U |

`NOT U = U`. Rule of thumb: FALSE decides AND, TRUE decides OR. With T = 1, U = ½, F = 0: AND = minimum, OR = maximum, NOT a = 1 − a.

`WHERE`, `HAVING` and `ON` keep only TRUE: if `x` is NULL, neither `x = 1` nor `NOT (x = 1)` returns the row; only `IS NULL` finds it.

**Simplified reading “a comparison with NULL is false”:** Some presentations say that a comparison with NULL yields FALSE and that NULL values are distinct from one another. In a simple WHERE, this is correct in its result: the row drops out either way. Under `NOT`, it is not: `NOT FALSE` would be TRUE and let the row through, while `NOT UNKNOWN` remains UNKNOWN and keeps it out – this is how Firebird and PostgreSQL behave. “Distinct” applies only to comparisons; for `DISTINCT`, `GROUP BY` and `UNION`, NULL values count as **not distinct** (one group or one row). So always reckon with UNKNOWN. `a IS NOT DISTINCT FROM b` is an “equals” for which two NULLs are equal.

Arithmetic and concatenation with NULL yield NULL (`5 + NULL`; substitute values with `COALESCE`); `CASE WHEN` treats UNKNOWN like FALSE.

## NULL in aggregates

Aggregate functions such as `COUNT`, `SUM`, `AVG`, `MIN`, `MAX` condense rows into one value.

`COUNT(*)` counts **rows**, `COUNT(spalte)` values **other than NULL**, `COUNT(DISTINCT spalte)` distinct values of that kind. The others skip NULL (`AVG` divides by the number of values) and return NULL for empty input, whereas `COUNT` returns 0 – otherwise `COALESCE(SUM(x), 0)` helps.

**Dialect trap:** Firebird 3 keeps the type and scale with `AVG` (INTEGER 1, 2, 4 → 2; `NUMERIC(8,2)` truncated to two places), PostgreSQL calculates exactly. Neutral: cast to `DOUBLE PRECISION` or to a larger NUMERIC scale beforehand.

## Sorting and row limiting

`ORDER BY` sorts each column `ASC` (default) or `DESC`, also by expressions, aliases or column numbers; without `ORDER BY`, the order is **not defined**. In Firebird 3 (tested), NULL comes first in ascending order and last in descending order; in PostgreSQL, it is the other way around. The Firebird reference states `NULLS FIRST` as the default across the board; in testing, `DESC` deviates from this. Only `ORDER BY budget ASC NULLS LAST, projekt_id` is portable.

**Row limiting**, e.g. places 2 to 4:

- Firebird: `SELECT FIRST 3 SKIP 1 … ORDER BY …` directly after SELECT, alternatively `ROWS 2 TO 4`;
- PostgreSQL: `… ORDER BY … LIMIT 3 OFFSET 1` (`LIMIT` does not exist in Firebird);
- SQL standard, runs in both: `… ORDER BY … OFFSET 1 ROWS FETCH NEXT 3 ROWS ONLY`.

Firebird allows only one notation per SELECT (`ROWS` not with `FIRST`/`SKIP` or `OFFSET`/`FETCH`). A limit is unambiguous only with an unambiguous sort order, if in doubt down to the primary key. In case of a tie, `WHERE gebuehr_monat = (SELECT MAX(gebuehr_monat) FROM kurs)` returns all courses with the highest value, `FIRST 1 … ORDER BY gebuehr_monat DESC, kurs_id` exactly one – appropriate only if exactly one row is required.

## Aggregate functions, GROUP BY, HAVING

`GROUP BY` combines rows with equal values in the grouping columns into **one** row (*grouping*); aggregates apply per group, e.g. `… GROUP BY k.kurs_id, k.titel HAVING COUNT(*) >= 5`.

- Only grouping columns and aggregates belong in the SELECT list (PostgreSQL is more lenient with functionally dependent columns; portable: put all non-aggregated columns in `GROUP BY`).
- `WHERE` filters **rows before** grouping, without aggregates; `HAVING` filters **groups afterwards**. Whatever can be checked on each row belongs in WHERE.
- **HAVING without GROUP BY:** Without `GROUP BY`, all rows form one group, also with `HAVING`: `SELECT COUNT(*) FROM kurs HAVING COUNT(*) > 10` returns one row or none. This is standard and runs in PostgreSQL and Firebird 3 (tested); the Firebird reference describes HAVING only together with GROUP BY but does not forbid this form. Some teaching materials, for simplicity, allow HAVING only with GROUP BY. If you stick to that, you write nothing wrong, because without grouping the condition can usually be formulated differently.

## Joins

A join links rows of two tables.

- **INNER JOIN** (`JOIN`): only pairs for which `ON` is TRUE. Joins can be chained. Only with `=` is it an *equi-join*; otherwise (`<`, `BETWEEN` …) it is a *non-equi-join*, often called a *theta join*.
- **LEFT / RIGHT / FULL OUTER JOIN** (*outer join*): inner join plus the rows without a partner on the left, on the right or on both sides, padded with NULL. `A RIGHT JOIN B` = `B LEFT JOIN A`.
- **Anti-join:** LEFT JOIN plus `WHERE b.kurs_id IS NULL` returns courses without an enrollment; you count `COUNT(b.kurs_id)`, not `COUNT(*)`.
- **ON or WHERE?** The same for the inner join. For the outer join, a condition on the right table in `WHERE` removes the NULL rows (the LEFT JOIN effectively becomes an inner one); in `ON`, it only selects partners.
- **NATURAL JOIN** uses **all** columns with the same name (`kurs NATURAL JOIN termin` thus also `raum_id`), `USING (kurs_id)` only the named ones; without a common column, the Cartesian product results.
- **CROSS JOIN** = Cartesian product, |A| · |B| rows. The comma syntax `FROM a, b WHERE …` (SQL-89) is an inner join; without a condition, it is silently a product. Prefer explicit joins and do not mix styles.
- **Self-join:** the same table under two aliases, typical for recursive relationships (training program and prerequisite level). With `p2.person_id > p1.person_id` in `ON`, each pair from the same table appears only once.

## Set operations

Set operations combine two queries with the same number of columns of compatible types; the names come from the first part. `UNION` removes duplicates, `UNION ALL` does not. The single `ORDER BY` at the end is written with **column numbers** (`ORDER BY 1, 2`): Firebird 3 rejects names and aliases there (tested with 3.0.14), PostgreSQL would also accept names from the first part.

`INTERSECT` and `EXCEPT` are missing in **Firebird 3** (PostgreSQL has them). Replacement: A ∩ B with `EXISTS` (correlated) or `IN`, A − B with `NOT EXISTS`; these forms do not remove duplicates (add `DISTINCT` if needed) and do not treat two NULLs as equal.

## Subqueries

A subquery is a parenthesized `SELECT` in `WHERE`/`HAVING`, the SELECT list or `FROM`. It returns one value (**scalar**, *scalar subquery*), one column (**list**, for `IN`, `ANY`, `ALL`) or a **table**. It is **correlated** (*correlated subquery*) if it uses a column of the outer query – then it cannot run on its own and is conceptually evaluated anew for each outer row.

- **Scalar** gets around the ban on aggregates in WHERE: `WHERE gebuehr_monat > (SELECT AVG(gebuehr_monat) FROM kurs)`. No row → NULL, several → runtime error.
- **EXISTS** is true as soon as at least one row comes back, never UNKNOWN. `x NOT IN (1, 2, NULL)`, on the other hand, is never TRUE (`… AND x <> NULL`) – `NOT EXISTS` is safe.
- **ANY (= SOME) / ALL:** `> ANY` “greater than at least one”, `> ALL` “greater than every”. Empty subquery: ANY FALSE, ALL TRUE (`> (SELECT MAX …)` would be UNKNOWN). `= ANY` ≙ `IN`, `<> ALL` ≙ `NOT IN`.
- **Notation:** A list in parentheses exists only with `IN`/`NOT IN`. After `ANY`/`SOME`/`ALL`, Firebird 3 requires a subquery, PostgreSQL alternatively an array; `x > ALL (1, 2, 3)` is a syntax error in both. Some presentations nevertheless write ALL with a list of values for explanation; what is meant then is the list that a subquery returns.
- **NULL in the list:** `IN`/`ANY` act like an OR chain, `ALL` like an AND chain. For 3, 8, NULL: `5 IN` → UNKNOWN, `5 > ANY` → TRUE, `1 > ANY` → UNKNOWN. If no individual comparison is decisive, the result is UNKNOWN; the row drops out, even under `NOT` – the NOT IN trap.

In the **SELECT list**, a scalar, usually correlated subquery returns one value per row (without GROUP BY, also 0). In **FROM**, a *derived table* is created, which allows aggregates over aggregates (`AVG(COUNT(*))` directly is forbidden); its alias is mandatory according to the standard, optional in Firebird 3 and in PostgreSQL as of 16 – always assign it.

## Date, string and conversion functions

| Purpose | Firebird 3 | PostgreSQL |
| --- | --- | --- |
| Days in between, adding | `b - a`, `d + 7`; `DATEDIFF(DAY FROM a TO b)`, `DATEADD(7 DAY TO d)` (also comma form) | `b - a`, `d + 7` |
| Adding a month | `DATEADD(1 MONTH TO d)` | `d + INTERVAL '1 month'` (timestamp) |
| `EXTRACT(… FROM d)` | `YEAR`, `WEEKDAY` (0 = Sunday), `YEARDAY` (**January 1 = 0**) | `YEAR`, `DOW` (0 = Sunday), `DOY` (**January 1 = 1**) |

Group list: Firebird `LIST(x, ', ')`, PostgreSQL `STRING_AGG(x, ', ')`. The same in both: `CURRENT_DATE`, `CURRENT_TIME`, `CURRENT_TIMESTAMP`, `||`, `SUBSTRING(x FROM 1 FOR 3)`, `LEFT`, `RIGHT`, `POSITION('@' IN x)`, `CHAR_LENGTH`, `UPPER`/`LOWER`, `LPAD`/`RPAD`, `TRIM([LEADING | TRAILING | BOTH] 'z' FROM x)`, `CAST`, `COALESCE`, `NULLIF`, `CASE`. Mathematical: `ROUND(x, n)` (n can also be negative), `TRUNC`, `CEILING`/`CEIL`, `FLOOR`, `MOD`, `ABS`, `SQRT`, `POWER`.

## Logical order of evaluation

According to the SQL standard (and PostgreSQL describes it this way too), the logical evaluation differs from the writing order: `FROM` with all joins → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` (computing the output columns; **now** the aliases come into existence) → `DISTINCT`, then set operations → `ORDER BY` → row limiting.

Consequences: an alias from the SELECT list is unknown in `WHERE` and `HAVING` (write the expression there, `HAVING SUM(b.menge) > 50`), but allowed in `ORDER BY`; in `WHERE` there are no groups yet, hence no aggregates. Firebird and PostgreSQL also accept aliases and column numbers in `GROUP BY` – it is better to repeat the expression. The order describes the **meaning**, not the execution: the optimizer may reorder as long as the result stays the same.

### Other presentations of the order

Some teaching materials and textbooks show the order differently; two variants are common:

| Presentation | Order | “SELECT” means there … |
| --- | --- | --- |
| Standard view | FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY | computing the output values |
| Variant A | FROM → WHERE → SELECT → GROUP BY → HAVING → ORDER BY | determining which columns and expressions go into the result |
| Variant B | FROM → WHERE → GROUP BY → HAVING → ORDER BY → SELECT | trimming the fully sorted intermediate table down to the output columns |

The presentations interpret the “SELECT” step differently: as **computing** (`SUM(b.menge)` is only possible once the groups are fixed, i.e. after HAVING), as **selecting the columns** before grouping (A), or as **cutting away** the remaining columns at the end, after sorting has taken place on the complete intermediate table (B). All three describe the same query with the same result.

What each view explains well:
- **Standard view:** alias unknown in `HAVING`, known in `ORDER BY` (see above).
- **Variant A:** alias or column number from the SELECT list in `GROUP BY` (allowed in Firebird and PostgreSQL) – after all, the output columns are named before grouping. It does not explain why the alias is nevertheless forbidden in HAVING; that is a rule of the systems.
- **Variant B:** sorting by columns that are not output (`SELECT titel FROM kurs ORDER BY gebuehr_monat`), because all columns are still present when sorting. It does not explain why an alias from the SELECT list is nevertheless allowed in `ORDER BY`; that is an explicit permission granted by the systems.
- **In all presentations**, the following holds: FROM first, `WHERE` before grouping and before SELECT (an alias is therefore always unknown in WHERE), `GROUP BY` before `HAVING`, `ORDER BY` after `HAVING`, row limiting after `ORDER BY`. Only the position of SELECT differs.

**Exam tip:** If your course uses a different order, use its presentation in the exam and briefly justify what the “SELECT” step means there.

## Syntax templates for the cheat sheet

```sql
-- Basic form
SELECT [DISTINCT] a, b, ausdruck AS alias
FROM t1 x
[INNER | LEFT | RIGHT | FULL] JOIN t2 y ON y.fk = x.pk
WHERE bedingung
GROUP BY a, b
HAVING aggregatbedingung
ORDER BY a [ASC | DESC] [NULLS FIRST | NULLS LAST], pk
OFFSET m ROWS FETCH NEXT n ROWS ONLY;      -- standard, both systems

SELECT FIRST n SKIP m … ORDER BY …;        -- Firebird
SELECT … ORDER BY … LIMIT n OFFSET m;      -- PostgreSQL

-- Predicates
x LIKE 'A_%'        x BETWEEN a AND b       x IN (1, 2, 3)
x IS [NOT] NULL     x IS NOT DISTINCT FROM y

-- Subqueries
WHERE x IN (SELECT …)
WHERE EXISTS (SELECT 1 FROM t WHERE t.fk = aussen.pk)
WHERE x > ALL (SELECT …)    WHERE x = ANY (SELECT …)
WHERE x = (SELECT MAX(x) FROM t)            -- all with the highest value
SELECT a, (SELECT COUNT(*) FROM t WHERE t.fk = aussen.pk) AS n FROM …
SELECT … FROM (SELECT …) abgeleitet         -- alias: the standard requires it, always specify it

-- Sets in Firebird 3: UNION [ALL] … ORDER BY 1; ∩ with EXISTS, − with NOT EXISTS
```

## At a glance

- Logical order (standard): FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY; other presentations put SELECT before GROUP BY or at the end.
- Comparisons with NULL yield UNKNOWN; WHERE, HAVING and ON keep only TRUE.
- `COUNT(*)` counts rows, `COUNT(spalte)` only values; the other aggregates skip NULL.
- WHERE filters rows before grouping, HAVING filters groups after grouping; non-aggregated columns belong in GROUP BY.
- NULL sorting depends on the system – specify `NULLS FIRST/LAST`. Conditions on the right side of an outer join belong in ON.
- Firebird 3 has no INTERSECT, EXCEPT or LIMIT – replacements: EXISTS/NOT EXISTS or FIRST/SKIP.
- `NOT IN` against a list with NULL is empty; `NOT EXISTS` is safer.
