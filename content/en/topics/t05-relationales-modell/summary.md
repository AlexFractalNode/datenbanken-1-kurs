---
id: t05
lang: en
title: Relational Model & Integrity
order: 5
status: draft
reviews: []
sources:
- id: wpen-relational-model
  ref: Abschnitte zu Relation, Tupel, Attribut, Domäne (heading/body, degree, cardinality), Eigenschaften (keine Duplikate, keine Ordnung, atomare Werte), „Keys“ (candidate, primary, alternate, foreign key auf candidate key) und „Integrity constraints“ (beliebige Bedingungen, Key- und Foreign-Key-Constraints als häufigste Fälle)
- id: wp-relation-datenbank
  ref: Abschnitte „Relationen als Tabellen“ und „Definition“ (Teilmenge des kartesischen Produkts der Wertebereiche, Grad/Stelligkeit, Kardinalität, keine Duplikate, Abweichung von SQL)
- id: wp-relationale-datenbank
  ref: Abschnitte „Grundlegende Konzepte“, „Datenbankschema und Modellierung“ und „Gegenüberstellung von Grundbegriffen“ (Relation/Tabelle, Tupel/Zeile, Attribut/Spalte)
- id: wikibooks-en-relational-database-design
  ref: Kapitel „Basic Concepts“ (relation, tuple, attribute, domain, arity, cardinality; https://en.wikibooks.org/wiki/Relational_Database_Design/Basic_Concepts) und „Constraints“ (Primary keys, Foreign keys, Other Constraints; https://en.wikibooks.org/wiki/Relational_Database_Design/Constraints)
- id: watt-database-design-2e
  ref: Kap. 7 The Relational Data Model (domain, degree, Eigenschaften einer Tabelle); Kap. 9 Integrity Rules and Constraints (Domain Integrity, Entity Integrity, Referential Integrity, Foreign Key Rules, Enterprise Constraints, Business Rules)
- id: wp-schluessel-datenbank
  ref: Abschnitte „Formale Definition“ (Definiertheit), „Primärschlüssel und Alternativschlüssel“, „Fremdschlüssel“ (kompatible Wertebereiche, Verweis auf Schlüsselkandidat bzw. Alternativschlüssel, zusammengesetzt, Selbstreferenz)
- id: wp-referentielle-integritaet
  ref: Abschnitte „Definitionen“, „Erweiterungen / Besonderheiten“ (Lösch- und Änderungsweitergabe, Selbstreferenz mit NULL, Wertebereichsintegrität als abgegrenzte Integritätsart), „Technische Umsetzung“ (kompatible Datentypen, mehrspaltige Schlüssel)
- id: oer-informatik-relationenmodell
  ref: 'Abschnitte „Grundbegriffe: Tabellen, Datensätze und Schlüssel“ (PK eindeutig und nie NULL), „Referentielle Integrität“ mit Löschregeln (RESTRICT/NO ACTION, CASCADE, SET NULL), Fremdschlüssel: NULL bei Optionalität und gleicher Datentyp, „Was das Relationenmodell nicht ausdrücken kann“ (Trigger, Anwendung)'
- id: postgresql-17-docs-sql
  ref: '5.5 Constraints (CHECK bei TRUE oder NULL erfüllt, CHECK nicht über andere Zeilen/Tabellen, PRIMARY KEY = UNIQUE + NOT NULL, UNIQUE mit mehreren NULL, FK auf PK/UNIQUE, FK-Spalten NULL-fähig, MATCH FULL, gleiche Anzahl und Typen, referenzielle Aktionen): https://www.postgresql.org/docs/17/ddl-constraints.html ; Kap. 37 Triggers; ergänzend aus derselben Dokumentation (außerhalb Teil II) Appendix D.2 Unsupported Features (CREATE ASSERTION nicht unterstützt): https://www.postgresql.org/docs/17/unsupported-features-sql-standard.html'
- id: postgresql-17-docs-sql-commands
  ref: 'CREATE DOMAIN (VALUE im CHECK, TRUE oder UNKNOWN erfüllt, eine Regel für viele Spalten): https://www.postgresql.org/docs/17/sql-createdomain.html ; CREATE TABLE (CHECK ohne Unterabfragen): https://www.postgresql.org/docs/17/sql-createtable.html'
- id: firebird-30-language-reference
  ref: 'Kap. 5.3.1 CREATE DOMAIN (CHECK mit VALUE, nur FALSE wird abgewiesen; Beispiel mit Unterabfrage im Domänen-CHECK); Kap. 5.4.1 CREATE TABLE, Constraints (PRIMARY KEY mit NOT-NULL-Spalten, UNIQUE mit NULL, FOREIGN KEY auf PK oder UNIQUE, ohne Spaltenangabe PK, ON DELETE/ON UPDATE: NO ACTION (Standard), CASCADE, SET DEFAULT, SET NULL; Spalten- und Tabellen-Constraints; CHECK geprüft bei INSERT/UPDATE der Zeile); Kap. 5.7.1 CREATE TRIGGER (BEFORE/AFTER, INSERT/UPDATE/DELETE); Kap. 5.15 CREATE EXCEPTION'
- id: wp-integritaetsbedingung
  ref: Abschnitt „Definition“ (Annahmen über Daten wie Datentyp, Wertebereich, Abhängigkeiten; konsistenter Zustand erfüllt alle Bedingungen; Prüfung durch das System statt nur durch Programmierer; Reaktion durch Unterbinden der Änderung oder Folgeänderungen, Verweis auf Trigger) und „Beispiele“ › Datenbanken (Schlüssel, Fremdschlüssel)
- id: sqlite-documentation
  ref: 'Foreign Key Support (Abschn. 1 NULL im Kindschlüssel, 2 Aktivierung per PRAGMA foreign_keys, 3 Elternschlüssel PK oder UNIQUE, 4.1 zusammengesetzte Fremdschlüssel, 4.3 ON DELETE/ON UPDATE): https://www.sqlite.org/foreignkeys.html'
- id: wp-datenbanktrigger
  ref: Abschnitt „Eigenschaften“ (Auslösung bei INSERT/UPDATE/DELETE, BEFORE/AFTER, Einsatz für Integritätsprüfungen)
- id: wpen-transition-constraint
  ref: 'Kurzartikel: Übergangsbedingung verhindert einen Zustand, der wegen des vorherigen unmöglich ist; ergänzt Kriterien an einzelne Zustände (dynamisch gegenüber statisch, ohne diese Begriffe)'
- id: hsqldb-guide-schemas
  ref: 'Abschnitt „Assertions“ (ASSERTION als eigenständiges Schemaobjekt mit Suchbedingung, in HyperSQL nicht unterstützt) und CREATE ASSERTION (Syntax mit CHECK): https://hsqldb.org/doc/guide/databaseobjects-chapt.html#dbc_assertions'
translation: pending
---

# Relational Model & Integrity

The English translation of this topic is in progress. Until it is finished, please use the German version of the topic.
