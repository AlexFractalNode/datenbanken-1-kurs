---
id: t14
lang: en
title: NoSQL Outlook
order: 14
status: draft
reviews: []
sources:
  - id: wp-nosql
    ref: "Introduction (non-relational approach, no fixed table schemas, avoiding joins, horizontal scaling), “Geschichte” (Strozzi 1998, Oskarsson 2009 “Not only SQL”, doing without ACID, market still dominated by relational systems, as of 2025) and “Architektur” (weak consistency guarantees such as eventual consistency, transactions only on single records, replication across many servers) (German page)"
  - id: wpen-nosql
    ref: "Lead (key-value, wide column, graph, document; no fixed schema; horizontal scaling; eventual consistency and stale reads; some systems with ACID; polyglot persistence), “Barriers to adoption” (no ad hoc joins, no standard interface, existing investments), “Types and examples” (key-value as an associative array; documents with a key and content-based querying, collections vs. tables) and “Handling relational data” (multiple queries, denormalized copies, embedding)"
  - id: wp-schluessel-werte-datenbank
    ref: "Introduction (key uniquely identifies the value; usually only PUT, GET, DELETE; values of different structure) and “Eigenschaften und Anwendungsbereiche” (horizontal scaling through sharding, caching of session data) (German page)"
  - id: wp-dokumentenorientierte-datenbank
    ref: "Introduction (document as the basic unit with a unique identifier, schema-free, distinction from key-value: document content can be evaluated; JSON, YAML, XML; redundancy due to the lack of normalization, consistency in the application; JSON support in PostgreSQL and MySQL) (German page)"
  - id: wp-spaltenorientierte-datenbank
    ref: "Introduction and “Beschreibung” (column-wise instead of row-wise physical storage) as well as “Vor- und Nachteile” (aggregates over few columns efficient, whole rows and OLTP cheaper row-wise) and “Kompression” (German page)"
  - id: wpen-wide-column-store
    ref: "Lead (tables, rows and columns whose names and format may vary from row to row; can be read as a two-dimensional key-value store), “Definition” (value via row key and column key; columns grouped into column families; “column store” formerly for relational systems storing data column-wise, later for Bigtable-like systems) and “Versus relational databases” (denormalized, columns can be added dynamically)"
  - id: wp-graphdatenbank
    ref: "Introduction (nodes and edges), “Eigenschaften” (relationships stored instead of computed by joins, traversal, shortest paths), “Graph-Modelle” (directed edges, labeled property graph, RDF triples, SPARQL), “Abgrenzung › Relationale Datenbanken” (person table and relationship table, recursive common table expressions) and “Abfragesprachen” (no standard; Cypher, Gremlin, SPARQL) (German page)"
  - id: wp-acid
    ref: "“Eigenschaften” (atomicity, consistency, isolation, durability) and “Probleme und Einschränkungen” (ACID plus high availability in distributed databases, CAP theorem, BASE in the NoSQL context) (German page)"
  - id: wp-cap-theorem
    ref: "Introduction and “Eigenschaften” (consistency of all replicas, availability, partition tolerance; triangle depiction imprecise, choice between C and A in case of a partition; distinction from the C in ACID; BASE), “Geschichte” (Brewer 2000, proof by Gilbert/Lynch 2002) and “Beispiele” (DNS as AP, relational DBMSs or RDBMS clusters aim mainly for consistency, ATM as CP) (German page)"
  - id: wp-konsistenz-datenspeicherung
    ref: "“Verteilte Systeme” (consistency as all replicas being equal, strict consistency, weak consistency, eventual consistency) and “Konsistenz in klassischen relationalen Datenbanken” (consistency as satisfying all integrity constraints) (German page)"
  - id: wpen-eventual-consistency
    ref: "Lead (without new updates, all accesses eventually return the last written value; BASE as the counterpart to ACID: basically available, soft state, eventually consistent) and “Conflict resolution” (reconciling concurrent changes, e.g. “last writer wins”)"
  - id: wpen-semi-structured-data
    ref: "Lead (data model is interpreted when reading, no predefined database schema) and “Pros and cons of semi-structured data formats” (schema-on-read: storing without a prior schema change, flexible; drawbacks: no guarantee of structure, data quality)"
  - id: wp-datenbank
    ref: "Section “Datenbankmodell” (besides relational, among others document-oriented and hybrid forms) and “Geschichte” (NoSQL from about 2001) (German page)"
---

# NoSQL Outlook

## Learning objectives

After this bonus topic you can …

- explain why non-relational systems emerged alongside relational databases and what the name “NoSQL” means,
- describe the four big families key-value store, document database, wide-column store and graph database, each with its data structure and a suitable use case,
- tell apart the two meanings of “column-oriented”,
- contrast schema-on-write and schema-on-read and say who ensures valid data when there is no fixed schema,
- compare ACID and BASE and restate the CAP theorem in your own words,
- justify for a given requirement whether a relational system or a NoSQL family fits better.

This topic is a **bonus**: it goes beyond the required material and draws on terms from t02 (database models), t05 (integrity), t07 (normalization) and t11 (transactions).

## What it is about

The running example is the **bike rental “Flussrad”**, a bike-sharing system with an app in a mid-sized city. It has very different kinds of data:

- customer accounts, rates and invoices, where every cent has to be right,
- login sessions of the app, which live only briefly and are read very often,
- stations with changing features (charging point, roof, cargo bike spaces, …),
- sensor data: every bike reports its position and battery level every few seconds,
- “who rides with whom?” groups and recommendations such as “people who ride this route often also ride …”.

So far everything is stored in a relational database. For the accounts that works well. With the other data the team runs into limits: very many small writes, structures that change all the time, and queries across many levels of relationships. The NoSQL families emerged for exactly such cases.

## Why NoSQL at all?

**NoSQL** is an umbrella term for databases that **do not follow the relational model**. Three features are typical: they require **no fixed table schema**, they **avoid joins**, and they are built to scale **horizontally**, i.e. by adding more machines instead of using a bigger machine. For this, the data is usually distributed across many servers and stored several times (replicated), so that the system survives the failure of individual servers.

About the name:

- In 1998, Carlo Strozzi called a small database “NoSQL” because it had **no SQL interface**. It was itself relational, though.
- In 2009, Johan Oskarsson took up the term again for a meetup about **distributed, non-relational data stores**. Since then it has mostly been read as **“Not only SQL”**: these systems complement relational databases instead of replacing them.

The idea is not entirely new. Non-relational systems existed even before the relational model (hierarchical and network, see t02), and document databases existed before the buzzword. Important for putting this in perspective: relational systems still clearly dominate the market today.

**Remember:** “NoSQL” describes what a system is **not**. It is neither a uniform model nor a common language. Each family has its own structure and its own query interface.

## The four families at a glance

| Family | Basic structure | Accessed mainly via | Flussrad example |
|---|---|---|---|
| Key-value | key → value (value opaque to the DB) | the key | session `sess:8f3a` → session data |
| Document | key → structured document (e.g. JSON) | key and content of the documents | station as a JSON document with its own features |
| Wide column | row key → column families, different columns per row | row key | readings per bike and day |
| Graph | nodes and edges, both with properties | traversal along the edges | riders, routes, “rides with” |

### Key-value stores

A **key-value store** stores pairs of a unique **key** and a **value**. It works like a large associative array (map, dictionary). Usually there are only three basic commands:

- `PUT(schluessel, wert)` stores or overwrites,
- `GET(schluessel)` reads,
- `DELETE(schluessel)` deletes.

The database does not care what the value contains: it can be a text, a number or a whole block of data, and two values may be structured completely differently. Because the pairs are usually independent of one another, they are easy to distribute across many servers (**sharding**): each server gets a part of the keys.

At Flussrad this fits the **login sessions**: with every click the app asks “Does session `sess:8f3a` belong to a logged-in account?”. That is exactly one access via the key. A typical use is therefore a **cache** that takes load off a relational database.

Limit: a pure key-value store cannot answer questions like “Which sessions belong to account 4711?” in a targeted way, because it only knows the keys, not the content of the values.

### Document databases

A **document database** stores **documents**, each with a unique identifier. Today these are mostly semi-structured data in formats such as **JSON**, YAML or XML. Unlike a key-value store, the database can **look inside the documents**: you can search by fields, filter and change individual fields.

A Flussrad station as a document (own, shortened example):

```json
{
  "_id": "station-17",
  "name": "Hafenbrücke",
  "plaetze": 12,
  "lage": { "breite": 51.43, "laenge": 6.76 },
  "ausstattung": ["ladesaeule", "ueberdacht"],
  "lastenrad": { "plaetze": 2, "max_kg": 80 }
}
```

Another station may have no field `lastenrad`, but `oeffnungszeiten` instead. Both may be stored in the same **collection**. A collection resembles a table and a document a row, but in a table every row has the same columns, whereas in a collection every document may have different fields.

Relationships are often handled by **embedding** instead of foreign keys: the comments on a station are stored directly in the station document, so that a single read delivers everything. The price: if the same information is stored in several places (e.g. the display name of an account in every comment), **redundancy** arises, exactly what normalization (t07) aims to avoid. If the name changes, the **application** has to update all copies. Such copies therefore pay off mainly when data is read much more often than it is written.

Relational systems such as PostgreSQL and MySQL can also store and evaluate semi-structured data such as JSON in tables. So the boundary between the two worlds is not rigid.

### Column-oriented: two different things

“Column-oriented” is used for two ideas that should not be confused (already mentioned in t02):

1. **Column-oriented storage (column store):** A completely ordinary table is physically stored **column by column** instead of row by row. Internally, the table `fahrt(nr, rad, minuten)` becomes first the sequence of all `nr` values, then of all `rad` values, then of all `minuten` values. This pays off for analyses over many rows but few columns, such as `SELECT AVG(minuten) FROM fahrt`, because only one column has to be read. Values of the same kind next to each other also compress well. For many small transactions that read and write whole rows (OLTP), row-wise storage is usually cheaper. This is a matter of the **internal level** (t02); the model stays relational.
2. **Wide-column stores (column families):** a NoSQL **data model**. There are rows with a **row key** and columns that are grouped into **column families**. Unlike in a table, every row may have **different columns**, with different names and formats. You can think of it as a two-dimensional key-value store: row key and column name lead to the value.

At Flussrad the second model fits the **sensor data**: row key `rad-0815#2026-12-08`, column family `messung` with one column per reporting time (`08:00:05`, `08:00:10`, …). Each row has as many columns as reports came in on that day. Fetching “all reports of bike 0815 on December 8” is an access via a single row key.

### Graph databases

A **graph database** stores data as **nodes** (things such as persons, stations, routes) and **edges** (relationships between them). Edges can be **directed** and have a type. In the widespread **property graph** (labeled property graph), nodes **and** edges carry properties, e.g. an edge `FAEHRT_MIT {seit: 2025}`. A second approach is **RDF**, which stores statements as subject–predicate–object triples and is queried with SPARQL.

![Property graph: riders, routes and stations of the bike rental](diagrams/graph-flussrad.dot)

The difference from the relational model lies in how relationships are handled:

- **Relationally**, a relationship is a foreign key value in a row or a row of a relationship table. Anyone who wants to follow relationships across several levels (“co-riders of co-riders of Mia”) needs one join per level or a recursive query (`WITH RECURSIVE`, see t02).
- **In the graph**, the relationship itself is stored. The database **traverses**: starting from a start node, it follows the edges and only looks at the neighborhood that the query pattern reaches.

Graph databases therefore suit highly connected data: social networks, recommendations, route networks, network topologies. For Flussrad this means: “Which routes do people ride who ride with Mia?” is a short pattern in the graph. So far there is no standardized query language like SQL for graph databases; widely used are, e.g., Cypher, Gremlin and SPARQL.

## Schema flexibility: schema-on-write and schema-on-read

Relational databases work according to the principle of **schema-on-write**: first you define the schema with DDL (t09), after that the DBMS checks **every write** against data types, `NOT NULL`, keys and foreign keys. What is stored is guaranteed to fit the schema.

Many NoSQL systems are **schema-free** (more precisely: schema-flexible). The database accepts data without a predefined structure. The structure lives in the data itself and is only interpreted **when reading**: **schema-on-read**. The application that reads a station document decides what a missing field `lastenrad` means.

| | Schema-on-write (relational) | Schema-on-read (schema-free) |
|---|---|---|
| Structure defined | before storing, in the DBMS | when reading, in the application |
| New property | `ALTER TABLE` | simply store it along with the rest |
| Invalid data | rejected by the DBMS | ends up in the database if the application does not check |
| Advantage | integrity secured centrally (t05) | quick changes, records with different structures |

**Remember:** Schema-free does not mean “without structure”. There is always a structure; it is just not in the DBMS but spread across the program code. The checks that the DBMS takes care of in t05 move into the application.

## Consistency in distributed systems

### ACID as a reminder

Relational DBMSs secure transactions with the **ACID** properties (t11): **atomicity** (all or nothing), **consistency** (from one valid state to another valid state, all integrity constraints satisfied), **isolation** (concurrent transactions do not affect each other, or only in a controlled way) and **durability** (confirmed changes survive crashes). In a distributed database with many replicas it is difficult to guarantee all of this **and** be highly available at the same time.

### The CAP theorem

The **CAP theorem** (Eric Brewer, conjecture in 2000, proof in 2002 by Seth Gilbert and Nancy Lynch) states: a distributed system cannot guarantee all three of the following properties at the same time.

- **C – Consistency:** All replicas return the same, current state.
- **A – Availability:** Every request is answered within an acceptable time.
- **P – Partition tolerance:** The system keeps working even if the network splits into parts whose nodes can no longer reach each other.

Since this is about distributed systems, you cannot simply do without partition tolerance. The usual reading is therefore: **If a partition occurs, you have to choose between C and A.** Either a part of the system refuses to answer until the replicas have been reconciled again (CP), or it answers with the state it has, even if that may be stale (AP). The often-shown triangle graphic “pick two of three” is therefore imprecise.

Watch out, terminology trap: the **C in CAP** means identical replicas. The **C in ACID** means satisfied integrity constraints within one data set. These are two different notions of consistency.

Flussrad examples: in case of a network failure, the **account balances** should rather be briefly unavailable than be debited incorrectly (CP behavior). The **display of available bikes** at a station may be a few seconds out of date, as long as the app answers (AP behavior).

### BASE and eventual consistency

Instead of ACID, many NoSQL systems rely on the counter-model **BASE**:

- **Basically Available:** The system basically always answers, even during partial failures.
- **Soft State:** The state of the replicas can still change, even without new writes, because changes are still on their way.
- **Eventual Consistency:** If no new changes come in, after some time all replicas have the same state. Until then, a read may return a stale value.

This is a deliberate trade-off: you gain availability and speed and accept short time windows with differing states. Whether that is acceptable depends on the use case. Some NoSQL systems also offer ACID transactions, some only in a limited form, for example on single records. What exactly a system guarantees has to be looked up in its documentation.

## Distinction from the relational model

| Feature | Relational | NoSQL (typical) |
|---|---|---|
| Structure | relations of tuples, one model for everything | its own structure per family |
| Schema | fixed, in the DBMS (schema-on-write) | flexible, often in the application (schema-on-read) |
| Relationships | foreign keys, joins at query time | embedding, copies, multiple queries; stored edges in the graph |
| Redundancy | avoided through normalization | often deliberately accepted (denormalization) |
| Query language | SQL, standardized | its own interface or language per system |
| Transactions | ACID | often BASE; ACID limited or differing per system |
| Scaling | designed primarily for consistency, also in a cluster | designed for horizontal scaling across many machines |
| Strength | integrity, ad hoc queries across arbitrary links | very high load, changing structures, special access patterns |

Quite practical reasons often speak against switching: no ad hoc joins, no uniform query interface, and the existing investments in relational systems and know-how.

## When to use what?

There is no best database, only a suitable one. Helpful questions:

1. **How important is immediate consistency?** Money, inventories, contracts → relational with ACID (or a system that demonstrably guarantees ACID for this case).
2. **Is data read almost only via a key?** Sessions, caches, settings → key-value.
3. **Do the records have changing, nested structures that are mostly read as a whole?** Product catalogs, profiles, station descriptions → document.
4. **Are there huge numbers of similar entries per key, often ordered by time?** Readings, logs → wide column.
5. **Are the interesting questions in the relationships across many levels?** Networks, recommendations, routes → graph.
6. **Are new, unforeseeable analyses across many tables needed all the time?** → relational with SQL.

Large applications often combine several systems, each for the matching part of the data (**polyglot persistence**). Flussrad could keep the accounts relational, put the sessions into a key-value store, write the sensor data into a wide-column store and compute the recommendations from a graph. The price: more systems that have to be operated, backed up and kept in sync with each other.

## At a glance

- NoSQL = non-relational databases, today mostly read as “Not only SQL”. Typical: no fixed schema, avoiding joins, horizontal scaling, replication.
- Key-value: key → opaque value, PUT/GET/DELETE, good for caches and sessions.
- Document: key → JSON-like document, content can be queried, collections with differently structured documents, embedding instead of foreign keys.
- “Column-oriented”: either column-wise **storage** of a table (good for analyses, the model stays relational) or **wide column** with row key and column families, different columns per row.
- Graph: nodes and edges with properties, traversal instead of joins, good for connected data.
- Schema-on-write (DBMS checks when storing) vs. schema-on-read (application interprets when reading). Schema-free moves integrity checks into the application.
- CAP: during a network partition, a distributed system has to choose between consistency of the replicas and availability. C in CAP ≠ C in ACID.
- BASE: Basically Available, Soft State, Eventual Consistency, the counter-model to ACID.
- Choose by access pattern and need for consistency; often several systems side by side (polyglot persistence).
