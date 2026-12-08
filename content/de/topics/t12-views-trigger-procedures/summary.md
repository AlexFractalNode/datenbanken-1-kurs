---
id: t12
lang: de
title: Views, Trigger, Stored Procedures, Index
order: 12
status: reviewed
reviews: [fach, aufgaben, leak]
sources:
  - id: firebird-30-language-reference
    ref: "Kap. 5.5 INDEX (CREATE [UNIQUE] [ASC|DESC] INDEX, COMPUTED BY, automatischer Index zu PRIMARY KEY, UNIQUE und FOREIGN KEY, UNIQUE erlaubt mehrere NULL, bis 16 Spalten); Kap. 5.6 VIEW (CREATE VIEW mit Spaltenliste, Bedingungen für automatisch änderbare Sichten, nur lesbare Sichten per Trigger änderbar, WITH CHECK OPTION mit NULL-Weitergabe statt Defaults); Kap. 5.7 TRIGGER (Legacy- und SQL:2003-Form, ACTIVE/INACTIVE, BEFORE/AFTER, Ereignisse mit OR, POSITION, INSERTING/UPDATING/DELETING); Kap. 5.8 PROCEDURE; Kap. 5.9 FUNCTION; Kap. 7.6 Trigger (7.6.2 OLD und NEW: Verfügbarkeit je Ereignis, NEW nur in BEFORE schreibbar); Kap. 6.7 EXECUTE PROCEDURE (bei selektierbarer Prozedur nur erste Zeile); Kap. 7.1 PSQL-Elemente (Doppelpunkt vor Variablen in DML, SET TERM in isql); Kap. 7.2 Stored Procedures (Vorteile, ausführbar vs. selektierbar, SUSPEND)"
  - id: postgresql-17-docs-sql
    ref: "Kap. 11 Indexes (11.1 Nutzen, Pflegeaufwand, Planer entscheidet, ANALYZE; 11.2 B-Tree als Standard, LIKE mit festem Präfix; 11.3 mehrspaltige Indexe, führende Spalten); 5.5 Constraints (PRIMARY KEY und UNIQUE erzeugen B-Tree-Index, FOREIGN KEY nicht); Kap. 37.1 Overview of Trigger Behavior (BEFORE/AFTER/INSTEAD OF, Zeilen- und Anweisungstrigger, NEW/OLD, Rückgabewert von BEFORE-Triggern)"
  - id: postgresql-17-docs-sql-commands
    ref: "CREATE VIEW (nicht materialisiert, Updatable Views, WITH LOCAL/CASCADED CHECK OPTION mit CASCADED als Standard, INSTEAD-OF-Trigger); CREATE TRIGGER (Synopsis mit REFERENCING, FOR EACH ROW/STATEMENT mit STATEMENT als Standard, WHEN; Abschnitt Compatibility: Norm mit REFERENCING OLD ROW/NEW ROW, mehrere Ereignisse per OR als Erweiterung); CREATE PROCEDURE (CALL); CREATE INDEX; Kap. 11.2 Index Types (Hash); Kap. 11.8 Partial Indexes (partieller UNIQUE-Index)"
  - id: sqlite-documentation
    ref: "CREATE VIEW (Sichten nur lesbar, INSTEAD OF als Ausweg): https://www.sqlite.org/lang_createview.html ; CREATE TRIGGER (nur FOR EACH ROW, NEW/OLD je Ereignis): https://www.sqlite.org/lang_createtrigger.html ; CREATE INDEX (UNIQUE, mehrspaltig, NULL in UNIQUE-Indexen, partieller Index mit WHERE): https://www.sqlite.org/lang_createindex.html"
  - id: wp-sicht-datenbank
    ref: "Abschnitte Funktion (Vereinfachung, Zugriffsschutz), Arten (Selektions-, Projektions-, Verbund-, Aggregationssicht), Updates (Probleme je Sichttyp, WITH CHECK OPTION, Updates per Trigger), Materialized View"
  - id: wp-datenbanktrigger
    ref: "Abschnitt Eigenschaften (Auslösung bei INSERT/UPDATE/DELETE, vor oder nach der Änderung, INSTEAD OF, Zeilen- vs. Anweisungstrigger, Integritätsprüfung, Kettenreaktionen, prozedurale Sprachen)"
  - id: wp-gespeicherte-prozedur
    ref: "Definition, Implementierung (Vorteile: weniger Netzlast, Leistung, Clients ohne direkte Schreibrechte), herstellerspezifische Sprachen (PL/SQL, PL/pgSQL, Transact-SQL)"
  - id: wp-datenbankindex
    ref: "Definition, logarithmische Suche im B+-Baum statt sequenzieller Suche, automatischer Index auf Primärschlüssel, zusammengesetzte Indexe, CREATE INDEX nicht im SQL-Standard"
  - id: wp-datenunabhaengigkeit
    ref: "logische und physische Datenunabhängigkeit; Schemaänderung per Sichtdefinition vor dem Anwendungsprogramm verbergen"
  - id: wp-ansi-sparc-architektur
    ref: "Drei-Ebenen-Architektur (externe, konzeptionelle, interne Ebene), Datenunabhängigkeit"
  - id: wpen-transition-constraint
    ref: "Kurzartikel: Übergangsbedingung prüft den Übergang vom vorherigen Zustand (Beispiel Familienstand); ergänzt Kriterien an einzelne Zustände (dynamisch gegenüber statisch, ohne diese Begriffe)"
  - id: hsqldb-guide-schemas
    ref: "Abschnitt „Assertions“ (ASSERTION als eigenständiges Schemaobjekt, nicht an eine Tabelle gebunden, in HyperSQL nicht unterstützt) und CREATE ASSERTION (Syntax mit CHECK): https://hsqldb.org/doc/guide/databaseobjects-chapt.html#dbc_assertions"
---

# Views, Trigger, Stored Procedures, Index

## Lernziele

Nach diesem Thema kannst du …

- eine Sicht mit `CREATE VIEW` von Hand schreiben, ihre Zwecke an einem eigenen Beispiel erklären und begründen, ob sie änderbar ist,
- die Wirkung von `WITH CHECK OPTION` an konkreten Anweisungen vorhersagen,
- Sichten der externen Ebene und Indexe der internen Ebene zuordnen und daran logische und physische Datenunabhängigkeit erklären,
- einen BEFORE- oder AFTER-Trigger in Standardform oder in Firebird PSQL schreiben und `NEW` und `OLD` richtig einsetzen,
- erklären, wann eine Regel prozedural (per Trigger) statt deklarativ (per Constraint) gesichert werden muss, auch für Übergangsregeln zwischen altem und neuem Zustand,
- ausführbare und selektierbare Stored Procedures in Firebird unterscheiden und aufrufen,
- begründen, wann ein Index sinnvoll ist, was er kostet und in welcher Spaltenreihenfolge ein zusammengesetzter Index angelegt wird.

## Laufendes Beispiel

Ein kleiner Online-Teeladen speichert in Firebird 3:

- `kunde (kunde_id, vorname, nachname, email, geburtsdatum, ort, newsletter)`
- `tee (tee_id, name, sorte, preis_100g, bestand_g)`
- `bestellung (bestellung_id, kunde_id, bestellt_am, status)`
- `bestellposten (bestellung_id, tee_id, menge_g, preis_100g)`

`bestellposten` hält den Preis zum Bestellzeitpunkt fest, damit spätere Preisänderungen alte Bestellungen nicht verfälschen.

**Einordnung** in die ANSI-SPARC-Architektur (Thema t02) und die Entwurfsphasen (Thema t03):

| Werkzeug | Ebene | Phase |
| --- | --- | --- |
| Sicht | extern (Baustein eines externen Schemas) | Datendefinition |
| Trigger, Stored Procedure | konzeptionell | Datendefinition |
| Index | intern (Zugriffsweg, Speicherorganisation) | physischer Entwurf |

Trigger und Prozeduren zählt dieser Kurs zum konzeptionellen Schema (Regeln und Operationen auf den Tabellen, keine Benutzersicht); Prozeduren mit reiner Anwendungslogik ordnen manche Darstellungen eher der Anwendung zu. `CREATE INDEX` ist DDL-Syntax, inhaltlich aber physischer Entwurf.

## Sichten (Views) und ihre Änderbarkeit

Eine **Sicht** (*view*) ist eine virtuelle Tabelle, definiert durch eine gespeicherte Abfrage (`CREATE VIEW name [(spalte, ...)] AS select [WITH CHECK OPTION]`). Das DBMS speichert nur die Definition und wertet sie bei jedem Zugriff auf den aktuellen **Basistabellen** aus; die Sicht ist nie veraltet und darf im `FROM` wie eine Tabelle stehen.

```sql
CREATE VIEW v_newsletter AS
SELECT kunde_id, vorname, nachname, email
FROM kunde
WHERE newsletter = TRUE;

CREATE VIEW v_kundenumsatz (kunde_id, nachname, bestellungen, umsatz) AS
SELECT k.kunde_id, k.nachname,
       COUNT(DISTINCT b.bestellung_id),
       SUM(p.menge_g * p.preis_100g / 100)
FROM kunde k
JOIN bestellung b    ON b.kunde_id = k.kunde_id
JOIN bestellposten p ON p.bestellung_id = b.bestellung_id
GROUP BY k.kunde_id, k.nachname;
```

`v_newsletter` ist eine Selektions- und Projektionssicht, `v_kundenumsatz` eine Verbund- und Aggregationssicht. Berechnete Spalten brauchen einen Namen aus der Spaltenliste oder einem Alias. Ändern: `CREATE OR ALTER VIEW` (PostgreSQL: `CREATE OR REPLACE VIEW`), löschen: `DROP VIEW`.

### Wozu Sichten?

| Zweck | Beispiel im Teeladen |
| --- | --- |
| **Vereinfachung** | Der Umsatz-Join steht einmal in `v_kundenumsatz`. |
| **Datenschutz** | Das Marketing bekommt Leserechte nur auf `v_newsletter` (Thema t13), ohne Geburtsdatum und Ort. |
| **Logische Datenunabhängigkeit** | Wandern die E-Mail-Adressen in eine Tabelle `kontakt`, definiert man `v_newsletter` mit Join neu; Programme bleiben unverändert. |

Eine Sicht sichert keine Integrität: Wer direkt auf die Tabelle schreiben darf, umgeht sie. Eine **materialisierte Sicht** speichert ihr Ergebnis und muss aufgefrischt werden (PostgreSQL: `CREATE`/`REFRESH MATERIALIZED VIEW`); Firebird 3 kennt sie nicht.

### Wann ist eine Sicht änderbar?

Eine Änderung über die Sicht ist nur übersetzbar, wenn jede Sichtzeile **genau einer** Tabellenzeile entspricht. Firebird 3 verlangt: genau **eine** Tabelle oder änderbare Sicht, keine Prozeduraufrufe, keine Spalten aus Unterabfragen oder Ausdrücken, keine Aggregate, Fensterfunktionen, `GROUP BY`, `HAVING`, `ORDER BY`, `DISTINCT` oder Zeilenbegrenzung (`FIRST`, `SKIP`, `ROWS`, `OFFSET … FETCH`), und jede ausgeblendete Spalte erlaubt NULL, hat einen Default oder wird per Trigger gefüllt. `v_newsletter` ist also änderbar, sofern die ausgeblendeten Spalten optional sind; bei `UPDATE v_kundenumsatz SET umsatz = 0` bliebe offen, welche Posten sich ändern.

> **Variante je DBMS:** PostgreSQL verlangt ebenfalls genau eine Tabelle im `FROM` und verbietet `DISTINCT`, `GROUP BY`, `HAVING`, `LIMIT`/`OFFSET`, Mengenoperationen und Aggregate. Berechnete Spalten erlaubt es aber: Sie sind dann nur lesbar, die übrigen Spalten bleiben änderbar. Fehlt eine Pflichtspalte, scheitert dort erst das konkrete INSERT. SQLite-Sichten sind überhaupt nicht änderbar. Mengenoperationen (`UNION` usw.) schließen die Änderbarkeit in Firebird, PostgreSQL und SQLite aus; die Norm kennt dagegen auch änderbare `UNION ALL`-Sichten, die einzelne andere Systeme umsetzen. Für nicht änderbare Sichten bieten PostgreSQL und SQLite `INSTEAD OF`-Trigger. In Firebird macht man eine nur lesbare Sicht mit gewöhnlichen Triggern auf der Sicht änderbar.

> **Achtung, Firebird:** Laut Referenz gibt Firebird Änderungen über eine Sicht mit eigenen Triggern **nicht mehr automatisch** an die Basistabelle weiter, auch wenn sie an sich änderbar wäre; die Trigger müssen die Basistabellen dann selbst ändern (ein bloßer Protokolltrigger kann die Weitergabe also kosten). Ob das nur für die Ereignisse mit Trigger gilt, ist in diesem Kurs nicht geprüft; sicher ist, alle Ereignisse selbst zu behandeln.

### WITH CHECK OPTION

Ohne Zusatz darf ein UPDATE eine Zeile aus der Sicht herausschieben und ein INSERT Zeilen anlegen, die die Sicht nicht zeigt. `WITH CHECK OPTION` (nur bei automatisch änderbaren Sichten) weist das ab.

```sql
CREATE VIEW v_angebot AS
SELECT tee_id, name, preis_100g, bestand_g
FROM tee
WHERE bestand_g > 0
WITH CHECK OPTION;

UPDATE v_angebot SET preis_100g = 7.90 WHERE tee_id = 3;   -- erlaubt
UPDATE v_angebot SET bestand_g = 0 WHERE tee_id = 3;       -- abgewiesen
```

Ein UPDATE über die Sicht trifft nur Zeilen, die sie zeigt; für einen ausverkauften Tee ändert es still 0 Zeilen.

> **Varianten:** PostgreSQL unterscheidet `WITH LOCAL CHECK OPTION` (nur die Bedingung dieser Sicht) und `WITH CASCADED CHECK OPTION` (auch die Bedingungen darunterliegender Sichten); ohne Angabe gilt CASCADED. Firebird 3 kennt diese Zusätze nicht.
>
> **Firebird-Eigenheiten der Check Option:**
> - Die Sicht braucht eine eigene WHERE-Bedingung. PostgreSQL erlaubt die Check Option auch ohne, etwa um Bedingungen darunterliegender Sichten durchzusetzen.
> - Firebird prüft die Eingabe gegen die WHERE-Bedingung, **bevor** etwas an die Basistabelle geht. Scheitert die Prüfung, kommen Defaults und Trigger der Basistabelle gar nicht zum Zug und können die Eingabe nicht mehr „reparieren“. Besteht sie, feuern die Trigger wie gewohnt.
> - Sichtspalten, die im INSERT fehlen, gibt Firebird bei einer Sicht **mit** Check Option als NULL an die Tabelle weiter; deren Defaults greifen dann nicht. **Ohne** Check Option werden fehlende Spalten gar nicht weitergegeben, und die Defaults greifen.

## Trigger (BEFORE/AFTER) und prozedurale Integrität

Ein **Trigger** (**Auslöser**) ist ein im DBMS gespeichertes Programm, das bei einer Datenänderung **automatisch** läuft. Er hat **Namen**, **auslösende Operation** (`INSERT`, `UPDATE` oder `DELETE` auf Tabelle oder Sicht), **Zeitpunkt** (`BEFORE` oder `AFTER` dem Schreiben der Zeile) und **Folgeaktionen** (Rumpf).

Ein **Zeilentrigger** (`FOR EACH ROW`) läuft je betroffener Zeile, ein **Anweisungstrigger** (`FOR EACH STATEMENT`) einmal je Anweisung, auch ohne Treffer. Firebird- und SQLite-DML-Trigger sind immer Zeilentrigger. In PostgreSQL und der Norm gilt **ohne Angabe `FOR EACH STATEMENT`**, also still ohne `NEW` und `OLD`.

| Ereignis | `OLD` (Zeile vorher) | `NEW` (Zeile nachher) |
| --- | --- | --- |
| INSERT | nicht vorhanden | neue Zeile |
| UPDATE | alte Fassung | neue Fassung |
| DELETE | gelöschte Zeile | nicht vorhanden |

`OLD` ist nur lesbar, `NEW` nur in einem **BEFORE**-Trigger änderbar (außer berechneten Spalten, `COMPUTED BY`); was dort steht, wird gespeichert. Bei mehreren Ereignissen (`AFTER INSERT OR UPDATE OR DELETE`) zeigen `INSERTING`, `UPDATING` und `DELETING`, welche Zeile es gibt. Ein fehlendes `OLD`/`NEW` ist in PostgreSQL NULL; in Firebird greift man nicht darauf zu.

> **Variante:** `INSTEAD OF`-Trigger, die statt der Änderung laufen, gibt es in PostgreSQL und SQLite für Sichten. Firebird kennt sie nicht.

### Deklarativ oder prozedural?

> **Begriffsvariante:** In vielen Lehrbüchern bilden „statisch“ und „deklarativ“ sowie „dynamisch“ und „prozedural“ jeweils **ein** Begriffspaar. *Deklarative* (statische) Integritätsregeln werden bei der Tabellendefinition festgelegt und gelten für jeden Zustand. *Prozedurale* (dynamische) Integritätsregeln vergleichen den Zustand vor und nach einer Änderung und lassen sich nur zur Laufzeit prüfen. Diese Gleichsetzung sollte man kennen. Der Kurs unterscheidet im Folgenden feiner, weil die beiden Paare in der Praxis nicht immer zusammenfallen.

Feiner (Thema t05) beschreibt **statisch/dynamisch** die Bedingung: gilt in jedem Zustand („Preis nicht negativ“) oder vergleicht vorher und nachher („Status nicht von `'versandt'` zurück auf `'offen'`“, nur bei der Änderung prüfbar). **Deklarativ/prozedural** beschreibt die Umsetzung: als Constraint (`NOT NULL`, `CHECK`, `UNIQUE`, `FOREIGN KEY`, Thema t09) oder als Programm, meist ein Trigger, der `OLD` und `NEW` sieht.

Constraints kommen zuerst: Das DBMS prüft sie zuverlässig ohne eigenen Code. Einen Trigger braucht eine Regel, die alt und neu vergleicht, eine Aktion auslöst (Protokoll, Bestand nachziehen, Wert ableiten) oder andere Zeilen oder Tabellen einbezieht („nur bestellen, was auf Lager ist“) und **zuverlässig** gelten soll. Die Norm sähe dafür `CREATE ASSERTION` vor, das Firebird und PostgreSQL nicht umsetzen. Firebird 3 erlaubt `CHECK (menge_g <= (SELECT bestand_g FROM tee WHERE tee_id = bestellposten.tee_id))`, prüft ihn aber nur bei Änderung der **eigenen Zeile**: Sinkt später der Bestand, bleibt der Verstoß unbemerkt. PostgreSQL verbietet Unterabfragen im CHECK. Zuverlässig wird die Regel erst mit Triggern auf **allen** beteiligten Tabellen.

Manche Regeln über mehrere Zeilen einer Tabelle gehen über einen **eindeutigen Index**: `UNIQUE (bestellung_id, tee_id)`, oder „höchstens ein offener Eintrag je Schlüssel“ in PostgreSQL und SQLite als partieller Index `CREATE UNIQUE INDEX … ON t (schluessel) WHERE offen`.

Trigger wirken unsichtbar, können weitere Trigger auslösen und verlangsamen jede Änderung; was ein Constraint kann, gehört nicht in einen Trigger.

### Standardform eines Triggers

Die Norm-Form, hier mit der Übergangsbedingung aus dem Teeladen (`OF spalte`, `REFERENCING`, `FOR EACH {ROW | STATEMENT}` und `WHEN` sind optional):

```sql
CREATE TRIGGER trg_status_pruefen
  BEFORE UPDATE OF status ON bestellung
  REFERENCING OLD ROW AS alt NEW ROW AS neu
  FOR EACH ROW
  WHEN (alt.status = 'versandt' AND neu.status = 'offen')
  BEGIN ATOMIC
    SIGNAL SQLSTATE '45000';     -- Änderung mit Fehler abweisen
  END
```

Firebird schreibt `OLD`/`NEW` fest und kennt kein `WHEN`; PostgreSQL ebenso feste Namen, `REFERENCING` nur für Übergangstabellen (`OLD TABLE`/`NEW TABLE`), Aktion immer eine Funktion. Auf Papier zählt, dass Ereignis, Zeitpunkt, Ebene und Folgeaktion stimmen.

### Syntax in Firebird PSQL

Trigger, Prozeduren und Blöcke schreibt man in Firebird in **PSQL** (*Procedural SQL*). Weil isql Anweisungen am Semikolon beendet, der Rumpf aber Semikolons enthält, stellt man das Endezeichen um:

```sql
CREATE EXCEPTION ex_bestand 'Nicht genug Tee auf Lager.';

SET TERM ^ ;

CREATE TRIGGER trg_bestellposten_bi FOR bestellposten
ACTIVE BEFORE INSERT POSITION 0
AS
DECLARE VARIABLE v_preis   NUMERIC(6,2);
DECLARE VARIABLE v_bestand INTEGER;
BEGIN
  SELECT preis_100g, bestand_g FROM tee
  WHERE tee_id = NEW.tee_id
  INTO :v_preis, :v_bestand;

  IF (NEW.preis_100g IS NULL) THEN      -- abgeleiteter Wert
    NEW.preis_100g = v_preis;

  IF (v_bestand < NEW.menge_g) THEN     -- Prüfung über eine andere Tabelle
    EXCEPTION ex_bestand;
END^

SET TERM ; ^
```

- `SET TERM` ist ein isql-Befehl, kein SQL; Werkzeuge, die eine Anweisung am Stück senden, brauchen es nicht.
- Kopf: `FOR tabelle [ACTIVE | INACTIVE] {BEFORE | AFTER} ereignis [OR ereignis …] [POSITION n]` oder SQL:2003-Form `… BEFORE INSERT ON tabelle AS …`.
- Zuweisung mit `=`; in DML-Anweisungen Variablen mit Doppelpunkt (`:v_preis`), `NEW`/`OLD` ohne. `IF (…) THEN` ohne `END IF`, mehrere Anweisungen in `BEGIN … END`.
- `EXCEPTION name` nimmt die auslösende Anweisung zurück und meldet den Fehler an die Anwendung.

Ein **Protokoll** gehört in einen AFTER-Trigger; Wertwechsel prüft man dort mit `IS DISTINCT FROM`, denn `<>` ergäbe beim Wechsel von oder zu NULL UNKNOWN.

### Unterschied zu PostgreSQL (PL/pgSQL)

In PostgreSQL steht die Logik in einer eigenen **Triggerfunktion** (`CREATE FUNCTION f() RETURNS trigger LANGUAGE plpgsql AS $$ … $$`), auf die der Trigger verweist (`CREATE TRIGGER … FOR EACH ROW EXECUTE FUNCTION f();`). Weiter anders: `:=`, `IF … END IF`, `RAISE EXCEPTION '…'`. Ein BEFORE-Zeilentrigger gibt die Zeile zurück, mit der es weitergeht (`RETURN NEW` bei INSERT/UPDATE, `RETURN OLD` bei DELETE); `NULL` verwirft die Änderung der Zeile still, bei AFTER wird der Rückgabewert ignoriert.

## Stored Procedures (Grundidee)

Eine **gespeicherte Prozedur** (*stored procedure*) ist ein benanntes Programm mit Parametern, das in der Datenbank liegt, **auf dem Server** läuft und von Anwendungen, Triggern oder Prozeduren aufgerufen wird. Vorteile: mehrere Schritte mit einem Aufruf (weniger Netzverkehr), Logik zentral für alle Anwendungen, Rechte nur auf die Prozedur (`EXECUTE`; die Tabellenrechte erhält in Firebird die Prozedur selbst, Thema t13). Nachteile: herstellerspezifische Sprache (PSQL, PL/pgSQL, PL/SQL, Transact-SQL), schwerer zu testen und zu versionieren.

| Firebird | ausführbare Prozedur | selektierbare Prozedur |
| --- | --- | --- |
| Zweck | etwas erledigen, meist ändern | Zeilen liefern, wirkt wie eine Tabelle |
| Ausgabe | höchstens ein Satz Ausgabewerte | beliebig viele Zeilen, je `SUSPEND` eine |
| Aufruf | `EXECUTE PROCEDURE p(…);` | `SELECT … FROM p(…);` |

Selektierbar, Umsatz je Teesorte:

```sql
SET TERM ^ ;

CREATE PROCEDURE umsatz_je_sorte (p_jahr INTEGER)
RETURNS (sorte VARCHAR(20), umsatz NUMERIC(12,2))
AS
BEGIN
  FOR SELECT t.sorte, SUM(p.menge_g * p.preis_100g / 100)
      FROM bestellposten p
      JOIN tee t        ON t.tee_id = p.tee_id
      JOIN bestellung b ON b.bestellung_id = p.bestellung_id
      WHERE EXTRACT(YEAR FROM b.bestellt_am) = :p_jahr
      GROUP BY t.sorte
      INTO :sorte, :umsatz
  DO
    SUSPEND;
END^

SET TERM ; ^

SELECT sorte, umsatz FROM umsatz_je_sorte(2025) ORDER BY umsatz DESC;
```

`SUSPEND` gibt die aktuellen Ausgabewerte als Zeile an den Aufrufer und wartet, bis er sie abholt; mit `EXECUTE PROCEDURE` käme nur die erste Zeile. Eine ausführbare Prozedur, etwa ein Storno, ruft man mit `EXECUTE PROCEDURE bestellung_stornieren(4711);` auf. Der Aufruf läuft in der Transaktion des Aufrufers und zählt als **eine** Anweisung: Scheitert ein späterer Schritt, nimmt Firebird den ganzen Aufruf zurück, die Transaktion und frühere Anweisungen darin bleiben (Thema t11). Ändern: `CREATE OR ALTER PROCEDURE`, löschen: `DROP PROCEDURE`. **Gespeicherte Funktionen** (`CREATE FUNCTION`) liefern genau einen Wert für Ausdrücke (`SELECT netto(preis_100g) FROM tee`).

> **PostgreSQL:** `CREATE PROCEDURE … LANGUAGE plpgsql AS $$ … $$;`, Aufruf mit `CALL p(…)`. Eine selektierbare Prozedur schreibt man dort als Funktion mit `RETURNS TABLE (…)`, Aufruf `SELECT * FROM f(…)`.

## Indexe (Zweck, Primärschlüssel-Index)

Ein **Index** verknüpft jeden Wert einer Spalte oder Spaltenkombination, den **Suchschlüssel**, mit den Fundstellen der Zeilen. Statt bei `WHERE nachname = 'Mohr'` jede Zeile zu prüfen (*full table scan*), liest das DBMS nur Treffer. Anlegen oder Löschen ändert weder Tabellen, Sichten noch Ergebnisse: **physische Datenunabhängigkeit**.

![B-Baum-Index auf nachname: Wurzel mit Trennschlüsseln, drei verkettete Blätter mit Verweisen auf Zeilen](diagrams/btree-nachname.dot)

**B-Baum:** Standard ist ein balancierter Mehrwegbaum; stehen alle Schlüssel in den verketteten Blättern, heißt er B+-Baum (in deutschen Lehrbüchern auch B*-Baum). Eine Suche braucht auch bei Millionen Zeilen nur wenige Schritte. Er unterstützt `=`, `<`, `>`, `BETWEEN`, `IS NULL`, Sortierung und `LIKE 'Mo%'`, nicht aber `LIKE '%hr'`.

Für jeden `PRIMARY KEY` und `UNIQUE`-Constraint legt das DBMS **automatisch** einen eindeutigen Index an, um Eindeutigkeit schnell zu prüfen.

> **Variante:** Firebird legt auch für jeden `FOREIGN KEY` automatisch einen Index an. PostgreSQL tut das nicht; dort indiziert man Fremdschlüsselspalten bei Bedarf selbst, etwa für Joins oder kaskadierendes Löschen. Mehrere NULL in einem UNIQUE-Index sind in beiden erlaubt; bei teilweise NULL in mehrspaltigen Schlüsseln verhalten sie sich verschieden (siehe Thema t09).

**Syntax** (vom heutigen SQL-Standard nicht geregelt, aber fast überall gleich):

```sql
CREATE INDEX ix_kunde_ort_name ON kunde (ort, nachname);
CREATE UNIQUE INDEX ix_tee_name ON tee (name);
CREATE DESCENDING INDEX ix_bestellung_datum ON bestellung (bestellt_am);  -- Firebird
CREATE INDEX ix_kunde_mail_gross ON kunde COMPUTED BY (UPPER(email));     -- Firebird
DROP INDEX ix_kunde_ort_name;
```

In Firebird gilt die Richtung für den ganzen Index; PostgreSQL schreibt sie je Spalte (`(bestellt_am DESC)`) und indiziert Ausdrücke direkt (`(UPPER(email))`).

**Preis und Nutzen:** Ein Index ist bewusste Redundanz, die jede Änderung seiner Spalten nachziehen muss: schneller lesen, langsamer schreiben, mehr Platz. Ob er benutzt wird, entscheidet der Optimierer nach Statistiken (Firebird: `SET STATISTICS INDEX name`, PostgreSQL: `ANALYZE`). Er lohnt sich bei häufigen Suchen auf großen Tabellen, hoher **Selektivität** (bei `newsletter = TRUE`, etwa jeder zweiten Zeile, ist Durchlesen billiger) und mäßiger Schreiblast.

**Zusammengesetzter Index:** `(ort, nachname)` ordnet zuerst nach `ort`, darin nach `nachname`. Er hilft bei `WHERE ort = 'Kiel'` und `WHERE ort = 'Kiel' AND nachname = 'Mohr'`, kaum bei `WHERE nachname = 'Mohr'` allein. Faustregel: Gleichheitsspalten vorn, eine Bereichsbedingung dahinter.

## Auf einen Blick

- Sicht: gespeicherte Abfrage (extern) für Vereinfachung, Datenschutz, logische Datenunabhängigkeit; änderbar nur ohne Join, Aggregat, GROUP BY, DISTINCT, Mengenoperation; `WITH CHECK OPTION` hält Zeilen in der Sicht.
- Trigger: Name, Operation, Zeitpunkt, Folgeaktionen; Firebird je Zeile, PostgreSQL ohne `FOR EACH ROW` je Anweisung; `NEW` nur in BEFORE änderbar.
- Constraints vor Triggern; Trigger für dynamische Bedingungen, Aktionen und zuverlässige tabellenübergreifende Regeln.
- Prozedur: ausführbar per `EXECUTE PROCEDURE`, selektierbar mit `SUSPEND` per `SELECT … FROM p(…)`.
- Index: interne Ebene, B-Baum; schneller lesen, langsamer schreiben, gleiche Ergebnisse. PK und UNIQUE automatisch (Firebird auch FK). Gleichheitsspalten zuerst.
