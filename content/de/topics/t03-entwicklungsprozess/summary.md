---
id: t03
lang: de
title: Entwicklungsprozess
order: 3
status: reviewed
reviews: [fach, aufgaben, leak]
sources:
  - id: watt-database-design-2e
    ref: "Kap. 13 Database Development Process: Abschnitt zum Software Development Life Cycle (Wasserfallmodell mit Testing und Maintenance), „Database Life Cycle“, „Requirements Gathering“ (data and functional requirements, Interviews, Datenanforderungsdokument), „Analysis“ (konzeptuelles Datenmodell: was, nicht wie), „Logical Design“ (iteratives Verfeinern; logisches Schema als DDL), „Implementation“ (Speicherschema, Sicherheit, externe Schemata), „Realizing the Design“ (DDL-Skripte, Datenbank ohne Daten), „Populating the Database“ (Import, Massenladen mit ausgesetzten Prüfungen)"
  - id: oer-informatik-erm
    ref: "Abschnitte „Konzeptueller Datenbankentwurf“ (Entwurfsschritte: Anforderungsanalyse, konzeptueller, logischer, Verteilungsentwurf, physischer Entwurf und Implementierung, Test und Validierung, Anwendung und Wartung), „Modellierungsphasen im konzeptuellen Modell“ (Nominalextraktion, Synonyme im Glossar), „Entität oder Attribut?“, „Bottom-Up-Entwurf per Generalisierung“, „Top-Down-Entwurf per Spezialisierung“, „Inside-Out-Entwurf“, „Vorgegebene Modelle erweitern und vervollständigen“, „Validierung“, „Nächste Entwurfsphase: das logische Datenmodell“: https://oer-informatik.de/erm"
  - id: wp-datenmodellierung
    ref: "Abschnitt „Verfahren“ (konzeptuelles, logisches und physisches Schema mit Ergebnissen je Phase, Präzisierung mit Auftraggebern, Meilensteine; Feldformate im logischen Schema) und Abschnitt „Methoden“ (Analyse existierender Listen, Ausgaben und Auswertungen; Top-down, Bottom-up); Einleitung (Datenmodelle langlebiger als Software)"
  - id: wpen-database-design
    ref: "Sections „Conceptual data modeling“ (Determining data to be stored als Teil der requirements analysis; Conceptual schema, ER-Diagramm beschreibt information requirements), „Logical data modeling“ mit „Normalization“ (spätere Denormalisierung v. a. aus Performancegründen), „Physical design“ (data elements and data types, indexing, backup)"
  - id: inf-schule-datenbanksysteme
    ref: "Entwurf von Datenbanken, Unterseite „Die Miniwelt“ (Miniwelt als modellierter Ausschnitt der realen Welt, schrittweises Vorgehen, konzeptionelles Modell unabhängig vom späteren Datenbanktyp): https://inf-schule.de/datenbanksysteme/ermodelle/miniwelt"
  - id: wp-entity-relationship-modell
    ref: "Einleitung (relevanter Ausschnitt der realen Welt; konzeptionelle Phase: das Was, nicht das Wie), Abschnitte „Einsatz des ERM beim Datenbankdesign“, „ER-Diagramme“ (Teilmodelle großer Modelle), „Beschreibung der Modellkomponenten“ (Übernahme in ein zentrales Datenmodell)"
  - id: wp-data-dictionary
    ref: "Abschnitt „Anwendungsübergreifende Datenkonsistenz“ (einheitliche Datenelemente über Tabellen hinweg); Data Dictionary als Metadatenkatalog, der auch als Glossar genutzt werden kann"
  - id: wp-schema-informatik
    ref: "Abschnitt „Schematische Heterogenität“ (Integration unterschiedlicher Schemata; Namenskonflikte durch Synonyme und Homonyme; strukturelle vs. semantische Heterogenität; abweichende Datentypen bzw. Einheiten) und Abschnitt „Schemata in Datenbanken“ (externes Schema für Benutzergruppen, konzeptionelles Schema auf Basis des semantischen Datenmodells, internes Schema)"
  - id: wpen-schema-matching
    ref: "Abschnitt „Impediments“ (semantische und strukturelle Heterogenität, Synonyme und Homonyme, abweichende Einheiten und Genauigkeit) und Abschnitt „Schema matching“, Methodology „Conforming the Schemas“ (Schemata vor dem Zusammenführen angleichen); nur Teildeckung, Wertebereichs- und Bedingungskonflikte fehlen"
  - id: wp-ansi-sparc-architektur
    ref: "Einleitung: externe Ebene (individuelle Sichten für Benutzer und Anwendungen), konzeptionelle Ebene (vollständige, redundanzfreie Darstellung; Normalisierung des relationalen Schemas), interne Ebene (physische Speicherung, effizienter Zugriff, Indizes als bewusste Redundanz)"
  - id: wpen-semantic-heterogeneity
    ref: "Abschnitt „Classification“: Naming mit Synonyms und Homonyms (Namenskonflikt), Scale or Units, Precision und Data Representation (Typkonflikt), Constraint Mismatch mit abweichenden Kardinalitäten (Bedingungskonflikt), Structural conflicts und Generalization/Specialization (Strukturkonflikt), Content Discrepancy nur als Näherung an den Wertebereichskonflikt; Abschnitt „History“ (Batini, Lenzerini, Navathe 1986 zur Schemaintegration). Die Konfliktnamen des Kurses verwendet der Artikel nicht"
  - id: wp-anforderungsmanagement
    ref: "Abschnitt „Allgemeines“ (Requirements Engineering als Teilbereich des Anforderungsmanagements mit Ermittlung, Analyse und Spezifikation; Verifikation und Validierung; Lastenheft und Pflichtenheft; agile Vorgehensmodelle erfassen Anforderungen iterativ) und Abschnitt „Sprache“ (Anforderungsspezifikation für ein gemeinsames Verständnis von Auftraggeber und Auftragnehmer)"
  - id: wp-lastenheft
    ref: "Abschnitt „Gegenstand“ (Lastenheft: Anforderungen des Auftraggebers, was und wofür) und Abschnitt „Folgeschritte“ (Pflichtenheft des Auftragnehmers: wie und womit)"
  - id: wp-user-story
    ref: "Einleitung (kurze, in Alltagssprache formulierte Anforderung, agile Softwareentwicklung) und Abschnitt „User Stories erstellen“ (Vorlage „Als <Rolle> möchte ich <Ziel/Wunsch>, um <Nutzen>“)"
  - id: wp-stakeholder
    ref: "Abschnitte „Stakeholder in der Systementwicklung“ (alle, die von Entwicklung und Betrieb eines Systems betroffen sind; Informationslieferanten für Anforderungen) und „Stakeholder im Projektmanagement“ (Interesse am Projekt oder davon betroffen)"
---

# Entwicklungsprozess

## Lernziele

Nach diesem Thema kannst du …

- die Phasen des Datenbankentwurfs in der richtigen Reihenfolge nennen und je Phase Ziel, Tätigkeiten, Ergebnisdokument und Abhängigkeit von Datenmodell bzw. DBMS beschreiben, auch in gängigen abweichenden Einteilungen,
- Informations- und Verarbeitungsanforderungen unterscheiden, für ein eigenes Projekt je mehrere Beispiele formulieren und eine Anforderungsspezifikation in Tabellenform (Objekt-, Beziehungs- und Prozessbeschreibung) anlegen,
- erklären, was bei der Sichtenintegration geschieht, und Namens-, Typ-, Wertebereichs-, Bedingungs- und Strukturkonflikte sowie Ober- und Unterbegriffe an einem Beispiel erkennen und auflösen,
- begründen, in welche Phase eine Entwurfsentscheidung gehört (z. B. Normalisierung, Tabellendefinition mit Datentyp, Index),
- erklären, warum Validierung alle Phasen begleitet, welche Prüfmethoden es gibt und wie es zu Rücksprüngen kommt.

## Phasenmodell des Datenbankentwurfs

Laufendes Beispiel ist ein Ruderclub (Fahrtenbuch, Boote, Beiträge). Jede Phase liefert ein Ergebnisdokument für die nächste. Der Kurs verwendet **sechs Phasen**:

| Nr. | Phase | Leitfrage | gebunden an |
|---|---|---|---|
| 1 | Anforderungsanalyse (*requirements analysis*) | Was soll gespeichert und unterstützt werden? | nur die Fachseite |
| 2 | konzeptioneller Entwurf (*conceptual design*) | Welche Objekte, Eigenschaften, Beziehungen? | weder Datenmodell noch DBMS |
| 3 | logischer Entwurf (*logical design*) | Wie sieht das im Datenmodell aus, hier relational? | Datenmodell |
| 4 | Datendefinition (*data definition*) | Wie werden Schema und Sichten in der Sprache des DBMS beschrieben? | DBMS-Produkt (DDL) |
| 5 | physischer Entwurf (*physical design*) | Wie werden die Daten intern abgelegt und schnell gefunden? | DBMS-Produkt, interne Ebene |
| 6 | Implementierung und Wartung | anlegen, befüllen, anbinden, betreiben, anpassen | laufendes System |

**Validierung ist keine eigene Phase**, sondern begleitet alle Phasen (siehe unten).

Das konzeptionelle Schema ließe sich auch objektorientiert umsetzen; das logische ist relational, aber nicht auf Firebird oder PostgreSQL festgelegt. Bei einem Produktwechsel **mit demselben Datenmodell** sind nur Datendefinition und physischer Entwurf neu zu erstellen, was sich lohnt, weil Datenstrukturen meist länger leben als die Programme dazu (t03-c019).

**Keine Einbahnstraße.** Das Modell erinnert an das *Wasserfallmodell* (*waterfall model*), doch deckt eine spätere Phase eine Lücke auf, springt man zurück: Ist beim logischen Entwurf unklar, ob ein Boot mehreren Bootsklassen angehören kann, fragt man die Fachseite, korrigiert das ER-Modell und zieht die Dokumente nach (t03-c023).

**Notationsvarianten.** Quellen schneiden die Phasen unterschiedlich zu:
- **Sieben Phasen ohne Datendefinition:** Anforderungsanalyse, konzeptioneller, logischer, physischer Entwurf, Implementierung, Validierung (Test), Betrieb und Wartung. Das DDL-Skript mit Datentypen ist dann Ergebnis des physischen Entwurfs, die Validierung eine eigene Phase.
- **Physischer Entwurf als Teil der Implementierung:** Das logische Schema wird direkt als DDL notiert, Speicherschema, Sicherheit und externe Schemata folgen bei der Implementierung.
- **Andere Namen für den konzeptionellen Schritt:** Englischsprachige Darstellungen nennen ihn teils *analysis* bzw. *data analysis*. Vorsicht, im Deutschen meint *Datenanalyse* meist eine Teiltätigkeit der Anforderungsanalyse.
- **Verschobener Begriff „konzeptionell“:** Manche Lehrbücher nennen das ER-Modell *semantisches Datenmodell* (Fachkonzept) und erst das technische, z. B. relationale Modell *konzeptionelles Schema* (hier: logisches Schema). Sie setzen oft eine Planungsphase davor und kennen eine eigene Phase für die Auswahl des DBMS.
- **Verteilungsentwurf:** Bei verteilten Datenbanken wird nach dem logischen Entwurf festgelegt, welche Daten an welchem Standort liegen.
- **Drei Schritte:** Anforderungsanalyse, konzeptionelle Modellierung, Implementierung des Schemas.
- **Zwei Schritte** in Einführungen: Miniwelt als ER-Modell darstellen, dann ins Datenmodell der Datenbank überführen.
- *Konzeptionell* und *konzeptuell* werden gleichbedeutend verwendet.

Wichtig sind Reihenfolge und Inhalte der Schritte. Wer eine andere Einteilung verwendet, nennt sie ausdrücklich.

**Bezug zur Drei-Ebenen-Architektur (t02).** Zwei gleichberechtigte Lesarten:
- **Eng:** Die konzeptionelle Ebene ist das Gesamtschema im DBMS, relational die Tabellen. Es entsteht im logischen Entwurf und wird in der Datendefinition beschrieben; das ER-Modell liegt vor der Architektur.
- **Weit:** Schon das DBMS-unabhängige ER-Schema gehört auf die konzeptionelle Ebene, daneben das datenbankspezifische Schema. Benutzersichten werden externe Schemata, ER-Modell und Relationenschema das konzeptionelle, der physische Entwurf das interne Schema.

In beiden Lesarten sind die Sichten der Benutzergruppen externe Schemata, und der physische Entwurf betrifft die interne Ebene.

## Anforderungsanalyse (Informations- und Verarbeitungsanforderungen)

Die Anforderungsanalyse klärt vor jeder Modellierung, **was** die Datenbank leisten soll. Zuerst wird die **Miniwelt** (*mini-world*, *universe of discourse*) abgegrenzt: Mitglieder, Boote, Fahrtenbuch, Schadensmeldungen, Trainingsgruppen, Beiträge und Vereinsreisen gehören dazu, Getränkekasse und Parkplatzbelegung nicht.

Sie gehört zum *Requirements Engineering* (eng verwandt mit dem Anforderungsmanagement): ermitteln, analysieren (Widersprüche, Lücken, Mehrdeutigkeiten), spezifizieren, validieren. **Stakeholder** sind hier Vorstand, Bootswart:in, Kassenwart:in, Trainer:innen, Mitglieder und wegen der IBANs der Datenschutz (t03-c034). Schwergewichtige Vorgehensmodelle legen die Anforderungen vorab fest (Lasten- und Pflichtenheft), agile sammeln sie schrittweise, was für das Schema häufigere, kleinere Änderungen bedeutet (t03-c035).

**Vorgehen:**
1. Benutzergruppen bestimmen; jede hat ihre eigene **Sicht** (*user view*).
2. Anforderungen erheben: Gespräche, vorhandene Unterlagen (Papier-Fahrtenbuch, Beitragsliste), Beobachtung, *Use Cases* („Ausfahrt eintragen“), *User Stories* (t03-c008, t03-c036).
3. Begriffe mit der Fachseite präzisieren und im **Glossar** festhalten; das erleichtert die Sichtenintegration (Abgrenzung zum *Data Dictionary*: t03-c037).
4. Alles in einer **Anforderungsspezifikation** (*requirements specification*) zusammenfassen und abnehmen lassen.

Die **Datenanalyse** erfasst die Informations-, die **Funktionsanalyse** die Verarbeitungsanforderungen:

- **Informationsanforderungen** (*information requirements*) betreffen den **Datenbestand**: Objekte, Eigenschaften, Beziehungen und Integritätsbedingungen (Wertebereiche, Eindeutigkeit, Kardinalitäten).
- **Verarbeitungsanforderungen** (*processing requirements*; auch *Datenverarbeitungs-* oder *Bearbeitungsanforderungen*) betreffen den **Umgang mit den Daten**: Abfragen, Auswertungen, Änderungen mit Häufigkeit, Antwortzeit, Datenmenge und Berechtigung, also funktionale und nicht-funktionale Anteile (t03-c038).

| | Informationsanforderung | Verarbeitungsanforderung |
|---|---|---|
| Beispiel 1 | Jede Ausfahrt wird mit genau einem Boot gefahren. | Am Saisonende wird je Mitglied die Summe der geruderten Kilometer ausgegeben. |
| Beispiel 2 | Die Kilometer einer Ausfahrt liegen zwischen 1 und 200. | Die Bootswart:in sieht alle Schäden eines Boots in unter 2 Sekunden. |
| Beispiel 3 | Ein Mitglied hat eine IBAN, falls es per Lastschrift zahlt. | Nur die Kassenwart:in darf IBANs lesen und ändern. |
| wirkt vor allem auf | ER-Modell, Relationenschema, Constraints | Prüfung des Schemas, Indexe, Sichten und Rechte, Programme, Testfälle |

**Faustregel:** Sätze über den Bestand („hat“, „gehört zu“, „ist eindeutig“, „liegt zwischen“) sind Informationsanforderungen, auch wenn sie wie Regeln klingen; Tätigkeiten mit Häufigkeit, Zeitvorgabe oder Berechtigung („jeden Montag“, „in unter 2 s“, „nur … darf“) sind Verarbeitungsanforderungen (t03-c006). Die Kilometersumme aus Beispiel 1 ist ein berechneter, abgeleiteter Wert (t04) und gehört zur Verarbeitung.

**Anforderungsspezifikation in Tabellenform.** Drei Arten von Tabellen; die Spalten sind eine Kursdarstellung, in der Praxis variieren Namen und Umfang bei ähnlichem Inhalt (Spaltenvarianten: t03-c032).

*Objektbeschreibung* (Typ und Länge fachlich gemeint; Belegung: bei wie vielen Objekten das Attribut einen Wert hat):

| Objekt Boot (ca. 35) | Typ, Länge | Wertebereich/Regel | mehrwertig | Belegung | identifizierend |
|---|---|---|---|---|---|
| Bootsname | Text, 30 | im Verein eindeutig | nein | 100 % | ja |
| Bootsklasse | Text, 5 | Kürzel wie 1x, 2-, 4x+, 8+ | nein | 100 % | nein |
| Baujahr | Ganzzahl, 4 | 1950 bis aktuelles Jahr | nein | ca. 90 % | nein |

*Beziehungsbeschreibung* mit Mengengerüst (erwartete Anzahlen):

| Beziehung | beteiligte Objekte (Rolle) | Kardinalität | Attribute | Mengengerüst |
|---|---|---|---|---|
| rudert mit | Mitglied (Ruderer:in), Ausfahrt | m:n, je Ausfahrt 1 bis 9 Personen | keine | ca. 6000 Ausfahrten/Jahr, im Mittel 3 Personen |
| mit | Ausfahrt, Boot (genutztes Boot) | n:1, jede Ausfahrt genau ein Boot | keine | ca. 170 Ausfahrten je Boot und Jahr |

*Vorgangsbeschreibung* (auch Prozessbeschreibung):

| Vorgang | Auslöser und Häufigkeit | Dringlichkeit | gelesene/geänderte Daten | Umfang je Ausführung |
|---|---|---|---|---|
| Ausfahrt eintragen | vor jeder Ausfahrt, bis 40/h an Sommerabenden | hoch | Boot, Mitglieder, Datum | 1 Ausfahrt, bis 9 Teilnahmen |
| Schäden eines Boots anzeigen | Bootswart:in, ca. 10/Tag, unter 2 s | hoch | Boot, Schaden | bis 20 Schäden |
| Jahreskilometer je Mitglied | Saisonende, 1/Jahr | niedrig | Mitglied, Ausfahrt, rudert mit | alle Ausfahrten eines Jahres |

## Konzeptioneller Entwurf

Der konzeptionelle Entwurf beschreibt die Miniwelt formal, aber unabhängig von Datenmodell und DBMS: *was* es gibt, nicht *wie* es gespeichert wird. Aus den Informationsanforderungen entsteht, etwa per Nominalextraktion, meist ein ER-Modell (t04), alternativ ein UML-Klassendiagramm. Bei mehreren Benutzergruppen entsteht zuerst **je Sicht ein Teilschema**; für die Richtung gibt es die Strategien *Top-down*, *Bottom-up* und *Inside-out* (t03-c039).

**Ergebnis** ist das integrierte ER-Diagramm (im Kurs Chen-Notation, an jeder Kante zusätzlich (min,max)) mit textlicher Beschreibung und den Integritätsbedingungen, die das Diagramm nicht zeigt, etwa „km zwischen 1 und 200“. Ohne Technik ist es die gemeinsame Sprache von Fachseite und Entwicklung.

## Sichtenintegration (Konsolidierung)

Die **Sichtenintegration** (*view integration*, Konsolidierung) führt im konzeptionellen Entwurf die Teilschemata aller Benutzergruppen zu **einem** widerspruchs- und redundanzfreien Gesamtschema zusammen. Ohne sie stünden doppelte, vermischte oder widersprüchliche Entitätstypen nebeneinander (t03-c011).

Im Ruderclub liegen drei Sichten vor:

![Drei Einzelsichten des Ruderclubs (Bootswart:in, Kassenwart:in, Trainer:in) in Chen-Notation mit (min,max)](diagrams/ruderclub-sichten.dot)

**Vorgehen** (Kurszusammenfassung; offene Quellen beschreiben vor allem das Angleichen der Schemata vor dem Zusammenführen): Konflikte erkennen, mit der Fachseite auflösen, zusammenführen, Gesamtschema prüfen (t03-c012).

**Konfliktarten.** Der Kurs unterscheidet fünf Arten:

| Konfliktart | Bedeutung | im Ruderclub | Auflösung |
|---|---|---|---|
| **1. Namenskonflikt: Synonym** | verschiedene Namen, dieselbe Sache | Ruderer:in (A), Mitglied (B): Nur Mitglieder dürfen ins Fahrtenbuch, die Mengen sind gleich. | ein Name („Mitglied“), Attribute vereinigen, ins Glossar |
| **1. Namenskonflikt: Homonym** | gleicher Name, verschiedene Sachen | „Fahrt“: in A Ausfahrt im Boot (Datum, km), in B Vereinsreise (Ziel, Kosten) | umbenennen in **Ausfahrt** und **Vereinsreise** |
| **2. Typkonflikt** | andere Darstellung bzw. Codierung, auch Einheit oder Genauigkeit | Mitgl.-Nr. in C Zahl 417, in B Text „RC-0417“; Bootslänge in m bzw. cm | eine Darstellung (hier Zahl), Altwerte umrechnen, „RC-“ nur bei der Anzeige |
| **3. Wertebereichskonflikt** | gleiche Darstellung, andere zulässige Werte | Bootsklasse: A nur Rennboote (1x, 2x, 4x+, 8+), C auch Gig-Boote (z. B. C4x+) | mit der Fachseite klären; hier vereinigen, der Club hat beide Bootsarten |
| **4. Bedingungskonflikt** | andere Integritätsbedingungen, v. a. Schlüssel, Kardinalitäten | A identifiziert über den Namen, B über die Mitgl.-Nr. | Mitgl.-Nr. wird Schlüssel, Namen sind nicht eindeutig (zweimal Jonas Weber) |
| **5. Strukturkonflikt** | derselbe Sachverhalt, andere Modellelemente | Bootsklasse: in A Attribut, in C Entitätstyp | ausdrucksstärkere Form: Entitätstyp, da eigene Attribute (Plätze) und Beziehungen |

**Faustregel dieses Kurses:** Lassen sich die Werte eindeutig ineinander umrechnen, ist es ein Typkonflikt; erlaubt eine Sicht Werte, die die andere ausschließt, ein Wertebereichskonflikt.

**Ober- und Unterbegriffe** (*Hyperonym/Hyponym*): „Sportler:in“ aus Sicht C meint nur die Trainierenden, eine **Teilmenge** von „Mitglied“, kein Synonym. Aufgelöst wird über den Oberbegriff, mit (0,1) zur Trainingsgruppe oder als Spezialisierung Sportler:in is-a Mitglied (t04). Übertrüge man die (1,1) auf alle Mitglieder, ließen sich keine Fördermitglieder speichern (t03-c031).

**Varianten der Einteilung:** Manche Darstellungen sprechen allgemein von struktureller und semantischer Heterogenität. Ober- und Unterbegriffe werden teils als eigene Art, teils bei den Namenskonflikten geführt. Wichtig ist, dass der Konflikt erkannt, benannt und begründet aufgelöst wird.

Im Gesamtschema heißt die Beziehung Mitglied–Trainingsgruppe „ist in“, zur Unterscheidung von „gehört zu“ (Boot–Bootsklasse).

![Integriertes Gesamtschema des Ruderclubs in Chen-Notation mit (min,max)](diagrams/ruderclub-gesamtschema.dot)

**Nicht verwechseln:** „Sicht“ ist hier ein Teilschema im Entwurf, eine SQL-View (`CREATE VIEW`, t12) eine gespeicherte Abfrage; Views setzen die Sichten in der Datendefinition um, sind aber nicht die Integration (t03-c010).

## Logischer Entwurf

Der logische Entwurf übersetzt das Gesamtschema in das Datenmodell des Ziel-DBMS, im Kurs das relationale; er hängt vom Datenmodell ab, nicht vom Produkt. Schritte: Überführung in Relationen mit Primär- und Fremdschlüsseln (t06), Normalisierung (t07), Integritätsbedingungen als Schlüssel, `NOT NULL`, `UNIQUE` und `CHECK` (t05).

**Ergebnis** ist ein normalisiertes Relationenschema, etwa:

- mitglied(<u>mitgl_nr</u>, name, iban, beitragsgruppe, geburtsjahr, steuerberechtigung, gruppenname → trainingsgruppe)
- ausfahrt(<u>fahrt_nr</u>, datum, km, bootsname → boot)
- rudert_mit(<u>mitgl_nr → mitglied, fahrt_nr → ausfahrt</u>)

Die (0,1) aus der Sichtenintegration macht gruppenname zu einer Spalte, die `NULL` sein darf.

**Datentypen über die Phasen:** fachliche Angaben in der Anforderungsanalyse („Text, 30 Zeichen“), grob Zahl, Text oder Datum im logischen Schema, DBMS-Typen wie `VARCHAR(34)` im Kursstandard in der Datendefinition. *Varianten:*
- Manche Darstellungen ergänzen Feldformate schon im logischen Schema.
- Andere legen Datentypen und DDL-Skript erst im physischen Entwurf fest.
- Wieder andere notieren das logische Schema direkt als DDL.

## Datendefinition

Aus Relationenschema und Benutzersichten wird ein ausführbares Skript für das **DBMS**, im Kurs in der DDL von Firebird 3 (t09). Manche Darstellungen geben der Sprache für Sichten und der für interne Speicherstrukturen eigene Namen; in SQL-Systemen gehen beide in der DDL auf. Festgelegt werden (t03-c028):

- Tabellen mit DBMS-Datentypen (IBAN `VARCHAR(34)`, km `SMALLINT`),
- Schlüssel, `NOT NULL`, `UNIQUE`, `CHECK` (km zwischen 1 und 200), Vorgabewerte (t05, t09), Domänen, Generatoren bzw. Sequenzen,
- **externe Schemata**: Views (t12) und Rechte (t13), z. B. eine View auf die Mitglieder ohne IBAN für die Trainer:innen.

**Ergebnis** ist ein DDL-Skript mit `CREATE TABLE`, `CREATE VIEW`, `GRANT` usw.

## Physischer Entwurf

Der physische Entwurf betrifft die **interne Ebene** (Speicherung, schnelles Finden) und ändert die Bedeutung der Daten nicht. Grundlage sind vor allem die Verarbeitungsanforderungen:

- **Indexe** als Zugriffspfade, z. B. auf die Bootsspalte der Schadensmeldungen wegen der 2-Sekunden-Vorgabe (t12),
- Speicherorganisation und Parameter wie Seitengröße, Datenbankdateien, Puffergröße,
- Leistungsoptimierung, ggf. begründete Denormalisierung (t07).

Manche Darstellungen planen hier auch die Datensicherung; im Kurs gehört sie zu Betrieb und Wartung.

`CREATE INDEX` ist technisch DDL, gehört aber zum physischen Entwurf, weil der Index nur den Zugriff beschleunigt und auf der internen Ebene wirkt.

**Ergebnis** ist ein Index- und Speicherkonzept mit Anweisungen und Parametern.

## Implementierung und Wartung

**Implementierung:** Skripte ausführen (Tabellen, Constraints, Views, Indexe, noch ohne Daten), Daten laden bzw. aus Altbeständen wie der Mitglieder-Tabellenkalkulation übernehmen, Benutzer und Rechte einrichten, die App anbinden (t13; t03-c020).

**Betrieb und Wartung:** neue Anforderungen (Bootsreservierung), Fehler, Leistung, Updates, Datensicherung (t03-c022). Schemaänderungen per `ALTER TABLE` (t09) durchlaufen die Phasen im Kleinen erneut.

## Validierung als Querschnittsaufgabe

**Validierung** prüft in jeder Phase das Ergebnis gegen die Anforderungen; je früher ein Fehler auffällt, desto billiger. Drei Vorgehensweisen (t03-c021):
- **Testen mit Probedaten:** Wird eine Ausfahrt mit 0 km abgewiesen? Stimmen die Summen? Reicht die Antwortzeit?
- **Prototyping:** Die Fachseite probiert eine vorläufige Version (Eingabemaske auf einem Testschema) und präzisiert so früh die Anforderungen.
- **Formale Prüfung:** etwa 3NF anhand der funktionalen Abhängigkeiten oder Verlustfreiheit einer Zerlegung (t07); streng genommen Verifikation, also Prüfung gegen Regeln statt gegen die Wünsche der Fachseite.

| Phase | typische Prüfung |
|---|---|
| Anforderungsanalyse | Stakeholder prüfen die Spezifikation auf Vollständigkeit und Richtigkeit. |
| konzeptioneller Entwurf | Jede Informationsanforderung abgebildet, nichts doppelt, keine redundante Beziehung (t04)? Jede Verarbeitungsanforderung beantwortbar (Kilometersumme über „rudert mit“)? Fachseite liest gegen. |
| logischer Entwurf | formale Prüfung von Normalform und Verlustfreiheit |
| Datendefinition | Testschema mit Probedaten: Greifen Constraints, Rechte, Views je Benutzergruppe? Prototyp |
| physischer Entwurf | Antwortzeiten mit realistischen Datenmengen messen |
| Implementierung und Wartung | Testbetrieb mit Altdaten, Abnahme, erneute Tests nach Änderungen |

## Ergebnisdokumente je Phase

| Phase | Ergebnisdokument | Vertiefung |
|---|---|---|
| Anforderungsanalyse | Anforderungsspezifikation mit Glossar (Inhalt: t03-c003) | dieses Thema |
| konzeptioneller Entwurf | Teil-ER-Modelle, integriertes ER-Diagramm mit Beschreibung und Integritätsbedingungen | t04 |
| logischer Entwurf | normalisiertes Relationenschema mit Schlüsseln und Integritätsbedingungen | t05, t06, t07 |
| Datendefinition | DDL-Skript: Tabellen, Datentypen, Constraints, Generatoren, Views, Rechte | t09, t12, t13 |
| physischer Entwurf | Index- und Speicherkonzept, ggf. begründete Denormalisierung | t07, t12 |
| Implementierung und Wartung | befüllte Datenbank, Import-/Migrationsskripte, angebundene Anwendung; später Änderungsskripte | t09, t11, t13 |
| begleitend: Validierung | Testprotokolle, Rückmeldungen zum Prototyp, Nachweise, Abnahme | t04, t07 |

## Auf einen Blick

- Anforderungsanalyse → konzeptioneller Entwurf → logischer Entwurf → Datendefinition → physischer Entwurf → Implementierung und Wartung; Validierung begleitend, Rücksprünge normal. Andere Einteilungen ausdrücklich benennen.
- Konzeptionell: unabhängig von Datenmodell und DBMS; logisch: vom Datenmodell abhängig; Datendefinition und physischer Entwurf: vom Produkt.
- Datenanalyse → Informationsanforderungen (Bestand samt Integritätsbedingungen), Funktionsanalyse → Verarbeitungsanforderungen (Vorgänge mit Häufigkeit, Zeit, Menge, Berechtigung).
- Sichtenintegration: Synonym/Homonym, Typ-, Wertebereichs-, Bedingungs-, Strukturkonflikt; Ober- und Unterbegriffe über den Oberbegriff. Sicht ≠ SQL-View.
- Normalisierung: logisch. Datentypen, Constraints, Views, Rechte: Datendefinition. Indexe, Speicher, Denormalisierung: physisch.
