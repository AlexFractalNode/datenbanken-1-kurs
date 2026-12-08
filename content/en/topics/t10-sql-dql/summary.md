---
id: t10
lang: en
title: SQL DQL
order: 10
status: draft
reviews: []
sources:
- id: postgresql-17-docs-sql
  ref: '4.1.1 Identifiers and Key Words (doppelte Anführungszeichen für Bezeichner, einfache für Zeichenketten); Kap. 7 Queries: 7.2.1.1 Joined Tables (CROSS, INNER, LEFT/RIGHT/FULL, NATURAL ohne gemeinsame Spalten = Kreuzprodukt, USING; ON vs. WHERE beim äußeren Join), 7.2.1.3 Subqueries (abgeleitete Tabelle; Alias nach Standard nötig, in PostgreSQL ab Version 16 optional), 7.2.2 WHERE, 7.2.3 GROUP BY und HAVING (nicht gruppierte Spalten, funktionale Abhängigkeit, HAVING ohne GROUP BY = eine Gruppe), 7.4 Combining Queries, 7.5 Sorting Rows (NULLS FIRST/LAST, NULL standardmäßig größer als alle Werte, Alias und Spaltennummer im ORDER BY), 7.6 LIMIT and OFFSET (eindeutige Sortierung nötig); 8.5.1 Date/Time Input (ISO 8601 empfohlen, Deutung von Tag/Monat abhängig von DateStyle); 9.1 Logical Operators (Wahrheitstabellen mit NULL); 9.3 Mathematical Functions (round mit Stellenzahl nur für numeric, ceil, floor, trunc, mod, abs, sqrt, power); 9.4 String Functions (left, right, lpad/rpad, trim
    mit leading/trailing/both, position); 9.9 Date/Time Functions (EXTRACT inkl. DOY, CURRENT_DATE, CURRENT_TIME, CURRENT_TIMESTAMP); 9.21 Aggregate Functions (COUNT(*) vs. COUNT(x), NULL bei leerer Eingabe, COALESCE); 9.24 Subquery Expressions (EXISTS, IN, NOT IN mit NULL, ANY/SOME, ALL, leere Unterabfrage, NULL-Ergebnis bei IN/ANY/ALL ohne entscheidenden Vergleich)'
- id: postgresql-17-docs-sql-commands
  ref: 'SELECT: Abschnitt Description (Verarbeitungsschritte FROM, WHERE, GROUP BY/HAVING, SELECT-Liste, DISTINCT, UNION/INTERSECT/EXCEPT, ORDER BY, LIMIT/OFFSET/FETCH); Ausgabenamen in ORDER BY und GROUP BY erlaubt, in WHERE und HAVING nicht'
- id: firebird-30-language-reference
  ref: 'Kap. 6.1 SELECT: 6.1.1 FIRST, SKIP (Nicht-Standard); 6.1.2 Spaltenliste (ALL/DISTINCT); 6.1.4 Joins (inner, outer, natural, named columns, cross, implicit; IS NOT DISTINCT FROM); 6.1.5 WHERE (nur TRUE); 6.1.6 GROUP BY und HAVING (nicht aggregierte Spalten, Alias/Position im GROUP BY, nicht im HAVING; HAVING wird im Zusammenhang mit GROUP BY beschrieben, ohne GROUP BY laut Test ebenfalls zulässig); 6.1.8 UNION (DISTINCT/ALL; ORDER BY laut diesem Abschnitt nur mit Spaltenpositionen); 6.1.9 ORDER BY (NULLS FIRST/LAST; bei UNION laut diesem Abschnitt auch Namen/Aliase der ersten Teilabfrage); 6.1.10 ROWS (nicht mit FIRST/SKIP oder OFFSET/FETCH im selben SELECT kombinierbar); 6.1.11 OFFSET, FETCH; Kap. 8 Built-in Scalar Functions: 8.2 Mathematical Functions (ROUND mit Stellenzahl auch negativ, halbe Werte weg von null; TRUNC; CEIL/CEILING; FLOOR; MOD rundet nicht ganzzahlige Argumente; ABS; SQRT und POWER liefern DOUBLE PRECISION), 8.3 String Functions (LEFT, RIGHT, LPAD/RPAD, TRIM mit
    LEADING/TRAILING/BOTH, POSITION liefert 0 ohne Treffer, CHAR_LENGTH bei CHAR), 8.4 Date and Time Functions (DATEADD und DATEDIFF in FROM/TO- bzw. TO-Form und Kommaform, EXTRACT mit WEEKDAY 0–6 und YEARDAY 0–365); Datumsliterale in der Form TT.MM.JJJJ in den DDL-Beispielen; Kap. 9 Aggregate Functions'
- id: sqlite-documentation
  ref: 'NULL Handling in SQLite (Vergleich mehrerer DBMS: NULL bei DISTINCT und UNION nicht verschieden, NULL OR TRUE, CASE WHEN NULL); SELECT'
- id: wikibooks-einfuehrung-in-sql
  ref: Kapitel „Ausführliche SELECT-Struktur“ (Schreibreihenfolge, Mengenquantifizierer, FIRST/LIMIT als Nicht-Standard), „WHERE-Klausel im Detail“ (LIKE mit % und _, Datumswerte als Zeichenketten TT.MM.JJJJ in den Beispielen), „Einfache Tabellenverknüpfung“, „Arbeiten mit JOIN“, „OUTER JOIN“, „Mehr zu JOIN“, „Berechnete Spalten“, „Gruppierungen“, „Unterabfragen“ (Ergebnis als einzelner Wert, als Liste mehrerer Werte, als Tabelle im FROM), „Funktionen“
- id: oer-informatik-datenbanken
  ref: Selektion/Projektion (DISTINCT, Alias, LIKE mit % und _, BETWEEN, IN, IS NULL); Aggregatfunktionen (COUNT(*) vs. COUNT(spalte), NULL in AVG, GROUP-BY-Regel, HAVING vs. WHERE, logische Auswertungsreihenfolge, LEFT JOIN und NULL); JOIN; Unterabfragen (Einteilung skalar / Liste bzw. Spalte / Tabelle, Unterabfrage in SELECT-Liste und FROM, IN/NOT IN mit NULL-Falle, <> ALL wie NOT IN, ANY/SOME/ALL, ALL über leere Menge, korreliert, EXISTS/NOT EXISTS)
- id: inf-schule-datenbanksysteme
  ref: 'Datenbank für Geodaten (terra): Kapitel „Verbessern der Ausgabe“ (Alias, DISTINCT), „Ergebnisse zusammenfassen“ (Aggregation, Subselect), „Beziehungen innerhalb von Tabellen“ (Selbstreferenz, Tabellenalias)'
- id: wp-join-sql
  ref: Abschnitte „Kartesisches Produkt (CROSS JOIN)“ inkl. SQL-89-Kommaschreibweise, „Innerer Verbund“ (NATURAL JOIN, JOIN … USING, JOIN … ON mit Equi-Join und Theta-Join), „Äußerer Verbund (OUTER JOIN)“ (LEFT, RIGHT, FULL), „Self Join“
- id: wpen-join-sql
  ref: Sections „Cross join“, „Inner join“ (equi-join, natural join), „Outer join“ (left, right, full), „Self-join“
- id: wp-sql
  ref: Abschnitt „Sprachelemente und Beispiele“ (NULL verschieden von allen Werten, COUNT und NULL, LEFT OUTER JOIN füllt mit NULL); Einordnung der DQL als Teil der DML
- id: wp-dreiwertige-logik
  ref: Abschnitt „Ł3 und K3“ (Kleene-Wahrheitstabellen für ∧, ∨, ¬ mit dem dritten Wert ½; Konjunktion als Minimum, Disjunktion als Maximum)
- id: wp-aggregatfunktion
  ref: Abschnitt „Unterteilungen“ (COUNT, SUM, MIN, MAX distributiv; AVG algebraisch aus SUM und COUNT)
- id: wikibooks-relationenalgebra-und-sql
  ref: Unterseiten „Projektion“, „Selektion“, „Join“, „Mengenoperationen“, „Gruppierungsoperator und Aggregatfunktionen“ (Entsprechung Algebra ↔ SQL)
translation: pending
---

# SQL DQL

The English translation of this topic is in progress. Until it is finished, please use the German version of the topic.
