---
id: t06
lang: en
title: ERM to Relations
order: 6
status: draft
reviews: []
sources:
  - id: oer-informatik-relationenmodell
    ref: "Sections “Vom konzeptuellen ins logische Modell”, “Transformationsschritte” (choosing primary keys; transforming cardinalities into foreign key relationships: 1:N, M:N, 1:1), “Transformation von schwachen Entitätstypen mit identifizierender Assoziation”, “Optionalitäten transformieren”, “Mehrere Beziehungen zwischen denselben Relationen”, “Beziehungen mit drei Beteiligten” (primary key depending on the requirements, repeated combination with a date in the key), “Referentielle Integrität” (ON DELETE/ON UPDATE CASCADE), “Was das Relationenmodell nicht ausdrücken kann”; in the 1:1 section, merging as the first and simplest option; in the M:N section, resolution into two 1:N relationships (German page)"
  - id: wp-entity-relationship-modell
    ref: "Sections “Überführung in ein relationales Modell” (strong/weak entity types, 1:1 with a foreign key on either of the two sides, 1:N, N:M, multivalued attributes, n-ary relationships with n−1 foreign keys in the key) and “Spezialisierung und Generalisierung mittels is-a-Beziehung” (subtypes as separate or shared tables) (German page)"
  - id: inf-schule-datenbanksysteme
    ref: "Entwurf von Datenbanken, subpage “Relationales Datenmodell” (German page): https://inf-schule.de/datenbanksysteme/ermodelle/datenmodell"
  - id: wikibooks-en-relational-database-design
    ref: "Chapter “Relationships”, section “Entity-Relationship diagrams” (1:n via a foreign key on the n side, m:n as a separate table)"
  - id: wpen-entity-relationship-model
    ref: "Sections “Introduction” (relationship implemented as foreign key), “Components – Role naming”"
  - id: wp-schluessel-datenbank
    ref: "Sections “Primärschlüssel und Alternativschlüssel” (composite primary key), “Fremdschlüssel”, “Fremdschlüssel und Beziehungstypen” (linking relation for m:n) (German page)"
  - id: wp-referentielle-integritaet
    ref: "Sections on Löschweitergabe/Änderungsweitergabe (cascading delete/update), master and detail table, and recursive relationships (master and detail table identical) (German page)"
  - id: wikibooks-einfuehrung-in-sql
    ref: "Chapter “Fremdschlüssel-Beziehungen” (order of inserting and deleting, circular relationships) (German page): https://de.wikibooks.org/wiki/Einführung_in_SQL:_Fremdschlüssel-Beziehungen"
  - id: firebird-30-language-reference
    ref: "Ch. 2.3 Identifiers (max. 31 bytes); Ch. 5.4.1 CREATE TABLE (column and table constraints, FOREIGN KEY with ON DELETE/ON UPDATE: NO ACTION, CASCADE, SET DEFAULT, SET NULL; UNIQUE and NULL); Ch. 5.4.2 ALTER TABLE (ADD/DROP CONSTRAINT); Ch. 3 BOOLEAN"
  - id: postgresql-17-docs-sql
    ref: "5.5 Constraints (CHECK, NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY): https://www.postgresql.org/docs/17/ddl-constraints.html"
  - id: postgresql-17-docs-sql-commands
    ref: "CREATE TABLE (DEFERRABLE, RESTRICT), DROP TABLE (CASCADE/RESTRICT, section Compatibility: SQL standard): https://www.postgresql.org/docs/17/sql-createtable.html ; https://www.postgresql.org/docs/17/sql-droptable.html"
  - id: wp-relationale-datenbank
    ref: "Sections “Beziehungen zwischen Tabellen”, “Datenbankschema und Modellierung”, “Gegenüberstellung von Grundbegriffen” (German page)"
  - id: wp-objektrelationale-abbildung
    ref: "Section “Abbildung von Vererbungshierarchien” (table per inheritance hierarchy/single table with discriminator, table per subclass/joined or class table, table per concrete class/concrete table; with the drawbacks of each, such as missing NOT NULL or no common query across classes) (German page)"
  - id: wpen-single-table-inheritance
    ref: "Article as a whole: one table for the entire hierarchy, type column as discriminator, NULL in non-applicable columns; names Table-Per-Class-Hierarchy and Table-Per-Hierarchy (TPH)"
---

# ERM to Relations

## Learning objectives

After this topic you can …

- translate an ER model (Chen or (min,max)) into a **relation schema** in shorthand notation,
- justify foreign and primary keys and a separate relation for each kind of relationship (1:1, 1:n, m:n, ternary, recursive, identifying),
- derive `NOT NULL`, `UNIQUE` or `CHECK` from lower and upper bounds and recognize what cannot be enforced,
- name, sketch and compare the three mapping variants of generalization (vertical, horizontal, “virtual” fragmentation, or Class, Concrete, Single Table Inheritance) and choose one to match total/partial and disjoint/overlapping,
- write `CREATE TABLE` statements in Firebird 3 syntax in a valid order, even with cyclic foreign keys.

## From the ER model to the relation schema

In *logical design*, the conceptual ER model (building blocks: t04) is translated by fixed, largely mechanical rules into a **relation schema** (*relational schema*): tables with columns, primary keys and foreign keys.

What is new is the **foreign key**: column(s) whose values refer to the primary key or a `UNIQUE` key of another table or of the same table. The table being referenced is the **parent/master table**, the table doing the referencing is the **child/detail table**. The ER model has no foreign keys: **every relationship becomes a foreign key or a table of its own.**

The **goals** of the mapping compete (t06-c039), for example fewer tables versus fewer NULLs. That is why there are several defensible solutions for 1:1, relationships with attributes and generalization, and you justify the one you choose.

**Shorthand notation in this course:** `table(PK, attribute, FK → target table)`. Primary key columns are underlined, foreign keys carry an arrow to the target table, e.g. kurs(<u>kurs_nr</u>, titel, ausbilder_nr → ausbilder).
*Notation variants:* Other sources write additions such as `(PK)`, `(FK)` or `(PK, FK)` after the column. Others again mark foreign keys graphically, for example with a dashed underline, in italics or with a leading character such as `#` or `↑`. The content is the same. In exams and assignments, state which notation you use.

The example is a **sailing school**: instructors lead courses, participants book them and are assigned to a boat for each course, boats have moorings and are maintained.

![Initial ERM of the sailing school in Chen and (min,max) notation: leads (1:n), is mentor of (recursive), books (m:n), is assigned (ternary), is moored at (1:1)](diagrams/segelschule-grundmodell.dot)

## Mapping entity types and attributes

**Rule:** entity type → table, simple attribute → column, key → primary key, further candidate keys → `UNIQUE`. This is also where you fix data types and `NOT NULL`.

- **Composite** (*structured*, *complex*) attributes are broken up: teilnehmer(<u>teilnehmer_nr</u>, vorname, nachname, strasse, plz, ort, geburtsdatum).
- **Multivalued** (*set-valued*, *repeating*) attributes do not fit into an atomic cell (no comma-separated list, t07): **a table of its own**, PK = owner FK + value, e.g. teilnehmer_telefon(<u>teilnehmer_nr → teilnehmer, telefon</u>).
- **Derived** attributes (age from date of birth) are normally computed, not stored.

## 1:n relationships

**Rule:** The PK of the **1 side** becomes an FK in the table of the **n side**, and relationship attributes come along (exceptions: “separate relation” below). “Instructor *leads* Course”: kurs(<u>kurs_nr</u>, titel, beginn, ende, ausbilder_nr → ausbilder). The other way around, `ausbilder` would have only **one** cell for many courses.

| (min,max) at the type with the FK | foreign key column |
|---|---|
| (1,1): every course has exactly one leader | `NOT NULL` |
| (0,1): the leader may be missing | NULL allowed |

In Chen, the FK goes on the side with **n**; in (min,max), on the side with **max = 1**: the same side, written the other way around (t04). **Not** enforceable with FK, `NOT NULL` or `UNIQUE` are the lower bound of the 1 side (“every instructor leads at least one course”, (1,n)) and fixed upper bounds (“at most 8 participants”): for these, use triggers (t12) or the application.

## 1:1 relationships

For 1:1 there are several correct mappings. The sources do not prescribe a single solution, but list the same options in different orders:

1. **Merging** into one table, in several accounts the first and simplest solution. The key of the incorporated side remains `UNIQUE`. Ideal for (1,1) to (1,1) and joint access; with an optional side, there are often NULL columns.
2. **FK on one side plus `UNIQUE`** (otherwise 1:n). The side is **freely selectable**. The course recommends the **mandatory side** (1,1): then the column is `NOT NULL` and the lower bound is enforced. On the optional side it is correct as well, but nullable, and the (1,1) of the other side remains unenforced.
3. **Shared PK:** The PK of the dependent table is also an FK (as in vertical generalization).
4. **Separate relationship table** with two `UNIQUE` columns, if **both sides are optional** or there are attributes with a time reference.

*Variant:* Which option counts as the “standard” depends on the source. Some start with merging, others with the foreign key plus `UNIQUE`, and many leave the direction of the FK open. What is assessed is the justification: NULL values, enforceable lower bounds, joint access.

“Boat *is moored at* Mooring” with Mooring (1,1) and Boat (0,1), because dinghies have no mooring: liegeplatz(<u>platz_nr</u>, steg, laenge_m, boot_nr → boot) with `boot_nr NOT NULL UNIQUE`.

## m:n relationships

**Rule:** m:n becomes a **junction table** (also linking or relationship table). The PKs of both sides are FKs and **together** form the **composite primary key**; relationship attributes are added:

buchung(<u>teilnehmer_nr → teilnehmer, kurs_nr → kurs</u>, buchungsdatum, bezahlt)

This **resolves** m:n **into two 1:n** relationships (teilnehmer 1:n buchung, kurs 1:n buchung). The PK prevents duplicate bookings. If a pair may occur **more than once**, add e.g. a date to the PK, or use a surrogate key plus `UNIQUE` (t06-c016).

## Relationship as a separate relation (also for 1:n and 1:1)

Every binary relationship can also be mapped as a **separate relation**; its PK shows the cardinality: for **1:n**, PK = FK of the n side, e.g. leitung(<u>kurs_nr → kurs</u>, ausbilder_nr → ausbilder, honorar); for **1:1**, PK = FK of one side, the other FK `UNIQUE`. This pays off with (1) **optional** participation that would otherwise produce many NULLs, (2) **attributes of its own** that do not belong to the n side, (3) a **time reference**: with history, 1:n becomes m:n over time, and the start belongs in the PK: leitung(<u>kurs_nr → kurs, von</u>, bis, ausbilder_nr → ausbilder) (1:1 with a time reference: t06-c049). The price: one more table and one more join.

Conversely, tables with the **same PK** are **merged** if the key means the same thing, hardly any NULLs arise and the data are queried together (t06-c040). That is how leitung without a time reference and with mandatory participation is absorbed into `kurs`: the rule “FK on the n side”.

## Ternary relationships

**Rule:** a table with **one FK per participating entity type** plus the relationship attributes. For the **PK**, the Chen cardinality answers the question: “How many X belong to a fixed combination of the other two?”

- n/m everywhere: **all three** FKs form the PK.
- A **1** at one participant: the others determine it, its FK is **not** in the PK, only `NOT NULL`. FKs with n/m are always in the PK.
- Several 1s: several candidate keys, one becomes the PK, the other `UNIQUE`.
- **Repeatable combination:** time attribute in the PK, e.g. for retakes pruefung(<u>ausbilder_nr → ausbilder, teilnehmer_nr → teilnehmer, art_nr → pruefungsart, datum</u>, ergebnis) (t06-c043).

Many examples only show “n/m everywhere”; everything else follows from the question of which columns must be unique together. “Participant *is assigned* to a boat in a course” (1 at Boat): einteilung(<u>kurs_nr → kurs, teilnehmer_nr → teilnehmer</u>, boot_nr → boot); variant with a composite FK to `buchung`: t06-c047.

## Recursive relationships

The FK refers to **the same table** and, because the PK name is already taken, carries the **role name**.

- **Recursive 1:n** (mentor 1, mentee n):
  - *FK in the same table* (standard), filled for the n role: ausbilder(<u>ausbilder_nr</u>, vorname, nachname, lizenz, mentor_nr → ausbilder). `mentor_nr` must allow NULL, otherwise even the very first instructor would need a mentor.
  - *Relationship relation* with the PK on the n role: mentoring(<u>schuetzling_nr → ausbilder</u>, mentor_nr → ausbilder, seit), `mentor_nr NOT NULL`. No NULLs, room for attributes and history, one more join.
- **Recursive 1:1** (fixed substitute): FK nullable and `UNIQUE` in the same table (ausbilder(…, vertretung_nr → ausbilder)) or vertretung(<u>ausbilder_nr → ausbilder</u>, vertreter_nr → ausbilder) with `vertreter_nr NOT NULL UNIQUE` (no NULLs, one more join). **Symmetric** relationships (tandem partner): store both directions or only one (consequences: t06-c042, t06-c048).
- **Recursive m:n** (course *requires* courses): junction table with two FKs to the same table, named after the roles: kurs_voraussetzung(<u>kurs_nr → kurs, voraussetzung_nr → kurs</u>), sensibly with `CHECK (kurs_nr <> voraussetzung_nr)`.

## Weak entity types

![Specialization of Boat (disjoint, total) and weak entity type Maintenance](diagrams/segelschule-boot-wartung.dot)

**Rule:** **PK = owner FK + partial key**; the identifying relationship does not need a table of its own: wartung(<u>boot_nr → boot, lfd_nr</u>, datum, beschreibung, kosten). Anything that refers to it needs a **composite FK** `(boot_nr, lfd_nr) → wartung`.

Since a maintenance record without a boat makes no sense, the owner FK gets a **mandatory value** (`NOT NULL`, part of the PK anyway), **cascading delete** (`ON DELETE CASCADE`) and **cascading update** (`ON UPDATE CASCADE`): the DBMS deletes or changes the maintenance rows along with the boat. This also fits subtype tables (vertical) and `teilnehmer_telefon`. With business data, this **referential action** is dangerous: `CASCADE` from `teilnehmer` to `buchung` silently destroys the booking history. Firebird 3 supports `NO ACTION` (default: reject as long as references exist), `CASCADE`, `SET NULL`, `SET DEFAULT`.

## Generalization: three mapping variants

The relational model has no inheritance; an is-a hierarchy is emulated in three ways. Example: Boat (boot_nr, bootsname, baujahr) with Dinghy (schwertart) and Keelboat (tiefgang_m, kojen), **disjoint and total**.

**Names.** The **fragmentation terms** describe how the imagined overall table of all boats is cut up; the **pattern names** come from *object-relational mapping* (ORM: tools that map classes to tables). Sources number the variants differently, some by the number of tables, in which case their “variant 1” is the combined table. Therefore always **name** the variants, do not just number them.

| In this course | Fragmentation | ORM pattern |
|---|---|---|
| 1: supertype and subtype tables | **vertical** (attributes distributed by column) | **Class Table Inheritance** |
| 2: subtype tables only | **horizontal** (entities distributed by row) | **Concrete Table Inheritance** |
| 3: combined table | **“virtual”** (nothing cut up, subtypes only via a type attribute) | **Single Table Inheritance** |

More names (TPT, TPC, TPH and others): t06-c050.

*Variant in the terms:* Most sources assign “vertical” to variant 1 and “horizontal” to variant 2. Individual ORM documentations swap the two words. In addition, “Table per Class” means variant 1 or variant 2 depending on the tool. In JPA/Hibernate, for example, `TABLE_PER_CLASS` stands for variant 2. When in doubt, also describe the variant briefly. Some short overviews condense the three fragmentations into terse formulas that do not match the detailed definitions. What counts is always the detailed description: which tables are created and which attributes they contain, as in the table above.

**1 – vertical:** boot(<u>boot_nr</u>, bootsname, baujahr), jolle(<u>boot_nr → boot</u>, schwertart), kielboot(<u>boot_nr → boot</u>, tiefgang_m, kojen). The subtype **PK is also an FK** (with `CASCADE`, see above). Other tables refer to `boot` **or** specifically to one subtype (for example `liegeplatz.boot_nr` to `kielboot`).

**2 – horizontal:** jolle(<u>boot_nr</u>, bootsname, baujahr, schwertart), kielboot(<u>boot_nr</u>, bootsname, baujahr, tiefgang_m, kojen). An FK “to all boats” (for example from `einteilung`) is impossible, because an FK has **one** target table. Queries across all boats need a union (t08/t10). *Extension:* A supertype table only for boats **without** a subtype (each entity is stored completely in exactly one table) allows partial specialization; the other drawbacks remain.

**3 – combined table:** boot(<u>boot_nr</u>, bootsname, baujahr, bootsart, schwertart, tiefgang_m, kojen). A **type attribute** (*discriminator*) names the subtype, columns of other subtypes stay NULL. FKs to all boats are possible. Mandatory subtype fields can only be enforced via `CHECK`, and subtype-specific relationships cannot be restricted to the subtype via an FK.

| k subtypes | 1: vertical | 2: horizontal | 3: combined table |
|---|---|---|---|
| tables | k + 1 | k | 1 |
| accesses for one entity | 2 (join) | 1 if the subtype is known, otherwise up to k | 1 |
| accesses for all (supertype) | 1 | k (union) | 1 |
| who knows what belongs together | DBMS (PK = FK) | only the application | DBMS (type attribute, `CHECK`) |
| storage | no subtype NULLs, key duplicated per subtype | most compact, redundant if overlapping | many NULLs |
| changing a supertype attribute | 1 table | **every** subtype table | 1 table |
| partial | yes | **no** (except with a remainder table) | yes (type “none” or all flags FALSE) |
| total | not declaratively enforceable | automatically | `NOT NULL`/`CHECK` on the type |
| disjoint | not declaratively enforceable | uniqueness of numbers across tables not ensured | single type attribute |
| overlapping | yes | only with redundancy | one flag per subtype (`ist_jolle BOOLEAN`) |

Rule of thumb: vertical is the flexible standard. The combined table pays off with few subtype attributes and many queries across all entities; horizontal only for **total and disjoint**, queries almost always per subtype and a supertype that rarely changes.

## CREATE TABLE in Firebird 3

Basic structure according to the Firebird reference (abridged):

```sql
CREATE TABLE tabelle (
  spalte datentyp [DEFAULT wert] [NOT NULL] [<spalten-constraint>],
  ...
  [CONSTRAINT name] PRIMARY KEY (spalten),
  [CONSTRAINT name] UNIQUE (spalten),
  [CONSTRAINT name] FOREIGN KEY (spalten) REFERENCES ziel [(spalten)]
      [ON DELETE {NO ACTION | CASCADE | SET DEFAULT | SET NULL}]
      [ON UPDATE {NO ACTION | CASCADE | SET DEFAULT | SET NULL}],
  [CONSTRAINT name] CHECK (bedingung)
);
```

Constraints are **named** so that they can be removed with `ALTER TABLE … DROP CONSTRAINT`; this course uses prefixes (`pk_…`, `fk_…`, `uq_…`, `ck_…`). *Variant:* Also common are upper case (`PK_KURS`), suffixes (`kurs_pk`, `buchung_kurs_fk`) or other abbreviations. All that matters is that the names are unique and meaningful. In Firebird 3: identifiers at most 31 bytes, `DEFAULT` before `NOT NULL`, PK columns explicitly `NOT NULL` here, FK target a PK or `UNIQUE` key with matching types. Surrogate keys are assigned by an **identity column** (`GENERATED BY DEFAULT AS IDENTITY`, t09); the examples number by hand.

Excerpt (`ausbilder`, `teilnehmer`, `boot` exist). Analogously: `liegeplatz` with `UNIQUE (boot_nr)`, `buchung` with `PRIMARY KEY (teilnehmer_nr, kurs_nr)` and `bezahlt BOOLEAN DEFAULT FALSE NOT NULL`, `einteilung` like `buchung`, `jolle` like `wartung`.

```sql
CREATE TABLE kurs (
  kurs_nr      INTEGER     NOT NULL,
  titel        VARCHAR(60) NOT NULL,
  beginn       DATE        NOT NULL,
  ende         DATE        NOT NULL,
  ausbilder_nr INTEGER     NOT NULL,          -- (1,1): mandatory
  CONSTRAINT pk_kurs PRIMARY KEY (kurs_nr),
  CONSTRAINT fk_kurs_ausbilder FOREIGN KEY (ausbilder_nr)
    REFERENCES ausbilder (ausbilder_nr),
  CONSTRAINT ck_kurs_zeitraum CHECK (ende >= beginn)
);

CREATE TABLE wartung (
  boot_nr      INTEGER  NOT NULL,
  lfd_nr       SMALLINT NOT NULL,
  datum        DATE     NOT NULL,
  beschreibung VARCHAR(200),
  kosten       NUMERIC(8,2),
  CONSTRAINT pk_wartung PRIMARY KEY (boot_nr, lfd_nr),
  CONSTRAINT fk_wartung_boot FOREIGN KEY (boot_nr)
    REFERENCES boot (boot_nr) ON DELETE CASCADE ON UPDATE CASCADE
);
```

With the combined table, a `CHECK` ensures disjointness and mandatory subtype fields. `bootsart` must be `NOT NULL`, because a `CHECK` already counts as satisfied when it evaluates to UNKNOWN. With `bootsart = NULL`, every OR branch would yield UNKNOWN or FALSE: rows without a type that have only dinghy values or only keelboat values would get through, whereas rows with values of both subtypes would not (three-valued logic, t10).

```sql
  bootsart CHAR(1) NOT NULL,
  ...
  CONSTRAINT ck_boot_art CHECK (
       (bootsart = 'J' AND schwertart IS NOT NULL
                       AND tiefgang_m IS NULL AND kojen IS NULL)
    OR (bootsart = 'K' AND schwertart IS NULL
                       AND tiefgang_m IS NOT NULL))
```

**PostgreSQL/standard:** PostgreSQL runs the statements unchanged and additionally supports the standard forms `RESTRICT`, `DEFERRABLE` and `DROP TABLE name [RESTRICT | CASCADE]`, which often appear in general syntax overviews. **Firebird 3 does not:** there, `DROP TABLE` fails as long as an FK points to the table (like `RESTRICT`). `DROP TABLE … CASCADE` is permissible as general SQL syntax, but wrong for Firebird 3.

## Order of creation and deletion

A foreign key can only point to an **existing** table:

1. **Create** in dependency order (topological sorting); a self-reference (`mentor_nr`) is no obstacle: `ausbilder`, `teilnehmer`, `boot` → `kurs`, `teilnehmer_telefon`, `liegeplatz`, `wartung`, `jolle`, `kielboot` → `buchung`, `kurs_voraussetzung`, `einteilung`.
2. **Insert** in the same order (first the course, then the bookings).
3. **Delete** (rows, `DROP TABLE`) **in reverse**; for rows, `ON DELETE CASCADE` takes care of this.

**Cycles** (`boot.bootswart_nr → ausbilder`, `ausbilder.stammboot_nr → boot`) have no valid order. One table is created **without** the critical FK, which follows via `ALTER TABLE`:

```sql
CREATE TABLE ausbilder ( ... , stammboot_nr INTEGER, ... );   -- no FK to boot yet
CREATE TABLE boot      ( ... , bootswart_nr INTEGER NOT NULL,
  CONSTRAINT fk_boot_bootswart FOREIGN KEY (bootswart_nr)
    REFERENCES ausbilder (ausbilder_nr) );
ALTER TABLE ausbilder ADD CONSTRAINT fk_ausbilder_stammboot
  FOREIGN KEY (stammboot_nr) REFERENCES boot (boot_nr);
```

Firebird checks every FK immediately, so one column in the cycle must allow NULL: instructor with `stammboot_nr = NULL`, then the boat, then `UPDATE`. Teardown: first `ALTER TABLE ausbilder DROP CONSTRAINT fk_ausbilder_stammboot`, then `DROP TABLE` in reverse order.

**Adding later** (recursive substitute):

```sql
ALTER TABLE ausbilder ADD vertretung_nr INTEGER;
ALTER TABLE ausbilder ADD CONSTRAINT uq_ausbilder_vertretung UNIQUE (vertretung_nr);
ALTER TABLE ausbilder ADD CONSTRAINT fk_ausbilder_vertretung
  FOREIGN KEY (vertretung_nr) REFERENCES ausbilder (ausbilder_nr);
```

When the new column can become `NOT NULL`: t06-c044.

## At a glance

- Multivalued → table of its own, composite → component columns, derived → do not store.
- **1:n:** FK on the n side (Chen “n”, (min,max) “max = 1”), `NOT NULL` if min = 1 there.
- **1:1:** merging, FK **with `UNIQUE`** (preferably on the mandatory side), shared PK or relationship table; justify.
- **m:n:** junction table, PK = both FKs. Repeatable (also ternary) → time attribute in the PK.
- **Ternary:** FK with a Chen 1 not in the PK. **Recursive:** FK with a role name. **Weak:** PK = owner FK + partial key, `CASCADE`.
- **Generalization:** vertical/Class, horizontal/Concrete (not partial), “virtual”/Single Table (type `NOT NULL`).
- Not declarative: minimum participation of the referenced side, upper bounds > 1, total/disjoint in the vertical variant.
- Create referenced tables first, delete in reverse; cycles via `ALTER TABLE`, one FK column nullable.
