---
id: t13
lang: en
title: Application Access & Security
order: 13
status: draft
reviews: []
sources:
- id: wp-datenbank
  ref: 'Einleitung (Datenbankanwendungen als Programme, die ihre Daten über ein Datenbanksystem verwalten); Funktionen eines DBMS (Datenschutz, Datensicherheit); Mehrbenutzerfähigkeit (Berechtigungen werden geprüft); Sprachen (Berechtigungssteuerung): https://de.wikipedia.org/wiki/Datenbank'
- id: watt-database-design-2e
  ref: Kap. 14 Database Users (Anwendungsnutzer, Anwendungsprogrammierer, DBA autorisiert Zugriffe)
- id: wp-schichtenarchitektur
  ref: 'Klassifikationen (strikte und lockere Schichtung); Vor- und Nachteile; Schichtenarchitekturen nach Anzahl der Schichten (Zwei-Schichten als Client-Server, Drei-Schichten mit Präsentations-, Logik- und Datenhaltungsschicht; Thin und Fat Client): https://de.wikipedia.org/wiki/Schichtenarchitektur'
- id: inf-schule-datenbanksysteme
  ref: 'Zugriff auf Datenbanken (https://inf-schule.de/datenbanksysteme/zugriff): Architektur eines Informationssystems (Browser, Webserver, Datenbanksystem; Skalierung auf mehrere Rechner); Datenbankzugriff mit Python (Verbindung mit Host, Benutzer, Passwort, Datenbank; Cursor, execute, fetchone, fetchall, close); Exkurs Gefahren bei Benutzereingaben (Ursache String-Formatierung, minimale Rechte, commit/rollback); Fachkonzept Benutzer (Rechte auf Datenbank-, Tabellen- und Attributebene)'
- id: wp-open-database-connectivity
  ref: 'Einleitung und Details (standardisierte Schnittstelle mit SQL, von Microsoft auf Basis des Call Level Interface von X/Open und ISO/IEC, Treiber je DBMS, Verbindungsdaten unter einem Namen, Zugriff nur über die ODBC-Komponente, Windows und Unix): https://de.wikipedia.org/wiki/Open_Database_Connectivity'
- id: wp-java-database-connectivity
  ref: 'Einleitung (einheitliche Java-API, Treiber meist vom Hersteller, Pakete java.sql und javax.sql, seit JDK 1.1, vergleichbar mit ODBC); Typen von JDBC-Treibern 1–4 (Typ 1 laut Artikel seit Java 9 nicht mehr unterstützt, abweichend von der Angabe Java 8): https://de.wikipedia.org/wiki/Java_Database_Connectivity'
- id: pep-249
  ref: 'Module Interface (connect mit dsn, user, password, host, database; paramstyle qmark, numeric, named, format, pyformat); Connection Objects (close mit implizitem Rollback ohne vorheriges commit, commit, rollback, cursor; Auto-Commit anfangs aus); Cursor Objects (execute mit gebundenen Parametern, Attribut rowcount, fetchone mit None am Ende, fetchall): https://peps.python.org/pep-0249/'
- id: wp-sql-injection
  ref: 'Einleitung (deutsch SQL-Einschleusung, Programmierfehler); Voraussetzungen (Sonderzeichen in Eingaben werden nicht maskiert oder geprüft); Vorgang (Veränderung von Daten, Ausspähen über UNION, Kommentare, angehängte Befehle, zeitbasierte und blinde SQL-Injection, Administratorrechte); Gegenmaßnahmen (Prepared Statements als sicherster Weg, Eingabeprüfung, Escaping, minimale Rechte, Stored Procedures kein genereller Schutz); Java (JDBC): Connection, Statement, PreparedStatement, setString, executeQuery, ResultSet: https://de.wikipedia.org/wiki/SQL-Injection'
- id: wpen-sql-injection
  ref: 'Root cause (Eingabe gelangt vom Daten- in den Befehlskontext durch Verkettung oder Interpolation); Techniken (Tautologie, Kommentar, gestapelte Abfragen, blind); Mitigation (parameterized statements, allow-list statt deny-list, least privilege, Escaping als fragil eingestuft, Stored Procedures unter den OWASP-Empfehlungen): https://en.wikipedia.org/wiki/SQL_injection'
- id: wp-prepared-statement
  ref: 'Funktionsweise (Platzhalter, einmal vorbereiten, mehrfach mit Parametern ausführen), Vorteile (Schutz vor SQL-Injection, Geschwindigkeit bei Wiederholung), Beispiele Java (prepareStatement, setString, executeQuery) und PHP PDO (benannte Platzhalter): https://de.wikipedia.org/wiki/Prepared_Statement'
- id: sqlite-documentation
  ref: 'Prepared Statement Object, Lebenszyklus prepare → bind → step → reset → finalize: https://www.sqlite.org/c3ref/stmt.html ; Binding Values To Prepared Statements (Literale durch Parameter ersetzbar; Formen ?, ?NNN, :AAA, @AAA, $AAA): https://www.sqlite.org/c3ref/bind_blob.html'
- id: postgresql-17-docs-sql
  ref: '4.2.2 Positional Parameters (Wert, der von außen geliefert wird; Client-Bibliotheken übergeben Datenwerte getrennt vom SQL-Text): https://www.postgresql.org/docs/17/sql-expressions.html ; 5.8 Privileges (Eigentümer, Rechtearten, PUBLIC mit Default-Rechten EXECUTE auf Funktionen und CONNECT/TEMPORARY auf Datenbanken, Spaltenrechte, WITH GRANT OPTION mit kaskadierendem Entzug): https://www.postgresql.org/docs/17/ddl-priv.html'
- id: postgresql-17-docs-sql-commands
  ref: GRANT (Objektrechte, Spaltenrechte für SELECT/INSERT/UPDATE/REFERENCES, mehrere Tabellen und ALL TABLES IN SCHEMA, Rollenmitgliedschaft mit ADMIN und INHERIT, PUBLIC, WITH GRANT OPTION, Sequenzrechte getrennt); REVOKE (GRANT OPTION FOR, RESTRICT/CASCADE mit RESTRICT als Default, laut Compatibility in der Norm verpflichtend; Rechte addieren sich aus direkt, Rolle und PUBLIC; nur selbst vergebene Rechte entziehbar, Beispiel zweier Gewährender; Superuser handelt als Eigentümer; Warnungen bei fehlenden Grant Options); CREATE USER/CREATE ROLE (LOGIN, INHERIT); CREATE FUNCTION (SECURITY INVOKER/DEFINER, Abschnitt Writing SECURITY DEFINER Functions Safely mit festem search_path und REVOKE EXECUTE FROM PUBLIC); SET ROLE; PREPARE (einmal analysieren, mehrfach ausführen)
- id: firebird-30-language-reference
  ref: 'Kap. 13 Security: 13.2 CREATE USER (PASSWORD Pflicht, Sicherheitsdatenbank, Admin-Rechte dort nötig); 13.3 SQL Privileges (Eigentümer); 13.4 CREATE ROLE; 13.5 GRANT (Tabellenrechte, Spaltenliste nur bei UPDATE und REFERENCES, EXECUTE, USAGE für Sequenzen und Exceptions, Empfänger PROCEDURE/TRIGGER/VIEW/ROLE/USER, PUBLIC, WITH GRANT OPTION, GRANTED BY, Rollenempfänger ist immer ein Benutzername, WITH ADMIN OPTION, eine aktive Rolle zur Zeit, Schlüsselwörter USER/ROLE, DDL-Rechte CREATE/ALTER ANY/DROP ANY); 13.6 REVOKE (GRANT OPTION FOR, ADMIN OPTION FOR, GRANTED BY, REVOKE ALL ON ALL, nur Gewährende entziehen, PUBLIC gesondert entziehen); SET ROLE (Rollenwechsel in der Sitzung, CURRENT_ROLE); Kap. 7 PSQL (EXECUTE STATEMENT). SET ROLE und GRANT Rolle TO Rolle am FB-3.0.14-Container geprüft (Orchestrator, 2026-11-06)'
- id: oer-informatik-datenbanken
  ref: 'SQL: Benutzer und Rechte verwalten (DCL), https://oer-informatik.de/sql-dcl: Authentifizierung und Autorisierung, Rechteebenen, Rollen als benannte Rechtebündel, WITH GRANT OPTION und WITH ADMIN OPTION, Prinzip der minimalen Rechte, Risiko eines gemeinsamen Admin-Kontos bei SQL-Injection'
- id: wp-data-control-language
  ref: 'DCL: Vergabe und Entzug von Berechtigungen mit GRANT und REVOKE: https://de.wikipedia.org/wiki/Data_Control_Language'
- id: wpen-jdbc-driver
  ref: Type 1 driver (JDBC-ODBC bridge, mit Java 8 aus dem JDK entfernt); Treibertypen 2–4
- id: wpen-java-database-connectivity
  ref: Section Examples (DriverManager.getConnection, executeUpdate, while (rs.next()), setAutoCommit(false), commit, rollback)
- id: openjdk-java-sql-connection
  ref: Klassenkommentar und setAutoCommit (neue Verbindungen standardmäßig im Auto-Commit-Modus, jede Anweisung als eigene Transaktion); commit und rollback (nur bei abgeschaltetem Auto-Commit, sonst SQLException)
translation: pending
---

# Application Access & Security

The English translation of this topic is in progress. Until it is finished, please use the German version of the topic.
