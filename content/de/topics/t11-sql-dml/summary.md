---
id: t11
lang: de
title: SQL-DML
order: 11
status: reviewed
reviews: [fach, aufgaben, leak]
sources:
  - id: firebird-30-language-reference
    ref: "Kap. 3 Datentypen (Dialekt 3: keine implizite Umwandlung in Ausdrücken außer Verkettung, CAST nötig); Kap. 6.2 INSERT (VALUES liefert genau eine Zeile, INSERT … SELECT null bis viele Zeilen, Zuweisungskompatibilität der Werte zu den Spalten, DEFAULT VALUES); 6.2.4, 6.3.5, 6.5.5 RETURNING (höchstens eine Zeile; in DSQL bei null betroffenen Zeilen eine Zeile mit NULL-Werten, in PSQL mit INTO keine Rückgabe; OLD/NEW bei UPDATE); 6.3 UPDATE (ohne WHERE alle Zeilen, Alias); 6.3.2 SET-Klausel (rechte Seiten mit den alten Werten, geändert in 2.5; jede Spalte nur einmal); 6.4 UPDATE OR INSERT (MATCHING); 6.5 DELETE (ohne WHERE alle Zeilen); 6.6 MERGE (WHEN MATCHED UPDATE/DELETE, WHEN NOT MATCHED INSERT); 5.4.1 CREATE TABLE (FK-Aktionen NO ACTION, CASCADE, SET DEFAULT, SET NULL für ON DELETE und ON UPDATE); 5.14 SEQUENCE (NEXT VALUE FOR, GEN_ID); Transaktionssteuerung (COMMIT, ROLLBACK, SAVEPOINT)"
  - id: firebird-25-release-notes
    ref: "OldSetClauseSemantics (UPDATE … SET: ab Firebird 2.5 sehen die rechten Seiten nur die Ausgangswerte der Zeile, nicht bereits zugewiesene neue Werte): https://firebirdsql.org/file/documentation/release_notes/html/en/2_5/rnfb25-fbconf-oldset.html"
  - id: postgresql-17-docs-sql
    ref: "Kap. 6 Data Manipulation: 6.1 Inserting Data, 6.2 Updating Data, 6.3 Deleting Data, 6.4 Returning Data from Modified Rows: https://www.postgresql.org/docs/17/dml.html ; 5.5.5 Foreign Keys (NO ACTION, RESTRICT, CASCADE, SET NULL, SET DEFAULT; SET DEFAULT braucht eine passende Elternzeile); 10.4 Value Storage (Umwandlung in den Spaltentyp beim Speichern)"
  - id: postgresql-17-docs-sql-commands
    ref: "INSERT (mehrere Zeilen in VALUES, DEFAULT in der Werteliste, DEFAULT VALUES, fehlende Spalten erhalten Default oder NULL, RETURNING je Zeile, ON CONFLICT DO NOTHING/DO UPDATE mit EXCLUDED): https://www.postgresql.org/docs/17/sql-insert.html ; UPDATE (FROM, Unterabfrage im SET); DELETE (USING); TRUNCATE (CONTINUE/RESTART IDENTITY, keine ON-DELETE-Trigger, Abweisung bei Fremdschlüsseln anderer Tabellen, CASCADE, transaktional): https://www.postgresql.org/docs/17/sql-truncate.html ; CREATE TABLE (DEFERRABLE INITIALLY DEFERRED); CREATE SEQUENCE (nextval); SAVEPOINT, ROLLBACK TO SAVEPOINT; MERGE"
  - id: sqlite-documentation
    ref: "Foreign Key Support (Einfügen einer Kindzeile ohne Elternzeile scheitert; Wirkung von CASCADE, SET NULL, SET DEFAULT und NO ACTION beim Löschen und Ändern der Elternzeile; aufgeschobene Fremdschlüssel mit DEFERRABLE INITIALLY DEFERRED): https://www.sqlite.org/foreignkeys.html"
  - id: wikibooks-einfuehrung-in-sql
    ref: "Kapitel „DML (2) – Daten speichern“ (INSERT einzeln und mit SELECT, UPDATE und DELETE ohne WHERE wirken auf alle Zeilen, TRUNCATE technisch nahe der DDL, aus Anwendersicht DML): https://de.wikibooks.org/wiki/Einf%C3%BChrung_in_SQL:_DML_(2)_-_Daten_speichern ; „Fremdschlüssel-Beziehungen“ (Einfüge- und Löschreihenfolge); „TCL – Ablaufsteuerung“"
  - id: oer-informatik-datenbanken
    ref: "SQL INSERT/UPDATE/DELETE (https://oer-informatik.de/sql-dml-insert ; https://oer-informatik.de/sql-dml-update ; https://oer-informatik.de/sql-dml-delete): UPDATE ohne WHERE, Vorab-Prüfung per SELECT, Unterabfragen als neuer Wert (auch korreliert), Bedingungen über andere Tabellen, NULL setzen und finden; SQL DDL (https://oer-informatik.de/sql-ddl-basics): Vergleich DELETE/TRUNCATE/DROP (TRUNCATE setzt AUTO_INCREMENT zurück, scheitert bei verweisenden Fremdschlüsseln; in MariaDB/MySQL implizites COMMIT, nicht zurückrollbar)"
  - id: wp-data-manipulation-language
    ref: "INSERT, UPDATE, DELETE; Abgrenzung zur DQL; TRUNCATE (Zähler wird zurückgesetzt)"
  - id: wp-referentielle-integritaet
    ref: "Fremdschlüsselbedingung beim Einfügen und Ändern; Lösch- und Änderungsweitergabe, Abweisung, mehrstufige Weitergabe, Zurücksetzen bei Verletzung"
  - id: wp-transaktion-informatik
    ref: "Transaktion als Einheit, ACID, COMMIT und ROLLBACK"
---

# SQL-DML

## Lernziele

Nach diesem Thema kannst du …

- `INSERT` mit und ohne Spaltenliste sowie `INSERT … SELECT` schreiben und vorhersagen, welche Werte Default- und Identity-Spalten bekommen,
- `UPDATE` und `DELETE` mit berechneten Werten, Bedingungen und Unterabfragen formulieren und `DELETE` von `TRUNCATE` und `DROP` abgrenzen,
- vorhersagen, welche Anweisungen das DBMS abweist (Typ, NOT NULL, PRIMARY KEY, UNIQUE, CHECK, Fremdschlüssel) und wie die Tabelle danach aussieht,
- die Wirkung von `CASCADE`, `SET NULL`, `SET DEFAULT` und `NO ACTION` bei `ON DELETE` und `ON UPDATE` über mehrere Tabellen vorhersagen,
- in gültiger Reihenfolge einfügen und automatisch vergebene Schlüssel weiterverwenden,
- erklären, wie `COMMIT` und `ROLLBACK` Änderungen abschließen oder verwerfen.

## Überblick

Die DML (*Data Manipulation Language*, Datenmanipulationssprache) ändert den **Inhalt** von Tabellen, nicht ihre Struktur: `INSERT` fügt Zeilen ein, `UPDATE` ändert sie, `DELETE` entfernt sie. Manche Quellen zählen auch `SELECT` dazu (siehe t09). Statt „Zeile“ liest man oft „Datensatz“ oder „Tupel“. Die Tabelle, auf die ein Fremdschlüssel zeigt, heißt hier Elterntabelle, die verweisende Kindtabelle (anderswo Master-/Detail- oder Vater-/Sohntabelle).

Alle drei wirken auf **eine** Zieltabelle, aber auf eine Menge von Zeilen; bei `UPDATE` und `DELETE` nur auf Zeilen, für die das WHERE TRUE ergibt. Verletzt eine Zeile eine Regel, wird die **ganze Anweisung** abgewiesen, nichts bleibt halb geändert. Keine Zeile getroffen ist kein Fehler („0 Zeilen betroffen“).

**Wann eine Anweisung abgewiesen wird.** Für jede betroffene Zeile prüft das DBMS:

| Prüfung | abgewiesen, wenn … |
| --- | --- |
| Datentyp | ein Wert nicht in den Spaltentyp umwandelbar ist, eine Zeichenkette länger als `VARCHAR(n)` oder eine Zahl außerhalb des Wertebereichs ist (z. B. 40000 in `SMALLINT`) |
| NOT NULL | die Spalte NULL bekäme: Wert fehlt ohne Default, oder NULL steht ausdrücklich da |
| PRIMARY KEY, UNIQUE | der Wert (bzw. die Kombination) schon in einer anderen Zeile steht. Einspaltiges UNIQUE erlaubt NULL mehrfach (mehrspaltig: Dialektunterschied, siehe t09) |
| CHECK | die Bedingung FALSE ergibt. UNKNOWN (z. B. durch NULL) gilt als erfüllt |
| FOREIGN KEY | der Wert weder NULL ist noch in der Elterntabelle vorkommt |

Bei der Zuweisung (`VALUES`, `SET`) wandelt das DBMS Literale in den Spaltentyp um, wenn möglich: `'2.20'` wird in `NUMERIC` zu 2,20, `'2025-03-01'` in `DATE` zum Datum (in Firebird 3 getestet); `'zwei Euro'` oder `'2025-13-01'` scheitern (Karte t11-c025). In Rechenausdrücken wie `'2.20' * 2` verlangt Firebird 3 (Dialekt 3) dagegen `CAST`.

> **Dialektunterschied Stellenzahl:** PostgreSQL weist zu viele Vorkommastellen für `NUMERIC(p,s)` ab, Firebird 3 erzwingt die Präzision bei `p` bis 9 nicht (99999.99 passt in `NUMERIC(6,2)`). Obergrenzen also per `CHECK` sichern.

Laufendes Beispiel ist ein Hofladen mit Online-Bestellung:

```sql
CREATE TABLE kunde (
    kunde_id   INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    name       VARCHAR(40) NOT NULL,
    email      VARCHAR(60) UNIQUE,
    stammkunde BOOLEAN DEFAULT FALSE NOT NULL
);
CREATE TABLE produkt (
    produkt_id  INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    bezeichnung VARCHAR(40) NOT NULL UNIQUE,
    preis       NUMERIC(6,2) NOT NULL,
    vorrat      INTEGER DEFAULT 0 NOT NULL
);
CREATE TABLE bestellung (
    bestellung_id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    kunde_id      INTEGER REFERENCES kunde (kunde_id) ON DELETE SET NULL,
    datum         DATE NOT NULL
);
CREATE TABLE bestellposten (
    bestellung_id INTEGER NOT NULL REFERENCES bestellung (bestellung_id) ON DELETE CASCADE,
    produkt_id    INTEGER NOT NULL REFERENCES produkt (produkt_id),
    menge         SMALLINT NOT NULL CHECK (menge > 0),
    PRIMARY KEY (bestellung_id, produkt_id)
);
```

## INSERT

Verkürzte Grammatik (Firebird 3):

```
INSERT INTO tabelle [(spalte, …)]
  { VALUES (wert, …) | select-anweisung | DEFAULT VALUES }
  [RETURNING spalte, …]
```

**Mit Spaltenliste** (empfohlen) nennst du nur die Spalten, für die du einen Wert hast:

```sql
INSERT INTO produkt (bezeichnung, preis)
VALUES ('Honig 500 g', 6.50);
```

Fehlende Spalten bekommen den nächsten Identity-Wert (`produkt_id`), sonst ihren Default (`vorrat = 0`), sonst NULL, was bei `NOT NULL` scheitert. Ein ausdrückliches `NULL` überschreibt den Default: `vorrat` = `NULL` scheitert an `NOT NULL`, statt 0 einzusetzen.

**Eine Folge von INSERTs.** `produkt` ist leer, jede Anweisung läuft für sich:

| Anweisung | Ergebnis |
| --- | --- |
| `INSERT INTO produkt (bezeichnung, preis) VALUES ('Quark', '2.20')` | gelingt: ID vom Zähler, Preis 2,20 (umgewandelt), Vorrat 0 (Default) |
| `INSERT INTO produkt (bezeichnung, preis) VALUES ('Quark', 2.50)` | abgewiesen: `bezeichnung` ist UNIQUE |
| `INSERT INTO produkt (bezeichnung) VALUES ('Butter')` | abgewiesen: `preis` ist NOT NULL ohne Default |
| `INSERT INTO produkt (bezeichnung, preis) VALUES ('Butter', 'zwei Euro')` | abgewiesen: kein gültiger Zahlenwert |
| `INSERT INTO produkt (bezeichnung, preis, vorrat) VALUES ('Butter', 2.90, 12)` | gelingt |

Danach stehen genau zwei Zeilen da: Quark und Butter.

**Ohne Spaltenliste** braucht jede Spalte einen Wert in Definitionsreihenfolge, ohne Defaults (Karte t11-c004). Das passt nur zu Tabellen ohne Identity wie `INSERT INTO bestellposten VALUES (17, 3, 2);`.

**Mehrere Zeilen.** In Firebird 3 liefert `VALUES` genau **eine** Zeile und erlaubt kein `DEFAULT` als Wert (getestet); PostgreSQL kann beides (Karten t11-c005, t11-c006). `INSERT INTO t DEFAULT VALUES` füllt in beiden eine Zeile nur mit Defaults.

**INSERT … SELECT** fügt jede Ergebniszeile einer Abfrage ein (null bis viele), ohne `VALUES`. Die SELECT-Liste darf Konstanten und Ausdrücke enthalten und muss in Spaltenzahl und Typen passen:

```sql
-- Zum Hoffest bekommt jeder Stammkunde eine (zunächst leere) Bestellung
INSERT INTO bestellung (kunde_id, datum)
SELECT kunde_id, DATE '2025-09-06'
FROM kunde
WHERE stammkunde = TRUE;
```

Für **einen** Wert aus einer anderen Tabelle geht auch eine skalare Unterabfrage in `VALUES`. Sie darf höchstens eine Zeile liefern; was gilt, wenn sie nichts findet, steht in Karte t11-c031.

## UPDATE

```
UPDATE tabelle
SET spalte = ausdruck [, spalte = ausdruck …]
[WHERE bedingung]
```

**Ohne WHERE werden alle Zeilen geändert**, ohne Rückfrage. Rechts im SET darf der alte Wert stehen, mehrere Spalten gehen zugleich:

```sql
-- knappe Produkte: 5 % teurer, 20 Stück nachbestellt
UPDATE produkt
SET preis  = preis * 1.05,
    vorrat = vorrat + 20
WHERE vorrat < 10;
```

Alle Ausdrücke einer Zeile rechnen mit den Werten **vor** der Änderung, `SET a = b, b = a` tauscht also (Standard, PostgreSQL, Firebird seit 2.5; in Firebird 3 getestet). Jede Spalte darf im SET nur **einmal** stehen.

**Unterabfragen.** Liegt die Bedingung in einer anderen Tabelle, wählt `WHERE … IN (SELECT …)` oder `EXISTS` die Zeilen aus (Beispiel bei DELETE). Im SET liefert eine skalare Unterabfrage den neuen Wert, auch **korreliert** mit der gerade geänderten Zeile:

```sql
-- Bestellung 42 wird ausgeliefert: Vorrat der enthaltenen Produkte verringern
UPDATE produkt
SET vorrat = vorrat - (SELECT b.menge
                       FROM bestellposten b
                       WHERE b.bestellung_id = 42
                         AND b.produkt_id = produkt.produkt_id)
WHERE produkt_id IN (SELECT produkt_id FROM bestellposten WHERE bestellung_id = 42);
```

Mehr als eine Zeile aus der Unterabfrage bricht das UPDATE ab, keine ergibt NULL. Ohne das zweite WHERE träfe es auch Produkte ohne Posten in Bestellung 42; `vorrat - NULL` verletzt NOT NULL, und das **ganze** UPDATE scheitert (NULL-fähig: Wert still verloren). `SUM` über keine Zeilen ist ebenfalls NULL, `COUNT` liefert 0 (Typische Fehler Nr. 8).

`UPDATE … FROM` kennt nur PostgreSQL, die Unterabfrage läuft in beiden Systemen. **Tipp:** vorher `SELECT` mit derselben WHERE-Bedingung (Karte t11-c023).

**Primärschlüssel ändern.** Zeigen Fremdschlüssel auf den Schlüssel, entscheidet ihre `ON UPDATE`-Regel (siehe unten). Ohne `CASCADE`: Elternzeile mit neuem Schlüssel einfügen, Kindzeilen umhängen, alte Elternzeile löschen (Karten t11-c018, t11-c032).

## DELETE

```
DELETE FROM tabelle [WHERE bedingung]
```

Ohne WHERE werden **alle** Zeilen gelöscht, die Tabelle selbst bleibt bestehen (Karte t11-c012). Eine Unterabfrage wählt Zeilen über eine andere Tabelle aus:

```sql
-- ausverkaufte Produkte, die nie bestellt wurden, aus dem Sortiment nehmen
DELETE FROM produkt
WHERE vorrat = 0
  AND NOT EXISTS (SELECT 1 FROM bestellposten b
                  WHERE b.produkt_id = produkt.produkt_id);
```

`NOT IN (SELECT …)` liefert keine einzige Zeile, sobald die Unterabfrage ein NULL enthält (siehe t10). PostgreSQL kennt zusätzlich `DELETE … USING`.

**DELETE, TRUNCATE, DROP.**

| Anweisung | Wirkung | danach |
| --- | --- | --- |
| `DELETE FROM t [WHERE …]` | löscht zeilenweise, Aktionen und Trigger je Zeile | Tabelle da, ggf. leer |
| `TRUNCATE TABLE t` | leert alles auf einmal, ohne WHERE, meist schneller | Tabelle da, leer |
| `DROP TABLE t` | entfernt die Tabelle selbst (DDL) | Tabelle weg |

In PostgreSQL löst `TRUNCATE` keine `ON DELETE`-Trigger und keine zeilenweisen Aktionen aus, wird abgewiesen, sobald Fremdschlüssel **anderer** Tabellen auf `t` zeigen (`… CASCADE` leert diese **vollständig** mit), ist transaktional und lässt den Identity-Zähler weiterlaufen, außer mit `RESTART IDENTITY` (Karten t11-c027, t11-c033).

> **Varianten:** Zähler und Transaktion verhalten sich je nach System verschieden. In MariaDB und MySQL setzt `TRUNCATE` den `AUTO_INCREMENT`-Zähler zurück. Außerdem löst es dort wie jede DDL-Anweisung ein implizites `COMMIT` aus und lässt sich nicht mit `ROLLBACK` zurücknehmen. PostgreSQL behält den Zähler ohne Zusatz und kann TRUNCATE zurückrollen. Auch die Einordnung schwankt: Technisch steht `TRUNCATE` der DDL nahe, aus Sicht der Anwendung leert es nur Inhalte und wird deshalb oft bei der DML genannt. Firebird 3 kennt `TRUNCATE` nicht (am Firebird-3-Server getestet). Dort schreibt man `DELETE FROM t`.

## Wirkung referenzieller Aktionen

Fremdschlüssel prüft das DBMS von beiden Seiten: Beim INSERT in die Kindtabelle und beim UPDATE ihrer FK-Spalte muss der Wert NULL sein oder in der Elterntabelle existieren. Beim DELETE einer Elternzeile bzw. UPDATE ihres Schlüssels entscheidet die `ON DELETE`- bzw. `ON UPDATE`-Regel. Definiert sind die Aktionen in t09 (CASCADE heißt manchmal Lösch- bzw. Änderungsweitergabe); für die Vorhersage zählt:

| Aktion | ON DELETE (Elternzeile gelöscht) | ON UPDATE (Elternschlüssel geändert) | scheitert, wenn … |
| --- | --- | --- | --- |
| `NO ACTION` (Standard) | Abweisung | Abweisung | nur dann, wenn tatsächlich Kindzeilen auf den alten Wert verweisen |
| `CASCADE` | Kindzeilen mitlöschen | Kindzeilen übernehmen den neuen Wert | eine Regel weiter unten in der Kette abweist |
| `SET NULL` | FK der Kindzeilen wird NULL | ebenso | die FK-Spalte NOT NULL ist (etwa weil sie zum Primärschlüssel gehört) |
| `SET DEFAULT` | FK der Kindzeilen bekommt den Default | ebenso | es in der Elterntabelle keine Zeile mit dem Default-Schlüssel gibt, oder der neue Wert einen PRIMARY KEY, UNIQUE oder CHECK der Kindtabelle verletzt |

Da auch SET NULL und SET DEFAULT Kindzeilen ändern, gelten für diese alle Regeln der Kindtabelle weiter.

Im Hofladen:

- `DELETE FROM bestellung WHERE bestellung_id = 42` löscht per CASCADE alle Posten mit.
- `DELETE FROM kunde WHERE kunde_id = 3`: Bestellungen bleiben mit `kunde_id` NULL (SET NULL), Posten unberührt.
- `DELETE FROM produkt WHERE produkt_id = 5` wird abgewiesen, solange ein Posten es enthält (`NO ACTION`); ein nie bestelltes Produkt lässt sich löschen.
- SET DEFAULT bräuchte eine Platzhalterzeile im Elternteil (Karte t11-c034).

**Mehrstufige Wirkung.** Beim Löschen setzt nur CASCADE eine Kette fort: Für gelöschte Kindzeilen gelten wieder deren Regeln. SET NULL und SET DEFAULT ändern nur die FK-Spalte, die Zeile bleibt, für ihre Kinder passiert nichts, außer die geänderte Spalte wird selbst wieder referenziert. Jede Kette bis zum Ende durchgehen: Eine einzige Sperre weist die **ganze** Anweisung ab (Musikschule-Beispiel: Typische Fehler Nr. 7).

**Reihenfolge.** Einfügen: erst Eltern, dann Kinder (`kunde` → `bestellung` → `bestellposten`, `produkt` vor `bestellposten`). Löschen ohne CASCADE: umgekehrt. Bei gegenseitigen Verweisen (Firma-Datenbank: Abteilung mit Leitung, Mitarbeitende in Abteilungen) fügt man eine Seite mit NULL ein und trägt den Verweis per `UPDATE` nach (Karte t11-c015).

> **Variante:** PostgreSQL und SQLite können die Prüfung eines Fremdschlüssels bis zum Ende der Transaktion aufschieben (`DEFERRABLE INITIALLY DEFERRED`). Dann dürfen zwei Zeilen, die aufeinander verweisen, innerhalb einer Transaktion in beliebiger Reihenfolge eingefügt werden. Geprüft wird erst beim `COMMIT`. Firebird 3 kennt aufgeschobene Fremdschlüssel nicht, dort bleibt der Weg über NULL und `UPDATE`.

## Automatische Schlüsselwerte beim Einfügen

Eine Identity-Spalte lässt du im INSERT **weg**. Der Zähler läuft nur vorwärts (Lücken nach DELETE und ROLLBACK); selbst eingetragene Werte schieben ihn nicht weiter und kollidieren später (siehe t09). Die neue ID holt man so:

```sql
-- 1. RETURNING gibt die vergebene ID zurück (Firebird 3 und PostgreSQL)
INSERT INTO kunde (name, email)
VALUES ('Jara Lenz', 'jara.lenz@example.org')
RETURNING kunde_id;

-- 2. über einen eindeutigen fachlichen Wert nachschlagen
INSERT INTO bestellung (kunde_id, datum)
SELECT kunde_id, DATE '2025-09-06'
FROM kunde
WHERE email = 'jara.lenz@example.org';
```

Firebird 3 erlaubt mit `RETURNING` höchstens **eine** betroffene Zeile. Bei null Zeilen liefert eine Client-Anweisung (DSQL) ohne Fehler eine Zeile mit lauter NULL; in PSQL (Trigger, Prozeduren) mit `RETURNING … INTO` kommt nichts, die Variablen behalten ihren Wert (laut Referenz versionsabhängig). PostgreSQL liefert eine Zeile je betroffener Zeile. Bei UPDATE liefert `RETURNING` die neuen Werte (Firebird auch `OLD.spalte`), bei DELETE die gelöschten (Karte t11-c020).

Falsch ist `SELECT MAX(kunde_id) + 1`: Parallele Nutzer bekommen dieselbe Nummer, und der Zähler kennt den Wert nicht. Eine Sequenz fragt man ausdrücklich ab: Firebird 3 `NEXT VALUE FOR seq` (älter `GEN_ID(seq, 1)`), PostgreSQL `nextval('seq')` (Karte t11-c029).

## Einfügen oder ändern (Firebird-Hinweis)

Für *Upsert* („anlegen, falls neu, sonst ändern“) gibt es keine einheitliche Form:

- **Firebird:** `UPDATE OR INSERT INTO produkt (bezeichnung, preis) VALUES ('Honig 500 g', 6.90) MATCHING (bezeichnung);` Im Änderungsfall werden alle genannten Spalten überschrieben, ohne `MATCHING` gilt der Primärschlüssel.
- **PostgreSQL:** `INSERT … ON CONFLICT (bezeichnung) DO UPDATE SET preis = EXCLUDED.preis;` setzt einen UNIQUE-Constraint auf der Spalte voraus.
- **SQL-Standard:** `MERGE INTO ziel USING quelle ON … WHEN MATCHED THEN UPDATE … WHEN NOT MATCHED THEN INSERT …` (Firebird 3, PostgreSQL ab 15).

## Transaktionen: COMMIT und ROLLBACK

DML läuft immer in einer **Transaktion** (*transaction*), einer Folge von Anweisungen, die ganz oder gar nicht wirkt – etwa Bestellung, Posten und Vorratsänderung.

- `COMMIT` beendet die Transaktion und macht ihre Änderungen dauerhaft und für andere sichtbar.
- `ROLLBACK` verwirft alle Änderungen seit ihrem Beginn, mit `SAVEPOINT name` und `ROLLBACK TO SAVEPOINT name` auch teilweise.
- Viele Werkzeuge bestätigen jede Anweisung automatisch (*Autocommit*). In PostgreSQL ist ohne `BEGIN` jede Anweisung eine eigene Transaktion; Firebird startet Transaktionen über den Client, meist automatisch.
- Zählerwerte von Identity-Spalten und Sequenzen gibt ein ROLLBACK nicht zurück.

**Scheitert eine Anweisung mitten in der Transaktion**, wird nur sie zurückgenommen, ein automatisches ROLLBACK gibt es nicht. In **Firebird** läuft die Transaktion weiter (in Firebird 3 getestet). In **PostgreSQL** ist sie abgebrochen: Weitere Anweisungen werden abgewiesen, ein `COMMIT` wirkt wie `ROLLBACK`, retten kann nur `ROLLBACK TO SAVEPOINT` (Karte t11-c030).

> **Variante:** Manche Darstellungen beschreiben, dass bei einer Verletzung der referenziellen Integrität die ganze Transaktion zurückgesetzt wird. Das ist ein übliches Vorgehen der Anwendung, die auf den Fehler mit `ROLLBACK` reagiert. Firebird und PostgreSQL tun es nicht von selbst.

Isolation, Sperren und die ACID-Eigenschaften im Einzelnen sind Vertiefungsstoff.

## Spickzettel: Syntaxschablonen

```
INSERT INTO t (a, b) VALUES (w1, w2);              -- FB 3: eine Zeile je INSERT
INSERT INTO t (a, b) SELECT x, y FROM q WHERE …;   -- ohne VALUES
INSERT INTO t DEFAULT VALUES;
INSERT INTO t (a) VALUES (w) RETURNING id;          -- FB 3: höchstens eine Zeile
INSERT INTO t (id, a) VALUES (NEXT VALUE FOR s, w);  -- FB; PG: nextval('s')

UPDATE t SET a = ausdruck, b = ausdruck WHERE …;     -- rechts: alte Werte
UPDATE t SET a = (SELECT … WHERE q.k = t.k) WHERE …; -- skalar, ggf. korreliert

DELETE FROM t WHERE …;                              -- ohne WHERE: alle Zeilen
DELETE FROM t WHERE k IN (SELECT k FROM q WHERE …);

UPDATE OR INSERT INTO t (k, a) VALUES (…) MATCHING (k);   -- nur Firebird
COMMIT;   ROLLBACK;   SAVEPOINT s;   ROLLBACK TO SAVEPOINT s;
```

## Auf einen Blick

- Verletzt eine Zeile Typ, NOT NULL, PK/UNIQUE, CHECK (FALSE) oder Fremdschlüssel, scheitert die ganze Anweisung.
- Fehlende Spalten bekommen Identity-Wert, Default oder NULL. Firebird 3: eine Zeile je `VALUES`, mehrere per `INSERT … SELECT`.
- UPDATE und DELETE ohne WHERE treffen **alle** Zeilen. Rechts im SET stehen die alten Werte; eine leere skalare Unterabfrage ergibt NULL.
- `DELETE` zeilenweise, `TRUNCATE` alles auf einmal ohne Trigger und Aktionen (nicht in Firebird 3), `DROP TABLE` entfernt die Tabelle.
- Eltern vor Kindern einfügen. Nur CASCADE setzt ein Löschen fort, eine einzige Sperre kippt die ganze Anweisung.
- Identity weglassen, neue ID per `RETURNING` oder eindeutigem Wert, nie per `MAX + 1`. ROLLBACK gibt Zählerwerte nicht zurück.
