---
id: t14
lang: en
title: NoSQL Outlook
order: 14
status: draft
reviews: []
sources:
- id: wp-nosql
  ref: Einleitung (nicht-relationaler Ansatz, keine festen Tabellenschemata, Joins vermeiden, horizontale Skalierung), „Geschichte“ (Strozzi 1998, Oskarsson 2009 „Not only SQL“, Verzicht auf ACID, Markt weiter von relationalen Systemen dominiert, Stand 2025) und „Architektur“ (schwache Konsistenzgarantien wie Eventual Consistency, Transaktionen nur auf einzelnen Datensätzen, Replikation auf viele Server)
- id: wpen-nosql
  ref: Lead (Key-Value, Wide Column, Graph, Dokument; kein festes Schema; horizontale Skalierung; Eventual Consistency und veraltete Lesezugriffe; einige Systeme mit ACID; polyglotte Persistenz), „Barriers to adoption“ (keine Ad-hoc-Joins, keine Standardschnittstelle, vorhandene Investitionen), „Types and examples“ (Key-Value als assoziatives Array; Dokumente mit Schlüssel und inhaltsbasierter Abfrage, Collections vs. Tabellen) und „Handling relational data“ (mehrere Abfragen, denormalisierte Kopien, Einbetten)
- id: wp-schluessel-werte-datenbank
  ref: Einleitung (Schlüssel identifiziert Wert eindeutig; meist nur PUT, GET, DELETE; Werte unterschiedlicher Struktur) und „Eigenschaften und Anwendungsbereiche“ (horizontale Skalierung durch Sharding, Caching von Session-Daten)
- id: wp-dokumentenorientierte-datenbank
  ref: 'Einleitung (Dokument als Grundeinheit mit eindeutigem Identifikator, schemafrei, Abgrenzung zu Key-Value: Dokumentinhalt auswertbar; JSON, YAML, XML; Redundanz mangels Normalisierung, Konsistenz in der Anwendung; JSON-Unterstützung in PostgreSQL und MySQL)'
- id: wp-spaltenorientierte-datenbank
  ref: Einleitung und „Beschreibung“ (spaltenweise statt zeilenweise physische Ablage) sowie „Vor- und Nachteile“ (Aggregate über wenige Spalten effizient, ganze Zeilen und OLTP zeilenweise günstiger) und „Kompression“
- id: wpen-wide-column-store
  ref: Lead (Tabellen, Zeilen und Spalten, deren Namen und Format sich von Zeile zu Zeile unterscheiden dürfen; als zweidimensionaler Key-Value-Speicher deutbar), „Definition“ (Wert über Zeilen- und Spaltenschlüssel; Spalten zu Spaltenfamilien gruppiert; „column store“ früher für spaltenweise ablegende relationale Systeme, später für Bigtable-artige Systeme) und „Versus relational databases“ (denormalisiert, Spalten dynamisch hinzufügbar)
- id: wp-graphdatenbank
  ref: Einleitung (Knoten und Kanten), „Eigenschaften“ (Beziehungen gespeichert statt per Join berechnet, Traversieren, kürzeste Pfade), „Graph-Modelle“ (gerichtete Kanten, Labeled-Property-Graph, RDF-Tripel, SPARQL), „Abgrenzung › Relationale Datenbanken“ (Personen- und Beziehungstabelle, rekursive Common Table Expressions) und „Abfragesprachen“ (kein Standard; Cypher, Gremlin, SPARQL)
- id: wp-acid
  ref: „Eigenschaften“ (Atomarität, Konsistenz, Isolation, Dauerhaftigkeit) und „Probleme und Einschränkungen“ (ACID plus hohe Verfügbarkeit in verteilten Datenbanken, CAP-Theorem, BASE im NoSQL-Umfeld)
- id: wp-cap-theorem
  ref: Einleitung und „Eigenschaften“ (Konsistenz aller Replikate, Verfügbarkeit, Partitionstoleranz; Dreiecksdarstellung ungenau, Wahl zwischen C und A im Fall einer Partition; Abgrenzung zum C in ACID; BASE), „Geschichte“ (Brewer 2000, Beweis Gilbert/Lynch 2002) und „Beispiele“ (DNS als AP, relationale DBMS bzw. RDBMS-Cluster streben vor allem Konsistenz an, Geldautomat als CP)
- id: wp-konsistenz-datenspeicherung
  ref: „Verteilte Systeme“ (Konsistenz als Gleichheit aller Replikate, strikte Konsistenz, schwache Konsistenz, Eventual Consistency) und „Konsistenz in klassischen relationalen Datenbanken“ (Konsistenz als Erfüllung aller Integritätsbedingungen)
- id: wpen-eventual-consistency
  ref: 'Lead (ohne neue Updates liefern alle Zugriffe schließlich den zuletzt geschriebenen Wert; BASE als Gegenstück zu ACID: basically available, soft state, eventually consistent) und „Conflict resolution“ (Abgleich gleichzeitiger Änderungen, z. B. „last writer wins“)'
- id: wpen-semi-structured-data
  ref: 'Lead (Datenmodell wird beim Lesen interpretiert, kein vordefiniertes Datenbankschema) und „Pros and cons of semi-structured data formats“ (Schema-on-read: Speichern ohne vorherige Schemaänderung, flexibel; Nachteile: keine Strukturgarantie, Datenqualität)'
- id: wp-datenbank
  ref: Abschnitt „Datenbankmodell“ (neben relational u. a. dokumentenorientiert und Mischformen) und „Geschichte“ (NoSQL ab etwa 2001)
translation: pending
---

# NoSQL Outlook

The English translation of this topic is in progress. Until it is finished, please use the German version of the topic.
