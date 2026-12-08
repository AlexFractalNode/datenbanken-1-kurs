---
id: t08
lang: en
title: Relational Algebra
order: 8
status: draft
reviews: []
sources:
- id: wp-relationale-algebra
  ref: Abschnitte „Allgemein“ (prozedurale Sprache vs. deskriptive Kalküle, Codds Zielsetzung), „Operationen“ (Mengenoperationen mit Typkompatibilität, Kartesisches Produkt als eigener Abschnitt, Projektion, Selektion, Join mit Equi-, Natural, Semi, Outer und Anti Join inkl. SQL-Entsprechung „not exists“ (Beleg 1 für die Herleitung Semi-Join ↔ EXISTS im Abschnitt „Übersetzung nach SQL“), Funktionsschreibweisen JOIN/NATURALJOIN/LEFTOUTERJOIN, Umbenennung mit ρ[neu←alt] und linear R[alt→neu], Division), „Minimalität und Vollständigkeit“, „Erweiterungen – Nullwerte, Multimengensemantik“
- id: wpen-relational-algebra
  ref: Sections „Set operators“ (union, difference and Cartesian product taken from set theory; union compatibility = same set of attributes; disjoint headers for the product), „Projection“, „Selection“, „Rename“, „Outer joins“, „Use of algebraic properties for query optimization“ (disjunction as union of selections, selection and intersection, projection and union/difference)
- id: wpen-relational-model
  ref: 'Abschnitt zu Anfragen: relationale Algebra und relationaler Kalkül als zwei Wege, Anfragen zu formulieren; deklarativer Grundgedanke des Modells'
- id: wikibooks-relationenalgebra-und-sql
  ref: Unterseiten „Einleitung“ (Abgeschlossenheit, Sicherheit gegenüber Kalkülen), „Selektion (Restriktion)“, „Projektion“, „Umbenennung“, „Kartesisches Produkt“, „Join“ (Equi-, Natural-, Semi-, Outer-Join), „Mengenoperationen“ (jeweils Definition, Beispiel, SQL)
- id: wp-relation-datenbank
  ref: Abschnitte „Relationen als Tabellen“ und „Definition“ (Relation als Menge, Grad, Kardinalität)
- id: wp-join-sql
  ref: Abschnitte „Kartesisches Produkt (CROSS JOIN)“, „Innerer Verbund“, „NATURAL JOIN“, „JOIN ... USING ...“, „JOIN ... ON ...“, „Äußerer Verbund (OUTER JOIN)“
- id: wpen-join-sql
  ref: Sections „Cross join“, „Inner join“ (Equi-join, Natural join), „Outer join“ (Beispiel, in dem Left, Right und Full verschiedene Zeilen liefern; Primär-/Fremdschlüssel im Beispielschema)
- id: wikibooks-en-relational-database-design
  ref: Chapter „Retrieving data“, section „Relational Algebra“ (u. a. Division)
- id: firebird-30-language-reference
  ref: 'Kap. 6.1 SELECT: 6.1.4 Joins (NATURAL, USING, OUTER, CROSS), 6.1.8 UNION; DISTINCT in der Spaltenliste; Kap. 4 Prädikate EXISTS und IN'
- id: postgresql-17-docs-sql
  ref: 'Kap. 7 Queries: 7.2.1.1 Joined Tables, 7.4 Combining Queries (UNION, INTERSECT, EXCEPT; union compatible = gleiche Spaltenzahl, verträgliche Typen); 9.24 Subquery Expressions (EXISTS wahr, sobald die Unterabfrage mindestens eine Zeile liefert, Beleg 2 für die Herleitung Semi-Join ↔ EXISTS; IN; NOT IN bei NULL)'
- id: wpen-join-relational-algebra
  ref: 'Sections „Semijoin“ (R ⋉ S: Tupel von R mit Partner, nur Attribute von R; Symbol ⋊ für die rechte Richtung), „Antijoin“ (R ▷ S = R − (R ⋉ S), Schreibweise als ⋉ mit Querstrich), „θ-join and equijoin“, „Natural join“'
translation: pending
---

# Relational Algebra

The English translation of this topic is in progress. Until it is finished, please use the German version of the topic.
