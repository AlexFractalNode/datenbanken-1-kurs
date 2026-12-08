---
title: Crib Sheet Contents List (handwritten, 10×10 cm)
lang: en
status: draft
---

# Crib Sheet Contents List

**Assumed conditions, no guarantee:** A handwritten sheet of 10×10 cm, one-sided, is assumed as the permitted aid. Whether there is also an SQL syntax sheet may differ. Check the conditions of your exam yourself and cross out anything that duplicates the syntax sheet, if there is one.

**No statement about the exam:** The list says nothing about what is tested or how it is weighted. The order follows **space required and typical error-proneness** while studying, not importance in the exam. The list mainly names content that is typically not on an SQL syntax sheet.

**Space:** A handwritten 10×10 cm sheet holds roughly 20–25 lines of 35–45 characters each. The line counts below assume keyword form and are guidelines; all blocks together add up to considerably more than fits on the sheet. Choose based on your own mistakes (see tips).

## Block A – error-prone and compact (approx. 14 lines)

| Content (keyword form) | Lines | Topic |
|---|---|---|
| **Cardinality** (convention of this course): Chen = opposite side, max only; (min,max) = own type; max at A = Chen at B. Without text/double line/MC: 1:1 → (0,1)/(0,1); 1:n → parent side (0,\*), child side (1,1); m:n → (0,\*)/(0,\*). Double line = min ≥ 1. Hierarchical recursion: both roles min = 0 | 5–6 | t04 |
| **NF criteria:** 1NF atomic; 2NF no non-key attribute depends on part of the key; 3NF no transitive dependency (X superkey or A prime attribute); BCNF every determinant of a non-trivial FD a superkey | 3–4 | t07 |
| **Decomposition:** 2NF: move out partial determinant + dependents, it stays behind as FK. 3NF: move out intermediate link + dependents. Lossless: common attributes = superkey of one part | 2–3 | t07 |
| **NULL traps:** comparison with NULL = UNKNOWN; WHERE/HAVING/ON only TRUE; `NOT IN` + NULL → never TRUE → `NOT EXISTS`; `IS NULL`. COUNT(\*) rows, COUNT(x) only values; aggregates skip NULL | 3 | t10 |

## Block B – mapping ERM → tables (approx. 9 lines)

| Content (keyword form) | Lines | Topic |
|---|---|---|
| 1:n FK on n side (NOT NULL if n side (1,1)); 1:1 FK + UNIQUE; m:n junction table, PK = both FKs | 2 | t06 |
| Ternary: 3 FKs; Chen-1 participant not in the PK; repeatable → time attribute in the PK | 2 | t06 |
| Recursive: 1:n FK to the same table (nullable); m:n junction table, two FKs to the same table; column name = role | 2 | t06 |
| Weak: PK = owner FK + partial key, ON DELETE CASCADE | 1 | t06 |
| Generalization: vertical (super + sub, sub PK = FK) / horizontal (subtypes only, only total **and** disjoint) / virtual (one table + type column, NULL columns). Creating: parents first | 3 | t06 |

## Block C – SQL evaluation and algebra (approx. 9 lines)

| Content (keyword form) | Lines | Topic |
|---|---|---|
| **Order of evaluation:** FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → row limiting. Column alias unknown in WHERE/HAVING, known in ORDER BY | 2 | t10 |
| **Algebra symbols:** σ selection, π projection (without duplicates), ρ_{new←old}, × product, ⋈ join, ⟕ ⟖ ⟗, ⋉ ⋊ semi-, ▷ anti-join, ∪ ∩ −, ÷. ∪ ∩ − only union-compatible. Tree from bottom to top | 4–5 | t08 |
| **Substitutes in FB3:** ∩ → EXISTS/IN, − → NOT EXISTS (NULL: not equal) | 1–2 | t08, t10 |

## Block D – Firebird 3 specifics (approx. 8 lines, selection)

- No INTERSECT/EXCEPT/LIMIT; instead `FIRST n SKIP m` or `OFFSET m ROWS FETCH NEXT n ROWS ONLY`.
- `ORDER BY` after UNION only with column numbers.
- `INSERT … VALUES` only one row, no DEFAULT in the value list; several rows with `INSERT … SELECT`.
- `DEFAULT` before `NOT NULL`; `ALTER TABLE … ADD` without COLUMN; `ALTER COLUMN … TO` fails for columns used in constraints; a PK added later only on NOT NULL columns.
- Identity `START WITH n` → first ID n + 1.
- NULL with `ORDER BY ASC`: first (FB), last (PG) → specify `NULLS FIRST/LAST`.
- AVG over integer truncated; `NUMERIC(p≤9)` without enforced precision; multi-column UNIQUE with partial NULL (only once).
- No RESTRICT; no TRUNCATE; `SELECT` without FROM only via `RDB$DATABASE`.

(Sources: topic texts t09–t11 and cheat sheet §7.)

## Optional – if there is space left (approx. 3 lines)

- Foreign key: target PK or UNIQUE, same domain, nullable, need not be unique; actions NO ACTION, CASCADE, SET NULL, SET DEFAULT.

## Better leave out

- Literal definitions and mnemonics you know by heart, as well as pure terminology (e.g. the names of the integrity types).
- Everything you find on a syntax sheet, if there is one.
- Long examples; a mini example (LEFT JOIN with anti-join filter) in 2 lines is enough.

## Tips for making the sheet

1. After each study week (see study plan), write down the mistakes you actually made and include exactly those.
2. Write the sheet well before T and work through a mock exam (e01 or e02) with it. Whatever you never looked up gets cut.
3. Sort by topic blocks with headings so you can find things quickly.
