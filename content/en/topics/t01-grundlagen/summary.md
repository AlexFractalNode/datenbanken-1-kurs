---
id: t01
lang: en
title: Fundamentals & Terminology
order: 1
status: draft
reviews: []
sources:
  - id: wp-daten
    ref: "Daten in der Informatik (characters following a syntax, meaning only in context), Normdefinitionen (DIN 44300, ISO/IEC 2382-1: data as a formalized representation of information), strukturierte Daten"
  - id: wp-information
    ref: "Verwandte Begriffe – Daten (data as potential information), syntactic, semantic and pragmatic levels"
  - id: wp-wissen
    ref: "Organisationstheoretischer Ansatz (knowledge pyramid/DIKW; knowledge as information with an experiential context and a link to action)"
  - id: wp-persistenz-informatik
    ref: "Einleitung (durable storage beyond the end of a program and a restart; examples: database and file)"
  - id: wp-datenbank
    ref: "Einleitung (a database is also called a database system), Komponenten eines Datenbanksystems (DBMS or DBVS, database or Datenbasis, database application), Funktionen eines DBMS (metadata, data security, data protection, data integrity, multi-user capability), Sprachen (DDL, DML, DCL)"
  - id: watt-database-design-2e
    ref: "Ch. 1 Before the Advent of Database Systems; Ch. 2 Fundamental Concepts; Ch. 3 Characteristics and Benefits of a Database; Ch. 4/5 (schema and instance); Ch. 14 Database Users"
  - id: oer-informatik-datenbanken
    ref: "DBMS (https://oer-informatik.de/dbms): clarification of the terms database, database system, DBMS; Aufgaben eines DBMS nach Codd (tasks of a DBMS according to Codd); Frontends (bundled command-line clients, graphical clients). DB-Konzepte (https://oer-informatik.de/datenbankkonzepte): Aufgaben eines DBMS nach Codd (1982), multi-user operation, catalog, access control"
  - id: wp-data-dictionary
    ref: "Einleitung (metadata catalog), Inhalte (tables, fields, keys, integrity constraints, triggers, access rights, indexes), Nutzergruppen (data designers, application programmers, end users, DBA)"
  - id: wp-schema-informatik
    ref: "Einleitung (schema as a formal description of structure), Datenbankschema (schema as a user's object container; schema in the data dictionary), Drei-Ebenen-Architektur"
  - id: wp-relation-datenbank
    ref: "Relationen als Tabellen (table content as a subset of the possible tuples)"
  - id: wp-entity-relationship-modell
    ref: "Einleitung (relevant section of the real world), Grundlegende Komponenten (type level vs. instance level)"
  - id: wp-datenmodellierung
    ref: "Einleitung und Verfahren (section of the real world, delimited by purpose)"
  - id: wpen-entity-relationship-model
    ref: "Semantic model (intension and extension as a pair of terms from logic; database as a model at a point in time)"
  - id: wp-datenbankadministrator
    ref: "Aufgaben des DBA (database design, schemas, privileges, backup, performance, installation); DBA as a role"
  - id: wp-datenunabhaengigkeit
    ref: "Definition, physische und logische Datenunabhängigkeit"
  - id: wp-transaktion-informatik
    ref: "Definition (all or nothing, commit/abort), ACID (isolation, durability), Konflikte bei gleichzeitigem Zugriff"
  - id: wp-data-definition-language
    ref: "DDL (CREATE, ALTER, DROP)"
  - id: wp-data-manipulation-language
    ref: "DML (INSERT, UPDATE, DELETE, queries)"
  - id: wp-data-control-language
    ref: "DCL (GRANT, REVOKE)"
  - id: wp-open-database-connectivity
    ref: "ODBC as a programming interface between application and DBMS"
  - id: wp-java-database-connectivity
    ref: "JDBC as a programming interface between application and DBMS"
  - id: wpen-codds-12-rules
    ref: "Lead (rules 0 to 12; criteria for relational DBMSs), History (motivation; differing assessments of compliance), Rules, References (Computerworld 1985)"
  - id: wp-edgar-f-codd
    ref: "Leben (twelve evaluation rules for OLAP), Schriften (1970, 1990)"
  - id: wp-relationale-datenbank
    ref: "Einleitung (proposal of the relational model in 1970)"
  - id: firebird-30-language-reference
    ref: "Appendix D System Tables (RDB$RELATIONS, RDB$RELATION_FIELDS)"
---

# Fundamentals & Terminology

## Learning objectives

After this topic you can …

- explain why keeping data in separate files leads to redundancy, inconsistency, lost updates and rigid programs, and what a database system does about it (including data independence),
- distinguish between database (data base), DBMS, database system, database application and data dictionary,
- tell data, information and knowledge apart, as well as persistent and transient data, using your own examples,
- explain mini-world, schema and instance using an example of your own,
- name and explain Codd's requirements for a DBMS and his twelve rules for relational systems, and match them to situations,
- describe typical user roles and their activities.

## What it is about

The running example is the **allotment association "Am Sonnenhang"** with 60 plots, which wants to switch to a database system. So far the chairwoman has kept a spreadsheet of plots, tenants and addresses, the treasurer his own payments file (with names and addresses all over again), and the water warden a text file of meter readings.

## From file system to database system

| Aspect | Data kept in files per application | Database system |
|---|---|---|
| Data set | separate files for each application | one integrated, shared data set |
| Redundancy | unplanned, with a risk of inconsistency | largely avoided or controlled |
| Consistency rules | in every program separately | defined once, checked by the DBMS on every change |
| Structure of the data | buried in the program code (column position, separator) | central, in the data dictionary |
| Multi-user operation | whoever saves last overwrites everyone else | transactions and synchronization |
| Access protection | coarse, per file | fine-grained, per table, column or view |
| Backup and recovery | by hand | a task of the DBMS |
| Queries | a separate program for each evaluation | declarative language (SQL) |

**Multi-user operation.** If the chairwoman and the treasurer edit the same file at the same time, the second save silently overwrites the first (**lost update**). A DBMS groups changes into **transactions**, which take effect completely or not at all, and synchronizes concurrent access, for example by means of locks.

**Data independence.** The water warden's script reads "the third column"; if he inserts a "meter number" column before it, the script silently calculates wrong results. In a DBS the structure is in the catalog, and applications access the data by name through a database language; programs and storage are decoupled (program-data independence):

- **Physical data independence:** A new index or a different storage location requires no change to the programs.
- **Logical data independence:** Simple structural changes, such as an additional column, do not affect applications that refer to columns by name. Only statements that rely on the column order or the number of columns are affected, e.g. `SELECT *` or an `INSERT` without a column list. A view that continues to offer the old structure can shield them.

How this fits into the three-level architecture follows in t02.

## Redundancy and consistency

**Redundancy** for data means: a piece of information is stored more than once or can be derived from other data, so it is actually superfluous, for example the name and address of every tenant held by both the chairwoman and the treasurer.

**Consistency** means that the data set is free of contradictions and satisfies all the rules of the mini-world (integrity constraints, t05); in the case of **inconsistency**, stored data contradict each other. Redundancy is the most common cause: tenant Kaya moves house, only the chairwoman enters the new address, and the rent invoice goes to the old address. The insertion, update and deletion anomalies are covered in t07.

- **Uncontrolled redundancy** arises unplanned, and nobody is responsible for keeping the copies in line. It should be avoided.
- **Controlled redundancy** has a known purpose and a defined way of handling the copies: indexes and replicas are kept up to date by the system, and a backup deliberately captures the state at one point in time; the same applies to justified denormalization (t07).

## Database, DBMS, database system

- The **database** (DB), also called the **data base** (German *Datenbasis*), is the stored, coherent body of data: application data plus the data dictionary that describes it.
- The **database management system** (DBMS; in German also *Datenbankverwaltungssystem*, DBVS) is the managing software, e.g. Firebird or PostgreSQL. It **defines** (structures, data types, constraints via DDL), **constructs** (creating, populating, physical storage) and **manipulates** (querying, updating, deleting, evaluating via DML) the database and controls every access, including concurrent access.
- The **database system** (DBS) is DBMS + DB. Some accounts add the **communication interfaces** (e.g. network access, programming interfaces) as a third component.
- A **database application** is a program that uses the DBS, e.g. the web interface of the lease management; it is not part of the DBS. Clients bundled with the DBMS do not count as database applications.

In everyday usage, "database" often stands for the whole DBS. Precisely: Firebird is the DBMS, the association's data are the database; only then is it clear who checks privileges (the DBMS) and what is backed up (the database).

![Structure of a database system with applications, DBMS and data base consisting of application data and data dictionary](diagrams/datenbanksystem-aufbau.dot)

## Data, information, knowledge

- **Data** are characters or strings of characters, built according to fixed rules (syntax) and processable by machine; they are the **represented form** of information (as the standards also put it, formerly DIN 44300, today ISO/IEC 2382). Without context they are open to any meaning: `17;2025;38` from the water warden's file could also be a date or an order number.
- **Information** arises when someone **interprets** data in context (semantics): "Plot 17 used 38 m³ of water in 2025." To be stored or transmitted, it is represented as data; the same data can mean something different in another context.
- **Knowledge** is information linked with further information and experience that helps to solve a problem or make a decision (pragmatics). This depends on prior knowledge: the water warden knows that 12–15 m³ is normal, suspects a leak at 38 m³ and checks the pipe.

The levels are often drawn as a pyramid, in different ways: the English **DIKW model** (*data, information, knowledge, wisdom*) puts wisdom on top. Others start with **characters** and end with knowledge: characters become data through syntax, data become information through meaning, information becomes knowledge through being linked.

In everyday language, data and information are often treated as the same. So that stored data reliably yield information, the database also stores their description (schema, data dictionary). Relational databases store **structured data** according to a fixed data model, unlike unstructured texts or images.

## Persistent and transient data

- **Persistent data** reside on durable storage (database, file), survive the end of a program and a restart, remain until explicitly deleted and are also accessible to other programs, for example a stored lease contract.
- **Transient data** exist only while a program runs, usually in main memory, and only that program sees them, e.g. a subtotal or an input that has not yet been saved.

Persistent does **not** mean immutable: the rent, adjusted every year, is persistent. A DBMS guarantees that confirmed changes are preserved permanently (the "D" in ACID, t11).

## Mini-world

The **mini-world**, also **universe of discourse** (UoD), is the section of the real world that is relevant for a purpose and that the database is meant to represent, together with its rules. The association's administration includes plots, tenants, lease contracts, payments, water meters and readings, but not vegetable varieties or birthdays, as long as the purpose does not need them. Rules such as "at most one main lease contract per plot" or "a meter reading is never lower than the previous one" become cardinalities (t04) and integrity constraints (t05). The mini-world is real, the **schema** is its model, and the **instance** represents its current state.

## Schema and instance

- The **schema** (*database schema*) describes the structure: tables, columns with data types, constraints. It determines what valid data look like, rarely changes, is defined via DDL and is held as **metadata** in the data dictionary. It can be seen as the application of a data model (such as the relational one) to a mini-world.
- The **instance** (also database instance, database state) is the entire concrete data set at a point in time, not just individual values. It changes constantly through DML (`INSERT`, `UPDATE`, `DELETE`) and must always conform to the schema.

Following a pair of terms from logic (the content/extent of a concept), the schema is also called the **intensional level** (*intension*, what is supposed to hold), and the instance the **extensional level** (*extension*, what is stored).

Example: schema Parzelle(<u>ParzellenNr</u>, Flaeche_m2, Pacht_EUR)

Instance on 1 March (excerpt):

| ParzellenNr | Flaeche_m2 | Pacht_EUR |
|---|---|---|
| 12 | 300 | 180.00 |
| 17 | 420 | 240.00 |

On 1 April plot 17 has been divided; the separated half gets the next free number, 61. New rows, same schema:

| ParzellenNr | Flaeche_m2 | Pacht_EUR |
|---|---|---|
| 12 | 300 | 180.00 |
| 17 | 210 | 120.00 |
| 61 | 210 | 120.00 |

As an image: a blank form and the filled-in forms; in object-oriented terms, class and objects. The pair appears again as entity type/entity (t04) and relation schema/relation (t05).

**Variants of the term:**

- In some DBMSs, "schema" additionally denotes a **namespace** that belongs to a user and contains tables, views and sequences. What is meant then is a container, not the counterpart of the instance.
- The external, conceptual and internal schemas of the three-level architecture are covered in t02.

## Data dictionary

The **data dictionary** (system catalog, data catalog) is the catalog of **metadata** maintained by the DBMS: tables, columns and data types; primary and foreign keys and other integrity constraints; views, triggers, procedures and indexes; users and access rights. Application data are not in it: "Pacht_EUR has the type NUMERIC(7,2)" is a catalog entry, "plot 12 costs 180 euros" is not.

Because the DBS carries this description itself, it is called **self-describing**. Every DDL statement updates the catalog; the DBMS reads it on every request (privileges, integrity, execution plan), as do DBAs, developers and tools. In relational systems it is itself stored in tables and can be queried like the application data (Codd's rule 4), in Firebird e.g. `RDB$RELATIONS` (tables and views) and `RDB$RELATION_FIELDS` (columns).

## Requirements for a DBMS

Two lists that are easily confused go back to Edgar F. Codd, the founder of the relational model: nine requirements for a DBMS and twelve rules for when a system is relational.

### Codd's nine requirements

Codd's summary of the tasks of a DBMS is usually dated to 1982; the division into nine requirements is common in the teaching literature. The literature classifies them partly as requirements for relational DBMSs and partly as a general catalog of the tasks of a DBMS. The names vary (alternatives in brackets).

| Requirement (also called) | Without it … | Example: allotment association |
|---|---|---|
| **Integration** (data integration) | … each application would have its own copies; what is required is one storage location per piece of information for all applications. | Kaya's address is stored exactly once in the shared data set. |
| **Operations** (language) | … there would be no orderly way to handle structures (DDL), data manipulation (DML) and privileges (DCL), including interfaces for different user groups. | `CREATE TABLE` Zahlung, rent via `UPDATE`; the treasurer in the bundled client, the lease management via a programming interface. |
| **Catalog** (data dictionary) | … nobody would know reliably how the data are structured. | Look up the columns of the table Zahlung. |
| **User views** | … every group would work with the entire data set. | The water warden sees meter readings, not bank details. |
| **Consistency monitoring** (integrity enforcement, consistency control) | … contradictory values would get in unnoticed (semantic integrity), and damaged storage structures, for example after a crash, would go undetected (physical integrity). | A meter reading below the previous one is rejected. |
| **Access control** (data protection, data access control) | … everyone could read and change everything. | Only the treasurer changes payments. |
| **Transactions** | … a process could stop halfway, and a confirmed booking would not reliably survive a crash. | Book a payment and reduce the outstanding amount: both or neither; after `COMMIT` the booking survives a power cut. |
| **Synchronization** (multi-user capability) | … concurrent processes would overwrite each other or calculate with intermediate states that are later discarded (no isolation). | Two simultaneous changes to the same tenant record are both preserved. |
| **Backup** (recovery, restore) | … the data set would be lost after a disk failure, a crash or accidental deletion. | Restore the state of the previous evening, then replay the bookings confirmed since then. |

Close to each other: **user view** (which section is *shown*) and **access control** (which actions are *permitted*), often used together (t12, t13); **transaction** (protects one process from getting stuck halfway) and **synchronization** (protects concurrent processes from each other).

### Codd's twelve rules for relational DBMSs

The rules determine when a DBMS may be considered **relational**, so that vendors do not market older products as relational in name only. They became known through two *Computerworld* articles in 1985 (with earlier forms from the 1970s onwards). They are numbered from 0 to 12, so there are 13 rules:

- **Rule 0, foundation rule:** The system manages its databases exclusively by relational means.
- **Rule 1, information rule:** All information is represented as values in tables.
- **Rule 2, guaranteed access:** Every value can be reached via table name, primary key value and column name.
- **Rule 3, systematic treatment of NULL:** Missing or inapplicable values are marked uniformly, distinguishable from 0 or an empty string.
- **Rule 4, online catalog:** The description of the database is also held in tables and can be queried with the same language.
- **Rule 5, comprehensive data sublanguage:** At least one language covers definition, views, manipulation, integrity, privileges and transactions.
- **Rule 6, view updating:** Every view that is theoretically updatable is also updatable in the system.
- **Rule 7, set-oriented operations:** Insert, update and delete also operate on sets of rows.
- **Rule 8, physical data independence:** Changes to storage and access paths do not affect the applications.
- **Rule 9, logical data independence:** Information-preserving changes to the base tables do not affect the applications.
- **Rule 10, integrity independence:** Integrity constraints are defined in the data sublanguage and stored in the catalog, not in the applications.
- **Rule 11, distribution independence:** Users do not notice whether the data are distributed across several locations.
- **Rule 12, non-subversion rule:** A low-level, record-at-a-time interface must not bypass the relational integrity rules.

Whether today's products fully satisfy all the rules is assessed differently in the literature.

### How the two lists are related

| | nine requirements | twelve rules |
|---|---|---|
| Content and purpose | functions a DBMS is supposed to provide | properties used to check whether a product may be called "relational" (they presuppose the relational model) |
| Overlap (among others) | catalog, consistency monitoring, operations, user views, transactions | rule 4, rule 10, rule 5 (including transaction boundaries), rule 6 |

So when talking about "Codd's rules", say which list you mean. **Do not confuse** them with Codd's twelve evaluation rules for **OLAP** analysis tools (*Online Analytical Processing*) from 1993, which have nothing to do with either list.

## User roles

A **role** describes an activity, not a person: one person can have several roles, and a group can fill one role. How finely roles are divided and grouped differs between accounts; here they are grouped by using, developing and operating.

**Using**

- **End users** work through ready-made programs and tools (forms, reports, query wizards) without knowing SQL themselves, e.g. the chairwoman, who has the outstanding amounts displayed.
- *Variant:* Some textbooks further divide end users into **application users**, who only operate ready-made forms (occasionally called *naive users*), and **sophisticated users**, who formulate their queries themselves. In this course's classification, writing your own queries counts as development.

**Developing**

- **Systems analysts and database designers** (data modelers) gather requirements, delimit the mini-world, and design the ER model and schema (t03, t04).
- **Software architects** determine the structure of the application, such as layers and the database connection (t13).
- **Application developers** (*application programmers*) write programs with database access and formulate SQL, including ad hoc queries, e.g. the treasurer, who sums up the outstanding amounts himself in the bundled client.

**Operating**

- The **database administrator** (DBA) ensures reliable operation: *setup* (installing and updating the DBMS and clients), *design* (implementing and adapting the schema, setting up views), *security* (accounts, privileges), *operation* (availability, response times, maintenance, e.g. an index against bottlenecks), *emergencies* (backups, recovery).

**Outside the individual database**

- **DBMS developers** build the DBMS software itself, e.g. the teams behind Firebird or PostgreSQL.
- Some accounts additionally name a **data administrator**, who is responsible for the business and legal requirements for the data, such as data protection.

## At a glance

- Files per application: redundancy, inconsistency, lost updates, programs that depend on the file layout. DBS: integrated data set, central integrity checking, multi-user operation, fine-grained privileges, backup, data independence.
- Uncontrolled redundancy leads to inconsistency; controlled redundancy (index, replica, backup) has a purpose and a defined handling.
- DBS = DBMS + database (application data and data dictionary). The DBMS defines, constructs and manipulates it. A database application uses the DBS but is not part of it.
- Data = represented information, information = interpreted data, knowledge = linked information that helps to solve problems. Pyramid models differ (characters as the base or wisdom as the top).
- Persistent = outlasts the end of the program and a restart; transient = only while the program runs. Persistent does not mean immutable.
- Mini-world (universe of discourse) = purpose-related section of the world together with its rules. Schema = intensional level (structure, DDL, rarely changed), instance = extensional level (data set at a point in time, DML, constantly changed).
- The data dictionary contains the metadata, is maintained by the DBMS and, in relational systems, is itself stored as tables.
- Codd's nine requirements: integration, operations (language), catalog, user views, consistency monitoring (integrity enforcement), access control (data protection), transactions, synchronization (multi-user capability), backup (recovery).
- Twelve rules (numbered 0 to 12): criteria for a DBMS to be relational. Do not confuse them with Codd's OLAP rules.
- Roles are activities: end user; systems analyst/database designer, software architect, application developer; DBA; DBMS developer.
