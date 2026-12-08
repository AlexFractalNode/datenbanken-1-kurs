---
id: t02
lang: en
title: Database Models & Architecture
order: 2
status: draft
reviews: []
sources:
- id: wp-datenbankmodell
  ref: 'Abschnitt „Definition“ (drei Bestandteile nach Codd: generische Datenstruktur, generische Operatoren, Integritätsbedingungen, die zulässige Inhalte über die Struktur hinaus einschränken; konkrete Relationen bilden das Schema) und „Beispiele“ (Liste der Datenbankmodelle inkl. Graph)'
- id: wp-datenmodellierung
  ref: Einleitung (formale Abbildung der relevanten Objekte eines Ausschnitts der realen Welt; „Datenmodell“ als Ergebnis der Modellierung) und Abschnitt „Verfahren“ (konzeptuelles Schema als semantisches Modell, logisches und physisches Schema, angelehnt an ANSI-SPARC)
- id: inf-schule-datenbanksysteme
  ref: 'Entwurf von Datenbanken › Die Miniwelt, Abschnitt 3.3.2 „Ein Ausschnitt der Schulwelt“ (Miniwelt als modellierter, für die Anwendung relevanter Ausschnitt der realen Welt; daraus ein vereinfachtes konzeptionelles Modell): https://inf-schule.de/datenbanksysteme/ermodelle/miniwelt'
- id: wp-datenbank
  ref: Abschnitte „Geschichte“ (Dateien als Vorläufer, eigene Softwareschicht ab den 1960ern, IMS mit DL/I hierarchisch, CODASYL-Netzwerkmodell, Codd und System R, Ingres, Oracle, Ablösung in den 1980ern, NoSQL ab etwa 2001), „Beispiele“ (relationale Produkte) und „Datenbankmodell“ (hierarchisch, Netzwerk, relational, objektorientiert, dokumentenorientiert, Mischformen)
- id: wp-hierarchisches-datenbankmodell
  ref: Abschnitte „Bedeutung“ (IMS/DB von IBM, Altsysteme bei Banken und Versicherungen, XML, LDAP) und „Aufbau“ (Baum, Wurzel, Blätter, Eltern-Kind-Beziehung, nur 1:1 und 1:n, n:m über Redundanz oder virtuelle Eltern-Kind-Beziehungen)
- id: wp-relationale-datenbank
  ref: 'Abschnitte „Grundlegende Konzepte“, „Abgrenzung“ (Ältere Ansätze: Struktur beim Entwurf festgelegt; Objektorientierte und Objektrelationale Datenbanken; SQL-99) und „Kritik am relationalen Datenbankmodell“ (Segmentierung, künstliche Schlüssel, mengen- vs. satzorientiert, Verhalten nicht abbildbar)'
- id: wpen-relational-model
  ref: Sections „History“ (Codd 1969/1970, general model of data), „Relational operations“ (declarative querying; recursive queries need an additional fixpoint operator), „SQL and the relational model“ (duplicates, NULL), „Alternatives“ (hierarchical and network models still in high-volume data centers; object-oriented databases)
- id: wp-edgar-f-codd
  ref: 'Abschnitt „Leben“ (IBM, Aufsatz von 1970, Turing Award 1981). Hinweis: Die dort genannten zwölf Regeln betreffen OLAP und werden hier nicht verwendet'
- id: oer-informatik-datenbanken
  ref: 'Seite DBMS (https://oer-informatik.de/dbms): relationale DBMS und marktübliche Produkte (u. a. Oracle, MySQL, MariaDB, SQL Server, PostgreSQL, Db2, SQLite); Abgrenzung zu Key-Value-, Dokument- und Graphdatenbanken'
- id: wp-objektdatenbank
  ref: Anforderungen an ein ODBMS (komplexe Objekte, Objektidentität, Kapselung, Klassenhierarchien, späte Bindung), ODMG mit OQL/ODL, Vor- und Nachteile, Geschichte (Entstehung Ende der 1980er, untergeordnete Marktrolle, Systeme wie db4o)
- id: wp-objektrelationale-datenbank
  ref: Einleitung (Brücke zwischen relationalen und Objektdatenbanken), „Weitere Details“ (Entstehung durch Spracherweiterung relationaler Systeme um objektorientierte Methoden und Datentypen; Anwendungsbeispiel Geoinformationssysteme)
- id: postgresql-17-docs-sql
  ref: '5.11 Inheritance (INHERITS, ONLY; UNIQUE, PRIMARY KEY und FOREIGN KEY werden nicht vererbt; Abgrenzung zur SQL:1999-Typvererbung): https://www.postgresql.org/docs/17/ddl-inherit.html; 7.8 WITH Queries (rekursive Anfragen mit WITH RECURSIVE): https://www.postgresql.org/docs/17/queries-with.html'
- id: wp-ansi-sparc-architektur
  ref: Einleitung und Ebenenbeschreibung (ANSI/SPARC 1975, Alternativnamen Drei-Ebenen-/Drei-Schema-Architektur, externe/konzeptionelle/interne bzw. physische Ebene, Normalisierung des relationalen Schemas auf der konzeptionellen Ebene, physische und logische Datenunabhängigkeit inkl. Wechsel von Speichermedium oder Datenbankprodukt)
- id: wpen-three-schema-approach
  ref: Sections „Overview“ (external, conceptual, internal schema; conceptual schema as single integrated, application-neutral definition of the concepts as users think of them, later called conceptual model with entities and their relationships; mappings to databases and programming languages) and „History“ (1975, ANSI/X3/SPARC)
- id: wp-schema-informatik
  ref: Abschnitt „Schemata in Datenbanken“ (externes, konzeptionelles, internes Schema; Data-Dictionary)
- id: wp-datenunabhaengigkeit
  ref: Datenunabhängigkeit über eine stabile Schnittstelle; physische Datenunabhängigkeit (Index als Beispiel; Netzwerk- und hierarchische Datenbanken an Zugriffspfade gebunden), logische Datenunabhängigkeit (nur bei einfachen Schemaänderungen, Sicht als Mittel)
- id: wpen-codds-12-rules
  ref: Rules 8 (physical data independence) and 9 (logical data independence, information-preserving changes)
- id: firebird-30-language-reference
  ref: 'Kap. 5 Data Definition (DDL) Statements: CREATE VIEW, CREATE TABLE, CREATE INDEX als typische Anweisungen je Ebene'
- id: watt-database-design-2e
  ref: 'Geprüft über die inhaltsgleiche CC-BY-Ausgabe auf LibreTexts (https://eng.libretexts.org/Bookshelves/Computer_Science/Databases_and_Data_Structures/Database_Design_2e_(Watt)): Kap. 1 Before the Advent of Database Systems (dateibasierte Systeme, Redundanz, Integritätsregeln in Programmen); Kap. 3 Characteristics and Benefits (Datenunabhängigkeit, mehrere Sichten); Kap. 4 Types of Data Models (hierarchisch als Baum, Netzwerk mit Satztypen und Set-Typen, relational); Kap. 5 Data Modelling (Datenmodell als Konzepte für Daten, Beziehungen, Semantik und Bedingungen samt Grundoperationen; Abstraktionsebenen extern, konzeptionell als Gesamtsicht, meist als ERD dargestellt, intern, physisch; logische und physische Datenunabhängigkeit); Kap. 6 Classification of DBMS (relational: Oracle, SQL Server, DB2, MySQL; objektorientiert: O2, ObjectStore, Jasmine, weniger verbreitet als erwartet; hierarchisch/Netzwerk noch auf Großrechnern)'
- id: wp-objektrelationale-abbildung
  ref: 'Prinzip (Objekte einer objektorientierten Anwendung werden in einer relationalen Datenbank abgelegt): Alternative zu objektrelationalen DBMS-Merkmalen'
- id: wp-modell
  ref: Abschnitt „Wissenschaftliche Hauptmerkmale“ (Abbildungs-, Verkürzungs- und Pragmatismusmerkmal nach Stachowiak)
- id: wpen-object-relational-database
  ref: Sections „Overview“ (object–relational mapping als Alternative) und „History“ (relationale Produkte mit objektrelationalen Erweiterungen, u. a. Db2, Oracle, PostgreSQL)
- id: wpen-network-model
  ref: CODASYL-Netzwerkmodell; Abschnitt „Database systems“ (u. a. IDMS)
- id: wp-netzwerkdatenbankmodell
  ref: CODASYL-Netzwerkmodell (Satztypen, Set-Typen); Vertreter u. a. UDS
translation: pending
---

# Database Models & Architecture

The English translation of this topic is in progress. Until it is finished, please use the German version of the topic.
