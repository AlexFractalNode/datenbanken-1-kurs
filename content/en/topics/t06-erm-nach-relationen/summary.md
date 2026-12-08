---
id: t06
lang: en
title: ERM to Relations
order: 6
status: draft
reviews: []
sources:
- id: oer-informatik-relationenmodell
  ref: 'Abschnitte „Vom konzeptuellen ins logische Modell“, „Transformationsschritte“ (Primärschlüssel wählen; Kardinalitäten in Fremdschlüsselbeziehungen transformieren: 1:N, M:N, 1:1), „Transformation von schwachen Entitätstypen mit identifizierender Assoziation“, „Optionalitäten transformieren“, „Mehrere Beziehungen zwischen denselben Relationen“, „Beziehungen mit drei Beteiligten“ (Primärschlüssel je nach Anforderung, wiederholte Kombination mit Datum im Schlüssel), „Referentielle Integrität“ (ON DELETE/ON UPDATE CASCADE), „Was das Relationenmodell nicht ausdrücken kann“; im Abschnitt 1:1 Zusammenlegen als erste und einfachste Möglichkeit; im Abschnitt M:N Auflösung in zwei 1:N-Beziehungen'
- id: wp-entity-relationship-modell
  ref: Abschnitte „Überführung in ein relationales Modell“ (starke/schwache Entitätstypen, 1:1 mit Fremdschlüssel auf einer der beiden Seiten, 1:N, N:M, mehrwertige Attribute, n-äre Beziehungen mit n−1 Fremdschlüsseln im Schlüssel) und „Spezialisierung und Generalisierung mittels is-a-Beziehung“ (Subtypen als eigene oder gemeinsame Tabellen)
- id: inf-schule-datenbanksysteme
  ref: Entwurf von Datenbanken – Unterseite „Relationales Datenmodell“ (https://inf-schule.de/datenbanksysteme/ermodelle/datenmodell)
- id: wikibooks-en-relational-database-design
  ref: Kapitel „Relationships“, Abschnitt „Entity-Relationship diagrams“ (1:n über Fremdschlüssel auf der n-Seite, m:n als eigene Tabelle)
- id: wpen-entity-relationship-model
  ref: Sections „Introduction“ (relationship implemented as foreign key), „Components – Role naming“
- id: wp-schluessel-datenbank
  ref: Abschnitte „Primärschlüssel und Alternativschlüssel“ (zusammengesetzter Primärschlüssel), „Fremdschlüssel“, „Fremdschlüssel und Beziehungstypen“ (Verknüpfungsrelation bei m:n)
- id: wp-referentielle-integritaet
  ref: Abschnitte zu Löschweitergabe/Änderungsweitergabe, Master- und Detailtabelle sowie zu rekursiven Beziehungen (Master- und Detailtabelle identisch)
- id: wikibooks-einfuehrung-in-sql
  ref: 'Kapitel „Fremdschlüssel-Beziehungen“ (Einfüge- und Löschreihenfolge, Ringbeziehungen): https://de.wikibooks.org/wiki/Einführung_in_SQL:_Fremdschlüssel-Beziehungen'
- id: firebird-30-language-reference
  ref: 'Kap. 2.3 Identifiers (max. 31 Bytes); Kap. 5.4.1 CREATE TABLE (Spalten- und Tabellen-Constraints, FOREIGN KEY mit ON DELETE/ON UPDATE: NO ACTION, CASCADE, SET DEFAULT, SET NULL; UNIQUE und NULL); Kap. 5.4.2 ALTER TABLE (ADD/DROP CONSTRAINT); Kap. 3 BOOLEAN'
- id: postgresql-17-docs-sql
  ref: '5.5 Constraints (CHECK, NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY): https://www.postgresql.org/docs/17/ddl-constraints.html'
- id: postgresql-17-docs-sql-commands
  ref: 'CREATE TABLE (DEFERRABLE, RESTRICT), DROP TABLE (CASCADE/RESTRICT, Abschnitt Compatibility: SQL-Standard): https://www.postgresql.org/docs/17/sql-createtable.html ; https://www.postgresql.org/docs/17/sql-droptable.html'
- id: wp-relationale-datenbank
  ref: Abschnitte „Beziehungen zwischen Tabellen“, „Datenbankschema und Modellierung“, „Gegenüberstellung von Grundbegriffen“
- id: wp-objektrelationale-abbildung
  ref: Abschnitt „Abbildung von Vererbungshierarchien“ (Tabelle pro Vererbungshierarchie/Single Table mit Diskriminator, Tabelle pro Unterklasse/Joined bzw. Class Table, Tabelle pro konkrete Klasse/Concrete Table; je Nachteile wie fehlendes NOT NULL bzw. keine gemeinsame Abfrage über Klassen)
- id: wpen-single-table-inheritance
  ref: 'Artikel insgesamt: eine Tabelle für die ganze Hierarchie, Typ-Spalte als Diskriminator, NULL in nicht zutreffenden Spalten; Bezeichnungen Table-Per-Class-Hierarchy und Table-Per-Hierarchy (TPH)'
translation: pending
---

# ERM to Relations

The English translation of this topic is in progress. Until it is finished, please use the German version of the topic.
