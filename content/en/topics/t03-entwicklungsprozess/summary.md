---
id: t03
lang: en
title: Development Process
order: 3
status: draft
reviews: []
sources:
- id: watt-database-design-2e
  ref: 'Kap. 13 Database Development Process: Abschnitt zum Software Development Life Cycle (Wasserfallmodell mit Testing und Maintenance), „Database Life Cycle“, „Requirements Gathering“ (data and functional requirements, Interviews, Datenanforderungsdokument), „Analysis“ (konzeptuelles Datenmodell: was, nicht wie), „Logical Design“ (iteratives Verfeinern; logisches Schema als DDL), „Implementation“ (Speicherschema, Sicherheit, externe Schemata), „Realizing the Design“ (DDL-Skripte, Datenbank ohne Daten), „Populating the Database“ (Import, Massenladen mit ausgesetzten Prüfungen)'
- id: oer-informatik-erm
  ref: 'Abschnitte „Konzeptueller Datenbankentwurf“ (Entwurfsschritte: Anforderungsanalyse, konzeptueller, logischer, Verteilungsentwurf, physischer Entwurf und Implementierung, Test und Validierung, Anwendung und Wartung), „Modellierungsphasen im konzeptuellen Modell“ (Nominalextraktion, Synonyme im Glossar), „Entität oder Attribut?“, „Bottom-Up-Entwurf per Generalisierung“, „Top-Down-Entwurf per Spezialisierung“, „Inside-Out-Entwurf“, „Vorgegebene Modelle erweitern und vervollständigen“, „Validierung“, „Nächste Entwurfsphase: das logische Datenmodell“: https://oer-informatik.de/erm'
- id: wp-datenmodellierung
  ref: Abschnitt „Verfahren“ (konzeptuelles, logisches und physisches Schema mit Ergebnissen je Phase, Präzisierung mit Auftraggebern, Meilensteine; Feldformate im logischen Schema) und Abschnitt „Methoden“ (Analyse existierender Listen, Ausgaben und Auswertungen; Top-down, Bottom-up); Einleitung (Datenmodelle langlebiger als Software)
- id: wpen-database-design
  ref: Sections „Conceptual data modeling“ (Determining data to be stored als Teil der requirements analysis; Conceptual schema, ER-Diagramm beschreibt information requirements), „Logical data modeling“ mit „Normalization“ (spätere Denormalisierung v. a. aus Performancegründen), „Physical design“ (data elements and data types, indexing, backup)
- id: inf-schule-datenbanksysteme
  ref: 'Entwurf von Datenbanken, Unterseite „Die Miniwelt“ (Miniwelt als modellierter Ausschnitt der realen Welt, schrittweises Vorgehen, konzeptionelles Modell unabhängig vom späteren Datenbanktyp): https://inf-schule.de/datenbanksysteme/ermodelle/miniwelt'
- id: wp-entity-relationship-modell
  ref: 'Einleitung (relevanter Ausschnitt der realen Welt; konzeptionelle Phase: das Was, nicht das Wie), Abschnitte „Einsatz des ERM beim Datenbankdesign“, „ER-Diagramme“ (Teilmodelle großer Modelle), „Beschreibung der Modellkomponenten“ (Übernahme in ein zentrales Datenmodell)'
- id: wp-data-dictionary
  ref: Abschnitt „Anwendungsübergreifende Datenkonsistenz“ (einheitliche Datenelemente über Tabellen hinweg); Data Dictionary als Metadatenkatalog, der auch als Glossar genutzt werden kann
- id: wp-schema-informatik
  ref: Abschnitt „Schematische Heterogenität“ (Integration unterschiedlicher Schemata; Namenskonflikte durch Synonyme und Homonyme; strukturelle vs. semantische Heterogenität; abweichende Datentypen bzw. Einheiten) und Abschnitt „Schemata in Datenbanken“ (externes Schema für Benutzergruppen, konzeptionelles Schema auf Basis des semantischen Datenmodells, internes Schema)
- id: wpen-schema-matching
  ref: Abschnitt „Impediments“ (semantische und strukturelle Heterogenität, Synonyme und Homonyme, abweichende Einheiten und Genauigkeit) und Abschnitt „Schema matching“, Methodology „Conforming the Schemas“ (Schemata vor dem Zusammenführen angleichen); nur Teildeckung, Wertebereichs- und Bedingungskonflikte fehlen
- id: wp-ansi-sparc-architektur
  ref: 'Einleitung: externe Ebene (individuelle Sichten für Benutzer und Anwendungen), konzeptionelle Ebene (vollständige, redundanzfreie Darstellung; Normalisierung des relationalen Schemas), interne Ebene (physische Speicherung, effizienter Zugriff, Indizes als bewusste Redundanz)'
- id: wpen-semantic-heterogeneity
  ref: 'Abschnitt „Classification“: Naming mit Synonyms und Homonyms (Namenskonflikt), Scale or Units, Precision und Data Representation (Typkonflikt), Constraint Mismatch mit abweichenden Kardinalitäten (Bedingungskonflikt), Structural conflicts und Generalization/Specialization (Strukturkonflikt), Content Discrepancy nur als Näherung an den Wertebereichskonflikt; Abschnitt „History“ (Batini, Lenzerini, Navathe 1986 zur Schemaintegration). Die Konfliktnamen des Kurses verwendet der Artikel nicht'
- id: wp-anforderungsmanagement
  ref: Abschnitt „Allgemeines“ (Requirements Engineering als Teilbereich des Anforderungsmanagements mit Ermittlung, Analyse und Spezifikation; Verifikation und Validierung; Lastenheft und Pflichtenheft; agile Vorgehensmodelle erfassen Anforderungen iterativ) und Abschnitt „Sprache“ (Anforderungsspezifikation für ein gemeinsames Verständnis von Auftraggeber und Auftragnehmer)
- id: wp-lastenheft
  ref: 'Abschnitt „Gegenstand“ (Lastenheft: Anforderungen des Auftraggebers, was und wofür) und Abschnitt „Folgeschritte“ (Pflichtenheft des Auftragnehmers: wie und womit)'
- id: wp-user-story
  ref: Einleitung (kurze, in Alltagssprache formulierte Anforderung, agile Softwareentwicklung) und Abschnitt „User Stories erstellen“ (Vorlage „Als <Rolle> möchte ich <Ziel/Wunsch>, um <Nutzen>“)
- id: wp-stakeholder
  ref: Abschnitte „Stakeholder in der Systementwicklung“ (alle, die von Entwicklung und Betrieb eines Systems betroffen sind; Informationslieferanten für Anforderungen) und „Stakeholder im Projektmanagement“ (Interesse am Projekt oder davon betroffen)
translation: pending
---

# Development Process

The English translation of this topic is in progress. Until it is finished, please use the German version of the topic.
