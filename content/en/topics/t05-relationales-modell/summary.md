---
id: t05
lang: en
title: Relational Model & Integrity
order: 5
status: draft
reviews: []
sources:
  - id: wpen-relational-model
    ref: "Sections on relation, tuple, attribute, domain (heading/body, degree, cardinality), properties (no duplicates, no ordering, atomic values), “Keys” (candidate, primary, alternate, foreign key referencing a candidate key) and “Integrity constraints” (arbitrary conditions, key and foreign key constraints as the most common cases)"
  - id: wp-relation-datenbank
    ref: "Sections “Relationen als Tabellen” and “Definition” (subset of the Cartesian product of the domains, degree/arity, cardinality, no duplicates, deviation of SQL) (German page)"
  - id: wp-relationale-datenbank
    ref: "Sections “Grundlegende Konzepte”, “Datenbankschema und Modellierung” and “Gegenüberstellung von Grundbegriffen” (relation/table, tuple/row, attribute/column) (German page)"
  - id: wikibooks-en-relational-database-design
    ref: "Chapters “Basic Concepts” (relation, tuple, attribute, domain, arity, cardinality; https://en.wikibooks.org/wiki/Relational_Database_Design/Basic_Concepts) and “Constraints” (Primary keys, Foreign keys, Other Constraints; https://en.wikibooks.org/wiki/Relational_Database_Design/Constraints)"
  - id: watt-database-design-2e
    ref: "Ch. 7 The Relational Data Model (domain, degree, properties of a table); Ch. 9 Integrity Rules and Constraints (Domain Integrity, Entity Integrity, Referential Integrity, Foreign Key Rules, Enterprise Constraints, Business Rules)"
  - id: wp-schluessel-datenbank
    ref: "Sections “Formale Definition” (definedness), “Primärschlüssel und Alternativschlüssel”, “Fremdschlüssel” (compatible domains, reference to a candidate key or alternate key, composite, self-reference) (German page)"
  - id: wp-referentielle-integritaet
    ref: "Sections “Definitionen”, “Erweiterungen / Besonderheiten” (propagation of deletes and updates, self-reference with NULL, domain integrity as a separate kind of integrity), “Technische Umsetzung” (compatible data types, multi-column keys) (German page)"
  - id: oer-informatik-relationenmodell
    ref: "Sections “Grundbegriffe: Tabellen, Datensätze und Schlüssel” (PK unique and never NULL), “Referentielle Integrität” with delete rules (RESTRICT/NO ACTION, CASCADE, SET NULL), foreign keys: NULL for optionality and same data type, “Was das Relationenmodell nicht ausdrücken kann” (triggers, application) (German page)"
  - id: postgresql-17-docs-sql
    ref: "5.5 Constraints (CHECK satisfied if TRUE or NULL, CHECK not across other rows/tables, PRIMARY KEY = UNIQUE + NOT NULL, UNIQUE with several NULLs, FK referencing PK/UNIQUE, FK columns nullable, MATCH FULL, same number and types, referential actions): https://www.postgresql.org/docs/17/ddl-constraints.html ; Ch. 37 Triggers; additionally from the same documentation (outside Part II) Appendix D.2 Unsupported Features (CREATE ASSERTION not supported): https://www.postgresql.org/docs/17/unsupported-features-sql-standard.html"
  - id: postgresql-17-docs-sql-commands
    ref: "CREATE DOMAIN (VALUE in the CHECK, satisfied if TRUE or UNKNOWN, one rule for many columns): https://www.postgresql.org/docs/17/sql-createdomain.html ; CREATE TABLE (CHECK without subqueries): https://www.postgresql.org/docs/17/sql-createtable.html"
  - id: firebird-30-language-reference
    ref: "Ch. 5.3.1 CREATE DOMAIN (CHECK with VALUE, only FALSE is rejected; example with a subquery in the domain CHECK); Ch. 5.4.1 CREATE TABLE, constraints (PRIMARY KEY with NOT NULL columns, UNIQUE with NULL, FOREIGN KEY referencing PK or UNIQUE, PK if no columns are given, ON DELETE/ON UPDATE: NO ACTION (default), CASCADE, SET DEFAULT, SET NULL; column and table constraints; CHECK evaluated on INSERT/UPDATE of the row); Ch. 5.7.1 CREATE TRIGGER (BEFORE/AFTER, INSERT/UPDATE/DELETE); Ch. 5.15 CREATE EXCEPTION"
  - id: wp-integritaetsbedingung
    ref: "Section “Definition” (assumptions about data such as data type, domain, dependencies; a consistent state satisfies all constraints; checking by the system instead of only by programmers; reaction by preventing the change or by follow-up changes, reference to triggers) and “Beispiele” › Datenbanken (keys, foreign keys) (German page)"
  - id: sqlite-documentation
    ref: "Foreign Key Support (sect. 1 NULL in the child key, 2 enabling via PRAGMA foreign_keys, 3 parent key PK or UNIQUE, 4.1 composite foreign keys, 4.3 ON DELETE/ON UPDATE): https://www.sqlite.org/foreignkeys.html"
  - id: wp-datenbanktrigger
    ref: "Section “Eigenschaften” (firing on INSERT/UPDATE/DELETE, BEFORE/AFTER, use for integrity checks) (German page)"
  - id: wpen-transition-constraint
    ref: "Short article: a transition constraint prevents a state that is impossible because of the previous one; complements criteria on individual states (dynamic vs. static, without these terms)"
  - id: hsqldb-guide-schemas
    ref: "Section “Assertions” (ASSERTION as a schema object of its own with a search condition, not supported in HyperSQL) and CREATE ASSERTION (syntax with CHECK): https://hsqldb.org/doc/guide/databaseobjects-chapt.html#dbc_assertions"
---

# Relational Model & Integrity

## Learning objectives

After this topic you can …

- explain relation, tuple, attribute, domain, degree and cardinality formally and in the table view, and read them off a table,
- justify the properties of a relation (no duplicates, no ordering, atomic values) and say where SQL tables deviate from them,
- distinguish entity, referential, domain and user-defined integrity and give an example of your own for each, with a suitable means of enforcement,
- predict for a concrete change whether the DBMS executes or rejects it, and which constraint applies,
- compare declarative and procedural integrity enforcement and justify when a trigger is needed,
- check a schema for the properties of its foreign keys: reference target, data type, nullability, referential action.

## What it is about

The **relational model** (E. F. Codd 1970) specifies what data looks like logically – as relations – and which rules it must always satisfy (**integrity**). The translation from the ER model is covered in t06.

The running example is the music school database (`db/musikschule`) in the shorthand notation of t06/t07: primary keys underlined, foreign keys with an arrow to the target table. *Notation variants:* Other representations append `(PK)`, `(FK)` to the column or mark foreign keys with a dashed line, in italics or with a preceding character such as `↑` or `#` (see t06). The content is the same.

Excerpt (further columns and tables such as `schueler`, `instrument`, `termin`, `ausleihe`, `vertretung`, `zahlung`: see the README of the database):

- person(<u>person_id</u>, vorname, nachname, geburtsdatum, email, telefon, ort)
- lehrkraft(<u>person_id → person</u>, eingestellt_am, stundensatz, hauptinstrument_id → instrument)
- raum(<u>raum_id</u>, bezeichnung, etage, plaetze, hat_klavier)
- kurs(<u>kurs_id</u>, titel, instrument_id → instrument, lehrkraft_id → lehrkraft, raum_id → raum, niveau, max_teilnehmer, gebuehr_monat, startdatum, enddatum)
- belegung(<u>schueler_id → schueler, kurs_id → kurs</u>, angemeldet_am, abgemeldet_am, rabatt_prozent)

## Relation, tuple, attribute, domain

| Term | Table view | German |
|---|---|---|
| relation | table | *Relation* |
| tuple | row, record | *Tupel* |
| attribute | column | *Attribut* |
| domain | permitted values of a column | *Domäne* (*Wertebereich*) |
| relation schema | table header: name, columns, domains | *Relationenschema* |
| degree (arity) | number of columns | *Grad* (*Stelligkeit*) |
| cardinality | number of rows | *Kardinalität* |

**Formally.** A **domain** D is a set of permitted, atomic values. A **relation schema** R(A₁, …, Aₙ) assigns a domain Dᵢ = dom(Aᵢ) to each attribute Aᵢ. A **relation** r over R is a subset of the Cartesian product of these domains, r ⊆ D₁ × D₂ × … × Dₙ: each tuple has exactly one value from Dᵢ per attribute, and only the selection that currently describes the mini-world is stored.

**Example** (values for illustration, not from the seed data):

| raum_id | bezeichnung | etage | plaetze | hat_klavier |
|---|---|---|---|---|
| 1 | Saal | 0 | 30 | TRUE |
| 2 | Studio A | 1 | 4 | TRUE |
| 3 | Probenkeller | -1 | 12 | FALSE |

Degree = 5, cardinality = 3. dom(hat_klavier) = {TRUE, FALSE}; dom(plaetze) is the set of positive integers, although `SMALLINT` would also allow −3 – **a domain can be narrower than the data type.**

**Schema and instance** (t05-c006): The relation schema usually stays stable, while the **instance** (the stored tuples) changes constantly. All relation schemas together with the integrity constraints form the **database schema** (music school: eleven), and the **relational database** is one instance of it.

**Risk of confusion:** The cardinality of a relation is not that of a relationship type (t04, 1:n; t05-c005); “relation” means the mathematical relation, not “relationship”.

## Properties of a relation

Because a relation is a set, the following holds:

1. **No duplicate tuples** – which is why every relation has at least one candidate key (t05-c008).
2. **No ordering of the tuples** – a tuple is found via a key, not via its position.
3. **No ordering of the attributes** – access is by (unique) name.
   *Variant:* In the purely mathematical notation r ⊆ D₁ × … × Dₙ, a tuple is an ordered list, so position matters. Representations with named attributes treat a tuple as a mapping “attribute name → value”; then the column order plays no role. In substance both describe the same thing.
4. **Atomic values from a domain**, no lists – the first normal form (t07).

**SQL tables deviate** (t05-c009): duplicates without `PRIMARY KEY`/`UNIQUE` (multisets, t08), a fixed column order, an unspecified row order without `ORDER BY`, and `NULL` – not an element of any domain, the reason for three-valued logic (t10).

## Integrity constraints at a glance

An **integrity constraint** is a rule that every permitted state of the database must satisfy; it is part of the schema. If all of them are satisfied, the database is **consistent**. The DBMS rejects every change that would violate a constraint.

| Kind | Guiding question | Typical means | Music school example |
|---|---|---|---|
| entity integrity | Is every tuple uniquely identifiable? | `PRIMARY KEY` | PK (schueler_id, kurs_id) in `belegung` |
| referential integrity | Does every reference point to something that exists? | `FOREIGN KEY` | `kurs.lehrkraft_id → lehrkraft` |
| domain integrity | Is every value within the permitted range? | data type, `NOT NULL`, `CHECK` on one column, `CREATE DOMAIN` | `niveau` only from three levels |
| user-defined integrity | Does the business rule hold? | `CHECK` over several columns, trigger | `enddatum >= startdatum`, course size |

*Variants in classification and naming:*
- **Short names** after the subject of the rule: **primary key constraint**, **foreign key constraint**, **attribute constraint**; domain integrity is also called **value range integrity** (*Wertebereichsintegrität*). The delimitation is not the same everywhere: “primary key constraint” sometimes only means specifying at most one primary key.
- **Fourth kind:** also **business rules**, in English textbooks *enterprise constraints*. Some textbooks say **intra-relational integrity** – literally only rules within one relation; this course also counts rules spanning several tables (case 2 below) as part of it.
- **“Semantic” and “logical integrity” are used inconsistently:** “Semantic” sometimes means user-defined integrity, sometimes domain integrity, and sometimes, as an umbrella term, “the data matches reality”, in contrast to the physical integrity of undamaged storage structures (t01). “Logical integrity” stands partly for the fourth kind, partly for this level. This course uses both only as umbrella terms; anyone who uses them differently should state which kind is meant.
- Some count all value restrictions as “domain integrity”, others list key uniqueness as a kind of its own; where `UNIQUE` belongs is therefore inconsistent. This course says **unique constraint** (`UNIQUE` constraint).
- A `NOT NULL` outside the primary key counts as domain integrity here: the column does not allow the NULL marker.
- In German, “referentiell” (e.g. Wikipedia) and “referenziell” (this course) are equivalent spellings.

## Entity integrity

**Rule:** Every relation has a primary key; its values are unique, and **no** attribute of the primary key is NULL.

The PK is the “address” of the tuple, also for foreign keys; with NULL (“unknown”) it would be neither distinguishable nor referenceable. This applies to **every part**: in `belegung`, (17, NULL) and a second (17, 3) are not permitted.

*Variant:* In the narrow version of some textbooks, entity integrity only requires the NULL prohibition in the primary key; there, uniqueness already follows from the key property. Other sources include both – anyone who names both parts is right under either version.

It applies only to stored base tables, not to query results or views (t05-c028).

**In SQL:** `PRIMARY KEY` = “unique and not NULL”, at most one per table, but not enforced – tables without a PK violate the entity integrity of the model. When the DBMS adds the `NOT NULL` itself: t05-c029.

**Further candidate keys** are only checked by the DBMS if they are declared with `UNIQUE` **and** `NOT NULL` (`raum.bezeichnung`). `UNIQUE` without `NOT NULL` (`person.email`) is only a **unique constraint**; on NULL in it (Firebird 3 ≠ PostgreSQL with partial NULL): t05-c013, t05-c030.

## Referential integrity

**Rule:** For every foreign key value that is not NULL, there is a tuple with exactly this key value in the referenced relation – no references into nothing (*dangling references*, orphaned rows).

In relational algebra (t08) for the mandatory column `kurs.lehrkraft_id` (for nullable FKs only for tuples with a value):

π_{lehrkraft_id}(kurs) ⊆ ρ_{lehrkraft_id←person_id}(π_{person_id}(lehrkraft))

**Dangerous changes.** The referenced table is called the **parent** table, the referencing one the **child** table; equivalently: referenced/referencing relation, master/detail table, in some texts father/mother relation.

| Operation | Table | Danger | Example |
|---|---|---|---|
| `INSERT` | child | value without a counterpart | course with `lehrkraft_id = 99` |
| `UPDATE` of the FK | child | new value without a counterpart | `raum_id` of a course set to 42 |
| `DELETE` | parent | references are left behind | deleting a room that is in use |
| `UPDATE` of the key | parent | old references point into nothing | `raum_id` 3 becomes 30 |

`INSERT` into the parent table and `DELETE` in the child table are harmless – except with recursive foreign keys, where a `DELETE` can also create references into nothing. On the child side the DBMS rejects; on the parent side it rejects or executes a **referential action**.

## Domain integrity

**Rule:** Every attribute value lies in the domain of its attribute.

Means from coarse to fine: **data type/length** (`DATE`, `VARCHAR(30)`), **`NOT NULL`**, **column `CHECK`** (`plaetze > 0`, `rabatt_prozent BETWEEN 0 AND 50`), **`CREATE DOMAIN`** (type + rule for all columns of the domain):

```sql
CREATE DOMAIN d_betrag AS NUMERIC(8,2) CHECK (VALUE >= 0);
CREATE DOMAIN d_niveau AS VARCHAR(16)
  CHECK (VALUE IN ('Anfaenger', 'Mittelstufe', 'Fortgeschritten'));
```

`stundensatz`, `gebuehr_monat`, `leihgebuehr` and `betrag` have the domain `d_betrag`; `VALUE` stands for the value being checked. Even the data type does not always delimit as precisely as it seems (Firebird 3 `NUMERIC`: t05-c031).

*Variant on `DEFAULT`:* Some representations count the column default value (`DEFAULT`) among the means of domain integrity, because it provides a permitted initial value. This course does not: it only fills in a value omitted in the `INSERT` and lets every other value through, including impermissible ones; you still have to enforce the rule with the type, `NOT NULL` and `CHECK`.

**Watch out for NULL:** A CHECK is satisfied if it evaluates to TRUE **or UNKNOWN** (Firebird, PostgreSQL), so it lets NULL through – intended for `leihgebuehr` (“not available for loan”). Mandatory values need `NOT NULL` (`stundensatz d_betrag NOT NULL`).

## User-defined integrity

**Rule:** all remaining business rules of the mini-world that follow neither from keys nor from individual domains; they come from the requirements and are recorded during design. Their **scope** decides the implementation (further examples: t05-c032):

1. **One row, several columns** (`enddatum >= startdatum`; a payment never belongs to a course and a loan at the same time): `CHECK`, declarative, already set up in `db/musikschule`:

   ```sql
   ALTER TABLE zahlung ADD CONSTRAINT ck_zahlung_bezug
     CHECK (kurs_id IS NULL OR ausleihe_id IS NULL);
   ```
2. **Several rows or tables** (at most `max_teilnehmer` active enrollments per course): `UNIQUE` and `FOREIGN KEY` know no upper limits > 1 and no comparisons of time periods, and a CHECK only sees its own row. PostgreSQL forbids subqueries in a CHECK, and Firebird 3 only checks them when its own row changes – not reliable (t05-c020, common mistake no. 8). Standard **assertions** (`CREATE ASSERTION`, not bound to any table) are implemented by neither. So: a trigger or a check in the application.
3. **Across changes** (old/new), e.g. “the hourly rate must not decrease”: a constraint only sees the new state; a trigger with `OLD` and `NEW` is needed.

**Static and dynamic (variant in some textbooks)** – an additional classification according to what a constraint refers to:
- **Static integrity constraints** (state constraints) must be satisfied by every single stored state: cases 1 and 2, as well as entity, referential and domain integrity.
- **Dynamic integrity constraints** (transition constraints) concern the transition from one state to the next (case 3) and can only be checked while the change is running.

This classification cuts across the four kinds.

Exact numerical limits and rules spanning several rows cannot be expressed by the relational model with keys and cardinalities; they are noted as additional constraints on the schema (t06).

## Declarative vs. procedural integrity enforcement

**Declarative:** The constraint is in the schema (`PRIMARY KEY`, `UNIQUE`, `NOT NULL`, `FOREIGN KEY`, `CHECK`, `DOMAIN`); you describe **what** should hold, and the DBMS checks it itself on every affected change. In `CREATE TABLE` as a column or table constraint (t05-c033).

**Procedural** (in this course): A program specifies **how** the check is done – stored procedures, application code and above all **triggers**, which run automatically on `INSERT`, `UPDATE` or `DELETE`, `BEFORE` or `AFTER` the change. They abort with an error (Firebird: `EXCEPTION`) or, as `BEFORE` triggers, correct values in `NEW`. In general, rejecting the change or making follow-up changes are the reactions to an impending violation; `CASCADE` & co. are the declarative form of a follow-up change.

*Variant:* Some representations define “procedural integrity rules” more narrowly: exactly those rules that compare the state before and after a change and can therefore only be checked at run time, i.e. the dynamic constraints (case 3 above). “Declarative / procedural” then describes the kind of rule, not the means. In substance the two fit together: dynamic rules always need a procedural means, in the DBMS usually a trigger; but triggers also serve static rules spanning several rows.

| | declarative | procedural (trigger) |
|---|---|---|
| Form | in the schema, visible | code (PSQL, PL/pgSQL …), hidden |
| Scope | keys, references, one row | several rows/tables, old/new |
| Effort, risk of errors | low | higher: all triggering operations must be considered |

**Rule of thumb:** Whatever can be done declaratively, do declaratively; triggers for the rest. Checking **only** in the application is the weakest option (t05-c021). Declarative constraints, too, only take effect if the DBMS enforces them: SQLite checks foreign keys only after `PRAGMA foreign_keys = ON`.

Sketch of a trigger for the course size (Firebird 3, PSQL, does not run in PostgreSQL; details in t12):

```sql
CREATE EXCEPTION ex_kurs_voll 'Kurs ist bereits voll belegt';

SET TERM ^ ;
CREATE TRIGGER trg_belegung_kapazitaet FOR belegung
ACTIVE BEFORE INSERT POSITION 0
AS
  DECLARE VARIABLE belegt INTEGER;
  DECLARE VARIABLE maximum SMALLINT;
BEGIN
  IF (NEW.abgemeldet_am IS NULL) THEN
  BEGIN
    SELECT COUNT(*) FROM belegung
     WHERE kurs_id = NEW.kurs_id AND abgemeldet_am IS NULL
      INTO :belegt;
    SELECT max_teilnehmer FROM kurs
     WHERE kurs_id = NEW.kurs_id
      INTO :maximum;
    IF (belegt >= maximum) THEN
      EXCEPTION ex_kurs_voll;
  END
END^
SET TERM ; ^
```

The outer condition checks only active enrollments. However, the trigger only catches `INSERT` and is not safe with simultaneous enrollments (t05-c034) – the price of procedural solutions.

## Properties of foreign keys

A **foreign key** is an attribute or a combination of attributes whose values refer to a key of another relation or of the same relation (mapping of relationships: t06). The following applies to it:

1. **The reference target is a key of the target table:** in the model a candidate key, usually the PK; in SQL `PRIMARY KEY` or `UNIQUE`, and the PK if no columns are given (t05-c022). `instrument.bezeichnung` (`NOT NULL UNIQUE`) would work, `person.nachname` would not. For a `UNIQUE` target, the model also requires `NOT NULL`; SQL does not.

   *Variant:* Many introductions define the foreign key exclusively via the primary key of the referenced relation – completely correct as a reading of the model, and it covers the normal case. The DBMSs additionally allow `UNIQUE` targets.
2. **Same domain:** compatible type; if composite, the same number of pairwise matching columns; the name may differ and often follows the role (`kurs.lehrkraft_id → lehrkraft.person_id`; t05-c023, common mistake no. 6).
3. **Nullable unless specified otherwise:** NULL means “no reference”, is not checked and represents optional relationships (`kurs.raum_id` when the room changes); mandatory ones get `NOT NULL` (`kurs.lehrkraft_id`). Partial NULL in composite FKs is avoided (t05-c035).
4. **Not unique**; only `UNIQUE` turns it into 1:1 (t05-c024, t06).
5. **Can be (part of) the primary key** (`belegung`, `lehrkraft.person_id → person`), and is then never NULL.
6. **Can point to its own table**; several FKs to the same table are possible (`vertretung.lehrkraft_id`, `vertreter_id` → `lehrkraft`; t06).
7. **Referential actions** use `ON DELETE`/`ON UPDATE` to specify what happens when the parent row is deleted or changed (t09):

| Action | Effect | Music school |
|---|---|---|
| `NO ACTION` (default) | reject as long as references exist | `kurs.lehrkraft_id` |
| `CASCADE` | delete child rows as well or carry the new value over | `lehrkraft → person`, `belegung → kurs` |
| `SET NULL` | FK to NULL; the column must allow NULL | `kurs.raum_id` |
| `SET DEFAULT` | FK to its default | not used |

**Chains.** Actions propagate across several foreign keys; if one step fails (e.g. also `SET NULL` on a `NOT NULL` column), the **entire** statement is rolled back (example: t05-c026; t09, t11).

`RESTRICT` exists in PostgreSQL, SQLite and the SQL standard, but **not in Firebird 3**. In PostgreSQL, `RESTRICT` and `NO ACTION` differ only for deferrable constraints; some sources treat the two as equivalent.

## At a glance

- Relation = set of tuples, r ⊆ D₁ × … × Dₙ; the domain is often narrower than the data type. Degree = number of attributes, cardinality = number of tuples (not 1:n).
- No duplicates, no ordering, atomic values; SQL deviates.
- Entity: PK unique, no part NULL; SQL does not enforce a PK. Alternate key = `UNIQUE` + `NOT NULL`.
- Referential: every FK value ≠ NULL has a counterpart; critical are INSERT/UPDATE in the child, DELETE/key UPDATE in the parent.
- Domain: type, NOT NULL, column CHECK, DOMAIN; CHECK lets UNKNOWN (NULL) through.
- User-defined: single-row via CHECK, otherwise (multi-row, across tables, old/new) via trigger; `CREATE ASSERTION` is missing in Firebird 3 and PostgreSQL.
- Declarative before procedural; triggers must cover all triggering changes; checks in the application can be bypassed.
- FK: target PK or UNIQUE, same domain, nullable or NOT NULL, not unique. NO ACTION (default), CASCADE, SET NULL, SET DEFAULT; no RESTRICT in Firebird 3. If a cascade step fails, the entire statement fails.
