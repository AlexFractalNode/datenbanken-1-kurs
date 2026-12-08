---
id: t03
lang: en
title: Development Process
order: 3
status: draft
reviews: []
sources:
  - id: watt-database-design-2e
    ref: "Ch. 13 Database Development Process: section on the Software Development Life Cycle (waterfall model with Testing and Maintenance), “Database Life Cycle”, “Requirements Gathering” (data and functional requirements, interviews, data requirements document), “Analysis” (conceptual data model: what, not how), “Logical Design” (iterative refinement; logical schema as DDL), “Implementation” (storage schema, security, external schemas), “Realizing the Design” (DDL scripts, database without data), “Populating the Database” (import, bulk loading with checks suspended)"
  - id: oer-informatik-erm
    ref: "Sections “Konzeptueller Datenbankentwurf” (design steps: requirements analysis, conceptual, logical and distribution design, physical design and implementation, testing and validation, use and maintenance), “Modellierungsphasen im konzeptuellen Modell” (noun extraction, synonyms in the glossary), “Entität oder Attribut?”, “Bottom-Up-Entwurf per Generalisierung”, “Top-Down-Entwurf per Spezialisierung”, “Inside-Out-Entwurf”, “Vorgegebene Modelle erweitern und vervollständigen”, “Validierung”, “Nächste Entwurfsphase: das logische Datenmodell” (German page): https://oer-informatik.de/erm"
  - id: wp-datenmodellierung
    ref: "Section “Verfahren” (conceptual, logical and physical schema with the results of each phase, clarification with the clients, milestones; field formats in the logical schema) and section “Methoden” (analysis of existing lists, outputs and reports; top-down, bottom-up); introduction (data models outlive software) (German page)"
  - id: wpen-database-design
    ref: "Sections “Conceptual data modeling” (determining data to be stored as part of requirements analysis; conceptual schema, ER diagram describes information requirements), “Logical data modeling” with “Normalization” (later denormalization mainly for performance reasons), “Physical design” (data elements and data types, indexing, backup)"
  - id: inf-schule-datenbanksysteme
    ref: "Entwurf von Datenbanken, subpage “Die Miniwelt” (mini-world as the modeled part of the real world, step-by-step procedure, conceptual model independent of the later database type) (German page): https://inf-schule.de/datenbanksysteme/ermodelle/miniwelt"
  - id: wp-entity-relationship-modell
    ref: "Introduction (relevant part of the real world; conceptual phase: the what, not the how), sections “Einsatz des ERM beim Datenbankdesign”, “ER-Diagramme” (partial models of large models), “Beschreibung der Modellkomponenten” (merging into a central data model) (German page)"
  - id: wp-data-dictionary
    ref: "Section “Anwendungsübergreifende Datenkonsistenz” (uniform data elements across tables); data dictionary as a metadata catalog that can also be used as a glossary (German page)"
  - id: wp-schema-informatik
    ref: "Section “Schematische Heterogenität” (integration of different schemas; naming conflicts caused by synonyms and homonyms; structural vs. semantic heterogeneity; differing data types or units) and section “Schemata in Datenbanken” (external schema for user groups, conceptual schema based on the semantic data model, internal schema) (German page)"
  - id: wpen-schema-matching
    ref: "Section “Impediments” (semantic and structural heterogeneity, synonyms and homonyms, differing units and precision) and section “Schema matching”, methodology “Conforming the Schemas” (aligning schemas before merging); only partial coverage, domain and constraint conflicts are missing"
  - id: wp-ansi-sparc-architektur
    ref: "Introduction: external level (individual views for users and applications), conceptual level (complete, redundancy-free representation; normalization of the relational schema), internal level (physical storage, efficient access, indexes as deliberate redundancy) (German page)"
  - id: wpen-semantic-heterogeneity
    ref: "Section “Classification”: Naming with Synonyms and Homonyms (naming conflict), Scale or Units, Precision and Data Representation (type conflict), Constraint Mismatch with differing cardinalities (constraint conflict), Structural conflicts and Generalization/Specialization (structural conflict), Content Discrepancy only as an approximation of the domain conflict; section “History” (Batini, Lenzerini, Navathe 1986 on schema integration). The article does not use the course's names for the conflicts"
  - id: wp-anforderungsmanagement
    ref: "Section “Allgemeines” (requirements engineering as part of requirements management with elicitation, analysis and specification; verification and validation; Lastenheft and Pflichtenheft; agile process models capture requirements iteratively) and section “Sprache” (requirements specification for a shared understanding between client and contractor) (German page)"
  - id: wp-lastenheft
    ref: "Section “Gegenstand” (Lastenheft: the client's requirements, what and what for) and section “Folgeschritte” (the contractor's Pflichtenheft: how and with what) (German page)"
  - id: wp-user-story
    ref: "Introduction (short requirement phrased in everyday language, agile software development) and section “User Stories erstellen” (template “Als <Rolle> möchte ich <Ziel/Wunsch>, um <Nutzen>”, i.e. “As a <role> I want <goal/wish> so that <benefit>”) (German page)"
  - id: wp-stakeholder
    ref: "Sections “Stakeholder in der Systementwicklung” (everyone affected by the development and operation of a system; sources of information for requirements) and “Stakeholder im Projektmanagement” (interested in or affected by the project) (German page)"
---

# Development Process

## Learning objectives

After this topic you can …

- name the phases of database design in the correct order and, for each phase, describe its goal, activities, result document and dependence on the data model or DBMS, including common alternative divisions,
- distinguish information requirements from processing requirements, formulate several examples of each for a project of your own, and draw up a requirements specification in table form (object, relationship and operation descriptions),
- explain what happens during view integration, and recognize and resolve naming, type, domain, constraint and structural conflicts as well as broader and narrower terms in an example,
- justify which phase a design decision belongs to (e.g. normalization, table definition with data type, index),
- explain why validation accompanies all phases, which checking methods exist and how iterations back to earlier phases come about.

## Phase model of database design

The running example is a rowing club (logbook, boats, fees). Each phase produces a result document for the next one. The course uses **six phases**:

| No. | Phase | Guiding question | tied to |
|---|---|---|---|
| 1 | requirements analysis | What is to be stored and supported? | the business side only |
| 2 | conceptual design | Which objects, properties, relationships? | neither data model nor DBMS |
| 3 | logical design | What does this look like in the data model, here relational? | data model |
| 4 | data definition | How are schema and views described in the language of the DBMS? | DBMS product (DDL) |
| 5 | physical design | How are the data stored internally and found quickly? | DBMS product, internal level |
| 6 | implementation and maintenance | create, populate, connect, operate, adapt | running system |

**Validation is not a phase of its own**; it accompanies all phases (see below).

The conceptual schema could also be implemented in an object-oriented way; the logical schema is relational but not tied to Firebird or PostgreSQL. When switching products **with the same data model**, only data definition and physical design have to be redone, which pays off because data structures usually live longer than the programs that use them (t03-c019).

**Not a one-way street.** The model resembles the *waterfall model*, but if a later phase reveals a gap, you go back: if it is unclear during logical design whether a boat can belong to several boat classes, you ask the business side, correct the ER model and update the documents (t03-c023).

**Notation variants.** Sources divide up the phases differently:
- **Seven phases without data definition:** requirements analysis, conceptual, logical and physical design, implementation, validation (testing), operation and maintenance. The DDL script with data types is then a result of physical design, and validation is a phase of its own.
- **Physical design as part of implementation:** The logical schema is written directly as DDL; storage schema, security and external schemas follow during implementation.
- **Other names for the conceptual step:** English-language accounts sometimes call it *analysis* or *data analysis*. Careful: in German, *Datenanalyse* (data analysis) usually means a sub-activity of requirements analysis.
- **Shifted meaning of “conceptual”:** Some textbooks call the ER model the *semantic data model* (business concept) and only the technical model, e.g. the relational one, the *conceptual schema* (here: logical schema). They often put a planning phase in front and have a separate phase for choosing the DBMS.
- **Distribution design:** For distributed databases, it is decided after logical design which data are held at which site.
- **Three steps:** requirements analysis, conceptual modeling, implementation of the schema.
- **Two steps** in introductory texts: represent the mini-world as an ER model, then transfer it into the data model of the database.
- In German, *konzeptionell* and *konzeptuell* (both “conceptual”) are used interchangeably.

What matters are the order and the content of the steps. If you use a different division, say so explicitly.

**Relation to the three-level architecture (t02).** Two equally valid readings:
- **Narrow:** The conceptual level is the overall schema in the DBMS, in relational terms the tables. It is created in logical design and described in data definition; the ER model comes before the architecture.
- **Broad:** Even the DBMS-independent ER schema belongs to the conceptual level, alongside the database-specific schema. User views become external schemas, the ER model and the relation schema the conceptual schema, and physical design the internal schema.

In both readings, the views of the user groups are external schemas, and physical design concerns the internal level.

## Requirements analysis (information and processing requirements)

Before any modeling, requirements analysis clarifies **what** the database is supposed to do. First, the **mini-world** (*universe of discourse*) is delimited: members, boats, logbook, damage reports, training groups, fees and club trips are part of it; the drinks kitty and the parking space allocation are not.

It is part of *requirements engineering* (closely related to requirements management): elicit, analyze (contradictions, gaps, ambiguities), specify, validate. The **stakeholders** here are the board, the boat keeper, the treasurer, the coaches, the members and, because of the IBANs, data protection (t03-c034). Heavyweight process models fix the requirements in advance (requirements document and functional specification, *Lastenheft* and *Pflichtenheft*), agile ones collect them step by step, which means more frequent, smaller changes to the schema (t03-c035).

**Procedure:**
1. Identify the user groups; each has its own **view** (*user view*).
2. Gather requirements: interviews, existing documents (paper logbook, fee list), observation, *use cases* (“record an outing”), *user stories* (t03-c008, t03-c036).
3. Clarify terms with the business side and record them in a **glossary**; this makes view integration easier (distinction from the *data dictionary*: t03-c037).
4. Collect everything in a **requirements specification** and have it signed off.

**Data analysis** captures the information requirements, **function analysis** the processing requirements:

- **Information requirements** concern the **stored data**: objects, properties, relationships and integrity constraints (domains, uniqueness, cardinalities).
- **Processing requirements** (also called *data processing* or *handling requirements*) concern **what is done with the data**: queries, reports and changes with frequency, response time, data volume and authorization, i.e. functional and non-functional parts (t03-c038).

| | Information requirement | Processing requirement |
|---|---|---|
| Example 1 | Every outing is rowed in exactly one boat. | At the end of the season, the total kilometers rowed is output for each member. |
| Example 2 | The kilometers of an outing are between 1 and 200. | The boat keeper sees all damage to a boat in under 2 seconds. |
| Example 3 | A member has an IBAN if they pay by direct debit. | Only the treasurer may read and change IBANs. |
| mainly affects | ER model, relation schema, constraints | checking the schema, indexes, views and privileges, programs, test cases |

**Rule of thumb:** Statements about the stored data (“has”, “belongs to”, “is unique”, “is between”) are information requirements, even if they sound like rules; activities with a frequency, time limit or authorization (“every Monday”, “in under 2 s”, “only … may”) are processing requirements (t03-c006). The kilometer total from example 1 is a calculated, derived value (t04) and belongs to processing.

**Requirements specification in table form.** Three kinds of table; the columns are the course's presentation, in practice names and scope vary while the content is similar (column variants: t03-c032).

*Object description* (type and length meant in business terms; fill rate: for how many objects the attribute has a value):

| Object Boat (approx. 35) | Type, length | Domain/rule | multivalued | Fill rate | identifying |
|---|---|---|---|---|---|
| Boat name | text, 30 | unique within the club | no | 100 % | yes |
| Boat class | text, 5 | codes such as 1x, 2-, 4x+, 8+ | no | 100 % | no |
| Year built | integer, 4 | 1950 to current year | no | approx. 90 % | no |

*Relationship description* with volume estimate (expected numbers):

| Relationship | participating objects (role) | Cardinality | Attributes | Volume estimate |
|---|---|---|---|---|
| rows in | Member (rower), Outing | m:n, 1 to 9 people per outing | none | approx. 6000 outings/year, 3 people on average |
| with | Outing, Boat (boat used) | n:1, each outing exactly one boat | none | approx. 170 outings per boat and year |

*Operation description* (also process description):

| Operation | Trigger and frequency | Urgency | data read/changed | Volume per execution |
|---|---|---|---|---|
| Record an outing | before every outing, up to 40/h on summer evenings | high | Boat, members, date | 1 outing, up to 9 participations |
| Show damage to a boat | boat keeper, approx. 10/day, under 2 s | high | Boat, Damage | up to 20 damage reports |
| Annual kilometers per member | end of season, 1/year | low | Member, Outing, rows in | all outings of a year |

## Conceptual design

Conceptual design describes the mini-world formally but independently of data model and DBMS: *what* exists, not *how* it is stored. From the information requirements, e.g. by noun extraction, it usually produces an ER model (t04), alternatively a UML class diagram. If there are several user groups, **one partial schema per view** is created first; for the direction of work there are the *top-down*, *bottom-up* and *inside-out* strategies (t03-c039).

The **result** is the integrated ER diagram (in this course Chen notation, with (min,max) added on every edge) with a textual description and the integrity constraints the diagram does not show, such as “km between 1 and 200”. Free of technology, it is the common language of the business side and development.

## View integration (consolidation)

**View integration** (consolidation) merges, during conceptual design, the partial schemas of all user groups into **one** overall schema free of contradictions and redundancy. Without it, duplicated, mixed-up or contradictory entity types would sit side by side (t03-c011).

The rowing club has three views:

![Three individual views of the rowing club (boat keeper, treasurer, coach) in Chen notation with (min,max)](diagrams/ruderclub-sichten.dot)

**Procedure** (course summary; open sources mainly describe aligning the schemas before merging them): recognize conflicts, resolve them with the business side, merge, check the overall schema (t03-c012).

**Kinds of conflict.** The course distinguishes five kinds:

| Kind of conflict | Meaning | in the rowing club | Resolution |
|---|---|---|---|
| **1. Naming conflict: synonym** | different names, same thing | Rower (A), Member (B): only members may be entered in the logbook, the sets are the same. | one name (“Member”), merge attributes, add to glossary |
| **1. Naming conflict: homonym** | same name, different things | “Trip”: in A an outing in a boat (date, km), in B a club trip (destination, cost) | rename to **Outing** and **Club trip** |
| **2. Type conflict** | different representation or encoding, also unit or precision | Member no. in C the number 417, in B the text “RC-0417”; boat length in m or cm | one representation (here a number), convert old values, “RC-” only for display |
| **3. Domain conflict** | same representation, different permitted values | Boat class: A only racing boats (1x, 2x, 4x+, 8+), C also gig boats (e.g. C4x+) | clarify with the business side; here take the union, the club has both kinds of boat |
| **4. Constraint conflict** | different integrity constraints, especially keys, cardinalities | A identifies by name, B by member no. | member no. becomes the key, names are not unique (two people called Jonas Weber) |
| **5. Structural conflict** | the same fact, different model elements | Boat class: in A an attribute, in C an entity type | the more expressive form: entity type, since it has attributes (seats) and relationships of its own |

**Rule of thumb in this course:** If the values can be converted into each other unambiguously, it is a type conflict; if one view allows values that the other excludes, it is a domain conflict.

**Broader and narrower terms** (*hypernym/hyponym*): “Athlete” in view C means only those who train, a **subset** of “Member”, not a synonym. This is resolved via the broader term, with (0,1) to the training group or as the specialization Athlete is-a Member (t04). If (1,1) were applied to all members, supporting members could not be stored (t03-c031).

**Variants of the classification:** Some accounts speak in general terms of structural and semantic heterogeneity. Broader and narrower terms are sometimes listed as a kind of their own, sometimes under naming conflicts. What matters is that the conflict is recognized, named and resolved with a justification.

In the overall schema, the Member–Training group relationship is called “is in” to distinguish it from “belongs to” (Boat–Boat class).

![Integrated overall schema of the rowing club in Chen notation with (min,max)](diagrams/ruderclub-gesamtschema.dot)

**Do not confuse:** “View” here means a partial schema in the design, whereas an SQL view (`CREATE VIEW`, t12) is a stored query; views implement the user views in data definition, but they are not the integration (t03-c010).

## Logical design

Logical design translates the overall schema into the data model of the target DBMS, in this course the relational one; it depends on the data model, not on the product. Steps: mapping to relations with primary and foreign keys (t06), normalization (t07), integrity constraints as keys, `NOT NULL`, `UNIQUE` and `CHECK` (t05).

The **result** is a normalized relation schema, for example:

- mitglied(<u>mitgl_nr</u>, name, iban, beitragsgruppe, geburtsjahr, steuerberechtigung, gruppenname → trainingsgruppe)
- ausfahrt(<u>fahrt_nr</u>, datum, km, bootsname → boot)
- rudert_mit(<u>mitgl_nr → mitglied, fahrt_nr → ausfahrt</u>)

The (0,1) from view integration makes gruppenname a column that may be `NULL`.

**Data types across the phases:** business-level information in requirements analysis (“text, 30 characters”), roughly number, text or date in the logical schema, DBMS types such as `VARCHAR(34)` in data definition in the course standard. *Variants:*
- Some accounts already add field formats in the logical schema.
- Others only fix data types and the DDL script in physical design.
- Still others write the logical schema directly as DDL.

## Data definition

From the relation schema and the user views, an executable script for the **DBMS** is produced, in this course in the DDL of Firebird 3 (t09). Some accounts give the language for views and the one for internal storage structures names of their own; in SQL systems both are part of the DDL. The following are specified (t03-c028):

- tables with DBMS data types (IBAN `VARCHAR(34)`, km `SMALLINT`),
- keys, `NOT NULL`, `UNIQUE`, `CHECK` (km between 1 and 200), default values (t05, t09), domains, generators or sequences,
- **external schemas**: views (t12) and privileges (t13), e.g. a view of the members without IBAN for the coaches.

The **result** is a DDL script with `CREATE TABLE`, `CREATE VIEW`, `GRANT` etc.

## Physical design

Physical design concerns the **internal level** (storage, fast retrieval) and does not change the meaning of the data. It is based mainly on the processing requirements:

- **indexes** as access paths, e.g. on the boat column of the damage reports because of the 2-second requirement (t12),
- storage organization and parameters such as page size, database files, buffer size,
- performance tuning, where appropriate justified denormalization (t07).

Some accounts also plan backups here; in this course they belong to operation and maintenance.

`CREATE INDEX` is technically DDL, but it belongs to physical design because the index only speeds up access and takes effect on the internal level.

The **result** is an index and storage concept with statements and parameters.

## Implementation and maintenance

**Implementation:** run the scripts (tables, constraints, views, indexes, still without data), load data or take them over from legacy sources such as the members' spreadsheet, set up users and privileges, connect the app (t13; t03-c020).

**Operation and maintenance:** new requirements (boat reservations), bugs, performance, updates, backups (t03-c022). Schema changes via `ALTER TABLE` (t09) run through the phases again on a small scale.

## Validation as a cross-cutting task

**Validation** checks the result of every phase against the requirements; the earlier an error is found, the cheaper it is. Three approaches (t03-c021):
- **Testing with sample data:** Is an outing with 0 km rejected? Are the totals correct? Is the response time good enough?
- **Prototyping:** The business side tries out a preliminary version (input form on a test schema) and so clarifies the requirements early.
- **Formal checking:** e.g. 3NF based on the functional dependencies or the losslessness of a decomposition (t07); strictly speaking verification, i.e. checking against rules rather than against the wishes of the business side.

| Phase | typical check |
|---|---|
| requirements analysis | Stakeholders check the specification for completeness and correctness. |
| conceptual design | Every information requirement represented, nothing duplicated, no redundant relationship (t04)? Every processing requirement answerable (kilometer total via “rows in”)? The business side reviews it. |
| logical design | formal check of normal form and losslessness |
| data definition | test schema with sample data: do constraints, privileges and views work for each user group? Prototype |
| physical design | measure response times with realistic data volumes |
| implementation and maintenance | trial operation with legacy data, acceptance, re-testing after changes |

## Result documents per phase

| Phase | Result document | Further reading |
|---|---|---|
| requirements analysis | requirements specification with glossary (content: t03-c003) | this topic |
| conceptual design | partial ER models, integrated ER diagram with description and integrity constraints | t04 |
| logical design | normalized relation schema with keys and integrity constraints | t05, t06, t07 |
| data definition | DDL script: tables, data types, constraints, generators, views, privileges | t09, t12, t13 |
| physical design | index and storage concept, where appropriate justified denormalization | t07, t12 |
| implementation and maintenance | populated database, import/migration scripts, connected application; later change scripts | t09, t11, t13 |
| accompanying: validation | test reports, feedback on the prototype, proofs, acceptance | t04, t07 |

## At a glance

- Requirements analysis → conceptual design → logical design → data definition → physical design → implementation and maintenance; validation accompanies them, going back is normal. Name other divisions explicitly.
- Conceptual: independent of data model and DBMS; logical: dependent on the data model; data definition and physical design: dependent on the product.
- Data analysis → information requirements (stored data including integrity constraints), function analysis → processing requirements (operations with frequency, time, volume, authorization).
- View integration: synonym/homonym, type, domain, constraint, structural conflict; broader and narrower terms via the broader term. View ≠ SQL view.
- Normalization: logical. Data types, constraints, views, privileges: data definition. Indexes, storage, denormalization: physical.
