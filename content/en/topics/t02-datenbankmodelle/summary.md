---
id: t02
lang: en
title: Database Models & Architecture
order: 2
status: draft
reviews: []
sources:
  - id: wp-datenbankmodell
    ref: 'Section "Definition" (three components according to Codd: generic data structure, generic operators, integrity constraints that restrict permissible contents beyond the structure; concrete relations form the schema) and "Beispiele" (list of database models incl. graph)'
  - id: wp-datenmodellierung
    ref: 'Introduction (formal representation of the relevant objects of a section of the real world; "data model" as the result of modeling) and section "Verfahren" (conceptual schema as a semantic model, logical and physical schema, based on ANSI-SPARC)'
  - id: inf-schule-datenbanksysteme
    ref: 'Entwurf von Datenbanken › Die Miniwelt, section 3.3.2 "Ein Ausschnitt der Schulwelt" (mini-world as the modeled section of the real world relevant to the application; from it, a simplified conceptual model): https://inf-schule.de/datenbanksysteme/ermodelle/miniwelt'
  - id: wp-datenbank
    ref: 'Sections "Geschichte" (files as forerunners, a separate software layer from the 1960s, IMS with DL/I hierarchical, CODASYL network model, Codd and System R, Ingres, Oracle, replacement in the 1980s, NoSQL from about 2001), "Beispiele" (relational products) and "Datenbankmodell" (hierarchical, network, relational, object-oriented, document-oriented, hybrid forms)'
  - id: wp-hierarchisches-datenbankmodell
    ref: 'Sections "Bedeutung" (IMS/DB from IBM, legacy systems at banks and insurance companies, XML, LDAP) and "Aufbau" (tree, root, leaves, parent-child relationship, only 1:1 and 1:n, n:m via redundancy or virtual parent-child relationships)'
  - id: wp-relationale-datenbank
    ref: 'Sections "Grundlegende Konzepte", "Abgrenzung" (Ältere Ansätze: structure fixed at design time; Objektorientierte und Objektrelationale Datenbanken; SQL-99) and "Kritik am relationalen Datenbankmodell" (segmentation, artificial keys, set-oriented vs. record-oriented, behavior cannot be represented)'
  - id: wpen-relational-model
    ref: 'Sections "History" (Codd 1969/1970, general model of data), "Relational operations" (declarative querying; recursive queries need an additional fixpoint operator), "SQL and the relational model" (duplicates, NULL), "Alternatives" (hierarchical and network models still in high-volume data centers; object-oriented databases)'
  - id: wp-edgar-f-codd
    ref: 'Section "Leben" (IBM, 1970 paper, Turing Award 1981). Note: the twelve rules mentioned there concern OLAP and are not used here'
  - id: oer-informatik-datenbanken
    ref: 'Page DBMS (https://oer-informatik.de/dbms): relational DBMSs and common market products (including Oracle, MySQL, MariaDB, SQL Server, PostgreSQL, Db2, SQLite); distinction from key-value, document and graph databases'
  - id: wp-objektdatenbank
    ref: 'Requirements for an ODBMS (complex objects, object identity, encapsulation, class hierarchies, late binding), ODMG with OQL/ODL, advantages and disadvantages, history (emergence in the late 1980s, minor market role, systems such as db4o)'
  - id: wp-objektrelationale-datenbank
    ref: 'Introduction (bridge between relational and object databases), "Weitere Details" (emergence through language extensions of relational systems with object-oriented methods and data types; application example: geographic information systems)'
  - id: postgresql-17-docs-sql
    ref: '5.11 Inheritance (INHERITS, ONLY; UNIQUE, PRIMARY KEY and FOREIGN KEY are not inherited; distinction from SQL:1999 type inheritance): https://www.postgresql.org/docs/17/ddl-inherit.html; 7.8 WITH Queries (recursive queries with WITH RECURSIVE): https://www.postgresql.org/docs/17/queries-with.html'
  - id: wp-ansi-sparc-architektur
    ref: 'Introduction and description of the levels (ANSI/SPARC 1975, alternative names three-level/three-schema architecture, external/conceptual/internal or physical level, normalization of the relational schema at the conceptual level, physical and logical data independence incl. change of storage medium or database product)'
  - id: wpen-three-schema-approach
    ref: 'Sections "Overview" (external, conceptual, internal schema; conceptual schema as single integrated, application-neutral definition of the concepts as users think of them, later called conceptual model with entities and their relationships; mappings to databases and programming languages) and "History" (1975, ANSI/X3/SPARC)'
  - id: wp-schema-informatik
    ref: 'Section "Schemata in Datenbanken" (external, conceptual, internal schema; data dictionary)'
  - id: wp-datenunabhaengigkeit
    ref: 'Data independence via a stable interface; physical data independence (index as an example; network and hierarchical databases bound to access paths), logical data independence (only for simple schema changes, views as the means)'
  - id: wpen-codds-12-rules
    ref: 'Rules 8 (physical data independence) and 9 (logical data independence, information-preserving changes)'
  - id: firebird-30-language-reference
    ref: 'Ch. 5 Data Definition (DDL) Statements: CREATE VIEW, CREATE TABLE, CREATE INDEX as typical statements for each level'
  - id: watt-database-design-2e
    ref: 'Checked via the identical CC BY edition on LibreTexts (https://eng.libretexts.org/Bookshelves/Computer_Science/Databases_and_Data_Structures/Database_Design_2e_(Watt)): Ch. 1 Before the Advent of Database Systems (file-based systems, redundancy, integrity rules in programs); Ch. 3 Characteristics and Benefits (data independence, multiple views); Ch. 4 Types of Data Models (hierarchical as a tree, network with record types and set types, relational); Ch. 5 Data Modelling (data model as concepts for data, relationships, semantics and constraints together with basic operations; levels of abstraction external, conceptual as the overall view, usually shown as an ERD, internal, physical; logical and physical data independence); Ch. 6 Classification of DBMS (relational: Oracle, SQL Server, DB2, MySQL; object-oriented: O2, ObjectStore, Jasmine, less widespread than expected; hierarchical/network still on mainframes)'
  - id: wp-objektrelationale-abbildung
    ref: 'Section "Prinzip" (objects of an object-oriented application are stored in a relational database): alternative to object-relational DBMS features'
  - id: wp-modell
    ref: 'Section "Wissenschaftliche Hauptmerkmale" (mapping, reduction and pragmatic feature according to Stachowiak)'
  - id: wpen-object-relational-database
    ref: 'Sections "Overview" (object–relational mapping as an alternative) and "History" (relational products with object-relational extensions, including Db2, Oracle, PostgreSQL)'
  - id: wpen-network-model
    ref: 'CODASYL network model; section "Database systems" (including IDMS)'
  - id: wp-netzwerkdatenbankmodell
    ref: 'CODASYL network model (record types, set types); representatives include UDS'
---
# Database Models & Architecture

## Learning objectives

After this topic you can …

- explain the term *database model* with its three components, distinguish it from the *schema* of an application and illustrate the general concept of a model with an example of your own,
- place the hierarchical, network, relational, object-oriented and object-relational models in time, sketch their structure, name typical representatives and give advantages and disadvantages of each,
- explain why the relational model prevailed,
- explain the three levels of the ANSI/SPARC architecture and their tasks using an example, and assign parts of a database to the correct level,
- distinguish logical and physical data independence, assign concrete changes to one of the two and name the limits of logical data independence.

## The concept of a model

A **model** is a simplified representation of an original for a particular purpose. In this way a database represents a section of the real world, the *mini-world* (see t01), and takes over only what is relevant to the application.

**Going further:** General model theory (after Herbert Stachowiak) names three features, illustrated here with a climbing gym: the **mapping feature** (the record "member 4711, Lina Berger" stands for a real person), the **reduction feature** (only properties relevant to the purpose, such as the rate and the shoe size for rental shoes, no eye color) and the **pragmatic feature** (made for a purpose, users and a time: admission and billing, not route setting). So there is no single *correct* model, only one that suits the purpose.

You need to keep two levels apart:

1. **Database model** or **data model** in the general sense: the general means of describing the data of any application. According to Codd it consists of three parts:
   - **generic data structures** – **static**: how data is structured (relational: relations made of tuples),
   - **generic operators** – **dynamic**: how data is queried, inserted, changed and derived (relational: relational algebra, t08),
   - **integrity constraints** for permissible database states and state transitions, partly **inherent in the model** (hierarchical: every record has exactly one parent record; relational: every tuple of a relation has the same attributes), partly defined **explicitly** in the schema (primary and foreign keys, "rate price ≥ 0", t05; as a transition constraint, for example "the annual fee does not decrease on renewal").
2. **Schema** of an application: the concrete result described with these means, for example the tables of the climbing gym. Schema vs. instance: see t01.

As an analogy: the database model is the construction method (timber frame, reinforced concrete), the schema is the blueprint of one particular house. **Terminology variant:** In the design literature the result of modeling is also called a "data model", for example "the ER model of the climbing gym" (t03, t04). Pay attention to the context: is it about *the way* data is structured, or about the structure of *one* application?

## Hierarchical model and network model

Before database systems, every application managed its own files, in the simplest case **flat files**: one record per line, without relationships between files, often copied for each program. In the 1960s data management became a separate software layer; the first large systems followed two models.

**Hierarchical model.** The oldest database model stores data as a **tree**: one record type is the **root**, every other one has **exactly one** parent record type (parent-child relationship); record types without children are called leaves. Best-known representative: **IMS** from IBM with the language DL/I (1960s).

Sports club example: club → department → team → player. "Who plays in Handball Damen 1?" is answered by descending the tree. If Jana plays in two teams, her record must be stored **twice**, because it has only one parent record; a new phone number must be changed in both copies (update anomaly, t07).

![Hierarchical model: tree with a player stored twice](diagrams/hierarchie-sportverein.dot)

- Only 1:1 and 1:n relationships can be represented directly; m:n only via copies or **virtual parent-child relationships** (references into another tree).
- **Advantages:** suits naturally hierarchical data; access along the intended paths is simple and fast. Some legacy systems at banks and insurance companies still run on it; the idea lives on in XML and LDAP.
- **Disadvantages:** m:n only with redundancy, work always within one tree, structure fixed at design time, programs bound to the access paths.

**Network model.** In parallel, the **CODASYL** committee defined a network-like model at the end of the 1960s; systems based on it (e.g. **IDMS** and **UDS** from Siemens) were, like IMS, widespread above all in the 1970s. It generalizes the tree to a **graph**: a record may be linked to **several** higher-level records. Jana is stored once and connected to both teams.

![Network model: player stored once, linked to two teams](diagrams/netzwerk-sportverein.dot)

- **Advantages:** more flexible than the tree, m:n relationships without copies.
- **Disadvantages:** complex structure and programs. As with the hierarchical model, access is **navigational**: the program follows the stored references record by record and must know the access paths; if they change, the program must be changed too.

## Relational model (overview)

**Edgar F. Codd** (IBM) presented it in 1970 ("A Relational Model of Data for Large Shared Data Banks"; Turing Award 1981). It led to the prototype **System R**, and in parallel Ingres at Berkeley; Oracle and later IBM made SQL commercially successful. In the 1980s relational systems displaced the older ones in most organizations.

**Basic idea:** All data is held as **values in relations** (tables made of tuples). Relationships are not created via pointers but via **equal values**, for example a foreign key (terms: t05; foreign keys: t04, t05). The sports club in relational form (primary keys underlined, foreign keys with an arrow to the target table, as in t05):
- spieler(<u>spieler_nr</u>, name, telefon)
- mannschaft(<u>mannschaft_nr</u>, bezeichnung, abteilung)
- einsatz(<u>spieler_nr → spieler, mannschaft_nr → mannschaft</u>)

Jana appears exactly once in spieler; "Who plays in Damen 1?" and "Where does Jana play?" are equally simple. Queries are **declarative**: you describe **what** you want; **how** the data is found is decided by the DBMS, which internally translates SQL into operators of relational algebra (t08). Current representatives: see the table below, plus MariaDB among others; Firebird, used in this course, is relational as well.

- **Advantages:** uniform, simple structure; mathematical foundation; declarative queries; data independence; normalization against redundancy (t07); SQL as a widespread standard.
- **Criticism:** *Behavior* – no methods stored with the data. *Access* – set-oriented SQL fits poorly with record-oriented programming languages; recursive queries cannot be expressed in classical relational algebra (SQL later gained `WITH RECURSIVE` for this). *Structure* – one real-world object is spread across many tables and has to be reassembled by join, often with surrogate keys that exist only for administration.
- **Note:** SQL deviates from the model in details, for example through duplicate rows and NULL (t05, t10).

## Object-oriented and object-relational models

**Object-oriented databases** (object databases, ODBMS) emerged at the end of the 1980s; in the 1990s they were discussed more widely and standardized. They store objects the way an object-oriented programming language knows them. Basic principles: **complex**, also nested **objects**; **object identity** (a system-wide unique **OID** that remains even when attribute values change, unlike a primary key, t04); **encapsulation** of data and methods; **messages** (method calls between objects); **classes, inheritance and specialization** with late binding (the method is chosen only at run time).

For queries, the ODMG standardized the language **OQL**; one representative is **db4o** (since discontinued). Example: `Torte` (cake) specializes `Backware` (baked good), contains `Zutat` (ingredient) objects and, in `preisBerechnen()`, sends the message `kostenJeGramm()` to each ingredient; the object is stored and loaded as a whole.

- **Advantages:** no *impedance mismatch* (gap between object-oriented programming and relational storage); complex objects readable without joins; no surrogate keys.
- **Disadvantages:** bound to the class model of one programming language, hard to access from other languages and for ad hoc analyses; non-uniform interfaces, costly to switch systems; small market, hence little tool support (ODBC/JDBC, analysis); performance suffers for some queries and when locking many objects.

**Object-relational databases** (ORDBMS) build a bridge: the basis remains a **relational** system with tables and SQL, extended by user-defined structured data types, methods and inheritance, above all in table definitions. They emerged in the 1990s through language extensions of relational systems; **SQL:1999** contains corresponding language features. Table inheritance in PostgreSQL is **PostgreSQL-specific** (not the type inheritance of SQL:1999) and does not appear in the course's Firebird model solutions:

    CREATE TABLE backware (name VARCHAR(40), preis NUMERIC(6,2));
    CREATE TABLE torte (stockwerke INTEGER) INHERITS (backware);

A query on `backware` also returns the cakes; `FROM ONLY backware` restricts it to the parent table.

- **Advantages:** proven relational basis, SQL and tools remain; more complex structures possible.
- **Disadvantages:** vendor-specific hybrid; inheritance with gaps – in PostgreSQL, primary key, `UNIQUE` and foreign key constraints are not passed on to child tables.
- **Adoption:** Pure object databases have remained niche systems; object-relational features are built into relational systems as extensions and are available wherever these run. **Differing assessments:** How much they are actually used is judged differently. Many applications continue to store data in classical tables and map their objects onto them in the program (object-relational mapping). Remember: *available* does not mean *used*.

**Outlook:** Beyond these five models there is **semi-structured** data such as XML (tree-like, similar to the hierarchical model) and the non-relational systems that became more important from about 2001 under the name **NoSQL**: **key-value stores** (key → arbitrary value), **document databases** (e.g. JSON documents), **graph databases** (nodes and edges) and **column-oriented** systems. The last term has two meanings: *column stores* store table values column by column instead of row by row, *wide-column* systems group data per row key into flexible column families.

| Model | emerged | main period of use | representatives | structure | relationships | access | typical drawback |
|---|---|---|---|---|---|---|---|
| hierarchical | 1960s | 1970s | IMS | tree | 1:1, 1:n; m:n only with copies | navigational | redundancy, rigid structure |
| network | late 1960s (CODASYL) | 1970s | IDMS, UDS | graph | several parent records possible | navigational | complex, bound to access paths |
| relational | 1970 (Codd) | from the 1980s | Firebird, MySQL, SQL Server, SQLite; Oracle, Db2, PostgreSQL | relations | via equal values | declarative (SQL) | objects split up, joins needed |
| object-oriented | late 1980s | 1990s (niches) | db4o, ObjectStore, O2 | objects with OID | references, inheritance | methods, OQL | not widespread, non-uniform |
| object-relational | 1990s (SQL:1999) | as an extension of relational systems | Oracle, Db2, PostgreSQL | tables + user-defined types | values, partly inheritance | SQL | vendor-specific |

Oracle, Db2 and PostgreSQL deliberately appear in two rows: a relational core that, through its extensions, is object-relational at the same time.

**Note on dates:** Some accounts give the *emergence*, others the *main period of use* (e.g. object databases: late 1980s or 1990s) – it is best to give both.

## ANSI/SPARC three-level architecture

In 1975 the **ANSI/X3/SPARC** committee proposed separating the description of a database into three levels (also **three-level model**, *three-level architecture*, *three-schema architecture*, *three-schema approach*). Goal: users and applications should be affected as little as possible by changes to the database structure.

- **External level** (also *user level* or *view level*): shows each user group and application exactly its own section in a suitable form and hides the rest; a typical example is a view (`CREATE VIEW`, t12). There are **many** external schemas.
- **Conceptual level** (sometimes *logical level*): the **one** integrated, application-neutral overall description – which data exists, how it is related, which integrity constraints apply; complete and free of redundancy. Relational: the normalized tables (`CREATE TABLE` with keys and foreign keys).
- **Internal level** (also *physical level*): **how and where** data is stored so that access is fast – files and pages, record format, file organization (unsorted heap, B-tree, hash), indexes (`CREATE INDEX`), storage order. Deliberate redundancy is allowed (an index copies column values).

The DBMS translates via **mappings** external ↔ conceptual and conceptual ↔ internal: a query on a view goes **downwards** into table accesses and then file and index accesses, and the result goes **upwards** back into the form of the view. The schemas are held in the data dictionary (t01).

Climbing gym example (details in the diagram):
- **external:** views for the front desk (name, rate, "pass valid until", amount outstanding), the route-setting team (routes with average rating) and the members' app (own visits only).
- **conceptual:** mitglied(<u>mitglied_nr</u>, vorname, nachname, geburtsdatum, tarif, abo_ende), besuch(<u>mitglied_nr → mitglied, datum, uhrzeit</u>), route(<u>route_nr</u>, wand, grad, farbe, schraubdatum), bewertung(<u>mitglied_nr → mitglied, route_nr → route</u>, sterne).
- **internal:** one database file on an SSD, indexes on besuch(datum) and mitglied(nachname), page size, buffer management.

The average rating is not stored but calculated from bewertung for every query on the route-setting view (upward mapping).

![ANSI/SPARC architecture using the example of a climbing gym](diagrams/ansi-sparc-kletterhalle.dot)

**Two readings of the conceptual level.** What belongs there is defined more or less broadly:

1. **Narrow reading (architecture):** the shared logical overall schema of the *running* database that the DBMS manages, so in the relational case the tables with their integrity constraints. The ER diagram belongs to design, not to the architecture.
2. **Broad reading (many textbooks and courses):** The three levels are linked to database design; the conceptual level then holds the **semantic schema or ER schema** and the **database schema** (tables) derived from it.

Both describe the *what* there (which data exists, how it is related), independent of storage and of individual applications; the broad reading additionally stresses the origin in conceptual design (t03, t04). **Study tip:** Use the reading of your own course and name it in your answer.

**Notation variant: four stages instead of three.** Some textbooks distinguish four models: *external* (views), *conceptual* (overall view, usually as an ER diagram), *internal* (the model from the point of view of the chosen DBMS, e.g. tables) and *physical* (file organization, access methods, storage). There the table schema is called "internal"; only the fourth stage corresponds to the internal level of the three-level model. Anyone who uses this variant should state it explicitly.

**Terminology traps:** In German, "konzeptionell" and "konzeptuell" are synonyms (both "conceptual"). The design phase model (t03) calls the ER model *conceptual* and the table schema *logical* – say which system of terms you mean. In the three-level model, tables are at the conceptual level in both readings, never at the internal level.

**Distinction: the system view.** ANSI/SPARC looks at the architecture from the point of view of the applications (which descriptions exist, who sees which?). From the system's point of view, a DBMS is described as a **layer model** of its internal structure, commonly as the **five-layer model** (after Theo Härder), roughly from top to bottom: translation and optimization of set-oriented queries, record-by-record access via access paths, mapping of records to pages, buffer management in main memory and finally the files on secondary storage. It is not covered in depth here; what matters is not to mix up the perspectives.

## Logical and physical data independence

**Data independence** means: applications work with the data without knowing how it is stored. A change at one level does not reach the levels above it – only the mapping is adjusted. Codd included both kinds in his rules for relational systems (rules 8 and 9, see t01).

**Physical data independence:** The **internal level** can be changed without changing the conceptual schema and the applications – for example an index on besuch(datum) for the slow daily statistics, a new storage system or storing besuch separately by year. The front-desk application sends the same declarative queries; the DBMS uses the new index on its own. **Source variant:** One source also counts a change of database product as part of this. In practice this only works to the extent that both systems understand the same schema and the same SQL dialect – Firebird and PostgreSQL differ, for example, in `FIRST`/`LIMIT` (t10).

**Logical data independence:** The **conceptual schema** can be changed without changing the external schemas and the applications. Examples:
- mitglied gets the new column schuhgroesse – the front-desk view names its columns explicitly and stays the same.
- The address data moves out of mitglied into a table of its own; the base table is renamed, and a view with the old name `mitglied` puts both back together by join. Reading applications notice nothing; writing applications need an updatable view (in Firebird, for join views, via triggers, t12).
- A table is renamed – a view with the old name absorbs this (Firebird 3 cannot rename: create a new table, copy the data across, drop the old one, create the view).

**Limits:** Logical data independence only works for **information-preserving** changes; without the date-of-birth column, no view can supply the age for the youth-rate check. It also needs a stable interface: anyone accessing the base table directly with `SELECT *` suddenly receives the new column as well. Relational systems therefore largely achieve physical data independence, but logical data independence only to a limited extent. Hierarchical and network databases offer hardly any physical data independence: their programs navigate the access paths themselves and break when the storage structure changes – a main reason for the success of the relational model.

**Assigning a change:** index, storage medium, file organization → internal (`CREATE INDEX`) → **physical**. Table, column, data type, key, relationship → conceptual (`CREATE TABLE`/`ALTER TABLE`) → **logical**. Only a view or a form → external (`CREATE VIEW`); then no data independence is needed.

## At a glance

- Model = purpose-bound, simplified representation. Database model = structures + operators + integrity constraints; the concrete result for an application is its schema.
- Hierarchical (1960s, IMS): tree, exactly one parent record. Network (roughly at the same time, CODASYL): graph, several parent records. Both navigational.
- Relational (Codd 1970, widespread from the 1980s): values in relations, relationships via equal values, declarative queries.
- Object-oriented (late 1980s/1990s): OID, encapsulation, inheritance – niche. Object-relational (1990s, SQL:1999): relational plus user-defined types, methods, inheritance; widely available, usage assessed differently.
- ANSI/SPARC (1975): many external schemas, one conceptual, one internal schema, connected via mappings. Keep the readings, the four-stage variant and the system view in mind.
- Physical data independence: internal change, schema and applications stay the same. Logical: conceptual change, views and applications stay the same – only if information-preserving and with a stable interface.
