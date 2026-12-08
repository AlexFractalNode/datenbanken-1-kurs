---
id: t09
lang: de
title: SQL-Grundlagen & DDL
order: 9
status: reviewed
reviews: [fach, aufgaben, leak]
sources:
  - id: firebird-30-language-reference
    ref: "Kap. 2 SQL Language Structure (Bezeichner ohne Anführungszeichen in Großbuchstaben, Kommentare); Syntax-Notation der Referenz mit [ ] und { | }; Kap. 3 Character Data Types (Kollationen, z. B. UNICODE_CI); Kap. 3 Data Types and Subtypes (SMALLINT/INTEGER/BIGINT, NUMERIC/DECIMAL bis 18 Stellen mit Speicherung als Ganzzahltyp, FLOAT/DOUBLE PRECISION, CHAR/VARCHAR/NCHAR mit Byte-Obergrenze 32 767 bzw. 32 765, DATE/TIME/TIMESTAMP mit 1/10 000 s, BOOLEAN seit 3.0, BLOB-Subtypen TEXT/BINARY, Zeichensatz OCTETS); Kap. 5.3 CREATE/ALTER DOMAIN (DEFAULT, NOT NULL nicht überschreibbar, ein CHECK mit VALUE ohne Namen; Empfehlung NULL-fähige Domäne); Kap. 5 CREATE DATABASE (CREATE SCHEMA als Synonym); Kap. 5.4.1 CREATE TABLE (Spalten- und Tabellen-Constraints, Constraint-Namen bis 31 Zeichen, zugehörige Indexe mit datenbankweit eindeutigem Namen, UNIQUE mit NULL bei mehrspaltigen Schlüsseln, DEFAULT nur Literal/NULL/Kontextvariable, Identity ohne DEFAULT/COMPUTED und ohne Umwandlung, START WITH als Wert vor der ersten Nummer, FK-Aktionen NO ACTION/CASCADE/SET DEFAULT/SET NULL mit Default zum Zeitpunkt der FK-Definition, CHECK mit Unterabfragen); Kap. 5.4.2 ALTER TABLE (ADD ohne COLUMN, DROP, DROP CONSTRAINT, ALTER COLUMN TO/TYPE/POSITION/SET DEFAULT/DROP DEFAULT/SET bzw. DROP NOT NULL/RESTART; Umbenennen nicht bei Spalten in Constraints, Triggern, Prozeduren, Sichten; NOT NULL ohne DEFAULT scheitert bei gefüllter Tabelle; Identity nicht zu gefüllter Tabelle; neuer CHECK prüft Altdaten nicht; keine Typänderung bei PK/UNIQUE/FK-Spalten und bei möglichem Datenverlust; RESTART mit um eins höherem Folgewert); Kap. 5.4.3 DROP TABLE (scheitert bei Abhängigkeiten, keine Zusätze); Kap. 5.14 SEQUENCE (CREATE SEQUENCE/GENERATOR, Startwert 0, INCREMENT, GEN_ID, Bug bei START WITH)"
  - id: postgresql-17-docs-sql
    ref: "4.1 Lexical Structure (Groß-/Kleinschreibung, Kommentare, Semikolon); 5.2 Default Values; 5.5 Constraints (CHECK mit NULL und ohne Unterabfragen, NOT NULL, UNIQUE mit NULLS DISTINCT auch bei mehreren Spalten, PRIMARY KEY erzwingt NOT NULL, FOREIGN KEY mit NO ACTION/RESTRICT/CASCADE/SET NULL/SET DEFAULT, Unterschied NO ACTION/RESTRICT): https://www.postgresql.org/docs/17/ddl-constraints.html ; 5.7 Modifying Tables; Kap. 8 Data Types (numeric: Präzision bis 1000, langsamer als Ganzzahl und Gleitkomma, Überlauf bei zu vielen Stellen; real/double precision als ungefähre Typen; bytea; Bitketten; Zeit mit Mikrosekunden; Zeichensatz der Datenbank gilt für alle Texttypen; FLOAT ohne Angabe = double precision)"
  - id: postgresql-17-docs-sql-commands
    ref: "CREATE TABLE (GENERATED ALWAYS/BY DEFAULT AS IDENTITY, DEFAULT-Ausdrücke), CREATE DOMAIN (mehrere, benennbare Domänen-Constraints; Empfehlung NULL-fähige Domäne), CREATE SEQUENCE (nextval, keine Rückgabe bei Rollback), ALTER TABLE (ADD [COLUMN] mit Default für vorhandene Zeilen, RENAME COLUMN, RENAME TO, ALTER COLUMN TYPE, SET/DROP NOT NULL, ADD/DROP IDENTITY, RESTART, ALTER CONSTRAINT nur für Fremdschlüssel, NOT VALID, RENAME nicht mit anderen Teilbefehlen kombinierbar), CREATE INDEX (Indexname im Schema eindeutig), CREATE DATABASE, CREATE SCHEMA, DROP TABLE (RESTRICT/CASCADE), TRUNCATE; Synopsis-Notation [ ], { | }, … (erklärt im Preface, Abschnitt 3 Conventions: https://www.postgresql.org/docs/17/notation.html)"
  - id: wp-sql
    ref: "Geschichte und Normversionen (SQL-86 bis SQL:2016), Sprachbestandteile (DQL als Teilmenge der DML, DCL als Rechteverwaltung, TCL), Datentypen (FLOAT, REAL, CLOB, BLOB): https://de.wikipedia.org/wiki/SQL"
  - id: wp-data-control-language
    ref: "DCL = Vergabe und Entzug von Berechtigungen, deutsch Datenkontroll- bzw. Datenüberwachungssprache: https://de.wikipedia.org/wiki/Data_Control_Language"
  - id: wikibooks-einfuehrung-in-sql
    ref: "Kapitel „SQL-Befehle“ (DML (1) Daten abfragen, DML (2) Daten speichern, DDL, TCL, DCL); „DDL – Einzelheiten“ (Spaltendefinition, DEFAULT, automatische Zähler mit SEQUENCE in Firebird, ALTER TABLE ohne COLUMN in Firebird, Constraints); „Fremdschlüssel-Beziehungen“ (Optionen NO ACTION, RESTRICT, CASCADE, SET NULL, SET DEFAULT; Einfüge- und Löschreihenfolge): https://de.wikibooks.org/wiki/Einführung_in_SQL:_Fremdschlüssel-Beziehungen"
  - id: oer-informatik-datenbanken
    ref: "SQL DDL (https://oer-informatik.de/sql-ddl-basics): Einteilung DDL/DML/DQL/DCL (DQL oft zur DML gezählt), CREATE TABLE mit benannten Constraints, „Die Reihenfolge zählt“ (Anlegen und Löschen), Autowert-Syntax je DBMS"
  - id: sqlite-documentation
    ref: "Foreign Key Support, Abschnitt 4.3 (NO ACTION als Standard, RESTRICT sofort geprüft, SET NULL, SET DEFAULT, CASCADE): https://www.sqlite.org/foreignkeys.html ; CREATE TABLE (INTEGER PRIMARY KEY, AUTOINCREMENT)"
---

# SQL-Grundlagen & DDL

## Lernziele

Nach diesem Thema kannst du …

- SQL-Anweisungen den Sprachklassen DDL, DML, DQL, DCL und TCL zuordnen und die gängigen Einteilungsvarianten nennen,
- für Attribute passende Datentypen in Firebird 3 wählen und die wichtigsten Unterschiede zu PostgreSQL benennen,
- `CREATE TABLE`-Anweisungen mit benannten Constraints (PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK, NOT NULL) und Defaults von Hand schreiben – in einer gültigen Reihenfolge,
- die Wirkung von `ON DELETE` und `ON UPDATE` an Beispieldaten vorhersagen,
- Identity-Spalten und Sequenzen anlegen und unterscheiden,
- Tabellen mit `ALTER TABLE` ändern, mit `DROP` entfernen und Wertebereiche mit `CREATE DOMAIN` festlegen.

## SQL und seine Sprachklassen

SQL (*Structured Query Language*) ist **deklarativ** (du beschreibst das Ergebnis, den Weg wählt das DBMS) und **mengenorientiert** (`UPDATE fahrstunde SET dauer_min = 90 WHERE schueler_id = 7` ändert alle passenden Zeilen auf einmal). Der Sprachkern ist von ANSI und ISO genormt, jedes DBMS spricht aber einen eigenen **Dialekt**. Referenz im Kurs ist Firebird 3, Vergleichsgröße PostgreSQL.

**Schreibregeln.** Bezeichner ohne Anführungszeichen sind unabhängig von der Schreibweise, Textliterale in `'…'` nicht; ein Apostroph darin wird verdoppelt (`'Rock''n''Roll'`). Kommentare: `-- …`, `/* … */`. Anweisungen enden mit `;`. Im Kurs: Schlüsselwörter groß, Namen klein.

| Klasse | Zweck | Befehle |
| --- | --- | --- |
| **DDL** (*Data Definition Language*) | Struktur anlegen, ändern, löschen | `CREATE`, `ALTER`, `DROP` |
| **DML** (*Data Manipulation Language*) | Zeilen einfügen, ändern, löschen | `INSERT`, `UPDATE`, `DELETE` |
| **DQL** (*Data Query Language*) | Daten lesen | `SELECT` |
| **DCL** (*Data Control Language*) | Rechte vergeben und entziehen | `GRANT`, `REVOKE` |
| **TCL** (*Transaction Control Language*) | Transaktionen steuern | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

> **Einteilungsvarianten:**
>
> - Viele Quellen zählen `SELECT` zur DML (DML = Daten abfragen *und* ändern) und kennen keine eigene DQL.
> - TCL wird nicht überall als eigene Klasse geführt. Manche Darstellungen ordnen `COMMIT` und `ROLLBACK` der DCL zu.
> - **DCL** (deutsch *Datenkontrollsprache* oder *Datenüberwachungssprache*) ist in den offenen Quellen dieses Kurses die Rechtevergabe mit `GRANT` und `REVOKE`. Manche Lehrbücher fassen sie weiter. Dann gehören auch Integritätsregeln, Speicher- und Zugriffsstrukturen (z. B. Indexe), Transaktionen und Datensicherung dazu. Solche Darstellungen setzen die Sprachklassen außerdem in Bezug zur Drei-Ebenen-Architektur (Thema t02).
>
> In der Klausur gibst du an, welche Einteilung du verwendest.

Faustregel: Ändert die Anweisung das **Schema**, ist sie DDL, ändert sie den **Inhalt**, DML (`DROP TABLE kunde` gegen `DELETE FROM kunde`). DDL wirkt auf benannte Schemaobjekte: Datenbank, Tabelle, Domäne und Sequenz (dieses Thema), Sicht, Index, Trigger und Prozedur (Thema t12).

## Datentypen

Der Datentyp legt Wertebereich und sinnvolle Operationen einer Spalte fest.

| Gruppe | Firebird 3 | Inhalt | PostgreSQL |
| --- | --- | --- | --- |
| exakte Zahl | `SMALLINT` / `INTEGER` / `BIGINT` | ganze Zahl mit 16 / 32 / 64 Bit | gleich |
| exakte Zahl | `NUMERIC(p,s)`, `DECIMAL(p,s)` | Festkomma: p Stellen, davon s nach dem Komma, p ≤ 18 | p bis 1000 |
| ungefähre Zahl | `FLOAT` / `DOUBLE PRECISION` | Gleitkomma mit 32 Bit (ca. 7 Stellen) / 64 Bit (ca. 15 Stellen) | `REAL` / gleich (`FLOAT` ohne Angabe ist dort 64 Bit) |
| Text | `CHAR(n)` / `VARCHAR(n)` | feste Länge, rechts mit Leerzeichen aufgefüllt / variable Länge; n zählt Zeichen und ist Pflicht | `VARCHAR` auch ohne n |
| großes Objekt | `BLOB SUB_TYPE TEXT` / `BINARY` | langer Text (Norm: *CLOB*) / Binärdaten wie Bild oder PDF (Norm: *BLOB*) | `TEXT` / `BYTEA` |
| Zeit | `DATE` / `TIME` / `TIMESTAMP` | Datum / Uhrzeit / beides | gleich |
| Wahrheitswert | `BOOLEAN` (seit 3.0) | `TRUE`, `FALSE`, `UNKNOWN` (= NULL) | gleich |

**Exakt oder ungefähr.** Ganzzahlen und `NUMERIC` speichern jeden Wert genau, Gleitkommatypen rechnen schnell über riesige Bereiche, aber viele Dezimalbrüche nur näherungsweise: **Genauigkeit gegen Geschwindigkeit und Wertebereich**. Firebird 3 speichert `NUMERIC` als skalierte Ganzzahl, dort kostet Exaktheit kaum Tempo. Also **Geld** als `NUMERIC`, Messwerte als Gleitkomma, **Codes** wie Postleitzahlen als Text (`CHAR(5)` für 01067), sonst der kleinste passende Typ (`SMALLINT` für Minuten).

**NUMERIC(p,s)**: p ist die Gesamtzahl der Stellen (*precision*), s die Zahl der Nachkommastellen (*scale*). Laut Deklaration und Norm fasst `NUMERIC(6,2)` höchstens 9999,99, PostgreSQL weist Größeres ab.

> **Dialekt:** Firebird 3 erzwingt die Präzision **nicht**, fest ist nur s. Es speichert intern eine ganze Zahl (je nach p `SMALLINT`, `INTEGER` oder `BIGINT`) und nimmt in `NUMERIC(6,2)` auch 99 999,99 an. Eine fachliche Obergrenze sichert ein CHECK, der in beiden Systemen gleich wirkt: `CHECK (betrag BETWEEN 0 AND 9999.99)`.

Die höchste Präzision legt jeder Hersteller selbst fest (Firebird 3: 18, PostgreSQL: 1000, andere Quellen nennen andere Werte). Die Firebird-Doku unterscheidet `NUMERIC` (genau wie deklariert) und `DECIMAL` (mindestens wie deklariert), im Verhalten sind beide fast gleich.

## CREATE TABLE mit Constraints

Laufendes Beispiel ist eine Fahrschule: Fahrlehrkräfte geben Fahrstunden, jede Fahrstunde gehört zu einem Fahrschüler.

```sql
CREATE TABLE fahrlehrer (
    fahrlehrer_id INTEGER GENERATED BY DEFAULT AS IDENTITY,
    vorname       VARCHAR(30) NOT NULL,
    nachname      VARCHAR(30) NOT NULL,
    lizenz_nr     VARCHAR(12) NOT NULL,
    CONSTRAINT pk_fahrlehrer PRIMARY KEY (fahrlehrer_id),
    CONSTRAINT uq_fahrlehrer_lizenz UNIQUE (lizenz_nr)
);

CREATE TABLE fahrschueler (
    schueler_id   INTEGER GENERATED BY DEFAULT AS IDENTITY,
    vorname       VARCHAR(30) NOT NULL,
    nachname      VARCHAR(30) NOT NULL,
    klasse        VARCHAR(3) DEFAULT 'B' NOT NULL,
    angemeldet_am DATE DEFAULT CURRENT_DATE NOT NULL,
    CONSTRAINT pk_fahrschueler PRIMARY KEY (schueler_id),
    CONSTRAINT ck_fahrschueler_klasse CHECK (klasse IN ('A', 'A2', 'B', 'BE'))
);

CREATE TABLE fahrstunde (
    stunde_id     INTEGER GENERATED BY DEFAULT AS IDENTITY,
    schueler_id   INTEGER NOT NULL,
    fahrlehrer_id INTEGER,
    beginn        TIMESTAMP NOT NULL,
    dauer_min     SMALLINT DEFAULT 45 NOT NULL,
    CONSTRAINT pk_fahrstunde PRIMARY KEY (stunde_id),
    CONSTRAINT fk_fahrstunde_schueler FOREIGN KEY (schueler_id)
        REFERENCES fahrschueler (schueler_id) ON DELETE CASCADE,
    CONSTRAINT fk_fahrstunde_lehrer FOREIGN KEY (fahrlehrer_id)
        REFERENCES fahrlehrer (fahrlehrer_id) ON DELETE SET NULL,
    CONSTRAINT uq_fahrstunde_termin UNIQUE (schueler_id, beginn),
    CONSTRAINT ck_fahrstunde_dauer CHECK (dauer_min BETWEEN 45 AND 180)
);
```

- **`NOT NULL`**: jede Zeile braucht einen Wert; nur als Spalten-Constraint.
- **`PRIMARY KEY`** (PK): eindeutig und nie NULL, höchstens einer je Tabelle, mit automatischem Index.
- **`UNIQUE`**: kein Wert bzw. keine Kombination doppelt (Alternativschlüssel wie `lizenz_nr`). Einspaltig ist NULL beliebig oft erlaubt. Mehrspaltig mit teilweise NULL weicht Firebird 3 ab: `(1, NULL)` darf dort nur einmal vorkommen, in PostgreSQL beliebig oft. Deshalb liegt `uq_fahrstunde_termin` auf Pflichtspalten und nicht auf der NULL-fähigen `fahrlehrer_id`.
- **`CHECK (bedingung)`**: abgewiesen wird nur bei FALSE, UNKNOWN durch NULL geht durch.
- **`DEFAULT wert`**: Ersatzwert, wenn ein INSERT die Spalte nicht nennt. In Firebird steht er **vor** `NOT NULL` und ist nur ein Literal, `NULL` oder eine Kontextvariable wie `CURRENT_DATE`; PostgreSQL erlaubt Ausdrücke ohne Spaltenbezug und jede Reihenfolge.
- **`FOREIGN KEY … REFERENCES ziel (spalten)`** (FK): jeder Wert ist NULL oder kommt im Ziel vor. Das Ziel ist PK oder UNIQUE und existiert schon (Ausnahme: Selbstbezug). Ohne Spaltenliste gilt der PK des Ziels.

> **Ist DEFAULT ein Constraint? Zwei Sichtweisen.** Die Dokus von Firebird und PostgreSQL führen DEFAULT getrennt von den Constraints, weil er nichts verbietet, sondern nur einen Ersatzwert liefert. Er kann deshalb nie verletzt werden. Andere Darstellungen zählen DEFAULT als Spaltenbedingung zu den deklarativen Integritätsregeln, weil er im Schema festlegt, welche Werte eine Spalte bekommt. Beide Einordnungen sind vertretbar. In der Klausur nennst du die Einordnung und den Unterschied.

**Spalten- oder Tabellen-Constraint.** Ein Spalten-Constraint (*Spaltenbedingung*) steht in der Spaltendefinition, ein Tabellen-Constraint (*Tabellenbedingung*) als eigener Eintrag. Zusammengesetzte Schlüssel und Fremdschlüssel sowie CHECKs über mehrere Spalten gehen nur als Tabellen-Constraint. Die referenzierte Tabelle heißt *Eltern-*, *Vater-* oder *Mastertabelle*, die mit dem FK *Kind-* oder *Detailtabelle*.

**Benennen und Reihenfolge.** Mit `CONSTRAINT name` werden Fehlermeldungen verständlich, und man kann den Constraint gezielt löschen. Im Kurs gelten `pk_`, `fk_`, `uq_`, `ck_` plus Tabellenname, weil Firebird Constraint-Namen datenbankweit eindeutig verlangt. Referenzierte Tabellen legt man zuerst an; verweisen zwei Tabellen aufeinander, kommt ein FK später per `ALTER TABLE … ADD CONSTRAINT` dazu.

## Referenzielle Aktionen ON DELETE / ON UPDATE

Eine referenzielle Aktion legt fest, was mit den **Kindzeilen** passiert, wenn die Elternzeile gelöscht wird (`ON DELETE`) oder ihr Schlüssel sich ändert (`ON UPDATE`).

| Aktion | Wirkung auf die Kindzeilen | Voraussetzung, sonst Fehler |
| --- | --- | --- |
| `NO ACTION` (Standard) | keine – die Anweisung wird abgewiesen, solange Kindzeilen existieren | – |
| `CASCADE` | DELETE: werden mitgelöscht. UPDATE: übernehmen den neuen Schlüssel | – |
| `SET NULL` | FK-Spalte wird NULL | Spalte NULL-fähig |
| `SET DEFAULT` | FK-Spalte wird auf ihren Default gesetzt | Default verweist auf eine vorhandene Elternzeile |
| `RESTRICT` | wie NO ACTION, aber sofort geprüft | **nicht in Firebird 3** |

Beispiel: Lehrkraft 1 hat die Stunden 31 und 33, Schüler 7 die Stunden 31 und 32. Löscht man Lehrkraft 1, bleiben 31 und 33 mit `fahrlehrer_id = NULL` (SET NULL). Löscht man Schüler 7, verschwinden 31 und 32 mit (CASCADE). Ohne Aktion würde das zweite DELETE abgewiesen und **nichts** geändert.

Scheitert in einer Kette über mehrere Ebenen ein Schritt, wird die **ganze** Anweisung zurückgenommen. `ON DELETE` und `ON UPDATE` gelten getrennt: Wer nur `ON DELETE CASCADE` schreibt, hat für Schlüsseländerungen `NO ACTION`. SET DEFAULT braucht eine Platzhalter-Elternzeile mit dem Default-Schlüssel (etwa Fahrzeug 0 „keins“); dafür darf die FK-Spalte `NOT NULL` bleiben.

> **Quellenvarianten:** PostgreSQL und SQLite unterscheiden `NO ACTION` und `RESTRICT` nur beim Zeitpunkt der Prüfung (`NO ACTION` darf bei aufgeschobenen Constraints bis zum Ende der Transaktion warten, `RESTRICT` prüft sofort). Firebird 3 kennt nur die vier Aktionen ohne RESTRICT – statt `ON DELETE RESTRICT` schreibt man dort `NO ACTION` oder nichts. `ON UPDATE CASCADE` bieten Firebird 3 und PostgreSQL beide an.

## Automatische Schlüsselwerte

**Identity-Spalten** nach SQL-Standard: `stunde_id INTEGER GENERATED BY DEFAULT AS IDENTITY [(START WITH n)]`. Lässt ein INSERT die Spalte weg, vergibt das DBMS den nächsten Wert; eigene Werte sind erlaubt, schieben den Zähler aber nicht weiter und führen später zu Kollisionen. **Achtung, Dialekt:** In Firebird 3 ist n der Wert **vor** der ersten Nummer, die erste ID ist n + 1 (PostgreSQL: n). Dasselbe gilt für `ALTER COLUMN … RESTART WITH n`. Firebird 3 kennt nur `BY DEFAULT`, PostgreSQL auch `GENERATED ALWAYS`.

**Sequenzen (Generatoren)** sind eigene Schemaobjekte für fortlaufende Zahlen: `CREATE SEQUENCE seq_beleg`, Wert in Firebird mit `NEXT VALUE FOR seq_beleg` oder `GEN_ID(seq_beleg, 1)`, in PostgreSQL mit `nextval('seq_beleg')`. Nur PostgreSQL erlaubt eine Sequenz als Spalten-Default. In Firebird holt man den Wert im INSERT oder per Trigger (Thema t12).

Identity passt für den Schlüssel *einer* Tabelle, eine Sequenz für einen gemeinsamen Nummernkreis (Rechnungen und Gutschriften) oder eine schon vor dem INSERT bekannte Nummer. **Lücken sind normal**, weil vergebene Werte auch bei `ROLLBACK` nicht zurückkommen.

## ALTER TABLE und DROP

`ALTER TABLE` ändert eine bestehende Tabelle, mehrere Teilbefehle verbindet man mit Komma. Hinter `ADD` steht die Spaltendefinition **ohne Klammern**.

```sql
ALTER TABLE fahrstunde
    ADD km SMALLINT,
    ALTER COLUMN dauer_min SET DEFAULT 90,
    DROP CONSTRAINT ck_fahrstunde_dauer;
```

| Zweck | Firebird 3 | PostgreSQL |
| --- | --- | --- |
| Spalte hinzufügen / löschen | `ADD spalte typ …` / `DROP spalte` (ohne `COLUMN`) | auch mit `COLUMN` |
| Constraint hinzufügen / löschen | `ADD CONSTRAINT name …` / `DROP CONSTRAINT name` | gleich |
| Constraint ändern | gibt es nicht: `DROP`, dann `ADD CONSTRAINT` | `ALTER CONSTRAINT` nur für FK-Eigenschaften |
| Typ ändern | `ALTER COLUMN spalte TYPE typ` | gleich |
| Spalte umbenennen | `ALTER COLUMN alt TO neu` | `RENAME COLUMN alt TO neu` |
| Default / Pflichtangabe | `ALTER COLUMN spalte SET DEFAULT wert`, `DROP DEFAULT`, `SET NOT NULL`, `DROP NOT NULL` | gleich |

Fallstricke in Firebird 3:

- `ADD x … NOT NULL` ohne `DEFAULT` scheitert in einer gefüllten Tabelle.
- Typänderungen mit möglichem Datenverlust (`VARCHAR(40)` → `VARCHAR(20)`) oder an Spalten in PK, UNIQUE oder FK lehnt Firebird ab.
- Spalten in Constraints, Triggern, Prozeduren oder Sichten lassen sich nicht umbenennen.
- Ein nachträglicher PK verlangt `NOT NULL`-Spalten; ein nachträglicher CHECK prüft Altdaten nicht (PostgreSQL schon).

> **Quellenvariante: NOT NULL und UNIQUE nachträglich.** Manche Darstellungen sagen, NOT NULL und UNIQUE ließen sich einer bestehenden Spalte nicht nachträglich hinzufügen. Für die Begründung gibt es zwei Gesichtspunkte:
>
> - Die vorhandenen Daten können die neue Regel verletzen (NULL-Werte bzw. Duplikate). Dann scheitert der Befehl, und man muss die Daten vorher bereinigen.
> - `SET NOT NULL` gibt es in Firebird erst seit Version 3.0.
>
> In Firebird 3 und PostgreSQL gehen `ALTER COLUMN … SET NOT NULL` und `ADD CONSTRAINT … UNIQUE (…)`, solange die Daten passen. Firebird prüft bei `SET NOT NULL` alle vorhandenen Zeilen. In der Klausur schreibst du dazu, für welches System dein Befehl gilt.

**DROP.** `DROP TABLE t` entfernt die Tabelle samt Daten, Indexen und Triggern, `DELETE FROM t` nur die Zeilen. Firebird lehnt `DROP TABLE` ab, solange etwas davon abhängt. Gelöscht wird deshalb **umgekehrt zur Anlage**, Zyklen öffnet man vorher mit `DROP CONSTRAINT`. Analog gibt es `DROP DOMAIN` und `DROP SEQUENCE`.

Die Norm sieht die Zusätze `RESTRICT` (Abbruch bei Abhängigkeiten) und `CASCADE` vor. PostgreSQL kennt beide (Standard `RESTRICT`), Firebird 3 keinen und verhält sich immer wie `RESTRICT`. `CASCADE` entfernt in PostgreSQL die abhängigen **Objekte** (fremde FK-Constraints, Sichten), nicht deren Zeilen. Manche Darstellungen beschreiben es als Löschen der verweisenden Zeilen. Das verwechselt es mit `ON DELETE CASCADE`.

## Domänen (CREATE DOMAIN)

Eine Domäne ist ein benannter, selbst definierter Datentyp: Basistyp plus optional Default, `NOT NULL` und CHECK. Sie setzt die Domänenintegrität (Thema t05) im Schema um.

```sql
CREATE DOMAIN d_minuten AS SMALLINT CHECK (VALUE > 0);

CREATE TABLE theoriestunde (
    theorie_id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    thema      VARCHAR(60) NOT NULL,
    dauer_min  d_minuten DEFAULT 90 NOT NULL
);
```

`VALUE` steht für den geprüften Wert. Typ und Regel stehen an **einer** Stelle, `ALTER DOMAIN` wirkt auf alle Spalten (so nutzen die Beispieldatenbanken `d_betrag` mit `NUMERIC(8,2)` und `VALUE >= 0` sowie `d_gehalt`). Eine Spalte darf eigene Constraints und einen eigenen Default ergänzen. Eine `NOT NULL`-Domäne lässt sich an der Spalte nicht lockern, darum schreibt man `NOT NULL` an die Spalte. Angelegt wird die Domäne vor der ersten nutzenden Tabelle, gelöscht erst, wenn keine Spalte sie mehr verwendet. Firebird 3 erlaubt nur einen unbenannten CHECK je Domäne (mehrere Regeln mit `AND`), PostgreSQL mehrere benannte.

## Spickzettel: Syntaxschablonen

**Lesart der Schablonen:** `[ … ]` ist optional, `{ a | b }` heißt „genau eine der Alternativen“, `…` heißt „weitere wie davor“. So schreiben es auch die Dokus von Firebird und PostgreSQL. **Achtung, Notationsvariante:** In EBNF-artigen Grammatiken bedeuten geschweifte Klammern `{ … }` dagegen „beliebig oft wiederholen (auch keinmal)“, und die Auswahl steht dort ohne Klammern mit `|` oder in runden Klammern. Prüfe bei jeder Vorlage, welche Konvention gilt.

```
CREATE DOMAIN d_name AS typ [DEFAULT wert] [NOT NULL] [CHECK (… VALUE …)];

CREATE TABLE t (
  id   INTEGER GENERATED BY DEFAULT AS IDENTITY [(START WITH n)],
  sp   typ [DEFAULT wert] [NOT NULL] [[CONSTRAINT name] UNIQUE] [[CONSTRAINT name] CHECK (…)],
  CONSTRAINT pk_t PRIMARY KEY (id),
  CONSTRAINT uq_t_x UNIQUE (sp1, sp2),
  CONSTRAINT fk_t_z FOREIGN KEY (z_id) REFERENCES z (z_id)
      [ON DELETE {NO ACTION | CASCADE | SET NULL | SET DEFAULT}]
      [ON UPDATE {NO ACTION | CASCADE | SET NULL | SET DEFAULT}],
  CONSTRAINT ck_t_y CHECK (bedingung)
);

ALTER TABLE t teilbefehl [, teilbefehl …];   -- Teilbefehle:
  ADD sp typ [DEFAULT wert] [NOT NULL]  |  DROP sp
  ADD CONSTRAINT name …  |  DROP CONSTRAINT name
  ALTER COLUMN sp {TYPE typ | TO neu | POSITION n}       -- POSITION nur FB
  ALTER COLUMN sp {SET DEFAULT wert | DROP DEFAULT | SET NOT NULL | DROP NOT NULL}
  ALTER COLUMN id RESTART [WITH n]

CREATE SEQUENCE s;    NEXT VALUE FOR s    GEN_ID(s, k)    -- PG: nextval('s')
DROP TABLE t;    DROP DOMAIN d_name;    DROP SEQUENCE s;  -- PG zusätzlich [RESTRICT | CASCADE]
```

## Auf einen Blick

- DDL ändert das Schema, DML die Zeilen; die Einteilung der übrigen Klassen schwankt je nach Quelle.
- Geld als `NUMERIC`, Codes als Text. Firebird 3 erzwingt die Präzision nicht: Obergrenzen per CHECK.
- Firebird: `DEFAULT` vor `NOT NULL`, kein `RESTRICT`, nach `START WITH n` kommt n + 1.
- Einspaltiges UNIQUE und CHECK lassen NULL durch, nur `NOT NULL` verbietet NULL.
- `ALTER TABLE` in Firebird ohne `COLUMN` und Klammern; Constraint ändern = löschen und neu anlegen.
- Anlegen von den Eltern zu den Kindern, löschen umgekehrt.
