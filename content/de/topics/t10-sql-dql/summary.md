---
id: t10
lang: de
title: SQL-DQL
order: 10
status: reviewed
reviews: [fach, aufgaben, leak]
sources:
  - id: postgresql-17-docs-sql
    ref: "4.1.1 Identifiers and Key Words (doppelte Anführungszeichen für Bezeichner, einfache für Zeichenketten); Kap. 7 Queries: 7.2.1.1 Joined Tables (CROSS, INNER, LEFT/RIGHT/FULL, NATURAL ohne gemeinsame Spalten = Kreuzprodukt, USING; ON vs. WHERE beim äußeren Join), 7.2.1.3 Subqueries (abgeleitete Tabelle; Alias nach Standard nötig, in PostgreSQL ab Version 16 optional), 7.2.2 WHERE, 7.2.3 GROUP BY und HAVING (nicht gruppierte Spalten, funktionale Abhängigkeit, HAVING ohne GROUP BY = eine Gruppe), 7.4 Combining Queries, 7.5 Sorting Rows (NULLS FIRST/LAST, NULL standardmäßig größer als alle Werte, Alias und Spaltennummer im ORDER BY), 7.6 LIMIT and OFFSET (eindeutige Sortierung nötig); 8.5.1 Date/Time Input (ISO 8601 empfohlen, Deutung von Tag/Monat abhängig von DateStyle); 9.1 Logical Operators (Wahrheitstabellen mit NULL); 9.3 Mathematical Functions (round mit Stellenzahl nur für numeric, ceil, floor, trunc, mod, abs, sqrt, power); 9.4 String Functions (left, right, lpad/rpad, trim mit leading/trailing/both, position); 9.9 Date/Time Functions (EXTRACT inkl. DOY, CURRENT_DATE, CURRENT_TIME, CURRENT_TIMESTAMP); 9.21 Aggregate Functions (COUNT(*) vs. COUNT(x), NULL bei leerer Eingabe, COALESCE); 9.24 Subquery Expressions (EXISTS, IN, NOT IN mit NULL, ANY/SOME, ALL, leere Unterabfrage, NULL-Ergebnis bei IN/ANY/ALL ohne entscheidenden Vergleich)"
  - id: postgresql-17-docs-sql-commands
    ref: "SELECT: Abschnitt Description (Verarbeitungsschritte FROM, WHERE, GROUP BY/HAVING, SELECT-Liste, DISTINCT, UNION/INTERSECT/EXCEPT, ORDER BY, LIMIT/OFFSET/FETCH); Ausgabenamen in ORDER BY und GROUP BY erlaubt, in WHERE und HAVING nicht"
  - id: firebird-30-language-reference
    ref: "Kap. 6.1 SELECT: 6.1.1 FIRST, SKIP (Nicht-Standard); 6.1.2 Spaltenliste (ALL/DISTINCT); 6.1.4 Joins (inner, outer, natural, named columns, cross, implicit; IS NOT DISTINCT FROM); 6.1.5 WHERE (nur TRUE); 6.1.6 GROUP BY und HAVING (nicht aggregierte Spalten, Alias/Position im GROUP BY, nicht im HAVING; HAVING wird im Zusammenhang mit GROUP BY beschrieben, ohne GROUP BY laut Test ebenfalls zulässig); 6.1.8 UNION (DISTINCT/ALL; ORDER BY laut diesem Abschnitt nur mit Spaltenpositionen); 6.1.9 ORDER BY (NULLS FIRST/LAST; bei UNION laut diesem Abschnitt auch Namen/Aliase der ersten Teilabfrage); 6.1.10 ROWS (nicht mit FIRST/SKIP oder OFFSET/FETCH im selben SELECT kombinierbar); 6.1.11 OFFSET, FETCH; Kap. 8 Built-in Scalar Functions: 8.2 Mathematical Functions (ROUND mit Stellenzahl auch negativ, halbe Werte weg von null; TRUNC; CEIL/CEILING; FLOOR; MOD rundet nicht ganzzahlige Argumente; ABS; SQRT und POWER liefern DOUBLE PRECISION), 8.3 String Functions (LEFT, RIGHT, LPAD/RPAD, TRIM mit LEADING/TRAILING/BOTH, POSITION liefert 0 ohne Treffer, CHAR_LENGTH bei CHAR), 8.4 Date and Time Functions (DATEADD und DATEDIFF in FROM/TO- bzw. TO-Form und Kommaform, EXTRACT mit WEEKDAY 0–6 und YEARDAY 0–365); Datumsliterale in der Form TT.MM.JJJJ in den DDL-Beispielen; Kap. 9 Aggregate Functions"
  - id: sqlite-documentation
    ref: "NULL Handling in SQLite (Vergleich mehrerer DBMS: NULL bei DISTINCT und UNION nicht verschieden, NULL OR TRUE, CASE WHEN NULL); SELECT"
  - id: wikibooks-einfuehrung-in-sql
    ref: "Kapitel „Ausführliche SELECT-Struktur“ (Schreibreihenfolge, Mengenquantifizierer, FIRST/LIMIT als Nicht-Standard), „WHERE-Klausel im Detail“ (LIKE mit % und _, Datumswerte als Zeichenketten TT.MM.JJJJ in den Beispielen), „Einfache Tabellenverknüpfung“, „Arbeiten mit JOIN“, „OUTER JOIN“, „Mehr zu JOIN“, „Berechnete Spalten“, „Gruppierungen“, „Unterabfragen“ (Ergebnis als einzelner Wert, als Liste mehrerer Werte, als Tabelle im FROM), „Funktionen“"
  - id: oer-informatik-datenbanken
    ref: "Selektion/Projektion (DISTINCT, Alias, LIKE mit % und _, BETWEEN, IN, IS NULL); Aggregatfunktionen (COUNT(*) vs. COUNT(spalte), NULL in AVG, GROUP-BY-Regel, HAVING vs. WHERE, logische Auswertungsreihenfolge, LEFT JOIN und NULL); JOIN; Unterabfragen (Einteilung skalar / Liste bzw. Spalte / Tabelle, Unterabfrage in SELECT-Liste und FROM, IN/NOT IN mit NULL-Falle, <> ALL wie NOT IN, ANY/SOME/ALL, ALL über leere Menge, korreliert, EXISTS/NOT EXISTS)"
  - id: inf-schule-datenbanksysteme
    ref: "Datenbank für Geodaten (terra): Kapitel „Verbessern der Ausgabe“ (Alias, DISTINCT), „Ergebnisse zusammenfassen“ (Aggregation, Subselect), „Beziehungen innerhalb von Tabellen“ (Selbstreferenz, Tabellenalias)"
  - id: wp-join-sql
    ref: "Abschnitte „Kartesisches Produkt (CROSS JOIN)“ inkl. SQL-89-Kommaschreibweise, „Innerer Verbund“ (NATURAL JOIN, JOIN … USING, JOIN … ON mit Equi-Join und Theta-Join), „Äußerer Verbund (OUTER JOIN)“ (LEFT, RIGHT, FULL), „Self Join“"
  - id: wpen-join-sql
    ref: "Sections „Cross join“, „Inner join“ (equi-join, natural join), „Outer join“ (left, right, full), „Self-join“"
  - id: wp-sql
    ref: "Abschnitt „Sprachelemente und Beispiele“ (NULL verschieden von allen Werten, COUNT und NULL, LEFT OUTER JOIN füllt mit NULL); Einordnung der DQL als Teil der DML"
  - id: wp-dreiwertige-logik
    ref: "Abschnitt „Ł3 und K3“ (Kleene-Wahrheitstabellen für ∧, ∨, ¬ mit dem dritten Wert ½; Konjunktion als Minimum, Disjunktion als Maximum)"
  - id: wp-aggregatfunktion
    ref: "Abschnitt „Unterteilungen“ (COUNT, SUM, MIN, MAX distributiv; AVG algebraisch aus SUM und COUNT)"
  - id: wikibooks-relationenalgebra-und-sql
    ref: "Unterseiten „Projektion“, „Selektion“, „Join“, „Mengenoperationen“, „Gruppierungsoperator und Aggregatfunktionen“ (Entsprechung Algebra ↔ SQL)"
---

# SQL-DQL

## Lernziele

- Du schreibst Abfragen mit Projektion, Filter, Funktionen, Sortierung und Ergebnisbegrenzung von Hand in Firebird-3-Syntax und kennst die PostgreSQL-Abweichungen.
- Du bestimmst das Ergebnis von Abfragen mit NULL-Werten sicher – dreiwertige Logik und die NULL-Regeln der Aggregatfunktionen inklusive.
- Du gruppierst mit GROUP BY und unterscheidest Bedingungen für WHERE und für HAVING.
- Du wählst den passenden Join (inner, outer, natural, cross, self) und erkennst, wann ein äußerer Join unbemerkt zum inneren wird.
- Du formulierst Mengenoperationen und Unterabfragen (IN, EXISTS, ANY/ALL, korreliert, in SELECT-Liste und FROM) und ersetzt INTERSECT/EXCEPT in Firebird 3.
- Du erklärst die logische Auswertungsreihenfolge, leitest daraus ab, wo Aliase und Aggregate erlaubt sind, und ordnest abweichende Darstellungen ein.

## Grundaufbau einer Abfrage

Die *Data Query Language (DQL)* ist der lesende Teil von SQL (viele Quellen zählen sie zur DML) mit der einzigen Anweisung `SELECT`. Eine Abfrage (*query*) berechnet aus Tabellen eine Ergebnistabelle; Schreibreihenfolge:

```sql
SELECT [DISTINCT] spaltenliste
FROM tabellen
[WHERE zeilenbedingung]
[GROUP BY gruppierung]
[HAVING gruppenbedingung]
[ORDER BY sortierung]
```

In Firebird sind nur `SELECT` und `FROM` Pflicht; `SELECT 1` ohne Tabelle braucht dort `FROM RDB$DATABASE`. Schlüsselwörter schreiben wir groß, Bezeichner klein. SELECT-Liste, WHERE, Join und `FROM a, b` entsprechen π, σ, ⋈ und × der relationalen Algebra; anders als dort liefert SQL **Multimengen** (*multisets*): Gleiche Zeilen bleiben, bis `DISTINCT` sie entfernt.

## Projektion, DISTINCT, Alias, berechnete Spalten

Die SELECT-Liste legt die Ausgabespalten fest (Projektion, *projection*; `*` = alle), auch als **berechnete Spalte** (*computed column*): `gebuehr_monat * 12 AS jahresgebuehr`. `AS` vor dem **Alias** ist optional. Ein Tabellenalias (`FROM kurs k`, danach `k.titel`) ist Pflicht, wenn dieselbe Tabelle in zwei Rollen vorkommt (`person` als Schüler und Lehrkraft). `DISTINCT` bezieht sich auf die **ganze Ergebniszeile**; zwei NULL gelten dabei als gleich.

## WHERE: Vergleiche, LIKE, BETWEEN, IN

`WHERE` behält nur Zeilen, für die die Bedingung **TRUE** ist. Vergleiche (`=`, `<>`, `<`, `<=`, `>`, `>=`; `!=` geht auch, Standard ist `<>`) und Prädikate (*predicates*) verknüpft man mit `AND`, `OR`, `NOT`; `AND` bindet stärker als `OR` – im Zweifel klammern.

- `LIKE` mit den Platzhaltern (*wildcards*) `%` (beliebig viele Zeichen, auch keins) und `_` (genau eins): `vorname LIKE 'L___'` trifft „Lina“, nicht „Lukas“; Groß-/Kleinschreibung zählt.
- `BETWEEN a AND b` schließt **beide** Grenzen ein; `IN ('Streich', 'Zupf')` steht für mit `OR` verbundene Gleichheiten.

Text steht in **einfachen** Anführungszeichen, Bezeichner (*delimited identifiers*) in doppelten; Platzhalter sind nur `%` und `_`, nicht `*` und `?`. Datumswerte portabel als `DATE '2025-03-01'` (ISO). Firebird deutet im Vergleich mit einer DATE-Spalte auch `'01.03.2025'` als Tag.Monat.Jahr, und viele Firebird-Beispiele schreiben Datumswerte so; in PostgreSQL hängt das von `DateStyle` ab.

## NULL und dreiwertige Logik

`NULL` ist eine Markierung (*null value*) für einen fehlenden, unbekannten oder nicht anwendbaren Wert. Jeder Vergleich mit NULL, auch `NULL = NULL`, ergibt **UNKNOWN**. SQL rechnet mit **dreiwertiger Logik** (*three-valued logic*), der Kleene-Logik K3 mit UNKNOWN als „½“:

| AND | T | F | U |
| --- | --- | --- | --- |
| **T** | T | F | U |
| **F** | F | F | F |
| **U** | U | F | U |

| OR | T | F | U |
| --- | --- | --- | --- |
| **T** | T | T | T |
| **F** | T | F | U |
| **U** | T | U | U |

`NOT U = U`. Merkregel: FALSE entscheidet AND, TRUE entscheidet OR. Mit T = 1, U = ½, F = 0: AND = Minimum, OR = Maximum, NOT a = 1 − a.

`WHERE`, `HAVING` und `ON` behalten nur TRUE: Ist `x` NULL, liefern weder `x = 1` noch `NOT (x = 1)` die Zeile, nur `IS NULL` findet sie.

**Vereinfachte Lesart „Vergleich mit NULL ist falsch“:** Manche Darstellungen sagen, ein Vergleich mit NULL liefere FALSE und NULL-Werte seien untereinander verschieden. Im einfachen WHERE stimmt das im Ergebnis: Die Zeile fällt so oder so heraus. Unter `NOT` nicht: `NOT FALSE` wäre TRUE und ließe die Zeile durch, `NOT UNKNOWN` bleibt UNKNOWN und hält sie draußen – so verhalten sich Firebird und PostgreSQL. „Verschieden“ gilt nur für Vergleiche; bei `DISTINCT`, `GROUP BY` und `UNION` gelten NULL-Werte als **nicht verschieden** (eine Gruppe bzw. Zeile). Rechne also immer mit UNKNOWN. `a IS NOT DISTINCT FROM b` ist ein „gleich“, bei dem zwei NULL gleich sind.

Arithmetik und Verkettung mit NULL ergeben NULL (`5 + NULL`; Ersatzwerte mit `COALESCE`); `CASE WHEN` behandelt UNKNOWN wie FALSE.

## NULL in Aggregaten

Aggregatfunktionen (*aggregate functions*) wie `COUNT`, `SUM`, `AVG`, `MIN`, `MAX` verdichten Zeilen zu einem Wert.

`COUNT(*)` zählt **Zeilen**, `COUNT(spalte)` Werte **ungleich NULL**, `COUNT(DISTINCT spalte)` verschiedene solche Werte. Die übrigen übergehen NULL (`AVG` teilt durch die Zahl der Werte) und liefern bei leerer Eingabe NULL, `COUNT` dagegen 0 – sonst hilft `COALESCE(SUM(x), 0)`.

**Dialektfalle:** Firebird 3 behält bei `AVG` Typ und Skala (INTEGER 1, 2, 4 → 2; `NUMERIC(8,2)` auf zwei Stellen abgeschnitten), PostgreSQL rechnet genau. Neutral: vorher nach `DOUBLE PRECISION` oder auf eine größere NUMERIC-Skala casten.

## Sortierung und Ergebnisbegrenzung

`ORDER BY` sortiert je Spalte `ASC` (Standard) oder `DESC`, auch nach Ausdrücken, Aliasen oder Spaltennummern; ohne `ORDER BY` ist die Reihenfolge **nicht festgelegt**. NULL landet in Firebird 3 (getestet) aufsteigend zuerst und absteigend zuletzt, in PostgreSQL umgekehrt. Die Firebird-Referenz nennt pauschal `NULLS FIRST` als Standard; getestet weicht `DESC` davon ab. Portabel ist nur `ORDER BY budget ASC NULLS LAST, projekt_id`.

**Ergebnisbegrenzung** (*row limiting*), z. B. Plätze 2 bis 4:

- Firebird: `SELECT FIRST 3 SKIP 1 … ORDER BY …` direkt hinter SELECT, alternativ `ROWS 2 TO 4`;
- PostgreSQL: `… ORDER BY … LIMIT 3 OFFSET 1` (`LIMIT` gibt es in Firebird nicht);
- SQL-Standard, läuft in beiden: `… ORDER BY … OFFSET 1 ROWS FETCH NEXT 3 ROWS ONLY`.

Firebird erlaubt je SELECT nur eine Schreibweise (`ROWS` nicht mit `FIRST`/`SKIP` oder `OFFSET`/`FETCH`). Eindeutig ist eine Begrenzung nur bei eindeutiger Sortierung, im Zweifel bis zum Primärschlüssel. Bei Gleichstand liefert `WHERE gebuehr_monat = (SELECT MAX(gebuehr_monat) FROM kurs)` alle Kurse mit Höchstwert, `FIRST 1 … ORDER BY gebuehr_monat DESC, kurs_id` genau einen – nur passend, wenn genau eine Zeile verlangt ist.

## Aggregatfunktionen, GROUP BY, HAVING

`GROUP BY` fasst Zeilen mit gleichen Werten in den Gruppierungsspalten zu **einer** Zeile zusammen (*grouping*); Aggregate gelten je Gruppe, z. B. `… GROUP BY k.kurs_id, k.titel HAVING COUNT(*) >= 5`.

- In die SELECT-Liste gehören nur Gruppierungsspalten und Aggregate (PostgreSQL ist bei funktional abhängigen Spalten großzügiger; portabel: alle nicht aggregierten Spalten ins `GROUP BY`).
- `WHERE` filtert **Zeilen vor** dem Gruppieren, ohne Aggregate; `HAVING` filtert **Gruppen danach**. Was an jeder Zeile prüfbar ist, gehört ins WHERE.
- **HAVING ohne GROUP BY:** Ohne `GROUP BY` bilden alle Zeilen eine Gruppe, auch mit `HAVING`: `SELECT COUNT(*) FROM kurs HAVING COUNT(*) > 10` liefert eine Zeile oder keine. Das ist Standard und läuft in PostgreSQL und Firebird 3 (getestet); die Firebird-Referenz beschreibt HAVING nur zusammen mit GROUP BY, verbietet die Form aber nicht. Manche Lehrmaterialien lassen HAVING vereinfachend nur mit GROUP BY zu. Wer sich daran hält, schreibt nichts Falsches, denn ohne Gruppierung lässt sich die Bedingung meist anders formulieren.

## Joins

Ein Join (*Verbund*) verknüpft Zeilen zweier Tabellen.

- **INNER JOIN** (`JOIN`): nur Paare, für die `ON` TRUE ist. Joins lassen sich verketten. Nur mit `=` ist es ein *Equi-Join*, sonst (`<`, `BETWEEN` …) ein *Non-Equi-Join*, oft *Theta-Join* genannt.
- **LEFT / RIGHT / FULL OUTER JOIN** (*outer join*): innerer Join plus die partnerlosen Zeilen links, rechts bzw. beidseitig, mit NULL aufgefüllt. `A RIGHT JOIN B` = `B LEFT JOIN A`.
- **Anti-Join:** LEFT JOIN plus `WHERE b.kurs_id IS NULL` liefert Kurse ohne Belegung; gezählt wird `COUNT(b.kurs_id)`, nicht `COUNT(*)`.
- **ON oder WHERE?** Beim inneren Join gleich. Beim äußeren entfernt eine Bedingung auf die rechte Tabelle im `WHERE` die NULL-Zeilen (der LEFT JOIN wird faktisch inner), im `ON` wählt sie nur Partner aus.
- **NATURAL JOIN** nutzt **alle** gleichnamigen Spalten (`kurs NATURAL JOIN termin` also auch `raum_id`), `USING (kurs_id)` nur die genannten; ohne gemeinsame Spalte entsteht das kartesische Produkt.
- **CROSS JOIN** = kartesisches Produkt (*Cartesian product*), |A| · |B| Zeilen. Die Komma-Syntax `FROM a, b WHERE …` (SQL-89) ist ein innerer Join, ohne Bedingung still ein Produkt. Explizite Joins vorziehen, Stile nicht mischen.
- **Self-Join:** dieselbe Tabelle unter zwei Aliasen, typisch bei rekursiven Beziehungen (Lehrgang und Vorstufe). Mit `p2.person_id > p1.person_id` im `ON` erscheint jedes Paar aus derselben Tabelle nur einmal.

## Mengenoperationen

Mengenoperationen (*set operations*) verknüpfen zwei Abfragen mit gleich vielen Spalten verträglicher Typen; die Namen kommen aus dem ersten Teil. `UNION` entfernt Duplikate, `UNION ALL` nicht. Das eine `ORDER BY` am Ende schreibt man mit **Spaltennummern** (`ORDER BY 1, 2`): Firebird 3 lehnt dort Namen und Aliase ab (getestet mit 3.0.14), PostgreSQL nähme auch Namen des ersten Teils.

`INTERSECT` und `EXCEPT` fehlen in **Firebird 3** (PostgreSQL hat sie). Ersatz: A ∩ B mit `EXISTS` (korreliert) oder `IN`, A − B mit `NOT EXISTS`; diese Formen entfernen keine Duplikate (ggf. `DISTINCT`) und behandeln zwei NULL nicht als gleich.

## Unterabfragen

Eine Unterabfrage (*subquery*) ist ein geklammertes `SELECT` in `WHERE`/`HAVING`, SELECT-Liste oder `FROM`. Sie liefert einen Wert (**skalar**, *scalar subquery*), eine Spalte (**Liste**, für `IN`, `ANY`, `ALL`) oder eine **Tabelle**. **Korreliert** (*correlated subquery*) ist sie, wenn sie eine Spalte der äußeren Abfrage verwendet – dann ist sie allein nicht lauffähig und wird gedanklich je äußerer Zeile neu ausgewertet.

- **Skalar** umgeht das Aggregatverbot im WHERE: `WHERE gebuehr_monat > (SELECT AVG(gebuehr_monat) FROM kurs)`. Keine Zeile → NULL, mehrere → Laufzeitfehler.
- **EXISTS** ist wahr, sobald mindestens eine Zeile kommt, nie UNKNOWN. `x NOT IN (1, 2, NULL)` ist dagegen nie TRUE (`… AND x <> NULL`) – sicher ist `NOT EXISTS`.
- **ANY (= SOME) / ALL:** `> ANY` „größer als mindestens einer“, `> ALL` „größer als jeder“. Leere Unterabfrage: ANY FALSE, ALL TRUE (`> (SELECT MAX …)` wäre UNKNOWN). `= ANY` ≙ `IN`, `<> ALL` ≙ `NOT IN`.
- **Schreibweise:** Eine Klammerliste gibt es nur bei `IN`/`NOT IN`. Nach `ANY`/`SOME`/`ALL` verlangt Firebird 3 eine Unterabfrage, PostgreSQL alternativ ein Array; `x > ALL (1, 2, 3)` ist in beiden ein Syntaxfehler. Manche Darstellungen schreiben ALL zur Erklärung trotzdem mit einer Werteliste; gemeint ist dann die Liste, die eine Unterabfrage liefert.
- **NULL in der Liste:** `IN`/`ANY` wirken wie eine OR-Kette, `ALL` wie eine AND-Kette. Für 3, 8, NULL: `5 IN` → UNKNOWN, `5 > ANY` → TRUE, `1 > ANY` → UNKNOWN. Entscheidet kein Einzelvergleich, ist das Ergebnis UNKNOWN; die Zeile fällt heraus, auch unter `NOT` – die NOT-IN-Falle.

In der **SELECT-Liste** liefert eine skalare, meist korrelierte Unterabfrage je Zeile einen Wert (ohne GROUP BY, auch 0). Im **FROM** entsteht eine abgeleitete Tabelle (*derived table*), die Aggregate über Aggregate erlaubt (`AVG(COUNT(*))` direkt ist verboten); ihr Alias ist nach Standard Pflicht, in Firebird 3 und PostgreSQL ab 16 optional – vergib ihn immer.

## Datums-, Zeichenketten- und Konvertierungsfunktionen

| Zweck | Firebird 3 | PostgreSQL |
| --- | --- | --- |
| Tage dazwischen, addieren | `b - a`, `d + 7`; `DATEDIFF(DAY FROM a TO b)`, `DATEADD(7 DAY TO d)` (auch Kommaform) | `b - a`, `d + 7` |
| Monat addieren | `DATEADD(1 MONTH TO d)` | `d + INTERVAL '1 month'` (timestamp) |
| `EXTRACT(… FROM d)` | `YEAR`, `WEEKDAY` (0 = Sonntag), `YEARDAY` (**1. Januar = 0**) | `YEAR`, `DOW` (0 = Sonntag), `DOY` (**1. Januar = 1**) |

Gruppenliste: Firebird `LIST(x, ', ')`, PostgreSQL `STRING_AGG(x, ', ')`. In beiden gleich: `CURRENT_DATE`, `CURRENT_TIME`, `CURRENT_TIMESTAMP`, `||`, `SUBSTRING(x FROM 1 FOR 3)`, `LEFT`, `RIGHT`, `POSITION('@' IN x)`, `CHAR_LENGTH`, `UPPER`/`LOWER`, `LPAD`/`RPAD`, `TRIM([LEADING | TRAILING | BOTH] 'z' FROM x)`, `CAST`, `COALESCE`, `NULLIF`, `CASE`. Mathematisch: `ROUND(x, n)` (n auch negativ), `TRUNC`, `CEILING`/`CEIL`, `FLOOR`, `MOD`, `ABS`, `SQRT`, `POWER`.

## Logische Auswertungsreihenfolge

Logisch ausgewertet wird nach dem SQL-Standard (so beschreibt es auch PostgreSQL) anders als geschrieben: `FROM` mit allen Joins → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` (Ausgabespalten berechnen, **jetzt** entstehen die Aliase) → `DISTINCT`, danach Mengenoperationen → `ORDER BY` → Ergebnisbegrenzung.

Folgen: Ein Alias der SELECT-Liste ist im `WHERE` und `HAVING` unbekannt (dort den Ausdruck schreiben, `HAVING SUM(b.menge) > 50`), im `ORDER BY` erlaubt; im `WHERE` gibt es noch keine Gruppen, also keine Aggregate. Firebird und PostgreSQL akzeptieren Aliase und Spaltennummern auch im `GROUP BY` – besser den Ausdruck wiederholen. Sie beschreibt die **Bedeutung**, nicht den Ablauf: Der Optimierer darf umordnen, wenn das Ergebnis gleich bleibt.

### Andere Darstellungen der Reihenfolge

Manche Lehrmaterialien und Lehrbücher zeigen die Reihenfolge anders; zwei Varianten sind verbreitet:

| Darstellung | Reihenfolge | „SELECT“ bedeutet dort … |
| --- | --- | --- |
| Standardsicht | FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY | Ausgabewerte berechnen |
| Variante A | FROM → WHERE → SELECT → GROUP BY → HAVING → ORDER BY | festlegen, welche Spalten und Ausdrücke ins Ergebnis kommen |
| Variante B | FROM → WHERE → GROUP BY → HAVING → ORDER BY → SELECT | die fertig sortierte Zwischentabelle auf die Ausgabespalten zuschneiden |

Die Darstellungen fassen den Schritt „SELECT“ verschieden auf: als **Berechnen** (`SUM(b.menge)` geht erst, wenn die Gruppen feststehen, also nach HAVING), als **Auswahl der Spalten** vor dem Gruppieren (A) oder als **Wegschneiden** der übrigen Spalten zuletzt, nachdem auf der vollständigen Zwischentabelle sortiert wurde (B). Alle drei beschreiben dieselbe Abfrage mit demselben Ergebnis.

Was jede Sicht gut erklärt:
- **Standardsicht:** Alias im `HAVING` unbekannt, im `ORDER BY` bekannt (siehe oben).
- **Variante A:** Alias oder Spaltennummer der SELECT-Liste im `GROUP BY` (in Firebird und PostgreSQL erlaubt) – die Ausgabespalten sind ja vor dem Gruppieren benannt. Dass der Alias im HAVING trotzdem verboten ist, erklärt sie nicht; das ist eine Regel der Systeme.
- **Variante B:** Sortieren nach nicht ausgegebenen Spalten (`SELECT titel FROM kurs ORDER BY gebuehr_monat`), denn beim Sortieren sind noch alle Spalten da. Dass ein Alias der SELECT-Liste im `ORDER BY` trotzdem erlaubt ist, erklärt sie nicht; das ist eine ausdrückliche Erlaubnis der Systeme.
- **In allen Darstellungen** gilt: FROM zuerst, `WHERE` vor der Gruppierung und vor SELECT (ein Alias ist im WHERE deshalb immer unbekannt), `GROUP BY` vor `HAVING`, `ORDER BY` nach `HAVING`, die Ergebnisbegrenzung nach `ORDER BY`. Nur die Position von SELECT unterscheidet sich.

**Prüfungstipp:** Verwendet deine Lehrveranstaltung eine andere Reihenfolge, nutze in der Prüfung deren Darstellung und begründe kurz, was der Schritt „SELECT“ dort bedeutet.

## Syntaxschablonen für den Spickzettel

```sql
-- Grundform
SELECT [DISTINCT] a, b, ausdruck AS alias
FROM t1 x
[INNER | LEFT | RIGHT | FULL] JOIN t2 y ON y.fk = x.pk
WHERE bedingung
GROUP BY a, b
HAVING aggregatbedingung
ORDER BY a [ASC | DESC] [NULLS FIRST | NULLS LAST], pk
OFFSET m ROWS FETCH NEXT n ROWS ONLY;      -- Standard, beide Systeme

SELECT FIRST n SKIP m … ORDER BY …;        -- Firebird
SELECT … ORDER BY … LIMIT n OFFSET m;      -- PostgreSQL

-- Prädikate
x LIKE 'A_%'        x BETWEEN a AND b       x IN (1, 2, 3)
x IS [NOT] NULL     x IS NOT DISTINCT FROM y

-- Unterabfragen
WHERE x IN (SELECT …)
WHERE EXISTS (SELECT 1 FROM t WHERE t.fk = aussen.pk)
WHERE x > ALL (SELECT …)    WHERE x = ANY (SELECT …)
WHERE x = (SELECT MAX(x) FROM t)            -- alle mit Höchstwert
SELECT a, (SELECT COUNT(*) FROM t WHERE t.fk = aussen.pk) AS n FROM …
SELECT … FROM (SELECT …) abgeleitet         -- Alias: Standard verlangt ihn, immer angeben

-- Mengen in Firebird 3: UNION [ALL] … ORDER BY 1; ∩ mit EXISTS, − mit NOT EXISTS
```

## Auf einen Blick

- Logische Reihenfolge (Standard): FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY; andere Darstellungen setzen SELECT vor GROUP BY oder ans Ende.
- Vergleiche mit NULL ergeben UNKNOWN; WHERE, HAVING und ON behalten nur TRUE.
- `COUNT(*)` zählt Zeilen, `COUNT(spalte)` nur Werte; die übrigen Aggregate übergehen NULL.
- WHERE filtert Zeilen vor, HAVING Gruppen nach dem Gruppieren; nicht aggregierte Spalten gehören ins GROUP BY.
- NULL-Sortierung ist systemabhängig – `NULLS FIRST/LAST` angeben. Bedingungen auf die rechte Seite eines äußeren Joins gehören ins ON.
- Firebird 3 kennt kein INTERSECT, EXCEPT, LIMIT – Ersatz: EXISTS/NOT EXISTS bzw. FIRST/SKIP.
- `NOT IN` gegen eine Liste mit NULL ist leer, sicherer ist `NOT EXISTS`.
