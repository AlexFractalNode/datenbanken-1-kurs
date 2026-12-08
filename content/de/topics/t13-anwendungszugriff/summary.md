---
id: t13
lang: de
title: Anwendungszugriff & Sicherheit
order: 13
status: reviewed
reviews: [fach, aufgaben, leak]
sources:
  - id: wp-datenbank
    ref: "Einleitung (Datenbankanwendungen als Programme, die ihre Daten über ein Datenbanksystem verwalten); Funktionen eines DBMS (Datenschutz, Datensicherheit); Mehrbenutzerfähigkeit (Berechtigungen werden geprüft); Sprachen (Berechtigungssteuerung): https://de.wikipedia.org/wiki/Datenbank"
  - id: watt-database-design-2e
    ref: "Kap. 14 Database Users (Anwendungsnutzer, Anwendungsprogrammierer, DBA autorisiert Zugriffe)"
  - id: wp-schichtenarchitektur
    ref: "Klassifikationen (strikte und lockere Schichtung); Vor- und Nachteile; Schichtenarchitekturen nach Anzahl der Schichten (Zwei-Schichten als Client-Server, Drei-Schichten mit Präsentations-, Logik- und Datenhaltungsschicht; Thin und Fat Client): https://de.wikipedia.org/wiki/Schichtenarchitektur"
  - id: inf-schule-datenbanksysteme
    ref: "Zugriff auf Datenbanken (https://inf-schule.de/datenbanksysteme/zugriff): Architektur eines Informationssystems (Browser, Webserver, Datenbanksystem; Skalierung auf mehrere Rechner); Datenbankzugriff mit Python (Verbindung mit Host, Benutzer, Passwort, Datenbank; Cursor, execute, fetchone, fetchall, close); Exkurs Gefahren bei Benutzereingaben (Ursache String-Formatierung, minimale Rechte, commit/rollback); Fachkonzept Benutzer (Rechte auf Datenbank-, Tabellen- und Attributebene)"
  - id: wp-open-database-connectivity
    ref: "Einleitung und Details (standardisierte Schnittstelle mit SQL, von Microsoft auf Basis des Call Level Interface von X/Open und ISO/IEC, Treiber je DBMS, Verbindungsdaten unter einem Namen, Zugriff nur über die ODBC-Komponente, Windows und Unix): https://de.wikipedia.org/wiki/Open_Database_Connectivity"
  - id: wp-java-database-connectivity
    ref: "Einleitung (einheitliche Java-API, Treiber meist vom Hersteller, Pakete java.sql und javax.sql, seit JDK 1.1, vergleichbar mit ODBC); Typen von JDBC-Treibern 1–4 (Typ 1 laut Artikel seit Java 9 nicht mehr unterstützt, abweichend von der Angabe Java 8): https://de.wikipedia.org/wiki/Java_Database_Connectivity"
  - id: pep-249
    ref: "Module Interface (connect mit dsn, user, password, host, database; paramstyle qmark, numeric, named, format, pyformat); Connection Objects (close mit implizitem Rollback ohne vorheriges commit, commit, rollback, cursor; Auto-Commit anfangs aus); Cursor Objects (execute mit gebundenen Parametern, Attribut rowcount, fetchone mit None am Ende, fetchall): https://peps.python.org/pep-0249/"
  - id: wp-sql-injection
    ref: "Einleitung (deutsch SQL-Einschleusung, Programmierfehler); Voraussetzungen (Sonderzeichen in Eingaben werden nicht maskiert oder geprüft); Vorgang (Veränderung von Daten, Ausspähen über UNION, Kommentare, angehängte Befehle, zeitbasierte und blinde SQL-Injection, Administratorrechte); Gegenmaßnahmen (Prepared Statements als sicherster Weg, Eingabeprüfung, Escaping, minimale Rechte, Stored Procedures kein genereller Schutz); Java (JDBC): Connection, Statement, PreparedStatement, setString, executeQuery, ResultSet: https://de.wikipedia.org/wiki/SQL-Injection"
  - id: wpen-sql-injection
    ref: "Root cause (Eingabe gelangt vom Daten- in den Befehlskontext durch Verkettung oder Interpolation); Techniken (Tautologie, Kommentar, gestapelte Abfragen, blind); Mitigation (parameterized statements, allow-list statt deny-list, least privilege, Escaping als fragil eingestuft, Stored Procedures unter den OWASP-Empfehlungen): https://en.wikipedia.org/wiki/SQL_injection"
  - id: wp-prepared-statement
    ref: "Funktionsweise (Platzhalter, einmal vorbereiten, mehrfach mit Parametern ausführen), Vorteile (Schutz vor SQL-Injection, Geschwindigkeit bei Wiederholung), Beispiele Java (prepareStatement, setString, executeQuery) und PHP PDO (benannte Platzhalter): https://de.wikipedia.org/wiki/Prepared_Statement"
  - id: sqlite-documentation
    ref: "Prepared Statement Object, Lebenszyklus prepare → bind → step → reset → finalize: https://www.sqlite.org/c3ref/stmt.html ; Binding Values To Prepared Statements (Literale durch Parameter ersetzbar; Formen ?, ?NNN, :AAA, @AAA, $AAA): https://www.sqlite.org/c3ref/bind_blob.html"
  - id: postgresql-17-docs-sql
    ref: "4.2.2 Positional Parameters (Wert, der von außen geliefert wird; Client-Bibliotheken übergeben Datenwerte getrennt vom SQL-Text): https://www.postgresql.org/docs/17/sql-expressions.html ; 5.8 Privileges (Eigentümer, Rechtearten, PUBLIC mit Default-Rechten EXECUTE auf Funktionen und CONNECT/TEMPORARY auf Datenbanken, Spaltenrechte, WITH GRANT OPTION mit kaskadierendem Entzug): https://www.postgresql.org/docs/17/ddl-priv.html"
  - id: postgresql-17-docs-sql-commands
    ref: "GRANT (Objektrechte, Spaltenrechte für SELECT/INSERT/UPDATE/REFERENCES, mehrere Tabellen und ALL TABLES IN SCHEMA, Rollenmitgliedschaft mit ADMIN und INHERIT, PUBLIC, WITH GRANT OPTION, Sequenzrechte getrennt); REVOKE (GRANT OPTION FOR, RESTRICT/CASCADE mit RESTRICT als Default, laut Compatibility in der Norm verpflichtend; Rechte addieren sich aus direkt, Rolle und PUBLIC; nur selbst vergebene Rechte entziehbar, Beispiel zweier Gewährender; Superuser handelt als Eigentümer; Warnungen bei fehlenden Grant Options); CREATE USER/CREATE ROLE (LOGIN, INHERIT); CREATE FUNCTION (SECURITY INVOKER/DEFINER, Abschnitt Writing SECURITY DEFINER Functions Safely mit festem search_path und REVOKE EXECUTE FROM PUBLIC); SET ROLE; PREPARE (einmal analysieren, mehrfach ausführen)"
  - id: firebird-30-language-reference
    ref: "Kap. 13 Security: 13.2 CREATE USER (PASSWORD Pflicht, Sicherheitsdatenbank, Admin-Rechte dort nötig); 13.3 SQL Privileges (Eigentümer); 13.4 CREATE ROLE; 13.5 GRANT (Tabellenrechte, Spaltenliste nur bei UPDATE und REFERENCES, EXECUTE, USAGE für Sequenzen und Exceptions, Empfänger PROCEDURE/TRIGGER/VIEW/ROLE/USER, PUBLIC, WITH GRANT OPTION, GRANTED BY, Rollenempfänger ist immer ein Benutzername, WITH ADMIN OPTION, eine aktive Rolle zur Zeit, Schlüsselwörter USER/ROLE, DDL-Rechte CREATE/ALTER ANY/DROP ANY); 13.6 REVOKE (GRANT OPTION FOR, ADMIN OPTION FOR, GRANTED BY, REVOKE ALL ON ALL, nur Gewährende entziehen, PUBLIC gesondert entziehen); SET ROLE (Rollenwechsel in der Sitzung, CURRENT_ROLE); Kap. 7 PSQL (EXECUTE STATEMENT). SET ROLE und GRANT Rolle TO Rolle am FB-3.0.14-Container geprüft (Orchestrator, 2026-11-06)"
  - id: oer-informatik-datenbanken
    ref: "SQL: Benutzer und Rechte verwalten (DCL), https://oer-informatik.de/sql-dcl: Authentifizierung und Autorisierung, Rechteebenen, Rollen als benannte Rechtebündel, WITH GRANT OPTION und WITH ADMIN OPTION, Prinzip der minimalen Rechte, Risiko eines gemeinsamen Admin-Kontos bei SQL-Injection"
  - id: wp-data-control-language
    ref: "DCL: Vergabe und Entzug von Berechtigungen mit GRANT und REVOKE: https://de.wikipedia.org/wiki/Data_Control_Language"
  - id: wpen-jdbc-driver
    ref: "Type 1 driver (JDBC-ODBC bridge, mit Java 8 aus dem JDK entfernt); Treibertypen 2–4"
  - id: wpen-java-database-connectivity
    ref: "Section Examples (DriverManager.getConnection, executeUpdate, while (rs.next()), setAutoCommit(false), commit, rollback)"
  - id: openjdk-java-sql-connection
    ref: "Klassenkommentar und setAutoCommit (neue Verbindungen standardmäßig im Auto-Commit-Modus, jede Anweisung als eigene Transaktion); commit und rollback (nur bei abgeschaltetem Auto-Commit, sonst SQLException)"
---

# Anwendungszugriff & Sicherheit

## Lernziele

Nach diesem Thema kannst du …

- eine Datenbankanwendung in drei Schichten zerlegen und Zwei- von Drei-Schichten-Architektur unterscheiden,
- erklären, wozu ODBC, JDBC, die Python DB-API und Treiber dienen, und den Ablauf Verbindung → Anweisung → Ergebnis → Abschluss wiedergeben,
- an Code zeigen, wie SQL-Injection entsteht, welchen SQL-Text eine Eingabe erzeugt und was sie anrichtet,
- unsicheren Code mit einem Prepared Statement reparieren und Whitelisting sowie minimale Rechte begründen,
- in Firebird 3 mit `GRANT` und `REVOKE` Rechte an Benutzer und Rollen geben und entziehen und Unterschiede zu PostgreSQL nennen.

## Datenbankanwendungen und Schichten

Eine **Datenbankanwendung** (*database application*) ist ein Programm, das seine Daten nicht selbst in Dateien ablegt, sondern über ein Datenbanksystem verwaltet. Die meisten Menschen sehen die Datenbank nur durch solche Anwendungen.

Laufendes Beispiel ist die **Kantinen-App** eines Unternehmens: Speiseplan ansehen, Mittagessen vorbestellen, mit einem Guthabenkonto (Kartennummer) bezahlen. Tabellen: `gericht`, `bestellung`, `konto`.

„Sicherheit“ meint hier die **Zugriffskontrolle** aus t01: Nur Berechtigte lesen oder ändern Daten (Vertraulichkeit, Integrität). Datensicherung gegen Verlust gehört nicht hierher.

**Schichtenarchitektur** (*layered architecture*, allgemein *n-tier*): Jede Schicht hat eine klar umrissene Aufgabe und nutzt nur Dienste tieferer Schichten, über deren Schnittstelle. Klassisch sind es drei:

| Schicht | Aufgabe | In der Kantinen-App |
| --- | --- | --- |
| **Präsentationsschicht** (Frontend) | anzeigen, Eingaben entgegennehmen | Speiseplan im Browser oder in der Handy-App, Bestellknopf |
| **Logikschicht** (Geschäftslogik) | Regeln, Prüfungen, SQL an die Datenbank | Bestellschluss 10 Uhr prüfen, Guthaben abbuchen, Eingaben prüfen |
| **Datenhaltungsschicht** (Backend) | speichern, suchen, Integrität und Rechte durchsetzen | Firebird-Server mit `gericht`, `bestellung`, `konto` |

![Drei-Schichten-Architektur der Kantinen-App](diagrams/drei-schichten-kantine.dot)

Im Betrieb verteilt man die Schichten meist auf Rechner:

- **Zwei Schichten (klassisches Client-Server):** Jeder Arbeitsplatz hat ein Programm mit Oberfläche **und** Logik (*Fat Client*), das sich direkt mit dem Datenbankserver verbindet. Jeder braucht Treiber und Zugangsdaten; eine geänderte Regel muss überall neu eingespielt werden.
- **Drei Schichten:** Der Client ist oft nur ein Browser (*Thin Client*) und spricht per HTTP mit einem Anwendungsserver. Nur dieser verbindet sich mit der Datenbank: Logik und Zugangsdaten liegen an einer Stelle, die Datenbank ist von außen nicht erreichbar.

> **Begriffsfalle:** Die Drei-Schichten-Architektur verteilt die *Software einer Anwendung*; das ANSI-SPARC-Modell (t02) beschreibt *Ebenen der Schemabeschreibung* im Datenbanksystem.

## Schnittstellen: ODBC, JDBC und Python DB-API

Jedes DBMS hat ein eigenes Netzprotokoll. **Datenbankschnittstellen** (*database API*) bieten einheitliche Aufrufe zum Verbinden, SQL-Senden und Ergebnislesen; ein **Treiber** je DBMS, meist vom Hersteller, übersetzt sie in dessen Protokoll. Beim DBMS-Wechsel tauscht man Treiber und Verbindungsangaben; der SQL-Dialekt muss trotzdem passen (t09/t10).

- **ODBC** (*Open Database Connectivity*): sprachunabhängige Funktionsschnittstelle zu jedem DBMS mit ODBC-Treiber, ursprünglich von Microsoft, heute auch unter Unix.
- **JDBC** (*Java Database Connectivity*): das Gegenstück der Java-Plattform (`java.sql`, `javax.sql`). Treibertypen:

  | Typ | Arbeitsweise |
  | --- | --- |
  | 1 | JDBC-ODBC-Brücke zu einem installierten ODBC-Treiber |
  | 2 | ruft eine plattformabhängige Client-Bibliothek des DBMS auf |
  | 3 | Netzprotokoll zu einem Middleware-Server, der für das DBMS übersetzt |
  | 4 | spricht direkt das Netzprotokoll des DBMS |

  > **Quellenvariante:** Die mit dem JDK ausgelieferte JDBC-ODBC-Brücke wurde mit **Java 8** entfernt. Eine der Quellen nennt dafür Java 9. Brücken anderer Anbieter gibt es weiterhin.
- **Python DB-API** (PEP 249): die gemeinsame Schnittstelle der Python-Datenbankmodule.

Der Ablauf ist überall gleich:

| Schritt | JDBC | Python DB-API |
| --- | --- | --- |
| 1. verbinden | `Connection con = DriverManager.getConnection(url, benutzer, passwort)` | `con = treiber.connect(...)` |
| 2. Anweisung erzeugen | `con.createStatement()` bzw. `con.prepareStatement(sql)` | `cur = con.cursor()` |
| 3. ausführen | `executeQuery()` (Abfragen), `executeUpdate()` (INSERT/UPDATE/DELETE) | `cur.execute(sql, parameter)` |
| 4. zeilenweise lesen | `ResultSet rs`, `while (rs.next()) { … rs.getString("name") … }` | `cur.fetchone()` (am Ende `None`), `cur.fetchall()` |
| 5. abschließen | nach `con.setAutoCommit(false)`: `commit()` bzw. `rollback()`; `close()` | `commit()` bzw. `rollback()`, `close()` |

**Auto-Commit** ist in JDBC anfangs an, `commit()`/`rollback()` lösen dann eine `SQLException` aus. In der DB-API ist es anfangs aus; ohne `commit()` gehen Änderungen beim Schließen verloren.

Der **Cursor** bzw. das `ResultSet` steht auf einer Ergebniszeile; so verarbeitet das Programm die Zeilenmenge einer Abfrage nacheinander.

## SQL-Injection

**SQL-Injection** (*SQL-Einschleusung*) ist ein Angriff, bei dem eine Eingabe den **SQL-Text verändert**, den die Anwendung an das DBMS schickt. Die Ursache liegt immer im Programm: Es setzt den Text durch **Verkettung** (auch String-Formatierung, f-Strings) aus festen Teilen und der Eingabe zusammen. Das DBMS kann Programm- und Benutzerteil nicht mehr unterscheiden: Die Eingabe gerät vom Daten- in den Befehlsteil.

> **Zwei gleichwertige Formulierungen der Ursache:** *Mechanismus* – die Eingabe wird in den SQL-Text eingesetzt; *Lücke* – sie wird nicht geprüft, Metazeichen wie `'`, `;` oder `--` werden nicht maskiert. Die Abhilfe setzt am Mechanismus an: Bei Parameterbindung kommt die Eingabe gar nicht in den Text, eine vergessene Maskierung öffnet keine Lücke.

Beispiel: Die Kantinen-App zeigt die Bestellungen zu einer Kartennummer.

```python
nr = formular["karten_nr"]
sql = ("SELECT b.bestell_id, b.datum, g.name FROM bestellung b "
       "JOIN gericht g ON g.gericht_id = b.gericht_id "
       "JOIN konto k ON k.konto_id = b.konto_id "
       "WHERE k.karten_nr = '" + nr + "'")
cur.execute(sql)        # unsicher!
```

Mit `x' OR '1'='1` entsteht `… WHERE k.karten_nr = 'x' OR '1'='1'`. Das erste Apostroph der Eingabe beendet das Literal, das schließende des Programms passt zum letzten `'1`. Die Bedingung ist immer wahr: Die App zeigt **alle Bestellungen aller Mitarbeitenden**.

| Muster | Eingabe (Idee) | Wirkung |
| --- | --- | --- |
| Bedingung aushebeln | `' OR '1'='1`; bei Zahlen ohne Apostroph `0 OR 1=1` | WHERE für jede Zeile wahr |
| Rest abschneiden | `…' --` | Rest wird Kommentar, z. B. eine weitere Bedingung |
| `UNION` | `' UNION SELECT … FROM konto --` | Zeilen anderer Tabellen; gleiche Spaltenzahl, passende Typen, Lücken mit `NULL`/Konstanten |
| Metadaten | `' UNION SELECT NULL, NULL, RDB$RELATION_NAME FROM RDB$RELATIONS --` | Tabellen- und Spaltennamen aus dem Systemkatalog |
| zweite Anweisung | `'; DELETE FROM konto --` | nur, wenn Schnittstelle/Treiber mehrere Anweisungen je Aufruf ausführen (systemabhängig) |
| blind | Ja/Nein-Bedingungen, Zeitverzögerung | liest Daten ohne sichtbare Ausgabe oder Fehlermeldung |

**Zahlenparameter** stehen ohne Anführungszeichen im Text (`"… WHERE konto_id = " + eingabe`). Es muss kein Literal beendet werden, also hilft kein Maskieren oder Verbieten von Apostrophen, sondern nur Parameterbindung plus Typprüfung (`int(eingabe)`, sonst abweisen).

**Folgen:** Daten lesen, ändern oder löschen, Anmeldungen umgehen, Rechte ausweiten, teils Serverbefehle ausführen. Was gelingt, hängt an den **Rechten des Datenbankkontos** der Anwendung.

## Schutz: Prepared Statements, Whitelisting, minimale Rechte

### Prepared Statements und Parameterbindung

Ein **Prepared Statement** (*vorbereitete Anweisung*) ist SQL-Text mit **Platzhaltern** statt Werten: **vorbereiten** (das DBMS analysiert, die Struktur steht fest), **binden** (Werte getrennt vom Text übergeben, *Parameterbindung*), **ausführen**, beliebig oft mit neuen Werten. Die Eingabe ist nur noch **Wert**: `x' OR '1'='1` ist eine nicht vorhandene Kartennummer, Ergebnis keine Zeile.

```python
sql = "... WHERE k.karten_nr = ?"     # SELECT und JOINs wie oben
cur.execute(sql, (nr,))
```

```java
PreparedStatement ps = con.prepareStatement(
    "SELECT name, preis FROM gericht WHERE kategorie = ?");
ps.setString(1, kategorie);
ResultSet rs = ps.executeQuery();
```

- Platzhalter **ohne Anführungszeichen**; `'?'` wäre ein Textliteral aus einem Fragezeichen.
- Bei `LIKE` das ganze Muster binden: `LIKE ?` mit `"%" + suchwort + "%"`.
- Das Zeichen legt die Schnittstelle fest: `?` (JDBC, ODBC, SQLite), `:name` (z. B. SQLite, PHP PDO), `$1` (PostgreSQL); in der DB-API nennt der Treiber es in `paramstyle`, auch `%s` kann ein echter Platzhalter sein. Sicher ist nur, was als eigenes Argument an `execute` geht, nicht `% nr` oder ein f-String.

Wiederholte Ausführung ist schneller, weil nur einmal analysiert wird. **Grenze:** Platzhalter stehen nur für **Werte**, nicht für Tabellen- und Spaltennamen, `ASC`/`DESC` oder ganze Bedingungen.

### Whitelisting

**Whitelisting** (Positivliste, *allow-list*) lässt nur vorgesehene Eingaben zu und sichert alles ab, was kein Wert ist: Die Sortierung wählt z. B. aus `{"preis": "preis", "name": "name"}`, eingesetzt wird nur der hinterlegte Baustein, Unbekanntes abgewiesen. Werte prüft man gegen ein Format (Kartennummer: fünf Ziffern). Eine *Negativliste* ist nie vollständig.

### Minimale Rechte

Nach dem **Prinzip der minimalen Rechte** (*principle of least privilege*) bekommt das App-Konto nur, was es braucht: kein `DELETE`, keine Schemaänderung, nie Administrator- oder Eigentümerkonto. Das verhindert keine Injection, begrenzt aber den Schaden.

**Zugriff nur über Prozeduren.** Am engsten: keine Tabellenrechte, nur `EXECUTE` auf Stored Procedures (t12), die je einen fachlichen Schritt erledigen. In Firebird 3 bekommt die **Prozedur** die Tabellenrechte:

```sql
GRANT SELECT ON gericht TO PROCEDURE bestellen;
GRANT SELECT, UPDATE ON konto TO PROCEDURE bestellen;
GRANT INSERT ON bestellung TO PROCEDURE bestellen;
GRANT EXECUTE ON PROCEDURE bestellen TO kantine_app;
```

`kantine_app` kann bestellen, aber `konto` weder lesen noch beliebig ändern; eine Injection kann höchstens die Prozedur mit anderen, typisierten Werten aufrufen. PostgreSQL braucht dafür eine Funktion mit `SECURITY DEFINER` (Rechte des Eigentümers statt des Aufrufers), der man das automatisch vergebene `EXECUTE` von `PUBLIC` entzieht, sonst könnte jeder sie aufrufen; dazu ein fester `search_path`.

> **Quellenvarianten:**
>
> - **Escaping** (Sonderzeichen maskieren, z. B. Apostroph verdoppeln): Eine Quelle nennt es als Gegenmaßnahme, wenn man die Funktionen des jeweiligen DBMS verwendet. Eine andere stuft es als fehleranfällig ein, weil es nicht alle Fälle abdeckt. Einigkeit herrscht darin, dass Parameterbindung vorgeht. Bei Zahlenparametern ohne Anführungszeichen wirkt Escaping gar nicht.
> - **Stored Procedures**: Eine Quelle sieht darin keinen generellen Schutz, eine andere führt sie unter den empfohlenen Maßnahmen. Einordnung: Eine Prozedur, die ihre Parameter nur als Werte verwendet, wirkt wie ein Prepared Statement. Setzt sie intern SQL-Text aus Parametern zusammen (in Firebird z. B. mit `EXECUTE STATEMENT`), ist sie genauso angreifbar. Ihr größter Sicherheitsbeitrag liegt im Rechtemuster oben: Die Anwendung darf nur, was die Prozeduren anbieten.

## Rechtevergabe mit GRANT und REVOKE

Das DBMS trennt **Authentifizierung** (Wer meldet sich an?) von **Autorisierung** (Darf er diese Anweisung ausführen?) und prüft Letztere bei jeder Anweisung. Rechte vergibt und entzieht die DCL (`GRANT`, `REVOKE`, t09). Benutzer legt man in Firebird 3 und PostgreSQL gleich an: `CREATE USER kantine_app PASSWORD 'Kt-2025-app';`.

**Eigentümer.** Wer ein Objekt anlegt, ist sein **Eigentümer** mit allen Rechten; auf Tabellen und Sichten haben andere zunächst keine, außer Administratoren. Vergeben dürfen Eigentümer, Administratoren und Inhaber eines Weitergaberechts. PostgreSQL gibt `PUBLIC` manche Rechte vorab, u. a. `EXECUTE` auf neue Funktionen und `CONNECT`/`TEMPORARY` auf Datenbanken; für minimale Rechte entzieht man sie ausdrücklich.

**Objektrechte in Firebird 3:**

| Recht | erlaubt | Spaltenliste |
| --- | --- | --- |
| `SELECT` / `INSERT` | lesen / einfügen | nein (PostgreSQL: ja) |
| `UPDATE` | ändern | **ja** |
| `DELETE` | löschen | nein |
| `REFERENCES` | Fremdschlüssel auf die Tabelle anlegen | **ja** |
| `ALL` | alle fünf | – |
| `EXECUTE` | Prozedur oder Funktion aufrufen | – |
| `USAGE` | Sequenz weiterzählen (in FB3 auch Exceptions) | – |

```sql
GRANT SELECT ON gericht TO kantine_app;
GRANT SELECT, INSERT ON bestellung TO kantine_app;
GRANT UPDATE (status) ON bestellung TO koch_jan;
GRANT SELECT ON gericht TO lea WITH GRANT OPTION;   -- Lea darf weitergeben
GRANT SELECT ON gericht TO PUBLIC;                  -- alle Benutzer, auch künftige
```

**Sichten als Zugriffsschutz (t12).** In Firebird verbirgt man Spalten, indem man `SELECT` nur auf eine Sicht gibt; eine WHERE-Bedingung beschränkt zusätzlich die **Zeilen** nach ihren Werten:

```sql
CREATE VIEW v_bestellung_heute AS
SELECT bestell_id, gericht_id, status FROM bestellung WHERE datum = CURRENT_DATE;
GRANT SELECT ON v_bestellung_heute TO r_kueche;   -- kein Recht auf bestellung selbst
```

**Rollen.** Eine **Rolle** (*role*, nicht die aus dem ER-Modell) ist ein benanntes Rechtebündel für eine Aufgabe; bei einem Aufgabenwechsel ändert sich nur die Zuordnung.

```sql
CREATE ROLE r_kueche;
GRANT SELECT ON bestellung TO r_kueche;
GRANT UPDATE (status) ON bestellung TO r_kueche;
GRANT r_kueche TO koch_jan;                    -- mit WITH ADMIN OPTION dürfte Jan sie weiter zuweisen
```

Firebird empfiehlt eindeutige Empfänger (`TO ROLE r_kueche`, `TO USER koch_jan`), sonst sucht der Server zuerst eine Rolle dieses Namens. PostgreSQL kennt diese Schlüsselwörter hier nicht; `TO r_kueche` läuft in beiden.

**Firebird 3:** Aktiv ist **genau eine Rolle je Sitzung**, beim Verbinden angegeben oder per `SET ROLE r_kueche;` gewechselt (`CURRENT_ROLE` zeigt sie, sonst `NONE`). Es zählen ihre Rechte, die direkten und die von `PUBLIC`, nicht die weiterer zugewiesener Rollen. Rollen gehen nur an Benutzer: `GRANT r_kasse TO r_kueche;` läuft fehlerfrei, weist `r_kasse` aber einem *Benutzer* `R_KUECHE` zu.

**Entziehen mit REVOKE.**

```sql
REVOKE INSERT ON bestellung FROM kantine_app;
REVOKE GRANT OPTION FOR SELECT ON gericht FROM lea;   -- nur das Weitergaberecht
REVOKE r_kueche FROM koch_jan;
REVOKE SELECT ON gericht FROM PUBLIC;
```

- REVOKE trifft nur die **eigene Vergabe**. Fehlt sie, entzieht es nichts, unter Umständen **ohne Fehlermeldung**. Fehlen dem Ausführenden Weitergaberechte, warnt PostgreSQL oder bricht ab.
- **Rechte addieren sich** aus direkt, Rolle und `PUBLIC`. `REVOKE … FROM tom` nimmt nur das direkte Recht, Rechte an `PUBLIC` entzieht man `PUBLIC`. Hat Tom ein Recht von zwei Gewährenden, behält er es, bis **beide** es entzogen haben.
- **Weitergabeketten:** In PostgreSQL scheitert REVOKE ohne Zusatz (`RESTRICT`), wenn das Recht weitergegeben wurde; mit `CASCADE` verliert es auch, wer es nur über die entzogene Kette hatte. Wer es zusätzlich von anderer Seite hat, behält es.

> **Dialekt Firebird 3 ↔ PostgreSQL:**
>
> | Punkt | Firebird 3 | PostgreSQL |
> | --- | --- | --- |
> | Benutzer | in der Sicherheitsdatenbank des Servers, anlegen nur deren Administratoren | `CREATE USER` = Rolle mit `LOGIN` |
> | Spaltenrechte | nur `UPDATE`, `REFERENCES` | `SELECT`, `INSERT`, `UPDATE`, `REFERENCES` |
> | Rolle zuweisen an | nur Benutzer (keine Hierarchie) | auch an Rollen (Hierarchien) |
> | Rolle wirksam | genau eine aktive je Sitzung, `SET ROLE` | geerbt (`INHERIT` des Mitglieds, Default an); zusätzlich `SET ROLE` |
> | REVOKE bei Weitergabeketten | kein `RESTRICT`/`CASCADE`; Verhalten nicht beschrieben, dazu keine Aussage | `RESTRICT` (Default, Fehler) oder `CASCADE` |
> | stellvertretend entziehen | Administrator mit `GRANTED BY` | Superuser handelt als Eigentümer |
> | alles entziehen | `REVOKE ALL ON ALL FROM tom` (Admin, alle direkt vergebenen Rechte und Rollen) | z. B. `REVOKE ALL ON ALL TABLES IN SCHEMA public FROM tom` |
> | mehrere Tabellen je GRANT | je Tabelle eine Anweisung | `ON bestellung, gericht` erlaubt |
> | Sequenzen | – | brauchen eigene Rechte neben dem Tabellenrecht |
> | Prozedur mit eigenen Rechten | `GRANT … TO PROCEDURE p` | `SECURITY DEFINER`; vorher `EXECUTE` von `PUBLIC` entziehen |

**Spickzettel:**

```
GRANT {recht [, …] | ALL} ON tabelle TO {benutzer | rolle | PUBLIC} [WITH GRANT OPTION];  -- ¹
GRANT UPDATE (spalte [, …]) ON tabelle TO …;     -- FB3: Spaltenliste nur UPDATE/REFERENCES
GRANT EXECUTE ON PROCEDURE p TO …;
GRANT recht ON tabelle TO PROCEDURE p;           -- FB3: Rechte für die Prozedur selbst
CREATE ROLE r;   GRANT r TO benutzer [WITH ADMIN OPTION];
SET ROLE r;                                      -- aktive Rolle wechseln (FB3 und PG)
REVOKE [GRANT OPTION FOR] recht ON tabelle FROM … [RESTRICT | CASCADE];  -- ²
REVOKE [ADMIN OPTION FOR] r FROM benutzer;
```

¹ Weitergaberechte nicht an `PUBLIC`: in PostgreSQL unzulässig; Firebird 3 warnt vor einer Rolle `WITH ADMIN OPTION` an `PUBLIC`, `WITH GRANT OPTION` an `PUBLIC` meidet man ebenso.
² Die SQL-Norm verlangt einen der beiden Zusätze; PostgreSQL macht sie optional (Default `RESTRICT`), Firebird 3 kennt sie nicht.

## Auf einen Blick

- Drei Schichten: Präsentation, Logik (Regeln, SQL), Datenhaltung (DBMS); nicht ANSI-SPARC. Zwei Schichten: Client mit Logik verbindet sich selbst mit der DB; drei: Browser → Anwendungsserver → DB, nur der Anwendungsserver kennt die Zugangsdaten.
- ODBC, JDBC, Python DB-API: einheitliche API, Treiber je DBMS. Ablauf: verbinden → Anweisung → ausführen → zeilenweise lesen → commit/rollback, schließen.
- SQL-Injection: Eingaben gelangen ungeprüft per Verkettung in den SQL-Text. Muster: `' OR '1'='1`, Zahlen ohne Apostroph, `--`, `UNION SELECT` (auch Systemkatalog), angehängte Anweisung, blind. Der Schaden hängt an den Rechten des App-Kontos.
- Schutz Nr. 1: Prepared Statement, Wert als eigenes Argument, Platzhalter ohne Anführungszeichen, LIKE-Muster ganz binden. Bezeichner und Sortierrichtung per Whitelisting, Zahlen zusätzlich per Typprüfung.
- Minimale Rechte begrenzen den Schaden, am engsten mit „nur `EXECUTE` auf Prozeduren“. Escaping und Stored Procedures bewerten die Quellen unterschiedlich.
- Rechte addieren sich aus direkt, Rolle und `PUBLIC`; REVOKE nimmt nur die eigene Vergabe.
- Firebird 3: Spaltenrechte nur UPDATE/REFERENCES, Rollen nur an Benutzer, eine aktive Rolle je Sitzung. PostgreSQL: mehr Spaltenrechte, Rollenhierarchien, `RESTRICT`/`CASCADE`.
