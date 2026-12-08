# Stichproben-Review Version 1.1

Checkliste zum Gegenlesen (Issue #11). In diesem Lauf wurde **kein** Element auf `verified` gesetzt: Das entscheidet die Person, die die Stichprobe liest. Bestätigte Elemente bekommen danach `verified` (z. B. mit `tools/set_status.py`), Abweichungen werden als eigene Issues erfasst.

## Ziehung

- Grundgesamtheit je Thema: alle Karten, Quizfragen, Papier- und SQL-Aufgaben mit Status `reviewed` (Entwürfe brauchen zuerst ein reguläres Review).
- Je Thema drei Elemente. Zuerst Elemente, die in der Gegenprüfung (Teil A) inhaltlich geändert wurden, nach ID sortiert; die übrigen Plätze per Zufall.
- Zufall: Python 3.13 `random.Random(20261207)`, ein Generator für alle Themen in Reihenfolge t01 bis t13, je Thema `sample(rest, k)` über die nach ID sortierte Liste der nicht geänderten Elemente.
- In Teil D (#15) geänderte Zusammenfassungen sind keine Einzelelemente; sie stehen in `NACHTLAUF.md` unter „Geändert, erneut prüfen“.

## Checkliste

### t01 (52 Elemente mit Status `reviewed`)

- [ ] **t01-c010** (Karte): Welches Problem entsteht, wenn zwei Personen gleichzeitig dieselbe Datei bearbeiten, und wie löst ein DBMS es?  
  Datei: [`content/de/topics/t01-grundlagen/cards.yml`](../content/de/topics/t01-grundlagen/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t01>
- [ ] **t01-q013** (Quiz): Wofür hat Codd seine zwölf Regeln (gezählt von 0 bis 12, also eigentlich 13) formuliert?  
  Datei: [`content/de/topics/t01-grundlagen/quiz.yml`](../content/de/topics/t01-grundlagen/quiz.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/quiz/?thema=t01>
- [ ] **t01-c007** (Karte): Was ist kontrollierte Redundanz? Nenne zwei Beispiele.  
  Datei: [`content/de/topics/t01-grundlagen/cards.yml`](../content/de/topics/t01-grundlagen/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t01>

### t02 (52 Elemente mit Status `reviewed`)

- [ ] **t02-p002** (Aufgabe): a) Erkläre die Begriffe physische Datenunabhängigkeit und logische Datenunabhängigkeit. Gib jeweils an, welch…  
  Datei: [`content/de/topics/t02-datenbankmodelle/tasks.yml`](../content/de/topics/t02-datenbankmodelle/tasks.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/aufgaben/?thema=t02>
- [ ] **t02-p004** (Aufgabe): Ein Stadtorchester verwaltet: Das Orchester hat Register (Streicher, Bläser, Schlagwerk). Jede Musikerin und…  
  Datei: [`content/de/topics/t02-datenbankmodelle/tasks.yml`](../content/de/topics/t02-datenbankmodelle/tasks.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/aufgaben/?thema=t02>
- [ ] **t02-q009** (Quiz): Eine Datenbank nach ANSI-SPARC hat genau ein konzeptionelles Schema, kann aber viele externe Schemata haben.  
  Datei: [`content/de/topics/t02-datenbankmodelle/quiz.yml`](../content/de/topics/t02-datenbankmodelle/quiz.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/quiz/?thema=t02>

### t03 (57 Elemente mit Status `reviewed`)

- [ ] **t03-q013** (Quiz): In der Datenbank eines Sportvereins führt die Geschäftsstelle den Entitätstyp „Mitglied“. Die Abteilungsleitu…  
  Datei: [`content/de/topics/t03-entwicklungsprozess/quiz.yml`](../content/de/topics/t03-entwicklungsprozess/quiz.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/quiz/?thema=t03>
- [ ] **t03-c010** (Karte): Was ist eine Sicht im Sinne des Entwurfsprozesses, und wie hängt sie mit einer SQL-View zusammen?  
  Datei: [`content/de/topics/t03-entwicklungsprozess/cards.yml`](../content/de/topics/t03-entwicklungsprozess/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t03>
- [ ] **t03-p006** (Aufgabe): Ein Schachverein möchte seine Vereinsturniere verwalten. Aus den Gesprächen ist bekannt: - Zu jeder Spieler:i…  
  Datei: [`content/de/topics/t03-entwicklungsprozess/tasks.yml`](../content/de/topics/t03-entwicklungsprozess/tasks.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/aufgaben/?thema=t03>

### t04 (97 Elemente mit Status `reviewed`)

- [ ] **t04-q020** (Quiz): Gegeben ist nur die reine Chen-Kardinalität Verein —1— meldet —n— Mannschaft, ohne Text, ohne Doppellinie, oh…  
  Datei: [`content/de/topics/t04-er-modellierung/quiz.yml`](../content/de/topics/t04-er-modellierung/quiz.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/quiz/?thema=t04>
- [ ] **t04-c043** (Karte): Wodurch wird eine einzelne Beziehung eines Beziehungstyps identifiziert?  
  Datei: [`content/de/topics/t04-er-modellierung/cards.yml`](../content/de/topics/t04-er-modellierung/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t04>
- [ ] **t04-c040** (Karte): Welche Verwechslungsgefahr besteht bei den Wörtern „total“ und „partiell“?  
  Datei: [`content/de/topics/t04-er-modellierung/cards.yml`](../content/de/topics/t04-er-modellierung/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t04>

### t05 (48 Elemente mit Status `reviewed`)

- [ ] **t05-p004** (Aufgabe): Für eine Musikschul-Datenbank gelten folgende Geschäftsregeln. Die beteiligten Tabellen (Auszug): - kurs(<uku…  
  Datei: [`content/de/topics/t05-relationales-modell/tasks.yml`](../content/de/topics/t05-relationales-modell/tasks.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/aufgaben/?thema=t05>
- [ ] **t05-q006** (Quiz): „In Firebird 3 kann FOREIGN KEY … REFERENCES nur auf die Primärschlüsselspalte(n) der Zieltabelle zeigen.“  
  Datei: [`content/de/topics/t05-relationales-modell/quiz.yml`](../content/de/topics/t05-relationales-modell/quiz.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/quiz/?thema=t05>
- [ ] **t05-c020** (Karte): Für welche Regeln reicht ein CHECK-Constraint nicht, sodass man einen Trigger braucht?  
  Datei: [`content/de/topics/t05-relationales-modell/cards.yml`](../content/de/topics/t05-relationales-modell/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t05>

### t06 (83 Elemente mit Status `reviewed`)

- [ ] **t06-p006** (Aufgabe): Im ER-Modell einer Bäckerei wird der Entitätstyp Produkt (Produkt-Nr., Bezeichnung, Preis) in die Subtypen Br…  
  Datei: [`content/de/topics/t06-erm-nach-relationen/tasks.yml`](../content/de/topics/t06-erm-nach-relationen/tasks.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/aufgaben/?thema=t06>
- [ ] **t06-c011** (Karte): Warum braucht der Fremdschlüssel einer 1:1-Beziehung ein UNIQUE?  
  Datei: [`content/de/topics/t06-erm-nach-relationen/cards.yml`](../content/de/topics/t06-erm-nach-relationen/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t06>
- [ ] **t06-c004** (Karte): Wie wird ein mehrwertiges Attribut (z. B. mehrere Telefonnummern) abgebildet?  
  Datei: [`content/de/topics/t06-erm-nach-relationen/cards.yml`](../content/de/topics/t06-erm-nach-relationen/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t06>

### t07 (64 Elemente mit Status `reviewed`)

- [ ] **t07-p001** (Aufgabe): Erkläre die Begriffe funktionale Abhängigkeit und transitive Abhängigkeit. Gib ein eigenes Beispiel (nicht au…  
  Datei: [`content/de/topics/t07-normalisierung/tasks.yml`](../content/de/topics/t07-normalisierung/tasks.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/aufgaben/?thema=t07>
- [ ] **t07-q007** (Quiz): Z hängt transitiv von X ab. Welche Bedingungen gehören zur (strengen) Definition aus dem Kurstext?  
  Datei: [`content/de/topics/t07-normalisierung/quiz.yml`](../content/de/topics/t07-normalisierung/quiz.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/quiz/?thema=t07>
- [ ] **t07-c006** (Karte): Kann man eine funktionale Abhängigkeit aus den Beispieldaten einer Tabelle ablesen?  
  Datei: [`content/de/topics/t07-normalisierung/cards.yml`](../content/de/topics/t07-normalisierung/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t07>

### t08 (64 Elemente mit Status `reviewed`)

- [ ] **t08-p008** (Aufgabe): Erkläre den linken Semi-Join R ⋉ S und den rechten Semi-Join R ⋊ S. Lege zwei eigene Relationen an. Wähle die…  
  Datei: [`content/de/topics/t08-relationale-algebra/tasks.yml`](../content/de/topics/t08-relationale-algebra/tasks.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/aufgaben/?thema=t08>
- [ ] **t08-c019** (Karte): Wie lässt sich R ÷ S mit Grundoperatoren ausdrücken (X = Attribute von R, die nicht in S sind)?  
  Datei: [`content/de/topics/t08-relationale-algebra/cards.yml`](../content/de/topics/t08-relationale-algebra/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t08>
- [ ] **t08-c030** (Karte): Sitzung(mnr, tnr, objekt) enthält nur die Teleskope T2 und T3. Teleskop(tnr, modell, oeffnung) enthält T1, T2…  
  Datei: [`content/de/topics/t08-relationale-algebra/cards.yml`](../content/de/topics/t08-relationale-algebra/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t08>

### t09 (94 Elemente mit Status `reviewed`)

- [ ] **t09-c002** (Karte): Gehört SELECT zur DML oder zur DQL?  
  Datei: [`content/de/topics/t09-sql-ddl/cards.yml`](../content/de/topics/t09-sql-ddl/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t09>
- [ ] **t09-s001** (SQL-Aufgabe): Die Musikschule will Instrumentalprüfungen erfassen. Lege die Tabelle pruefung an: - pruefungid: ganze Zahl,…  
  Datei: [`content/de/topics/t09-sql-ddl/sql-tasks.yml`](../content/de/topics/t09-sql-ddl/sql-tasks.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/aufgaben/?thema=t09>
- [ ] **t09-c026** (Karte): Wie legst du in Firebird eine Sequenz an und holst den nächsten Wert? Wie geht das in PostgreSQL?  
  Datei: [`content/de/topics/t09-sql-ddl/cards.yml`](../content/de/topics/t09-sql-ddl/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t09>

### t10 (111 Elemente mit Status `reviewed`)

- [ ] **t10-s013** (SQL-Aufgabe): Erstelle eine Kursübersicht je Instrumentenfamilie, aber nur für Familien mit mindestens zwei Kursen. Berücks…  
  Datei: [`content/de/topics/t10-sql-dql/sql-tasks.yml`](../content/de/topics/t10-sql-dql/sql-tasks.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/aufgaben/?thema=t10>
- [ ] **t10-s030** (SQL-Aufgabe): Wie viele Kurse gibt eine Lehrkraft höchstens (hoechstens), und wie viele im Durchschnitt (durchschnitt)? Gez…  
  Datei: [`content/de/topics/t10-sql-dql/sql-tasks.yml`](../content/de/topics/t10-sql-dql/sql-tasks.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/aufgaben/?thema=t10>
- [ ] **t10-p004** (Aufgabe): Die Schach-AG einer Schule speichert Spielerinnen, Spieler und Partien. ergebnis ist 'W' (Weiß gewinnt), 'S'…  
  Datei: [`content/de/topics/t10-sql-dql/tasks.yml`](../content/de/topics/t10-sql-dql/tasks.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/aufgaben/?thema=t10>

### t11 (63 Elemente mit Status `reviewed`)

- [ ] **t11-c028** (Karte): Setzt ON DELETE SET NULL eine Löschkette in tiefere Tabellen fort?  
  Datei: [`content/de/topics/t11-sql-dml/cards.yml`](../content/de/topics/t11-sql-dml/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t11>
- [ ] **t11-c009** (Karte): Welche Werte sehen die Ausdrücke rechts im SET, die alten oder die neuen?  
  Datei: [`content/de/topics/t11-sql-dml/cards.yml`](../content/de/topics/t11-sql-dml/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t11>
- [ ] **t11-c014** (Karte): In welcher Reihenfolge fügt man Zeilen in Tabellen ein, die über Fremdschlüssel verbunden sind, und in welche…  
  Datei: [`content/de/topics/t11-sql-dml/cards.yml`](../content/de/topics/t11-sql-dml/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t11>

### t12 (48 Elemente mit Status `reviewed`)

- [ ] **t12-p002** (Aufgabe): Vertiefungsaufgabe (Umfang über einer typischen Einzelaufgabe). In der Musikschul-Datenbank gibt es diese bei…  
  Datei: [`content/de/topics/t12-views-trigger-procedures/tasks.yml`](../content/de/topics/t12-views-trigger-procedures/tasks.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/aufgaben/?thema=t12>
- [ ] **t12-c014** (Karte): Was leistet ein Index, welchen Preis hat er, und in welche Entwurfsphase gehört er?  
  Datei: [`content/de/topics/t12-views-trigger-procedures/cards.yml`](../content/de/topics/t12-views-trigger-procedures/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t12>
- [ ] **t12-c016** (Karte): Für welche Constraints legt das DBMS automatisch einen Index an? Wo unterscheiden sich Firebird 3 und Postgre…  
  Datei: [`content/de/topics/t12-views-trigger-procedures/cards.yml`](../content/de/topics/t12-views-trigger-procedures/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t12>

### t13 (42 Elemente mit Status `reviewed`)

- [ ] **t13-c025** (Karte): Warum braucht eine SQL-Injection in einen Zahlenparameter kein Apostroph, und was schützt hier?  
  Datei: [`content/de/topics/t13-anwendungszugriff/cards.yml`](../content/de/topics/t13-anwendungszugriff/cards.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/karten/?thema=t13>
- [ ] **t13-q008** (Quiz): Früher wurde GRANT SELECT ON konto TO PUBLIC ausgeführt. Nach REVOKE SELECT ON konto FROM tom kann der Benutz…  
  Datei: [`content/de/topics/t13-anwendungszugriff/quiz.yml`](../content/de/topics/t13-anwendungszugriff/quiz.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/quiz/?thema=t13>
- [ ] **t13-q011** (Quiz): PostgreSQL, Tabelle konto, Eigentümerin E. Vergeben wurde: E → Mia SELECT WITH GRANT OPTION, E → Ole SELECT W…  
  Datei: [`content/de/topics/t13-anwendungszugriff/quiz.yml`](../content/de/topics/t13-anwendungszugriff/quiz.yml) · Web: <https://alexfractalnode.github.io/datenbanken-1-kurs/quiz/?thema=t13>

## Ergebnis

| ID | bestätigt | Abweichung / Issue |
|---|---|---|
| t01-c010 |  |  |
| t01-q013 |  |  |
| t01-c007 |  |  |
| t02-p002 |  |  |
| t02-p004 |  |  |
| t02-q009 |  |  |
| t03-q013 |  |  |
| t03-c010 |  |  |
| t03-p006 |  |  |
| t04-q020 |  |  |
| t04-c043 |  |  |
| t04-c040 |  |  |
| t05-p004 |  |  |
| t05-q006 |  |  |
| t05-c020 |  |  |
| t06-p006 |  |  |
| t06-c011 |  |  |
| t06-c004 |  |  |
| t07-p001 |  |  |
| t07-q007 |  |  |
| t07-c006 |  |  |
| t08-p008 |  |  |
| t08-c019 |  |  |
| t08-c030 |  |  |
| t09-c002 |  |  |
| t09-s001 |  |  |
| t09-c026 |  |  |
| t10-s013 |  |  |
| t10-s030 |  |  |
| t10-p004 |  |  |
| t11-c028 |  |  |
| t11-c009 |  |  |
| t11-c014 |  |  |
| t12-p002 |  |  |
| t12-c014 |  |  |
| t12-c016 |  |  |
| t13-c025 |  |  |
| t13-q008 |  |  |
| t13-q011 |  |  |
