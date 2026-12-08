---
id: t08
lang: en
title: Relational Algebra
order: 8
status: draft
reviews: []
sources:
  - id: wp-relationale-algebra
    ref: "Sections “Allgemein” (procedural language vs. descriptive calculi, Codd's objective), “Operationen” (set operations with type compatibility, Cartesian product as a section of its own, projection, selection, join with equi, natural, semi, outer and anti join incl. the SQL counterpart “not exists” (evidence 1 for the derivation semi-join ↔ EXISTS in the section “Translation to SQL”), function notations JOIN/NATURALJOIN/LEFTOUTERJOIN, rename with ρ[new←old] and linear R[old→new], division), “Minimalität und Vollständigkeit”, “Erweiterungen – Nullwerte, Multimengensemantik” (German page)"
  - id: wpen-relational-algebra
    ref: "Sections “Set operators” (union, difference and Cartesian product taken from set theory; union compatibility = same set of attributes; disjoint headers for the product), “Projection”, “Selection”, “Rename”, “Outer joins”, “Use of algebraic properties for query optimization” (disjunction as union of selections, selection and intersection, projection and union/difference)"
  - id: wpen-relational-model
    ref: "Section on queries: relational algebra and relational calculus as two ways of formulating queries; declarative basic idea of the model"
  - id: wikibooks-relationenalgebra-und-sql
    ref: "Subpages “Einleitung” (closure, safety compared with calculi), “Selektion (Restriktion)”, “Projektion”, “Umbenennung”, “Kartesisches Produkt”, “Join” (equi, natural, semi, outer join), “Mengenoperationen” (each with definition, example, SQL) (German page)"
  - id: wp-relation-datenbank
    ref: "Sections “Relationen als Tabellen” and “Definition” (relation as a set, degree, cardinality) (German page)"
  - id: wp-join-sql
    ref: "Sections “Kartesisches Produkt (CROSS JOIN)”, “Innerer Verbund”, “NATURAL JOIN”, “JOIN ... USING ...”, “JOIN ... ON ...”, “Äußerer Verbund (OUTER JOIN)” (German page)"
  - id: wpen-join-sql
    ref: "Sections “Cross join”, “Inner join” (Equi-join, Natural join), “Outer join” (example in which left, right and full return different rows; primary/foreign keys in the example schema)"
  - id: wikibooks-en-relational-database-design
    ref: "Chapter “Retrieving data”, section “Relational Algebra” (including division)"
  - id: firebird-30-language-reference
    ref: "Ch. 6.1 SELECT: 6.1.4 Joins (NATURAL, USING, OUTER, CROSS), 6.1.8 UNION; DISTINCT in the column list; Ch. 4 predicates EXISTS and IN"
  - id: postgresql-17-docs-sql
    ref: "Ch. 7 Queries: 7.2.1.1 Joined Tables, 7.4 Combining Queries (UNION, INTERSECT, EXCEPT; union compatible = same number of columns, compatible types); 9.24 Subquery Expressions (EXISTS is true as soon as the subquery returns at least one row, evidence 2 for the derivation semi-join ↔ EXISTS; IN; NOT IN with NULL)"
  - id: wpen-join-relational-algebra
    ref: "Sections “Semijoin” (R ⋉ S: tuples of R with a partner, only attributes of R; symbol ⋊ for the right direction), “Antijoin” (R ▷ S = R − (R ⋉ S), notation as ⋉ with an overbar), “θ-join and equijoin”, “Natural join”"
---

# Relational Algebra

## Learning objectives

After this topic you can …

- distinguish the algebra from the relational calculus and classify its operators by arity and origin (set-oriented/relation-oriented),
- read σ, π, ρ, ×, ⋈, ⟕/⟖/⟗, ⋉/⋊, ∪, ∩, −, ÷ in standard and variant notation and explain them with examples of your own,
- evaluate expressions by hand (result table with attributes), describe them in words, and build (nested) expressions and operator trees from queries,
- transform expressions equivalently, above all by applying selections early, and justify this,
- translate between algebra and SQL, distinguishing sets from multisets.

## Foundation: relations are sets

*Relational algebra* is a formal query language: every operator turns one or two relations into a relation again, so operators can be nested arbitrarily (closure); every query combines finitely many basic operators into a finite result. Codd designed it together with the relational model so that users do not need to know how data is stored internally.

### Algebra and relational calculus

The **algebra** is **procedural**: `π_{name}(σ_{stufe='Profi'}(Mitglied))` specifies the computation steps. The *relational calculus* is **declarative**: it only states the condition on the result tuples, without a computation path. SQL is mostly declarative, but it is translated into algebra internally.

### Classification of the operators

- **by arity:** *unary* operators have one input relation, *binary* ones two (×, all joins, ∪, ∩, −, ÷). The course standard names σ and π as unary; ρ also takes a single operand, but it is not counted in every classification because it only changes names. Naming ρ as a third unary operator is not wrong.
- **by origin:** *set-oriented* operators come from set theory and treat tuples as a whole (∪, ∩, −). *Relation-oriented* operators use the attribute structure (σ, π, ρ, ×, joins, ÷).

**Classifying the cross product:** In the course standard, which also applies to exams, × counts as a **relation-oriented** operator because it combines tuples into longer tuples and changes the schema. *Variant:* Other accounts count × among the set-oriented operators because it comes from the Cartesian product of set theory. If you use this variant, briefly justify the classification.

### Relations as sets

A *relation* is a **set** of *tuples* over fixed attributes: **no duplicates**, **no order**. The number of attributes is called the *degree*, the number of tuples the *cardinality*. SQL works with *multisets (bags)*: identical rows may occur more than once unless a key prevents it, and `SELECT` removes them only with `DISTINCT`. SQL and algebra match exactly only when there are no duplicates.

### Running example: club observatory

Key attributes are in bold.

`Mitglied(`**mnr**`, name, stufe)`

| mnr | name | stufe |
| --- | --- | --- |
| 1 | Ada | Profi |
| 2 | Ben | Neuling |
| 3 | Cem | Profi |
| 4 | Dana | Neuling |

`Teleskop(`**tnr**`, modell, oeffnung)`, aperture in cm

| tnr | modell | oeffnung |
| --- | --- | --- |
| T1 | Refraktor | 15 |
| T2 | Dobson | 40 |
| T3 | Schmidt-Cassegrain | 28 |

`Sitzung(`**mnr, tnr, objekt**`)`: Who observed what with which telescope?

| mnr | tnr | objekt |
| --- | --- | --- |
| 1 | T2 | Saturn |
| 1 | T3 | Orionnebel |
| 2 | T2 | Mond |
| 3 | T2 | Saturn |

## Selection, projection, rename

### Selection σ

*Selection*, also called *restriction*, `σ_{condition}(R)` filters **rows** (attribute against a constant or another attribute, combined with ∧, ∨, ¬); the degree stays the same, the cardinality is ≤ |R|. `σ_{stufe='Profi'}(Mitglied)` returns Ada and Cem. **Each tuple is checked individually**: `σ_{tnr='T2' ∧ tnr='T3'}(Sitzung)` is always empty, even though Ada has used both telescopes.

### Projection π

*Projection* `π_{attribute list}(R)` selects **columns**; tuples that have become identical remain only once. `π_{objekt}(Sitzung)` = {Saturn, Orionnebel, Mond}; `SELECT objekt FROM sitzung` returns four rows, and only `SELECT DISTINCT` corresponds to π.

Nested expressions are evaluated from the inside out: `π_{name}(σ_{stufe='Profi'}(Mitglied))` = {Ada, Cem}; the other way round, `stufe` is missing (common mistake no. 7).

### Rename ρ

ρ changes names, not contents: `ρ_{new←old}(R)` renames an attribute, `ρ_{S}(R)` the relation, `ρ_{S(A, B, C)}(R)` both. It is needed for a self-join, for name collisions in the product, and to align names for set operations or the natural join. **Rule of thumb:** The arrow always points **to the new name** (`Mitglied[nummer←mnr]` = `Mitglied[mnr→nummer]`); in the slash form `ρ_{nummer/mnr}` the new name comes first.

### Notation variants

| Operator | Standard in this course | Variants in the literature |
| --- | --- | --- |
| Selection | `σ_{preis>10}(R)` | linear postfix `R[preis>10]`; prefix with an abbreviated operator name (varies from text to text), condition in square brackets, relation in parentheses, e.g. `SEL[preis>10](R)` |
| Projection | `π_{A,B}(R)` | linear `R[A,B]`, capital `Π` (English texts) |
| Rename | `ρ_{new←old}(R)` | `ρ[new←old](R)`, `ρ_{new/old}(R)`; linear without ρ either `R[new←old]` (new name first) or `R[old→new]` (old name first) |
| Product | `R × S` | `R * S` in some texts (caution: other texts write `*` for the natural join) |
| Theta join/equi-join | `R ⋈_{condition} S` | condition handwritten below the symbol; function notation `JOIN(R, condition, S)` |
| Natural join | `R ⋈ S` | `NATURALJOIN(R, S)` |
| Outer joins | `R ⟕_{condition} S` etc. | `LEFTOUTERJOIN(R, condition, S)`, `RIGHTOUTERJOIN(…)`, `FULLOUTERJOIN(…)`; also without “OUTER”, as in `LEFTJOIN(R, condition, S)` |
| Semi-join/anti-join | `R ⋉ S`, `R ▷ S` | `SEMIJOIN(R, condition, S)`, `ANTIJOIN(R, condition, S)`; anti-join also as ⋉ with an overbar |
| Difference | `R − S` | `R ∖ S` |
| Fill value of outer joins | `NULL` | `ω` |

In function notation the **condition is in the middle**. When in doubt, state which notation you use.

## Cartesian product

`R × S` (*Cartesian product*, cross product) combines **every** tuple of R with **every** tuple of S: degrees add, cardinalities multiply (`Mitglied × Teleskop`: 6 attributes, 12 tuples). Union compatibility is **not** required. Same-named attributes are qualified (`Mitglied.mnr`); some accounts require disjoint names, in which case you rename with ρ first. On its own, the product also pairs Ada with Ben's sessions; it only becomes useful together with a selection, i.e. as a join.

## Theta join, equi-join and natural join

### Theta join

The *theta join* is the *join* with an arbitrary comparison condition θ (=, ≠, <, ≤, >, ≥, which can be combined): `R ⋈_{θ} S = σ_{θ}(R × S)`. Pairs of telescopes in which the first has the smaller aperture (ρ for the self-comparison):

`π_{tnr, tnr2}(Teleskop ⋈_{oeffnung<oeffnung2} ρ_{T(tnr2, modell2, oeffnung2)}(Teleskop))` = {(T1, T2), (T1, T3), (T3, T2)}

### Equi-join

An *equi-join* is a theta join with equality only; both comparison attributes remain: `Mitglied ⋈_{Mitglied.mnr=Sitzung.mnr} Sitzung` has 6 attributes (with `Mitglied.mnr` and `Sitzung.mnr`) and 4 tuples. Typical case: foreign key = primary key.

### Natural join

The *natural join* `R ⋈ S` has no subscript: equality on **all** same-named attributes, and each common attribute appears only **once**.

`Mitglied ⋈ Sitzung` (in common: `mnr`):

| mnr | name | stufe | tnr | objekt |
| --- | --- | --- | --- | --- |
| 1 | Ada | Profi | T2 | Saturn |
| 1 | Ada | Profi | T3 | Orionnebel |
| 2 | Ben | Neuling | T2 | Mond |
| 3 | Cem | Profi | T2 | Saturn |

Dana is missing (no partner). Without a common attribute the result is the product; with several, all of them must match, so columns that happen to have the same name lose tuples. Formally it is an equi-join plus a projection, so **not** the same thing (degree 5 instead of 6). It is commutative and associative; for regrouping with the theta join, see card t08-c034.

## Outer join and semi-join

### Outer join

The *outer join* keeps tuples without a partner and fills missing attributes with **NULL**:

| Symbol | Name | additionally kept |
| --- | --- | --- |
| `R ⟕ S` | Left Outer Join | tuples of R without a partner |
| `R ⟖ S` | Right Outer Join | tuples of S without a partner |
| `R ⟗ S` | Full Outer Join | tuples without a partner on both sides |

The extended strokes are on the side that is kept **completely**. `Mitglied ⟕ Sitzung` = natural join plus `(4, Dana, Neuling, NULL, NULL)`; `Sitzung ⟖ Teleskop` adds T1 as `(NULL, T1, NULL, Refraktor, 15)`. `⟗` differs from `⟕` and `⟖` only when **both** sides have tuples without a partner (typically when there is no foreign key relationship).

**With or without a condition.** Without a subscript, the natural outer join is meant: common attributes appear once, and for tuples without a partner on the right they take the right-hand value (T1 above). For a subscript condition such as `R ⟕_{R.a=S.b} S` there are two representations:

- **Course standard (exams):** With an equality condition, the join column is written only **once**, as in the natural outer join. Its value comes from the side that supplies the tuple.
- **Variant:** As with the equi-join, **both** comparison attributes remain (`R.a` and `S.b`), and NULL appears on the side without a partner. This form is also correct, and it is needed anyway for inequality conditions.

In an exam, state which form you use, and qualify duplicate names. Classical algebra has no null values; only outer joins introduce them, and later selections on them follow three-valued logic.

### Semi-join

`R ⋉ S` (*semi-join*, more precisely *left* semi-join) returns the tuples of R with **at least one** partner in S, **with only the attributes of R**: `R ⋉ S = π_{attributes of R}(R ⋈ S)`. `Mitglied ⋉ Sitzung` = Ada, Ben, Cem with `mnr, name, stufe`, Ada only once.

The *right semi-join* `R ⋊ S = π_{attributes of S}(R ⋈ S) = S ⋉ R` returns tuples of **S** with a partner: `Sitzung ⋊ Teleskop` = T2, T3 (once each), `Mitglied ⋊ Sitzung` = all four sessions. The direction is determined solely by the definition, i.e. by whose attributes are projected onto; some collections of examples label left and right inconsistently.

**Supplement: anti-join** `R ▷ S = R − (R ⋉ S)`: tuples of R **without** a partner (`Mitglied ▷ Sitzung` = Dana); not part of every account, but useful for SQL.

## Union, intersection, difference

`R ∪ S`: tuples from R **or** S (common ones once). `R ∩ S`: from R **and** S. `R − S`: from R, **not** in S (not commutative). The equation `R ∩ S = R − (R − S)` holds.

### Union compatibility

These operators are defined only for *union-compatible* relations (also called *type compatibility*), a notion the literature defines in different ways:

- **name-based (standard in this course and for exams):** same degree, **same attribute names** (if necessary after a rename with ρ), same domains and same order of attributes,
- **position-based:** only the same degree, and attributes in the same position have the same domain; the names may differ. SQL also works this way: `UNION`, `INTERSECT` and `EXCEPT` require only the same number of columns and compatible types.

`Kundin(name, ort) ∪ Lieferant(firma, ort)` is allowed only under the position-based definition; under the course standard you first write `Kundin ∪ ρ_{name←firma}(Lieferant)`. Projecting onto the same attributes is always safe: instead of `Mitglied − Sitzung`, use `π_{mnr}(Mitglied) − π_{mnr}(Sitzung)` = {4} (no session).

### Example

With `A = π_{mnr}(σ_{tnr='T2'}(Sitzung)) = {1, 2, 3}` and `B = π_{mnr}(σ_{tnr='T3'}(Sitzung)) = {1}`:

| Expression | Result | Meaning |
| --- | --- | --- |
| `A ∪ B` | {1, 2, 3} | T2 or T3 |
| `A ∩ B` | {1} | T2 **and** T3 |
| `A − B` | {2, 3} | T2, not T3 |
| `B − A` | ∅ | T3, not T2 |

“Both … and” across different tuples is therefore expressed with ∩, not with ∧ in a selection.

### Outlook: division ÷

*Division* answers “for all” questions: Who has used **all** telescopes with more than 20 cm aperture? `π_{mnr, tnr}(Sitzung) ÷ π_{tnr}(σ_{oeffnung>20}(Teleskop))` has the attributes of the dividend without those of the divisor (`mnr`) and contains the values that occur together with **every** divisor tuple {T2, T3}: only Ada. With X = the attributes of R that are not in S (idea: card t08-c019):

`R ÷ S = π_{X}(R) − π_{X}((π_{X}(R) × S) − R)`

A common **minimal basic set**: σ, π, ρ, ×, ∪, −; join, ∩, semi-join and ÷ can be derived.

## Evaluating and nesting expressions

### How to formulate a query

“Names of the Profi members who have observed Saturn”: relations (Mitglied, Sitzung), connection (`mnr`), filters (`stufe`, `objekt`), output (`name`, outermost):

`π_{name}(σ_{stufe='Profi' ∧ objekt='Saturn' ∧ Mitglied.mnr=Sitzung.mnr}(Mitglied × Sitzung))`

### Operator tree

In the *operator tree*, base relations are the leaves, operators the inner nodes (with one or two children), and the root is the last operator; evaluation proceeds **bottom-up**.

![Operator tree of the expression as written directly: π over σ over Mitglied × Sitzung](diagrams/operatorbaum-naiv.dot)

### Describing an expression in words

Read from the inside out and say **which objects** come out, with **which attributes**, under **which condition**: `π_{name}(Mitglied ⋉ σ_{tnr='T3'}(Sitzung))` = “names of the members with at least one session at T3”. Words such as “at least one”, “none”, “both … and” matter.

### Equivalent transformations: selection early (going further)

Database systems transform operator trees so that intermediate results stay small:

- `σ_{a ∧ b}(R) = σ_{a}(σ_{b}(R))` (cascade, in any order); `σ_{a ∨ b}(R) = σ_{a}(R) ∪ σ_{b}(R)`.
- `σ_{c}(R × S) = σ_{c}(R) × S` if c uses only attributes of R; likewise for ⋈ and ∩.
- `σ_{R.a=S.a}(R × S) = R ⋈_{R.a=S.a} S` holds exactly only for the **equi-join**; the natural join has one column fewer and fits only under an outer projection.
- σ distributes over ∪, ∩, −; π only over ∪, **not** over − or ∩ (counterexample: card t08-c023).

Applied (because of the outer projection, the natural join is equivalent here):

`π_{name}(σ_{stufe='Profi'}(Mitglied) ⋈ σ_{objekt='Saturn'}(Sitzung))`

![Optimized operator tree: selections directly above the base relations, natural join and projection above them](diagrams/operatorbaum-optimiert.dot)

Instead of 4 · 4 = 16 product tuples, only 2 prefiltered tuples on each side are joined; the result is {Ada, Cem} both times.

## Translation to SQL

Examples: music school database (`kurs`, `raum`, `instrument`, `ausleihe`), Firebird 3 syntax.

| Algebra | SQL |
| --- | --- |
| `σ_{condition}(R)` | `WHERE condition` |
| `π_{A, B}(R)` | `SELECT DISTINCT A, B` |
| `ρ` | `AS` (column or table alias) |
| `R × S` | `R CROSS JOIN S` or `FROM R, S` |
| `R ⋈_{θ} S` | `R JOIN S ON θ` |
| `R ⋈ S` | `R NATURAL JOIN S` or `R JOIN S USING (…)` |
| `R ⟕ S`, `R ⟖ S`, `R ⟗ S` | `LEFT`, `RIGHT`, `FULL OUTER JOIN` |
| `R ⋉ S` | `WHERE EXISTS (SELECT … FROM S WHERE …)` or `… IN (SELECT … FROM S)` |
| `R ▷ S` | `WHERE NOT EXISTS (…)` |
| `R ∪ S` | `UNION` (`UNION ALL` keeps duplicates) |
| `R ∩ S`, `R − S` | PostgreSQL `INTERSECT`, `EXCEPT`; Firebird 3 only `UNION`, so `EXISTS`/`IN` or `NOT EXISTS` |
| `R ÷ S` | no operator, nested subqueries |

**Selection, projection, join.** `π_{titel, bezeichnung}(σ_{niveau='Anfaenger'}(kurs) ⋈_{kurs.raum_id=raum.raum_id} raum)`:

```sql
SELECT DISTINCT k.titel, r.bezeichnung
FROM kurs k
JOIN raum r ON k.raum_id = r.raum_id
WHERE k.niveau = 'Anfaenger';
```

Without `DISTINCT`, the same title in the same room would appear once per course. `LEFT OUTER JOIN` (without WHERE) yields `π_{titel, bezeichnung}(kurs ⟕ raum)`, including the course without a fixed room (`bezeichnung` NULL).

**Semi-join.** `raum ⋉ kurs`, rooms with at least one course:

```sql
SELECT r.*
FROM raum r
WHERE EXISTS (SELECT 1 FROM kurs k WHERE k.raum_id = r.raum_id);
```

That `EXISTS` corresponds to the semi-join is a derivation (no source states it directly): `EXISTS` is true as soon as the correlated subquery returns **at least one** partner, and each room comes out at most once, with its own columns. Cross-check: `NOT EXISTS` corresponds to the anti-join, and because `R ⋉ S = R − (R ▷ S)`, `EXISTS` keeps exactly the rest. `JOIN` with `SELECT DISTINCT r.*` also works, but it first produces one room row per course.

**∩ and − in Firebird 3:** ∩ as `SELECT DISTINCT … WHERE EXISTS (…)` or `IN (…)`, − as `WHERE NOT EXISTS (…)`; worked out in task t08-p004 and common mistake no. 8. `NOT IN` stays empty as soon as the subquery returns NULL.

**NULL note.** `INTERSECT`/`EXCEPT` treat two NULLs as equal; the comparison in `EXISTS` never does. If **both** comparison columns contain NULL (for example `kurs.raum_id` and `termin.raum_id`), the substitute forms differ by one NULL row (card t08-c035); with NOT NULL columns they do not.

SQL → algebra from the inside out: `FROM`/`JOIN` → ×/⋈, `WHERE` → σ, `SELECT` list → π, correlated `EXISTS` → ⋉. Be careful with `NATURAL JOIN`: `kurs` and `termin` also share `raum_id` (common mistake no. 3).

## At a glance

- Algebra is procedural, calculus declarative. Relations are sets, SQL tables are multisets (`DISTINCT`).
- σ selects rows, π columns without duplicates, ρ changes names (the arrow points to the new name); `R × S`: degrees add, cardinalities multiply.
- `R ⋈_{θ} S = σ_{θ}(R × S)`; the equi-join keeps both comparison columns, the natural join each same-named column once.
- ⟕/⟖/⟗ keep tuples without a partner (NULL); ⋉/⋊ return the tuples of the left/right side that have a partner, ▷ those without.
- ∪, ∩, − only for union-compatible relations; ÷ for “for all”.
