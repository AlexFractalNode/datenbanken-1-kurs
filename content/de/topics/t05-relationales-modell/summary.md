---
id: t05
lang: de
title: Relationales Modell & Integrität
order: 5
status: reviewed
reviews: [fach, aufgaben, leak]
sources:
  - id: wpen-relational-model
    ref: "Abschnitte zu Relation, Tupel, Attribut, Domäne (heading/body, degree, cardinality), Eigenschaften (keine Duplikate, keine Ordnung, atomare Werte), „Keys“ (candidate, primary, alternate, foreign key auf candidate key) und „Integrity constraints“ (beliebige Bedingungen, Key- und Foreign-Key-Constraints als häufigste Fälle)"
  - id: wp-relation-datenbank
    ref: "Abschnitte „Relationen als Tabellen“ und „Definition“ (Teilmenge des kartesischen Produkts der Wertebereiche, Grad/Stelligkeit, Kardinalität, keine Duplikate, Abweichung von SQL)"
  - id: wp-relationale-datenbank
    ref: "Abschnitte „Grundlegende Konzepte“, „Datenbankschema und Modellierung“ und „Gegenüberstellung von Grundbegriffen“ (Relation/Tabelle, Tupel/Zeile, Attribut/Spalte)"
  - id: wikibooks-en-relational-database-design
    ref: "Kapitel „Basic Concepts“ (relation, tuple, attribute, domain, arity, cardinality; https://en.wikibooks.org/wiki/Relational_Database_Design/Basic_Concepts) und „Constraints“ (Primary keys, Foreign keys, Other Constraints; https://en.wikibooks.org/wiki/Relational_Database_Design/Constraints)"
  - id: watt-database-design-2e
    ref: "Kap. 7 The Relational Data Model (domain, degree, Eigenschaften einer Tabelle); Kap. 9 Integrity Rules and Constraints (Domain Integrity, Entity Integrity, Referential Integrity, Foreign Key Rules, Enterprise Constraints, Business Rules)"
  - id: wp-schluessel-datenbank
    ref: "Abschnitte „Formale Definition“ (Definiertheit), „Primärschlüssel und Alternativschlüssel“, „Fremdschlüssel“ (kompatible Wertebereiche, Verweis auf Schlüsselkandidat bzw. Alternativschlüssel, zusammengesetzt, Selbstreferenz)"
  - id: wp-referentielle-integritaet
    ref: "Abschnitte „Definitionen“, „Erweiterungen / Besonderheiten“ (Lösch- und Änderungsweitergabe, Selbstreferenz mit NULL, Wertebereichsintegrität als abgegrenzte Integritätsart), „Technische Umsetzung“ (kompatible Datentypen, mehrspaltige Schlüssel)"
  - id: oer-informatik-relationenmodell
    ref: "Abschnitte „Grundbegriffe: Tabellen, Datensätze und Schlüssel“ (PK eindeutig und nie NULL), „Referentielle Integrität“ mit Löschregeln (RESTRICT/NO ACTION, CASCADE, SET NULL), Fremdschlüssel: NULL bei Optionalität und gleicher Datentyp, „Was das Relationenmodell nicht ausdrücken kann“ (Trigger, Anwendung)"
  - id: postgresql-17-docs-sql
    ref: "5.5 Constraints (CHECK bei TRUE oder NULL erfüllt, CHECK nicht über andere Zeilen/Tabellen, PRIMARY KEY = UNIQUE + NOT NULL, UNIQUE mit mehreren NULL, FK auf PK/UNIQUE, FK-Spalten NULL-fähig, MATCH FULL, gleiche Anzahl und Typen, referenzielle Aktionen): https://www.postgresql.org/docs/17/ddl-constraints.html ; Kap. 37 Triggers; ergänzend aus derselben Dokumentation (außerhalb Teil II) Appendix D.2 Unsupported Features (CREATE ASSERTION nicht unterstützt): https://www.postgresql.org/docs/17/unsupported-features-sql-standard.html"
  - id: postgresql-17-docs-sql-commands
    ref: "CREATE DOMAIN (VALUE im CHECK, TRUE oder UNKNOWN erfüllt, eine Regel für viele Spalten): https://www.postgresql.org/docs/17/sql-createdomain.html ; CREATE TABLE (CHECK ohne Unterabfragen): https://www.postgresql.org/docs/17/sql-createtable.html"
  - id: firebird-30-language-reference
    ref: "Kap. 5.3.1 CREATE DOMAIN (CHECK mit VALUE, nur FALSE wird abgewiesen; Beispiel mit Unterabfrage im Domänen-CHECK); Kap. 5.4.1 CREATE TABLE, Constraints (PRIMARY KEY mit NOT-NULL-Spalten, UNIQUE mit NULL, FOREIGN KEY auf PK oder UNIQUE, ohne Spaltenangabe PK, ON DELETE/ON UPDATE: NO ACTION (Standard), CASCADE, SET DEFAULT, SET NULL; Spalten- und Tabellen-Constraints; CHECK geprüft bei INSERT/UPDATE der Zeile); Kap. 5.7.1 CREATE TRIGGER (BEFORE/AFTER, INSERT/UPDATE/DELETE); Kap. 5.15 CREATE EXCEPTION"
  - id: wp-integritaetsbedingung
    ref: "Abschnitt „Definition“ (Annahmen über Daten wie Datentyp, Wertebereich, Abhängigkeiten; konsistenter Zustand erfüllt alle Bedingungen; Prüfung durch das System statt nur durch Programmierer; Reaktion durch Unterbinden der Änderung oder Folgeänderungen, Verweis auf Trigger) und „Beispiele“ › Datenbanken (Schlüssel, Fremdschlüssel)"
  - id: sqlite-documentation
    ref: "Foreign Key Support (Abschn. 1 NULL im Kindschlüssel, 2 Aktivierung per PRAGMA foreign_keys, 3 Elternschlüssel PK oder UNIQUE, 4.1 zusammengesetzte Fremdschlüssel, 4.3 ON DELETE/ON UPDATE): https://www.sqlite.org/foreignkeys.html"
  - id: wp-datenbanktrigger
    ref: "Abschnitt „Eigenschaften“ (Auslösung bei INSERT/UPDATE/DELETE, BEFORE/AFTER, Einsatz für Integritätsprüfungen)"
  - id: wpen-transition-constraint
    ref: "Kurzartikel: Übergangsbedingung verhindert einen Zustand, der wegen des vorherigen unmöglich ist; ergänzt Kriterien an einzelne Zustände (dynamisch gegenüber statisch, ohne diese Begriffe)"
  - id: hsqldb-guide-schemas
    ref: "Abschnitt „Assertions“ (ASSERTION als eigenständiges Schemaobjekt mit Suchbedingung, in HyperSQL nicht unterstützt) und CREATE ASSERTION (Syntax mit CHECK): https://hsqldb.org/doc/guide/databaseobjects-chapt.html#dbc_assertions"
---

# Relationales Modell & Integrität

## Lernziele

Nach diesem Thema kannst du …

- Relation, Tupel, Attribut, Domäne, Grad und Kardinalität formal und in der Tabellensicht erklären und an einer Tabelle ablesen,
- die Eigenschaften einer Relation (keine Duplikate, keine Ordnung, atomare Werte) begründen und sagen, wo SQL-Tabellen davon abweichen,
- Entitäts-, referenzielle, Domänen- und benutzerdefinierte Integrität unterscheiden und zu jeder ein eigenes Beispiel mit passendem Sicherungsmittel nennen,
- für eine konkrete Änderung vorhersagen, ob das DBMS sie ausführt oder abweist – und welche Bedingung dabei greift,
- deklarative und prozedurale Integritätssicherung vergleichen und begründen, wann ein Trigger nötig ist,
- ein Schema auf die Eigenschaften seiner Fremdschlüssel prüfen: Verweisziel, Datentyp, NULL-Fähigkeit, referenzielle Aktion.

## Worum es geht

Das **relationale Modell** (*relational model*, E. F. Codd 1970) legt fest, wie Daten logisch aussehen – als Relationen – und welche Regeln sie immer erfüllen müssen (**Integrität**). Die Übersetzung aus dem ER-Modell steht in t06.

Laufendes Beispiel ist die Musikschul-Datenbank (`db/musikschule`) in der Kurzschreibweise von t06/t07: Primärschlüssel unterstrichen, Fremdschlüssel mit Pfeil auf die Zieltabelle. *Notationsvarianten:* Andere Darstellungen hängen `(PK)`, `(FK)` an die Spalte oder markieren Fremdschlüssel gestrichelt, kursiv oder mit einem vorangestellten Zeichen wie `↑` oder `#` (siehe t06). Inhaltlich ist das gleich.

Auszug (weitere Spalten und Tabellen wie `schueler`, `instrument`, `termin`, `ausleihe`, `vertretung`, `zahlung`: README der Datenbank):

- person(<u>person_id</u>, vorname, nachname, geburtsdatum, email, telefon, ort)
- lehrkraft(<u>person_id → person</u>, eingestellt_am, stundensatz, hauptinstrument_id → instrument)
- raum(<u>raum_id</u>, bezeichnung, etage, plaetze, hat_klavier)
- kurs(<u>kurs_id</u>, titel, instrument_id → instrument, lehrkraft_id → lehrkraft, raum_id → raum, niveau, max_teilnehmer, gebuehr_monat, startdatum, enddatum)
- belegung(<u>schueler_id → schueler, kurs_id → kurs</u>, angemeldet_am, abgemeldet_am, rabatt_prozent)

## Relation, Tupel, Attribut, Domäne

| Begriff | Tabellensicht | englisch |
|---|---|---|
| Relation | Tabelle | *relation* |
| Tupel | Zeile, Datensatz | *tuple* |
| Attribut | Spalte | *attribute* |
| Domäne (Wertebereich) | erlaubte Werte einer Spalte | *domain* |
| Relationenschema | Tabellenkopf: Name, Spalten, Domänen | *relation schema* |
| Grad (Stelligkeit) | Anzahl der Spalten | *degree*, *arity* |
| Kardinalität | Anzahl der Zeilen | *cardinality* |

**Formal.** Eine **Domäne** D ist eine Menge zulässiger, atomarer Werte. Ein **Relationenschema** R(A₁, …, Aₙ) ordnet jedem Attribut Aᵢ eine Domäne Dᵢ = dom(Aᵢ) zu. Eine **Relation** r über R ist eine Teilmenge des kartesischen Produkts dieser Domänen, r ⊆ D₁ × D₂ × … × Dₙ: Jedes Tupel hat genau einen Wert aus Dᵢ je Attribut, und gespeichert ist nur die Auswahl, die die Miniwelt gerade beschreibt.

**Beispiel** (Werte zur Illustration, nicht aus den Seed-Daten):

| raum_id | bezeichnung | etage | plaetze | hat_klavier |
|---|---|---|---|---|
| 1 | Saal | 0 | 30 | TRUE |
| 2 | Studio A | 1 | 4 | TRUE |
| 3 | Probenkeller | -1 | 12 | FALSE |

Grad = 5, Kardinalität = 3. dom(hat_klavier) = {TRUE, FALSE}; dom(plaetze) sind die positiven ganzen Zahlen, obwohl `SMALLINT` auch −3 zuließe – **eine Domäne kann enger sein als der Datentyp.**

**Schema und Ausprägung** (t05-c006): Das Relationenschema bleibt meist stabil, die **Ausprägung** (gespeicherte Tupel) ändert sich laufend. Alle Relationenschemata samt Integritätsbedingungen bilden das **Datenbankschema** (*database schema*; Musikschule: elf), die **relationale Datenbank** je eine Ausprägung dazu.

**Verwechslungsgefahr:** Die Kardinalität einer Relation ist nicht die eines Beziehungstyps (t04, 1:n; t05-c005); „Relation“ meint die mathematische Relation, nicht „Beziehung“ (*relationship*).

## Eigenschaften einer Relation

Weil eine Relation eine Menge ist, gilt:

1. **Keine doppelten Tupel** – daher hat jede Relation mindestens einen Schlüsselkandidaten (t05-c008).
2. **Keine Reihenfolge der Tupel** – ein Tupel findet man über einen Schlüssel, nicht über seine Position.
3. **Keine Reihenfolge der Attribute** – Zugriff über den (eindeutigen) Namen.
   *Variante:* In der rein mathematischen Schreibweise r ⊆ D₁ × … × Dₙ ist ein Tupel eine geordnete Liste, die Position zählt also. Darstellungen mit benannten Attributen fassen ein Tupel als Zuordnung „Attributname → Wert“ auf; dann spielt die Spaltenfolge keine Rolle. Inhaltlich beschreiben beide dasselbe.
4. **Atomare Werte aus einer Domäne**, keine Listen – die 1. Normalform (t07).

**SQL-Tabellen weichen ab** (t05-c009): Duplikate ohne `PRIMARY KEY`/`UNIQUE` (Multimengen, t08), feste Spaltenfolge, offene Zeilenfolge ohne `ORDER BY`, und `NULL` – kein Domänenelement, Grund der dreiwertigen Logik (t10).

## Integritätsbedingungen im Überblick

Eine **Integritätsbedingung** (*integrity constraint*) ist eine Regel, die jeder zulässige Zustand der Datenbank erfüllen muss; sie gehört zum Schema. Sind alle erfüllt, ist die Datenbank **konsistent**. Das DBMS weist jede Änderung zurück, die eine Bedingung verletzen würde.

| Art | Leitfrage | typisches Mittel | Beispiel Musikschule |
|---|---|---|---|
| Entitätsintegrität | Ist jedes Tupel eindeutig identifizierbar? | `PRIMARY KEY` | PK (schueler_id, kurs_id) in `belegung` |
| referenzielle Integrität | Zeigt jeder Verweis auf etwas Vorhandenes? | `FOREIGN KEY` | `kurs.lehrkraft_id → lehrkraft` |
| Domänenintegrität | Liegt jeder Wert im erlaubten Bereich? | Datentyp, `NOT NULL`, `CHECK` auf eine Spalte, `CREATE DOMAIN` | `niveau` nur aus drei Stufen |
| benutzerdefinierte Integrität | Gilt die fachliche Regel? | `CHECK` über mehrere Spalten, Trigger | `enddatum >= startdatum`, Kursgröße |

*Varianten bei Einteilung und Namen:*
- **Kurznamen** nach dem Gegenstand der Regel: **Primärschlüssel-**, **Fremdschlüssel-**, **Attributbedingung**; die Domänenintegrität heißt auch **Wertebereichsintegrität**. Die Abgrenzung ist nicht überall gleich: „Primärschlüsselbedingung“ meint mitunter nur die Festlegung höchstens eines Primärschlüssels.
- **Vierte Art:** auch **Geschäftsregeln** (*business rules*), in englischen Lehrbüchern *enterprise constraints*. Manche Lehrbücher sagen **intrarelationale Integrität** – dem Wort nach nur Regeln innerhalb einer Relation; dieser Kurs zählt auch tabellenübergreifende Regeln (Fall 2 unten) dazu.
- **„Semantische“ und „logische Integrität“ sind uneinheitlich:** „Semantisch“ meint mal die benutzerdefinierte, mal die Domänenintegrität, mal als Oberbegriff „die Daten stimmen mit der Realität überein“ im Gegensatz zur physischen Integrität unbeschädigter Speicherstrukturen (t01). „Logische Integrität“ steht teils für die vierte Art, teils für diese Ebene. Dieser Kurs nutzt beide nur als Oberbegriff; wer sie anders benutzt, sollte die gemeinte Art dazusagen.
- Manche fassen alle Wertebeschränkungen unter „Domänenintegrität“, andere führen Schlüsseleindeutigkeit als eigene Art; wo `UNIQUE` hingehört, ist daher uneinheitlich. Dieser Kurs sagt **Eindeutigkeitsbedingung** (`UNIQUE`-Constraint).
- Ein `NOT NULL` außerhalb des Primärschlüssels zählt hier zur Domänenintegrität: Die Spalte lässt die Markierung NULL nicht zu.
- „Referentiell“ (z. B. Wikipedia) und „referenziell“ (dieser Kurs) sind gleichwertige Schreibweisen.

## Entitätsintegrität

**Regel:** Jede Relation hat einen Primärschlüssel; seine Werte sind eindeutig, und **kein** Attribut des Primärschlüssels ist NULL.

Der PK ist die „Adresse“ des Tupels, auch für Fremdschlüssel; mit NULL („unbekannt“) wäre es weder unterscheidbar noch referenzierbar. Das gilt für **jeden Teil**: In `belegung` sind (17, NULL) und ein zweites (17, 3) unzulässig.

*Variante:* In der engen Fassung mancher Lehrbücher verlangt die Entitätsintegrität nur das NULL-Verbot im Primärschlüssel; die Eindeutigkeit folgt dort schon aus der Schlüsseleigenschaft. Andere Quellen nehmen beides auf – wer beide Teile nennt, liegt mit jeder Fassung richtig.

Sie gilt nur für gespeicherte Basistabellen, nicht für Abfrageergebnisse oder Sichten (t05-c028).

**In SQL:** `PRIMARY KEY` = „eindeutig und nicht NULL“, höchstens einer je Tabelle, aber nicht erzwungen – Tabellen ohne PK verletzen die Entitätsintegrität des Modells. Wann das DBMS das `NOT NULL` selbst ergänzt: t05-c029.

**Weitere Schlüsselkandidaten** prüft das DBMS nur, wenn sie mit `UNIQUE` **und** `NOT NULL` deklariert sind (`raum.bezeichnung`). `UNIQUE` ohne `NOT NULL` (`person.email`) ist nur eine **Eindeutigkeitsbedingung**; zu NULL darin (Firebird 3 ≠ PostgreSQL bei Teil-NULL): t05-c013, t05-c030.

## Referenzielle Integrität

**Regel:** Zu jedem Fremdschlüsselwert, der nicht NULL ist, gibt es in der referenzierten Relation ein Tupel mit genau diesem Schlüsselwert – keine Verweise ins Leere (*dangling references*, verwaiste Zeilen).

In relationaler Algebra (t08) für die Pflichtspalte `kurs.lehrkraft_id` (bei NULL-fähigen FKs nur für Tupel mit Wert):

π_{lehrkraft_id}(kurs) ⊆ ρ_{lehrkraft_id←person_id}(π_{person_id}(lehrkraft))

**Gefährliche Änderungen.** Die referenzierte Tabelle heißt **Eltern**tabelle (*parent*), die verweisende **Kind**tabelle (*child*); gleichwertig: referenzierte/referenzierende Relation, Master-/Detailtabelle, in manchen Texten Vater-/Mutterrelation.

| Operation | Tabelle | Gefahr | Beispiel |
|---|---|---|---|
| `INSERT` | Kind | Wert ohne Gegenstück | Kurs mit `lehrkraft_id = 99` |
| `UPDATE` des FK | Kind | neuer Wert ohne Gegenstück | `raum_id` eines Kurses auf 42 |
| `DELETE` | Eltern | Verweise bleiben zurück | belegten Raum löschen |
| `UPDATE` des Schlüssels | Eltern | alte Verweise zeigen ins Leere | `raum_id` 3 wird 30 |

Harmlos sind `INSERT` in die Eltern- und `DELETE` in der Kindtabelle – außer bei rekursiven Fremdschlüsseln, wo auch ein `DELETE` Verweise ins Leere erzeugen kann. Kindseitig weist das DBMS ab, elternseitig weist es ab oder führt eine **referenzielle Aktion** aus.

## Domänenintegrität

**Regel:** Jeder Attributwert liegt in der Domäne seines Attributs.

Mittel von grob nach fein: **Datentyp/Länge** (`DATE`, `VARCHAR(30)`), **`NOT NULL`**, **Spalten-`CHECK`** (`plaetze > 0`, `rabatt_prozent BETWEEN 0 AND 50`), **`CREATE DOMAIN`** (Typ + Regel für alle Spalten der Domäne):

```sql
CREATE DOMAIN d_betrag AS NUMERIC(8,2) CHECK (VALUE >= 0);
CREATE DOMAIN d_niveau AS VARCHAR(16)
  CHECK (VALUE IN ('Anfaenger', 'Mittelstufe', 'Fortgeschritten'));
```

`stundensatz`, `gebuehr_monat`, `leihgebuehr` und `betrag` haben die Domäne `d_betrag`; `VALUE` steht für den geprüften Wert. Auch der Datentyp grenzt nicht immer so genau ab, wie er aussieht (Firebird-3-`NUMERIC`: t05-c031).

*Variante zu `DEFAULT`:* Manche Darstellungen zählen den Spaltenvorgabewert (`DEFAULT`) zu den Mitteln der Domänenintegrität, weil er für einen zulässigen Startwert sorgt. Dieser Kurs nicht: Er füllt nur einen beim `INSERT` weggelassenen Wert auf und lässt jeden anderen, auch unzulässigen Wert durch; absichern muss man weiterhin mit Typ, `NOT NULL` und `CHECK`.

**Achtung NULL:** Ein CHECK ist bei TRUE **oder UNKNOWN** erfüllt (Firebird, PostgreSQL), lässt also NULL durch – bei `leihgebuehr` gewollt („nicht ausleihbar“). Pflichtwerte brauchen `NOT NULL` (`stundensatz d_betrag NOT NULL`).

## Benutzerdefinierte Integrität

**Regel:** alle übrigen fachlichen Regeln der Miniwelt, die weder aus Schlüsseln noch aus einzelnen Domänen folgen; sie stammen aus den Anforderungen und werden beim Entwurf festgehalten. Über die Umsetzung entscheidet die **Reichweite** (weitere Beispiele: t05-c032):

1. **Eine Zeile, mehrere Spalten** (`enddatum >= startdatum`; eine Zahlung gehört nie zugleich zu Kurs und Ausleihe): `CHECK`, deklarativ, in `db/musikschule` schon angelegt:

   ```sql
   ALTER TABLE zahlung ADD CONSTRAINT ck_zahlung_bezug
     CHECK (kurs_id IS NULL OR ausleihe_id IS NULL);
   ```
2. **Mehrere Zeilen oder Tabellen** (höchstens `max_teilnehmer` aktive Belegungen je Kurs): `UNIQUE` und `FOREIGN KEY` kennen keine Obergrenzen > 1 und keine Zeitraumvergleiche, ein CHECK sieht nur die eigene Zeile. PostgreSQL verbietet Unterabfragen im CHECK, Firebird 3 prüft sie nur bei Änderung der eigenen Zeile – nicht zuverlässig (t05-c020, Typische Fehler Nr. 8). Standard-**Zusicherungen** (`CREATE ASSERTION`, an keine Tabelle gebunden) setzen beide nicht um. Also: Trigger oder Anwendungsprüfung.
3. **Über Änderungen** (alt/neu), z. B. „der Stundensatz darf nicht sinken“: Ein Constraint sieht nur den neuen Zustand, nötig ist ein Trigger mit `OLD` und `NEW`.

**Statisch und dynamisch (Variante in manchen Lehrbüchern)** – eine zusätzliche Einteilung danach, worauf sich eine Bedingung bezieht:
- **Statische Integritätsbedingungen** (Zustandsbedingungen) muss jeder einzelne gespeicherte Zustand erfüllen: Fälle 1 und 2, ebenso Entitäts-, referenzielle und Domänenintegrität.
- **Dynamische Integritätsbedingungen** (Übergangsbedingungen) betreffen den Übergang von einem Zustand zum nächsten (Fall 3) und lassen sich nur prüfen, während die Änderung läuft.

Die Einteilung liegt quer zu den vier Arten.

Genaue Zahlengrenzen und mehrzeilige Regeln drückt das Relationenmodell mit Schlüsseln und Kardinalitäten nicht aus; man notiert sie als Zusatzbedingung zum Schema (t06).

## Deklarative vs. prozedurale Integritätssicherung

**Deklarativ:** Die Bedingung steht im Schema (`PRIMARY KEY`, `UNIQUE`, `NOT NULL`, `FOREIGN KEY`, `CHECK`, `DOMAIN`); man beschreibt, **was** gelten soll, das DBMS prüft bei jeder betroffenen Änderung selbst. In `CREATE TABLE` als Spalten- oder Tabellenbedingung (t05-c033).

**Prozedural** (in diesem Kurs): Ein Programm legt fest, **wie** geprüft wird – Stored Procedures, Anwendungscode und vor allem **Trigger**, die bei `INSERT`, `UPDATE` oder `DELETE` automatisch `BEFORE` oder `AFTER` der Änderung laufen. Sie brechen per Fehler ab (Firebird: `EXCEPTION`) oder korrigieren als `BEFORE`-Trigger Werte in `NEW`. Abweisen oder Folgeänderungen sind allgemein die Reaktionen auf drohende Verletzungen; `CASCADE` & Co. sind die deklarative Form der Folgeänderung.

*Variante:* Manche Darstellungen definieren „prozedurale Integritätsregeln“ enger: genau die Regeln, die den Zustand vor und nach einer Änderung vergleichen und sich deshalb nur zur Laufzeit prüfen lassen, also die dynamischen Bedingungen (Fall 3 oben). „Deklarativ / prozedural“ beschreibt dann die Art der Regel, nicht das Mittel. In der Sache passt beides zusammen: Dynamische Regeln brauchen immer ein prozedurales Mittel, im DBMS meist einen Trigger; Trigger dienen aber auch statischen Regeln über mehrere Zeilen.

| | deklarativ | prozedural (Trigger) |
|---|---|---|
| Form | im Schema, sichtbar | Code (PSQL, PL/pgSQL …), verborgen |
| Reichweite | Schlüssel, Verweise, eine Zeile | mehrere Zeilen/Tabellen, alt/neu |
| Aufwand, Fehlerrisiko | gering | höher: alle auslösenden Operationen bedenken |

**Faustregel:** Was deklarativ geht, deklarativ; Trigger für den Rest. Prüfung **nur** in der Anwendung ist am schwächsten (t05-c021). Auch Deklaratives wirkt nur, wenn das DBMS es durchsetzt: SQLite prüft Fremdschlüssel erst nach `PRAGMA foreign_keys = ON`.

Skizze eines Triggers für die Kursgröße (Firebird 3, PSQL, läuft nicht in PostgreSQL; Details in t12):

```sql
CREATE EXCEPTION ex_kurs_voll 'Kurs ist bereits voll belegt';

SET TERM ^ ;
CREATE TRIGGER trg_belegung_kapazitaet FOR belegung
ACTIVE BEFORE INSERT POSITION 0
AS
  DECLARE VARIABLE belegt INTEGER;
  DECLARE VARIABLE maximum SMALLINT;
BEGIN
  IF (NEW.abgemeldet_am IS NULL) THEN
  BEGIN
    SELECT COUNT(*) FROM belegung
     WHERE kurs_id = NEW.kurs_id AND abgemeldet_am IS NULL
      INTO :belegt;
    SELECT max_teilnehmer FROM kurs
     WHERE kurs_id = NEW.kurs_id
      INTO :maximum;
    IF (belegt >= maximum) THEN
      EXCEPTION ex_kurs_voll;
  END
END^
SET TERM ; ^
```

Die äußere Bedingung prüft nur aktive Belegungen. Der Trigger fängt aber nur `INSERT` ab und ist bei gleichzeitigen Anmeldungen nicht sicher (t05-c034) – der Preis prozeduraler Lösungen.

## Eigenschaften von Fremdschlüsseln

Ein **Fremdschlüssel** (*Foreign Key*) ist ein Attribut oder eine Attributkombination, deren Werte auf einen Schlüssel einer anderen oder derselben Relation verweisen (Abbildung von Beziehungen: t06). Für ihn gilt:

1. **Verweisziel ist ein Schlüssel der Zieltabelle:** im Modell ein Schlüsselkandidat, meist der PK; in SQL `PRIMARY KEY` oder `UNIQUE`, ohne Spaltenangabe der PK (t05-c022). `instrument.bezeichnung` (`NOT NULL UNIQUE`) ginge, `person.nachname` nicht. Beim `UNIQUE`-Ziel gehört im Modell `NOT NULL` dazu, SQL verlangt es nicht.

   *Variante:* Viele Einführungen definieren den Fremdschlüssel ausschließlich über den Primärschlüssel der referenzierten Relation – als Modell-Lesart vollständig richtig, deckt den Normalfall ab. Die DBMS lassen zusätzlich `UNIQUE`-Ziele zu.
2. **Gleiche Domäne:** kompatibler Typ, zusammengesetzt gleich viele, paarweise passende Spalten; der Name darf abweichen und folgt oft der Rolle (`kurs.lehrkraft_id → lehrkraft.person_id`; t05-c023, Typische Fehler Nr. 6).
3. **NULL-fähig, wenn nicht anders festgelegt:** NULL heißt „kein Verweis“, wird nicht geprüft und bildet optionale Beziehungen ab (`kurs.raum_id` bei wechselndem Raum); Pflicht bekommt `NOT NULL` (`kurs.lehrkraft_id`). Teil-NULL in zusammengesetzten FKs vermeidet man (t05-c035).
4. **Nicht eindeutig**, erst `UNIQUE` macht 1:1 daraus (t05-c024, t06).
5. **Kann (Teil des) Primärschlüssel(s) sein** (`belegung`, `lehrkraft.person_id → person`), dann nie NULL.
6. **Kann auf die eigene Tabelle zeigen**, mehrere FKs auf dieselbe Tabelle sind möglich (`vertretung.lehrkraft_id`, `vertreter_id` → `lehrkraft`; t06).
7. **Referenzielle Aktionen** (*referential actions*) legen mit `ON DELETE`/`ON UPDATE` fest, was beim Löschen oder Ändern der Elternzeile passiert (t09):

| Aktion | Wirkung | Musikschule |
|---|---|---|
| `NO ACTION` (Voreinstellung) | ablehnen, solange Verweise bestehen | `kurs.lehrkraft_id` |
| `CASCADE` | Kindzeilen mitlöschen bzw. Wert nachziehen | `lehrkraft → person`, `belegung → kurs` |
| `SET NULL` | FK auf NULL; Spalte muss NULL erlauben | `kurs.raum_id` |
| `SET DEFAULT` | FK auf seinen Default | nicht genutzt |

**Ketten.** Aktionen setzen sich über mehrere Fremdschlüssel fort; scheitert ein Schritt (z. B. auch `SET NULL` auf einer `NOT NULL`-Spalte), wird die **ganze** Anweisung zurückgenommen (Beispiel: t05-c026; t09, t11).

`RESTRICT` gibt es in PostgreSQL, SQLite und im SQL-Standard, **nicht in Firebird 3**. In PostgreSQL unterscheiden sich `RESTRICT` und `NO ACTION` nur bei aufschiebbaren Constraints; manche Quellen behandeln beide als gleichwertig.

## Auf einen Blick

- Relation = Tupelmenge, r ⊆ D₁ × … × Dₙ; Domäne oft enger als der Datentyp. Grad = Attribut-, Kardinalität = Tupelanzahl (nicht 1:n).
- Keine Duplikate, keine Reihenfolge, atomare Werte; SQL weicht ab.
- Entität: PK eindeutig, kein Teil NULL; SQL erzwingt keinen PK. Alternativschlüssel = `UNIQUE` + `NOT NULL`.
- Referenziell: Jeder FK-Wert ≠ NULL hat ein Gegenstück; kritisch sind INSERT/UPDATE im Kind, DELETE/Schlüssel-UPDATE in den Eltern.
- Domäne: Typ, NOT NULL, Spalten-CHECK, DOMAIN; CHECK lässt UNKNOWN (NULL) durch.
- Benutzerdefiniert: einzeilig per CHECK, sonst (mehrzeilig, tabellenübergreifend, alt/neu) per Trigger; `CREATE ASSERTION` fehlt in Firebird 3 und PostgreSQL.
- Deklarativ vor prozedural; Trigger decken alle auslösenden Änderungen ab; Anwendungsprüfungen sind umgehbar.
- FK: Ziel PK oder UNIQUE, gleiche Domäne, NULL-fähig oder NOT NULL, nicht eindeutig. NO ACTION (Default), CASCADE, SET NULL, SET DEFAULT; kein RESTRICT in Firebird 3. Scheitert ein Kaskadenschritt, fällt die ganze Anweisung.
