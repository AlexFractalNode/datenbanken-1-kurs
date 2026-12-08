---
id: t09
lang: en
title: SQL Basics & DDL
order: 9
status: draft
reviews: []
sources:
- id: firebird-30-language-reference
  ref: Kap. 2 SQL Language Structure (Bezeichner ohne Anführungszeichen in Großbuchstaben, Kommentare); Syntax-Notation der Referenz mit [ ] und { | }; Kap. 3 Character Data Types (Kollationen, z. B. UNICODE_CI); Kap. 3 Data Types and Subtypes (SMALLINT/INTEGER/BIGINT, NUMERIC/DECIMAL bis 18 Stellen mit Speicherung als Ganzzahltyp, FLOAT/DOUBLE PRECISION, CHAR/VARCHAR/NCHAR mit Byte-Obergrenze 32 767 bzw. 32 765, DATE/TIME/TIMESTAMP mit 1/10 000 s, BOOLEAN seit 3.0, BLOB-Subtypen TEXT/BINARY, Zeichensatz OCTETS); Kap. 5.3 CREATE/ALTER DOMAIN (DEFAULT, NOT NULL nicht überschreibbar, ein CHECK mit VALUE ohne Namen; Empfehlung NULL-fähige Domäne); Kap. 5 CREATE DATABASE (CREATE SCHEMA als Synonym); Kap. 5.4.1 CREATE TABLE (Spalten- und Tabellen-Constraints, Constraint-Namen bis 31 Zeichen, zugehörige Indexe mit datenbankweit eindeutigem Namen, UNIQUE mit NULL bei mehrspaltigen Schlüsseln, DEFAULT nur Literal/NULL/Kontextvariable, Identity ohne DEFAULT/COMPUTED und ohne Umwandlung, START WITH
    als Wert vor der ersten Nummer, FK-Aktionen NO ACTION/CASCADE/SET DEFAULT/SET NULL mit Default zum Zeitpunkt der FK-Definition, CHECK mit Unterabfragen); Kap. 5.4.2 ALTER TABLE (ADD ohne COLUMN, DROP, DROP CONSTRAINT, ALTER COLUMN TO/TYPE/POSITION/SET DEFAULT/DROP DEFAULT/SET bzw. DROP NOT NULL/RESTART; Umbenennen nicht bei Spalten in Constraints, Triggern, Prozeduren, Sichten; NOT NULL ohne DEFAULT scheitert bei gefüllter Tabelle; Identity nicht zu gefüllter Tabelle; neuer CHECK prüft Altdaten nicht; keine Typänderung bei PK/UNIQUE/FK-Spalten und bei möglichem Datenverlust; RESTART mit um eins höherem Folgewert); Kap. 5.4.3 DROP TABLE (scheitert bei Abhängigkeiten, keine Zusätze); Kap. 5.14 SEQUENCE (CREATE SEQUENCE/GENERATOR, Startwert 0, INCREMENT, GEN_ID, Bug bei START WITH)
- id: postgresql-17-docs-sql
  ref: '4.1 Lexical Structure (Groß-/Kleinschreibung, Kommentare, Semikolon); 5.2 Default Values; 5.5 Constraints (CHECK mit NULL und ohne Unterabfragen, NOT NULL, UNIQUE mit NULLS DISTINCT auch bei mehreren Spalten, PRIMARY KEY erzwingt NOT NULL, FOREIGN KEY mit NO ACTION/RESTRICT/CASCADE/SET NULL/SET DEFAULT, Unterschied NO ACTION/RESTRICT): https://www.postgresql.org/docs/17/ddl-constraints.html ; 5.7 Modifying Tables; Kap. 8 Data Types (numeric: Präzision bis 1000, langsamer als Ganzzahl und Gleitkomma, Überlauf bei zu vielen Stellen; real/double precision als ungefähre Typen; bytea; Bitketten; Zeit mit Mikrosekunden; Zeichensatz der Datenbank gilt für alle Texttypen; FLOAT ohne Angabe = double precision)'
- id: postgresql-17-docs-sql-commands
  ref: 'CREATE TABLE (GENERATED ALWAYS/BY DEFAULT AS IDENTITY, DEFAULT-Ausdrücke), CREATE DOMAIN (mehrere, benennbare Domänen-Constraints; Empfehlung NULL-fähige Domäne), CREATE SEQUENCE (nextval, keine Rückgabe bei Rollback), ALTER TABLE (ADD [COLUMN] mit Default für vorhandene Zeilen, RENAME COLUMN, RENAME TO, ALTER COLUMN TYPE, SET/DROP NOT NULL, ADD/DROP IDENTITY, RESTART, ALTER CONSTRAINT nur für Fremdschlüssel, NOT VALID, RENAME nicht mit anderen Teilbefehlen kombinierbar), CREATE INDEX (Indexname im Schema eindeutig), CREATE DATABASE, CREATE SCHEMA, DROP TABLE (RESTRICT/CASCADE), TRUNCATE; Synopsis-Notation [ ], { | }, … (erklärt im Preface, Abschnitt 3 Conventions: https://www.postgresql.org/docs/17/notation.html)'
- id: wp-sql
  ref: 'Geschichte und Normversionen (SQL-86 bis SQL:2016), Sprachbestandteile (DQL als Teilmenge der DML, DCL als Rechteverwaltung, TCL), Datentypen (FLOAT, REAL, CLOB, BLOB): https://de.wikipedia.org/wiki/SQL'
- id: wp-data-control-language
  ref: 'DCL = Vergabe und Entzug von Berechtigungen, deutsch Datenkontroll- bzw. Datenüberwachungssprache: https://de.wikipedia.org/wiki/Data_Control_Language'
- id: wikibooks-einfuehrung-in-sql
  ref: 'Kapitel „SQL-Befehle“ (DML (1) Daten abfragen, DML (2) Daten speichern, DDL, TCL, DCL); „DDL – Einzelheiten“ (Spaltendefinition, DEFAULT, automatische Zähler mit SEQUENCE in Firebird, ALTER TABLE ohne COLUMN in Firebird, Constraints); „Fremdschlüssel-Beziehungen“ (Optionen NO ACTION, RESTRICT, CASCADE, SET NULL, SET DEFAULT; Einfüge- und Löschreihenfolge): https://de.wikibooks.org/wiki/Einführung_in_SQL:_Fremdschlüssel-Beziehungen'
- id: oer-informatik-datenbanken
  ref: 'SQL DDL (https://oer-informatik.de/sql-ddl-basics): Einteilung DDL/DML/DQL/DCL (DQL oft zur DML gezählt), CREATE TABLE mit benannten Constraints, „Die Reihenfolge zählt“ (Anlegen und Löschen), Autowert-Syntax je DBMS'
- id: sqlite-documentation
  ref: 'Foreign Key Support, Abschnitt 4.3 (NO ACTION als Standard, RESTRICT sofort geprüft, SET NULL, SET DEFAULT, CASCADE): https://www.sqlite.org/foreignkeys.html ; CREATE TABLE (INTEGER PRIMARY KEY, AUTOINCREMENT)'
translation: pending
---

# SQL Basics & DDL

The English translation of this topic is in progress. Until it is finished, please use the German version of the topic.
