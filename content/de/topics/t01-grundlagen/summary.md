---
id: t01
lang: de
title: Grundlagen & Begriffe
order: 1
status: reviewed
reviews: [fach, aufgaben, leak]
sources:
  - id: wp-daten
    ref: "Daten in der Informatik (Zeichen nach Syntax, Bedeutung erst im Kontext), Normdefinitionen (DIN 44300, ISO/IEC 2382-1: Daten als formalisierte Darstellung von Information), strukturierte Daten"
  - id: wp-information
    ref: "Verwandte Begriffe – Daten (Daten als potenzielle Information), syntaktische, semantische und pragmatische Ebene"
  - id: wp-wissen
    ref: "Organisationstheoretischer Ansatz (Wissenspyramide/DIKW; Wissen als Information mit Erfahrungskontext und Handlungsbezug)"
  - id: wp-persistenz-informatik
    ref: "Einleitung (dauerhafte Speicherung über Programmende und Neustart hinaus; Beispiele Datenbank und Datei)"
  - id: wp-datenbank
    ref: "Einleitung (Datenbank auch als Datenbanksystem bezeichnet), Komponenten eines Datenbanksystems (DBMS bzw. DBVS, Datenbank bzw. Datenbasis, Datenbankanwendung), Funktionen eines DBMS (Metadaten, Datensicherheit, Datenschutz, Datenintegrität, Mehrbenutzerfähigkeit), Sprachen (DDL, DML, DCL)"
  - id: watt-database-design-2e
    ref: "Kap. 1 Before the Advent of Database Systems; Kap. 2 Fundamental Concepts; Kap. 3 Characteristics and Benefits of a Database; Kap. 4/5 (Schema und Instanz); Kap. 14 Database Users"
  - id: oer-informatik-datenbanken
    ref: "DBMS (https://oer-informatik.de/dbms): Begriffsklärung Datenbank, Datenbanksystem, DBMS; Aufgaben eines DBMS nach Codd; Frontends (mitgelieferte Kommandozeilen-Clients, grafische Clients). DB-Konzepte (https://oer-informatik.de/datenbankkonzepte): Aufgaben eines DBMS nach Codd (1982), Mehrbenutzerbetrieb, Katalog, Zugriffskontrolle"
  - id: wp-data-dictionary
    ref: "Einleitung (Metadatenkatalog), Inhalte (Tabellen, Felder, Schlüssel, Integritätsbedingungen, Trigger, Zugriffsrechte, Indizes), Nutzergruppen (Datendesigner, Anwendungsprogrammierer, Endbenutzer, DBA)"
  - id: wp-schema-informatik
    ref: "Einleitung (Schema als formale Strukturbeschreibung), Datenbankschema (Schema als Objektcontainer eines Benutzers; Schema im Data Dictionary), Drei-Ebenen-Architektur"
  - id: wp-relation-datenbank
    ref: "Relationen als Tabellen (Tabelleninhalt als Teilmenge der möglichen Tupel)"
  - id: wp-entity-relationship-modell
    ref: "Einleitung (relevanter Ausschnitt der realen Welt), Grundlegende Komponenten (Typ- vs. Instanzebene)"
  - id: wp-datenmodellierung
    ref: "Einleitung und Verfahren (Ausschnitt der realen Welt, Abgrenzung nach Zweck)"
  - id: wpen-entity-relationship-model
    ref: "Semantic model (Intension und Extension als Begriffspaar aus der Logik; Datenbank als Modell zu einem Zeitpunkt)"
  - id: wp-datenbankadministrator
    ref: "Aufgaben des DBA (Datenbankentwurf, Schemata, Rechte, Sicherung, Leistung, Installation); DBA als Rolle"
  - id: wp-datenunabhaengigkeit
    ref: "Definition, physische und logische Datenunabhängigkeit"
  - id: wp-transaktion-informatik
    ref: "Definition (ganz oder gar nicht, Commit/Abort), ACID (Isolation, Dauerhaftigkeit), Konflikte bei gleichzeitigem Zugriff"
  - id: wp-data-definition-language
    ref: "DDL (CREATE, ALTER, DROP)"
  - id: wp-data-manipulation-language
    ref: "DML (INSERT, UPDATE, DELETE, Abfragen)"
  - id: wp-data-control-language
    ref: "DCL (GRANT, REVOKE)"
  - id: wp-open-database-connectivity
    ref: "ODBC als Programmierschnittstelle zwischen Anwendung und DBMS"
  - id: wp-java-database-connectivity
    ref: "JDBC als Programmierschnittstelle zwischen Anwendung und DBMS"
  - id: wpen-codds-12-rules
    ref: "Lead (Regel 0 bis 12; Kriterien für relationale DBMS), History (Anlass; unterschiedliche Bewertungen der Erfüllung), Rules, References (Computerworld 1985)"
  - id: wp-edgar-f-codd
    ref: "Leben (zwölf Evaluierungsregeln für OLAP), Schriften (1970, 1990)"
  - id: wp-relationale-datenbank
    ref: "Einleitung (Vorschlag des relationalen Modells 1970)"
  - id: firebird-30-language-reference
    ref: "Appendix D System Tables (RDB$RELATIONS, RDB$RELATION_FIELDS)"
---

# Grundlagen & Begriffe

## Lernziele

Nach diesem Thema kannst du …

- begründen, warum Datenhaltung in einzelnen Dateien zu Redundanz, Inkonsistenz, verlorenen Änderungen und starren Programmen führt und was ein Datenbanksystem dagegen tut (einschließlich Datenunabhängigkeit),
- Datenbank bzw. Datenbasis, DBMS, Datenbanksystem, Datenbankanwendung und Data Dictionary auseinanderhalten,
- Daten, Information und Wissen sowie persistente und transiente Daten an eigenen Beispielen unterscheiden,
- Miniwelt, Schema und Ausprägung an einem eigenen Beispiel erklären,
- Codds Anforderungen an ein DBMS und seine zwölf Regeln für relationale Systeme nennen, erläutern und Situationen zuordnen,
- typische Benutzerrollen mit ihren Tätigkeiten beschreiben.

## Worum es geht

Durchgehendes Beispiel ist der **Kleingartenverein „Am Sonnenhang“** mit 60 Parzellen, der auf ein Datenbanksystem umstellen will. Bisher führt die Vorsitzende eine Tabellenkalkulation mit Parzellen, Pächter:innen und Anschriften, der Kassenwart eine eigene Zahlungsdatei (mit Namen und Anschriften noch einmal), der Wasserwart eine Textdatei mit Zählerständen.

## Vom Dateisystem zum Datenbanksystem

| Aspekt | Datenhaltung in Dateien je Anwendung | Datenbanksystem |
|---|---|---|
| Datenbestand | eigene Dateien je Anwendung | ein integrierter, gemeinsamer Bestand |
| Redundanz | ungeplant, mit Gefahr der Inkonsistenz | weitgehend vermieden bzw. kontrolliert |
| Konsistenzregeln | in jedem Programm einzeln | einmal definiert, vom DBMS bei jeder Änderung geprüft |
| Struktur der Daten | steckt im Programmcode (Spaltenposition, Trennzeichen) | zentral im Data Dictionary |
| Mehrbenutzerbetrieb | wer zuletzt speichert, überschreibt alle anderen | Transaktionen und Synchronisation |
| Zugriffsschutz | grob, je Datei | fein, je Tabelle, Spalte oder Sicht |
| Sicherung und Wiederherstellung | von Hand | Aufgabe des DBMS |
| Abfragen | eigenes Programm je Auswertung | deklarative Sprache (SQL) |

**Mehrbenutzerbetrieb** (*multi-user operation*). Bearbeiten Vorsitzende und Kassenwart gleichzeitig dieselbe Datei, überschreibt der zweite Speichervorgang unbemerkt den ersten (**verlorene Änderung**, *lost update*). Ein DBMS bündelt Änderungen zu **Transaktionen**, die ganz oder gar nicht wirken, und synchronisiert gleichzeitige Zugriffe, etwa durch Sperren.

**Datenunabhängigkeit** (*data independence*). Das Skript des Wasserwarts liest „die dritte Spalte“; fügt er davor eine Spalte „Zählernummer“ ein, rechnet es stillschweigend falsch. Im DBS steht die Struktur im Katalog, Anwendungen greifen über Namen und eine Datenbanksprache zu; Programme und Speicherung sind entkoppelt (Programm-Daten-Unabhängigkeit):

- **Physische Datenunabhängigkeit:** Ein neuer Index oder ein anderer Speicherort erfordert keine Programmänderung.
- **Logische Datenunabhängigkeit:** Einfache Strukturänderungen, etwa eine zusätzliche Spalte, berühren Anwendungen nicht, die Spalten über ihren Namen ansprechen. Betroffen sind nur Anweisungen, die sich auf Spaltenreihenfolge oder -anzahl verlassen, z. B. `SELECT *` oder ein `INSERT` ohne Spaltenliste. Eine Sicht, die die alte Struktur weiter anbietet, kann sie abschirmen.

Die Einordnung in die Drei-Ebenen-Architektur folgt in t02.

## Redundanz und Konsistenz

**Redundanz** (*redundancy*) heißt bei Daten: Eine Angabe ist mehrfach gespeichert oder aus anderen ableitbar, also eigentlich überflüssig, etwa Name und Anschrift jeder Pächterin bei Vorsitzender und Kassenwart.

**Konsistenz** (*consistency*) heißt, dass der Bestand widerspruchsfrei ist und alle Regeln der Miniwelt erfüllt (Integritätsbedingungen, t05); bei **Inkonsistenz** widersprechen sich gespeicherte Angaben. Redundanz ist die häufigste Ursache: Pächterin Kaya zieht um, nur die Vorsitzende trägt die neue Anschrift ein, die Pachtrechnung geht an die alte Adresse. Die Anomalien beim Einfügen, Ändern und Löschen behandelt t07.

- **Unkontrollierte Redundanz** entsteht ungeplant, niemand ist für den Abgleich zuständig. Sie ist zu vermeiden.
- **Kontrollierte Redundanz** hat bekannten Zweck und geregelten Umgang mit den Kopien: Indexe und Replikate führt das System nach, eine Datensicherung hält absichtlich einen Zeitpunktstand fest; ebenso begründete Denormalisierung (t07).

## Datenbank, DBMS, Datenbanksystem

- Die **Datenbank** (DB, *database*), auch **Datenbasis**, ist der gespeicherte, zusammengehörige Datenbestand: Anwendungsdaten plus das Data Dictionary, das sie beschreibt.
- Das **Datenbankmanagementsystem** (DBMS, *database management system*; auch Datenbankverwaltungssystem, DBVS) ist die verwaltende Software, z. B. Firebird oder PostgreSQL. Es **definiert** (Strukturen, Datentypen, Bedingungen per DDL), **konstruiert** (anlegen, füllen, physische Ablage) und **manipuliert** (abfragen, ändern, löschen, auswerten per DML) die Datenbank und kontrolliert jeden, auch gleichzeitigen, Zugriff.
- Das **Datenbanksystem** (DBS, *database system*) ist DBMS + DB. Manche Darstellungen zählen die **Kommunikationsschnittstellen** (z. B. Netzwerkzugang, Programmierschnittstellen) als dritten Bestandteil hinzu.
- Eine **Datenbankanwendung** (*database application*) ist ein Programm, das das DBS nutzt, z. B. die Web-Oberfläche der Pachtverwaltung; sie gehört nicht zum DBS. Mitgelieferte Clients des DBMS zählen nicht als Datenbankanwendung.

Im Sprachgebrauch steht „Datenbank“ oft für das ganze DBS. Genau: Firebird ist das DBMS, die Vereinsdaten sind die Datenbank; nur so ist klar, wer Rechte prüft (DBMS) und was gesichert wird (Datenbank).

![Aufbau eines Datenbanksystems mit Anwendungen, DBMS und Datenbasis aus Anwendungsdaten und Data Dictionary](diagrams/datenbanksystem-aufbau.dot)

## Daten, Information, Wissen

- **Daten** (*data*) sind Zeichen oder Zeichenketten, nach festen Regeln aufgebaut (Syntax) und maschinell verarbeitbar, die **dargestellte Form** einer Information (so auch die Normen, früher DIN 44300, heute ISO/IEC 2382). Ohne Kontext sind sie bedeutungsoffen: `17;2025;38` aus der Datei des Wasserwarts könnte auch ein Datum oder eine Bestellnummer sein.
- **Information** (*information*) entsteht, wenn jemand Daten im Kontext **interpretiert** (Semantik): „Parzelle 17 hat 2025 38 m³ Wasser verbraucht.“ Zum Speichern oder Übertragen wird sie als Daten dargestellt; dieselben Daten können in anderem Kontext anderes bedeuten.
- **Wissen** (*knowledge*) ist Information, verknüpft mit weiterer Information und Erfahrung, die beim Lösen eines Problems oder einer Entscheidung hilft (Pragmatik). Das hängt vom Vorwissen ab: Der Wasserwart kennt 12–15 m³ als üblich, vermutet bei 38 m³ ein Leck und prüft die Leitung.

Die Stufen werden oft als Pyramide gezeichnet, unterschiedlich: Das englische **DIKW-Modell** (*data, information, knowledge, wisdom*) setzt Weisheit darüber. Andere beginnen bei den **Zeichen** und enden beim Wissen: Zeichen werden durch Syntax zu Daten, Daten durch Bedeutung zu Information, Information durch Vernetzung zu Wissen.

Im Alltag setzt man Daten und Information oft gleich. Damit gespeicherte Daten zuverlässig Information ergeben, speichert die Datenbank ihre Beschreibung mit (Schema, Data Dictionary). Relationale Datenbanken speichern **strukturierte Daten** nach einem festen Datenmodell, anders als unstrukturierte Texte oder Bilder.

## Persistente und transiente Daten

- **Persistente Daten** (*persistent data*) liegen auf dauerhaftem Speicher (Datenbank, Datei), überstehen Programmende und Neustart, bleiben bis zum ausdrücklichen Löschen und sind auch für andere Programme zugänglich, etwa ein gespeicherter Pachtvertrag.
- **Transiente Daten** (*transient data*) existieren nur während des Programmlaufs, meist im Arbeitsspeicher, und nur dieses Programm sieht sie, z. B. eine Zwischensumme oder eine noch nicht gespeicherte Eingabe.

Persistent heißt **nicht** unveränderlich: Die jährlich angepasste Pacht ist persistent. Ein DBMS garantiert, dass bestätigte Änderungen dauerhaft erhalten bleiben (das „D“ in ACID, t11).

## Miniwelt

Die **Miniwelt** (*mini-world*), auch **Diskursbereich** (*universe of discourse*, UoD), ist der für einen Zweck relevante Ausschnitt der realen Welt, den die Datenbank abbilden soll, samt seinen Regeln. Zur Vereinsverwaltung gehören Parzellen, Pächter:innen, Pachtverträge, Zahlungen, Wasserzähler und Ablesungen, Gemüsesorten oder Geburtstage nicht, solange der Zweck sie nicht braucht. Regeln wie „höchstens ein Hauptpachtvertrag je Parzelle“ oder „ein Zählerstand ist nie kleiner als der vorige“ werden zu Kardinalitäten (t04) und Integritätsbedingungen (t05). Die Miniwelt ist real, das **Schema** ihr Modell, die **Ausprägung** bildet ihren aktuellen Zustand ab.

## Schema und Ausprägung

- Das **Schema** (*database schema*) beschreibt die Struktur: Tabellen, Spalten mit Datentypen, Bedingungen. Es legt fest, wie gültige Daten aussehen, ändert sich selten, wird per DDL definiert und liegt als **Metadaten** im Data Dictionary. Man kann es als Anwendung eines Datenmodells (etwa des relationalen) auf eine Miniwelt sehen.
- Die **Ausprägung** (*instance*, auch Instanz, Datenbankinstanz, Datenbankzustand) ist der gesamte konkrete Datenbestand zu einem Zeitpunkt, nicht nur einzelne Werte. Sie ändert sich ständig durch DML (`INSERT`, `UPDATE`, `DELETE`) und muss stets zum Schema passen.

Nach einem Begriffspaar der Logik (Inhalt/Umfang eines Begriffs) heißt das Schema auch **intensionale Ebene** (*intension*, was gelten soll), die Ausprägung **extensionale Ebene** (*extension*, was gespeichert ist).

Beispiel: Schema Parzelle(<u>ParzellenNr</u>, Flaeche_m2, Pacht_EUR)

Ausprägung am 1. März (Ausschnitt):

| ParzellenNr | Flaeche_m2 | Pacht_EUR |
|---|---|---|
| 12 | 300 | 180.00 |
| 17 | 420 | 240.00 |

Am 1. April ist Parzelle 17 geteilt, die abgetrennte Hälfte hat die nächste freie Nummer 61. Neue Zeilen, gleiches Schema:

| ParzellenNr | Flaeche_m2 | Pacht_EUR |
|---|---|---|
| 12 | 300 | 180.00 |
| 17 | 210 | 120.00 |
| 61 | 210 | 120.00 |

Bildlich: Formularvordruck und ausgefüllte Formulare, objektorientiert Klasse und Objekte; wieder begegnet das Paar als Entitätstyp/Entität (t04) und Relationenschema/Relation (t05).

**Begriffsvarianten:**

- In manchen DBMS bezeichnet „Schema“ zusätzlich einen **Namensraum**, der einem Benutzer gehört und Tabellen, Sichten und Sequenzen enthält. Gemeint ist dann ein Container, nicht der Gegenbegriff zur Ausprägung.
- Externes, konzeptionelles und internes Schema der Drei-Ebenen-Architektur behandelt t02.

## Data Dictionary

Das **Data Dictionary** (Systemkatalog, Datenkatalog, Datenwörterbuch) ist der vom DBMS gepflegte Katalog der **Metadaten**: Tabellen, Spalten und Datentypen; Primär- und Fremdschlüssel und weitere Integritätsbedingungen; Sichten, Trigger, Prozeduren und Indexe; Benutzer und Zugriffsrechte. Anwendungsdaten stehen nicht darin: „Pacht_EUR hat den Typ NUMERIC(7,2)“ ist ein Katalogeintrag, „Parzelle 12 kostet 180 Euro“ nicht.

Weil das DBS diese Beschreibung selbst mitführt, heißt es **selbstbeschreibend**. Jede DDL-Anweisung aktualisiert den Katalog; das DBMS liest ihn bei jeder Anfrage (Rechte, Integrität, Ausführungsplan), DBA, Entwickler und Werkzeuge ebenso. In relationalen Systemen liegt er selbst in Tabellen, abfragbar wie die Anwendungsdaten (Codds Regel 4), in Firebird z. B. `RDB$RELATIONS` (Tabellen und Sichten) und `RDB$RELATION_FIELDS` (Spalten).

## Anforderungen an ein DBMS

Auf Edgar F. Codd, den Begründer des relationalen Modells, gehen zwei leicht verwechselte Listen zurück: neun Anforderungen an ein DBMS und zwölf Regeln dafür, wann ein System relational ist.

### Neun Anforderungen nach Codd

Codds Zusammenfassung der DBMS-Aufgaben wird meist auf 1982 datiert; die Gliederung in neun Anforderungen ist in der Lehrliteratur üblich. Die Literatur ordnet sie teils als Anforderungen an relationale DBMS, teils als allgemeinen Aufgabenkatalog eines DBMS ein. Die Namen schwanken (Alternativen in Klammern).

| Anforderung (auch genannt) | Ohne sie … | Beispiel Kleingartenverein |
|---|---|---|
| **Integration** (Datenintegration) | … hätte jede Anwendung eigene Kopien; gefordert ist ein Speicherort je Angabe für alle Anwendungen. | Kayas Anschrift steht genau einmal im gemeinsamen Bestand. |
| **Operationen** (Sprache) | … fehlte ein geordneter Weg für Strukturen (DDL), Datenbearbeitung (DML) und Rechte (DCL), samt Schnittstellen für verschiedene Benutzergruppen. | `CREATE TABLE` Zahlung, Pacht per `UPDATE`; Kassenwart im mitgelieferten Client, Pachtverwaltung über eine Programmierschnittstelle. |
| **Katalog** (Data Dictionary) | … wüsste niemand verlässlich, wie die Daten aufgebaut sind. | Spalten der Tabelle Zahlung nachschlagen. |
| **Benutzersichten** | … arbeitete jede Gruppe mit dem gesamten Bestand. | Der Wasserwart sieht Zählerstände, keine Bankdaten. |
| **Konsistenzüberwachung** (Integritätssicherung, Konsistenzkontrolle) | … kämen widersprüchliche Werte unbemerkt hinein (semantische Integrität), beschädigte Speicherstrukturen etwa nach einem Absturz blieben unentdeckt (physische Integrität). | Ein Zählerstand unter dem vorigen wird abgewiesen. |
| **Zugriffskontrolle** (Datenschutz, Datenzugriffskontrolle) | … dürfte jeder alles lesen und ändern. | Nur der Kassenwart ändert Zahlungen. |
| **Transaktionen** | … bliebe ein Vorgang auf halbem Weg stehen, und eine bestätigte Buchung überstünde keinen Absturz sicher. | Zahlung buchen und offenen Betrag senken: beides oder keines; nach `COMMIT` übersteht die Buchung einen Stromausfall. |
| **Synchronisation** (Mehrbenutzerfähigkeit) | … überschrieben gleichzeitige Vorgänge einander oder rechneten mit später verworfenen Zwischenständen (Isolation fehlt). | Zwei gleichzeitige Änderungen am selben Pächterdatensatz bleiben beide erhalten. |
| **Datensicherung** (Recovery, Wiederherstellung) | … wäre der Bestand nach Plattendefekt, Absturz oder versehentlichem Löschen verloren. | Stand vom Vorabend zurückspielen, danach bestätigte Buchungen nachfahren. |

Nah beieinander: **Benutzersicht** (welcher Ausschnitt wird *gezeigt*) und **Zugriffskontrolle** (welche Aktionen sind *erlaubt*), oft gemeinsam eingesetzt (t12, t13); **Transaktion** (schützt einen Vorgang vor dem Steckenbleiben) und **Synchronisation** (schützt gleichzeitige Vorgänge voreinander).

### Codds zwölf Regeln für relationale DBMS

Die Regeln legen fest, wann ein DBMS als **relational** gelten darf, damit Hersteller ältere Produkte nicht nur dem Namen nach so vermarkten. Bekannt wurden sie durch zwei *Computerworld*-Artikel 1985 (Vorformen ab den 1970er-Jahren). Gezählt wird von 0 bis 12, also 13 Regeln:

- **Regel 0, Grundregel:** Das System verwaltet seine Datenbanken ausschließlich relational.
- **Regel 1, Informationsregel:** Alle Informationen liegen als Werte in Tabellen vor.
- **Regel 2, garantierter Zugriff:** Jeder Wert ist über Tabellenname, Primärschlüsselwert und Spaltenname erreichbar.
- **Regel 3, systematische Behandlung von NULL:** Fehlende oder nicht zutreffende Werte werden einheitlich markiert, unterscheidbar von 0 oder leerer Zeichenkette.
- **Regel 4, Online-Katalog:** Die Beschreibung der Datenbank liegt ebenfalls in Tabellen und ist mit derselben Sprache abfragbar.
- **Regel 5, umfassende Datensprache:** Mindestens eine Sprache deckt Definition, Sichten, Manipulation, Integrität, Rechte und Transaktionen ab.
- **Regel 6, Sichten ändern:** Jede theoretisch änderbare Sicht ist auch im System änderbar.
- **Regel 7, mengenorientierte Operationen:** Auch Einfügen, Ändern und Löschen wirken auf Mengen von Zeilen.
- **Regel 8, physische Datenunabhängigkeit:** Änderungen an Speicherung und Zugriffswegen beeinflussen die Anwendungen nicht.
- **Regel 9, logische Datenunabhängigkeit:** Informationserhaltende Änderungen an den Basistabellen beeinflussen die Anwendungen nicht.
- **Regel 10, Integritätsunabhängigkeit:** Integritätsbedingungen werden in der Datensprache definiert und im Katalog gespeichert, nicht in den Anwendungen.
- **Regel 11, Verteilungsunabhängigkeit:** Benutzer merken nicht, ob die Daten auf mehrere Orte verteilt sind.
- **Regel 12, Unterwanderungsverbot:** Eine satzweise Low-Level-Schnittstelle darf die relationalen Integritätsregeln nicht umgehen.

Ob heutige Produkte alle Regeln vollständig erfüllen, wird in der Literatur unterschiedlich bewertet.

### Wie die beiden Listen zusammenhängen

| | neun Anforderungen | zwölf Regeln |
|---|---|---|
| Inhalt und Zweck | Funktionen, die ein DBMS bereitstellen soll | Eigenschaften, an denen man prüft, ob ein Produkt „relational“ heißen darf (setzen das relationale Modell voraus) |
| Überschneidung (u. a.) | Katalog, Konsistenzüberwachung, Operationen, Benutzersichten, Transaktionen | Regel 4, Regel 10, Regel 5 (einschließlich Transaktionsgrenzen), Regel 6 |

Bei „Codds Regeln“ also sagen, welche Liste gemeint ist. **Nicht verwechseln** mit Codds zwölf Bewertungsregeln für **OLAP**-Analysewerkzeuge (*Online Analytical Processing*) von 1993, die mit beiden Listen nichts zu tun haben.

## Benutzerrollen

Eine **Rolle** beschreibt eine Tätigkeit, keine Person: Eine Person kann mehrere Rollen haben, eine Gruppe eine Rolle ausfüllen. Wie fein man Rollen unterteilt und gruppiert, unterscheidet sich zwischen Darstellungen; hier nach Nutzen, Entwickeln, Betreiben.

**Nutzen**

- **Endnutzer** (Endbenutzer, *end users*) arbeiten über fertige Programme und Werkzeuge (Masken, Berichte, Abfrage-Assistenten), ohne selbst SQL zu können, z. B. die Vorsitzende, die sich offene Beträge anzeigen lässt.
- *Variante:* Manche Lehrbücher unterteilen die Endnutzer weiter in **Anwendungsnutzer**, die nur fertige Masken bedienen (gelegentlich *naive users* genannt), und **versierte Nutzer** (*sophisticated users*), die ihre Abfragen selbst formulieren. In der Einteilung dieses Kurses zählt das eigene Schreiben von Abfragen zur Entwicklung.

**Entwickeln**

- **Systemanalytiker und Datenbankdesigner** (Datenmodellierer) erheben Anforderungen, grenzen die Miniwelt ab, entwerfen ER-Modell und Schema (t03, t04).
- **Softwarearchitekten** legen den Aufbau der Anwendung fest, etwa Schichten und Datenbankanbindung (t13).
- **Anwendungsentwickler** (Anwendungsprogrammierer, *application programmers*) schreiben Programme mit Datenbankzugriff und formulieren SQL, auch Ad-hoc-Abfragen, z. B. der Kassenwart, der im mitgelieferten Client selbst die offenen Beträge summiert.

**Betreiben**

- Der **Datenbankadministrator** (DBA, *database administrator*) sorgt für zuverlässigen Betrieb: *Aufbau* (DBMS und Clients installieren, aktualisieren), *Entwurf* (Schema umsetzen und anpassen, Sichten einrichten), *Sicherheit* (Konten, Rechte), *Betrieb* (Verfügbarkeit, Antwortzeiten, Wartung, z. B. Index gegen Engpässe), *Notfall* (Sicherungen, Recovery).

**Außerhalb der einzelnen Datenbank**

- **DBMS-Entwickler** bauen die DBMS-Software selbst, z. B. die Teams hinter Firebird oder PostgreSQL.
- Manche Darstellungen nennen zusätzlich einen **Datenadministrator**, der fachliche und rechtliche Anforderungen an die Daten verantwortet, etwa den Datenschutz.

## Auf einen Blick

- Dateien je Anwendung: Redundanz, Inkonsistenz, verlorene Änderungen, vom Dateiaufbau abhängige Programme. DBS: integrierter Bestand, zentrale Integritätsprüfung, Mehrbenutzerbetrieb, feine Rechte, Datensicherung, Datenunabhängigkeit.
- Unkontrollierte Redundanz führt zu Inkonsistenz; kontrollierte (Index, Replikat, Backup) hat Zweck und geregelten Umgang.
- DBS = DBMS + Datenbank (Anwendungsdaten und Data Dictionary). Das DBMS definiert, konstruiert und manipuliert sie. Eine Datenbankanwendung nutzt das DBS, gehört nicht dazu.
- Daten = dargestellte Information, Information = interpretierte Daten, Wissen = vernetzte Information, die beim Problemlösen hilft. Pyramidenmodelle unterscheiden sich (Zeichen als Basis oder Weisheit als Spitze).
- Persistent = überdauert Programmende und Neustart; transient = nur während des Programmlaufs. Persistent heißt nicht unveränderlich.
- Miniwelt (Diskursbereich) = zweckbezogener Weltausschnitt samt Regeln. Schema = intensionale Ebene (Struktur, DDL, selten geändert), Ausprägung = extensionale Ebene (Bestand zu einem Zeitpunkt, DML, ständig geändert).
- Das Data Dictionary enthält die Metadaten, vom DBMS gepflegt, in relationalen Systemen selbst als Tabellen.
- Neun Anforderungen nach Codd: Integration, Operationen (Sprache), Katalog, Benutzersichten, Konsistenzüberwachung (Integritätssicherung), Zugriffskontrolle (Datenschutz), Transaktionen, Synchronisation (Mehrbenutzerfähigkeit), Datensicherung (Recovery).
- Zwölf Regeln (gezählt 0 bis 12): Kriterien dafür, dass ein DBMS relational ist. Nicht mit Codds OLAP-Regeln verwechseln.
- Rollen sind Tätigkeiten: Endnutzer; Systemanalytiker/Datenbankdesigner, Softwarearchitekt, Anwendungsentwickler; DBA; DBMS-Entwickler.
