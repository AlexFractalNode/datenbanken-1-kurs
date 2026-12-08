---
id: t11
lang: en
title: SQL DML
order: 11
status: draft
reviews: []
sources:
- id: firebird-30-language-reference
  ref: 'Kap. 3 Datentypen (Dialekt 3: keine implizite Umwandlung in Ausdrücken außer Verkettung, CAST nötig); Kap. 6.2 INSERT (VALUES liefert genau eine Zeile, INSERT … SELECT null bis viele Zeilen, Zuweisungskompatibilität der Werte zu den Spalten, DEFAULT VALUES); 6.2.4, 6.3.5, 6.5.5 RETURNING (höchstens eine Zeile; in DSQL bei null betroffenen Zeilen eine Zeile mit NULL-Werten, in PSQL mit INTO keine Rückgabe; OLD/NEW bei UPDATE); 6.3 UPDATE (ohne WHERE alle Zeilen, Alias); 6.3.2 SET-Klausel (rechte Seiten mit den alten Werten, geändert in 2.5; jede Spalte nur einmal); 6.4 UPDATE OR INSERT (MATCHING); 6.5 DELETE (ohne WHERE alle Zeilen); 6.6 MERGE (WHEN MATCHED UPDATE/DELETE, WHEN NOT MATCHED INSERT); 5.4.1 CREATE TABLE (FK-Aktionen NO ACTION, CASCADE, SET DEFAULT, SET NULL für ON DELETE und ON UPDATE); 5.14 SEQUENCE (NEXT VALUE FOR, GEN_ID); Transaktionssteuerung (COMMIT, ROLLBACK, SAVEPOINT)'
- id: firebird-25-release-notes
  ref: 'OldSetClauseSemantics (UPDATE … SET: ab Firebird 2.5 sehen die rechten Seiten nur die Ausgangswerte der Zeile, nicht bereits zugewiesene neue Werte): https://firebirdsql.org/file/documentation/release_notes/html/en/2_5/rnfb25-fbconf-oldset.html'
- id: postgresql-17-docs-sql
  ref: 'Kap. 6 Data Manipulation: 6.1 Inserting Data, 6.2 Updating Data, 6.3 Deleting Data, 6.4 Returning Data from Modified Rows: https://www.postgresql.org/docs/17/dml.html ; 5.5.5 Foreign Keys (NO ACTION, RESTRICT, CASCADE, SET NULL, SET DEFAULT; SET DEFAULT braucht eine passende Elternzeile); 10.4 Value Storage (Umwandlung in den Spaltentyp beim Speichern)'
- id: postgresql-17-docs-sql-commands
  ref: 'INSERT (mehrere Zeilen in VALUES, DEFAULT in der Werteliste, DEFAULT VALUES, fehlende Spalten erhalten Default oder NULL, RETURNING je Zeile, ON CONFLICT DO NOTHING/DO UPDATE mit EXCLUDED): https://www.postgresql.org/docs/17/sql-insert.html ; UPDATE (FROM, Unterabfrage im SET); DELETE (USING); TRUNCATE (CONTINUE/RESTART IDENTITY, keine ON-DELETE-Trigger, Abweisung bei Fremdschlüsseln anderer Tabellen, CASCADE, transaktional): https://www.postgresql.org/docs/17/sql-truncate.html ; CREATE TABLE (DEFERRABLE INITIALLY DEFERRED); CREATE SEQUENCE (nextval); SAVEPOINT, ROLLBACK TO SAVEPOINT; MERGE'
- id: sqlite-documentation
  ref: 'Foreign Key Support (Einfügen einer Kindzeile ohne Elternzeile scheitert; Wirkung von CASCADE, SET NULL, SET DEFAULT und NO ACTION beim Löschen und Ändern der Elternzeile; aufgeschobene Fremdschlüssel mit DEFERRABLE INITIALLY DEFERRED): https://www.sqlite.org/foreignkeys.html'
- id: wikibooks-einfuehrung-in-sql
  ref: 'Kapitel „DML (2) – Daten speichern“ (INSERT einzeln und mit SELECT, UPDATE und DELETE ohne WHERE wirken auf alle Zeilen, TRUNCATE technisch nahe der DDL, aus Anwendersicht DML): https://de.wikibooks.org/wiki/Einf%C3%BChrung_in_SQL:_DML_(2)_-_Daten_speichern ; „Fremdschlüssel-Beziehungen“ (Einfüge- und Löschreihenfolge); „TCL – Ablaufsteuerung“'
- id: oer-informatik-datenbanken
  ref: 'SQL INSERT/UPDATE/DELETE (https://oer-informatik.de/sql-dml-insert ; https://oer-informatik.de/sql-dml-update ; https://oer-informatik.de/sql-dml-delete): UPDATE ohne WHERE, Vorab-Prüfung per SELECT, Unterabfragen als neuer Wert (auch korreliert), Bedingungen über andere Tabellen, NULL setzen und finden; SQL DDL (https://oer-informatik.de/sql-ddl-basics): Vergleich DELETE/TRUNCATE/DROP (TRUNCATE setzt AUTO_INCREMENT zurück, scheitert bei verweisenden Fremdschlüsseln; in MariaDB/MySQL implizites COMMIT, nicht zurückrollbar)'
- id: wp-data-manipulation-language
  ref: INSERT, UPDATE, DELETE; Abgrenzung zur DQL; TRUNCATE (Zähler wird zurückgesetzt)
- id: wp-referentielle-integritaet
  ref: Fremdschlüsselbedingung beim Einfügen und Ändern; Lösch- und Änderungsweitergabe, Abweisung, mehrstufige Weitergabe, Zurücksetzen bei Verletzung
- id: wp-transaktion-informatik
  ref: Transaktion als Einheit, ACID, COMMIT und ROLLBACK
translation: pending
---

# SQL DML

The English translation of this topic is in progress. Until it is finished, please use the German version of the topic.
