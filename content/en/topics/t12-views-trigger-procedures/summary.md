---
id: t12
lang: en
title: Views, Triggers, Stored Procedures, Indexes
order: 12
status: draft
reviews: []
sources:
- id: firebird-30-language-reference
  ref: 'Kap. 5.5 INDEX (CREATE [UNIQUE] [ASC|DESC] INDEX, COMPUTED BY, automatischer Index zu PRIMARY KEY, UNIQUE und FOREIGN KEY, UNIQUE erlaubt mehrere NULL, bis 16 Spalten); Kap. 5.6 VIEW (CREATE VIEW mit Spaltenliste, Bedingungen für automatisch änderbare Sichten, nur lesbare Sichten per Trigger änderbar, WITH CHECK OPTION mit NULL-Weitergabe statt Defaults); Kap. 5.7 TRIGGER (Legacy- und SQL:2003-Form, ACTIVE/INACTIVE, BEFORE/AFTER, Ereignisse mit OR, POSITION, INSERTING/UPDATING/DELETING); Kap. 5.8 PROCEDURE; Kap. 5.9 FUNCTION; Kap. 7.6 Trigger (7.6.2 OLD und NEW: Verfügbarkeit je Ereignis, NEW nur in BEFORE schreibbar); Kap. 6.7 EXECUTE PROCEDURE (bei selektierbarer Prozedur nur erste Zeile); Kap. 7.1 PSQL-Elemente (Doppelpunkt vor Variablen in DML, SET TERM in isql); Kap. 7.2 Stored Procedures (Vorteile, ausführbar vs. selektierbar, SUSPEND)'
- id: postgresql-17-docs-sql
  ref: Kap. 11 Indexes (11.1 Nutzen, Pflegeaufwand, Planer entscheidet, ANALYZE; 11.2 B-Tree als Standard, LIKE mit festem Präfix; 11.3 mehrspaltige Indexe, führende Spalten); 5.5 Constraints (PRIMARY KEY und UNIQUE erzeugen B-Tree-Index, FOREIGN KEY nicht); Kap. 37.1 Overview of Trigger Behavior (BEFORE/AFTER/INSTEAD OF, Zeilen- und Anweisungstrigger, NEW/OLD, Rückgabewert von BEFORE-Triggern)
- id: postgresql-17-docs-sql-commands
  ref: 'CREATE VIEW (nicht materialisiert, Updatable Views, WITH LOCAL/CASCADED CHECK OPTION mit CASCADED als Standard, INSTEAD-OF-Trigger); CREATE TRIGGER (Synopsis mit REFERENCING, FOR EACH ROW/STATEMENT mit STATEMENT als Standard, WHEN; Abschnitt Compatibility: Norm mit REFERENCING OLD ROW/NEW ROW, mehrere Ereignisse per OR als Erweiterung); CREATE PROCEDURE (CALL); CREATE INDEX; Kap. 11.2 Index Types (Hash); Kap. 11.8 Partial Indexes (partieller UNIQUE-Index)'
- id: sqlite-documentation
  ref: 'CREATE VIEW (Sichten nur lesbar, INSTEAD OF als Ausweg): https://www.sqlite.org/lang_createview.html ; CREATE TRIGGER (nur FOR EACH ROW, NEW/OLD je Ereignis): https://www.sqlite.org/lang_createtrigger.html ; CREATE INDEX (UNIQUE, mehrspaltig, NULL in UNIQUE-Indexen, partieller Index mit WHERE): https://www.sqlite.org/lang_createindex.html'
- id: wp-sicht-datenbank
  ref: Abschnitte Funktion (Vereinfachung, Zugriffsschutz), Arten (Selektions-, Projektions-, Verbund-, Aggregationssicht), Updates (Probleme je Sichttyp, WITH CHECK OPTION, Updates per Trigger), Materialized View
- id: wp-datenbanktrigger
  ref: Abschnitt Eigenschaften (Auslösung bei INSERT/UPDATE/DELETE, vor oder nach der Änderung, INSTEAD OF, Zeilen- vs. Anweisungstrigger, Integritätsprüfung, Kettenreaktionen, prozedurale Sprachen)
- id: wp-gespeicherte-prozedur
  ref: 'Definition, Implementierung (Vorteile: weniger Netzlast, Leistung, Clients ohne direkte Schreibrechte), herstellerspezifische Sprachen (PL/SQL, PL/pgSQL, Transact-SQL)'
- id: wp-datenbankindex
  ref: Definition, logarithmische Suche im B+-Baum statt sequenzieller Suche, automatischer Index auf Primärschlüssel, zusammengesetzte Indexe, CREATE INDEX nicht im SQL-Standard
- id: wp-datenunabhaengigkeit
  ref: logische und physische Datenunabhängigkeit; Schemaänderung per Sichtdefinition vor dem Anwendungsprogramm verbergen
- id: wp-ansi-sparc-architektur
  ref: Drei-Ebenen-Architektur (externe, konzeptionelle, interne Ebene), Datenunabhängigkeit
- id: wpen-transition-constraint
  ref: 'Kurzartikel: Übergangsbedingung prüft den Übergang vom vorherigen Zustand (Beispiel Familienstand); ergänzt Kriterien an einzelne Zustände (dynamisch gegenüber statisch, ohne diese Begriffe)'
- id: hsqldb-guide-schemas
  ref: 'Abschnitt „Assertions“ (ASSERTION als eigenständiges Schemaobjekt, nicht an eine Tabelle gebunden, in HyperSQL nicht unterstützt) und CREATE ASSERTION (Syntax mit CHECK): https://hsqldb.org/doc/guide/databaseobjects-chapt.html#dbc_assertions'
translation: pending
---

# Views, Triggers, Stored Procedures, Indexes

The English translation of this topic is in progress. Until it is finished, please use the German version of the topic.
