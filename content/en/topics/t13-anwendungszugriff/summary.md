---
id: t13
lang: en
title: Application Access & Security
order: 13
status: draft
reviews: []
sources:
  - id: wp-datenbank
    ref: "Einleitung (database applications as programs that manage their data via a database system); Funktionen eines DBMS (data protection, data security); Mehrbenutzerfähigkeit (privileges are checked); Sprachen (privilege control) (German page): https://de.wikipedia.org/wiki/Datenbank"
  - id: watt-database-design-2e
    ref: "Ch. 14 Database Users (application users, application programmers, DBA authorizes access)"
  - id: wp-schichtenarchitektur
    ref: "Klassifikationen (strict and relaxed layering); Vor- und Nachteile (advantages and disadvantages); Schichtenarchitekturen nach Anzahl der Schichten (two tiers as client-server, three tiers with presentation, logic and data storage layer; thin and fat client) (German page): https://de.wikipedia.org/wiki/Schichtenarchitektur"
  - id: inf-schule-datenbanksysteme
    ref: "Zugriff auf Datenbanken (https://inf-schule.de/datenbanksysteme/zugriff): Architektur eines Informationssystems (browser, web server, database system; scaling to several machines); Datenbankzugriff mit Python (connection with host, user, password, database; cursor, execute, fetchone, fetchall, close); Exkurs Gefahren bei Benutzereingaben (cause: string formatting, minimal privileges, commit/rollback); Fachkonzept Benutzer (privileges at database, table and attribute level) (German page)"
  - id: wp-open-database-connectivity
    ref: "Einleitung and Details (standardized interface using SQL, developed by Microsoft based on the Call Level Interface of X/Open and ISO/IEC, one driver per DBMS, connection data stored under a name, access only via the ODBC component, Windows and Unix) (German page): https://de.wikipedia.org/wiki/Open_Database_Connectivity"
  - id: wp-java-database-connectivity
    ref: "Einleitung (uniform Java API, drivers usually from the vendor, packages java.sql and javax.sql, since JDK 1.1, comparable to ODBC); Typen von JDBC-Treibern 1–4 (according to the article, type 1 is no longer supported as of Java 9, deviating from the statement Java 8) (German page): https://de.wikipedia.org/wiki/Java_Database_Connectivity"
  - id: pep-249
    ref: "Module Interface (connect with dsn, user, password, host, database; paramstyle qmark, numeric, named, format, pyformat); Connection Objects (close with an implicit rollback if there was no prior commit, commit, rollback, cursor; autocommit initially off); Cursor Objects (execute with bound parameters, attribute rowcount, fetchone with None at the end, fetchall): https://peps.python.org/pep-0249/"
  - id: wp-sql-injection
    ref: "Einleitung (German term SQL-Einschleusung, programming error); Voraussetzungen (special characters in input are not masked or checked); Vorgang (modifying data, spying via UNION, comments, appended commands, time-based and blind SQL injection, administrator privileges); Gegenmaßnahmen (prepared statements as the safest way, input validation, escaping, minimal privileges, stored procedures no general protection); Java (JDBC): Connection, Statement, PreparedStatement, setString, executeQuery, ResultSet (German page): https://de.wikipedia.org/wiki/SQL-Injection"
  - id: wpen-sql-injection
    ref: "Root cause (input moves from the data context into the command context through concatenation or interpolation); techniques (tautology, comment, stacked queries, blind); Mitigation (parameterized statements, allow-list instead of deny-list, least privilege, escaping rated as fragile, stored procedures among the OWASP recommendations): https://en.wikipedia.org/wiki/SQL_injection"
  - id: wp-prepared-statement
    ref: "Funktionsweise (placeholders, prepare once, execute many times with parameters), Vorteile (protection against SQL injection, speed with repeated execution), Beispiele for Java (prepareStatement, setString, executeQuery) and PHP PDO (named placeholders) (German page): https://de.wikipedia.org/wiki/Prepared_Statement"
  - id: sqlite-documentation
    ref: "Prepared Statement Object, life cycle prepare → bind → step → reset → finalize: https://www.sqlite.org/c3ref/stmt.html ; Binding Values To Prepared Statements (literals can be replaced by parameters; forms ?, ?NNN, :AAA, @AAA, $AAA): https://www.sqlite.org/c3ref/bind_blob.html"
  - id: postgresql-17-docs-sql
    ref: "4.2.2 Positional Parameters (value supplied from outside; client libraries pass data values separately from the SQL text): https://www.postgresql.org/docs/17/sql-expressions.html ; 5.8 Privileges (owner, kinds of privileges, PUBLIC with the default privileges EXECUTE on functions and CONNECT/TEMPORARY on databases, column privileges, WITH GRANT OPTION with cascading revocation): https://www.postgresql.org/docs/17/ddl-priv.html"
  - id: postgresql-17-docs-sql-commands
    ref: "GRANT (object privileges, column privileges for SELECT/INSERT/UPDATE/REFERENCES, several tables and ALL TABLES IN SCHEMA, role membership with ADMIN and INHERIT, PUBLIC, WITH GRANT OPTION, sequence privileges separate); REVOKE (GRANT OPTION FOR, RESTRICT/CASCADE with RESTRICT as the default, mandatory in the standard according to Compatibility; privileges add up from direct grants, roles and PUBLIC; only privileges granted by oneself can be revoked, example with two grantors; a superuser acts as the owner; warnings for missing grant options); CREATE USER/CREATE ROLE (LOGIN, INHERIT); CREATE FUNCTION (SECURITY INVOKER/DEFINER, section Writing SECURITY DEFINER Functions Safely with a fixed search_path and REVOKE EXECUTE FROM PUBLIC); SET ROLE; PREPARE (analyze once, execute many times)"
  - id: firebird-30-language-reference
    ref: "Ch. 13 Security: 13.2 CREATE USER (PASSWORD mandatory, security database, admin privileges required there); 13.3 SQL Privileges (owner); 13.4 CREATE ROLE; 13.5 GRANT (table privileges, column list only for UPDATE and REFERENCES, EXECUTE, USAGE for sequences and exceptions, grantees PROCEDURE/TRIGGER/VIEW/ROLE/USER, PUBLIC, WITH GRANT OPTION, GRANTED BY, the grantee of a role is always a user name, WITH ADMIN OPTION, one active role at a time, keywords USER/ROLE, DDL privileges CREATE/ALTER ANY/DROP ANY); 13.6 REVOKE (GRANT OPTION FOR, ADMIN OPTION FOR, GRANTED BY, REVOKE ALL ON ALL, only grantors revoke, PUBLIC revoked separately); SET ROLE (switching roles within the session, CURRENT_ROLE); Ch. 7 PSQL (EXECUTE STATEMENT). SET ROLE and GRANT role TO role tested on the FB 3.0.14 container (orchestrator, 2026-11-06)"
  - id: oer-informatik-datenbanken
    ref: "SQL: Benutzer und Rechte verwalten (DCL), https://oer-informatik.de/sql-dcl: authentication and authorization, privilege levels, roles as named bundles of privileges, WITH GRANT OPTION and WITH ADMIN OPTION, principle of least privilege, risk of a shared admin account in case of SQL injection (German page)"
  - id: wp-data-control-language
    ref: "DCL: granting and revoking privileges with GRANT and REVOKE (German page): https://de.wikipedia.org/wiki/Data_Control_Language"
  - id: wpen-jdbc-driver
    ref: "Type 1 driver (JDBC-ODBC bridge, removed from the JDK with Java 8); driver types 2–4"
  - id: wpen-java-database-connectivity
    ref: "Section Examples (DriverManager.getConnection, executeUpdate, while (rs.next()), setAutoCommit(false), commit, rollback)"
  - id: openjdk-java-sql-connection
    ref: "Class comment and setAutoCommit (new connections are in autocommit mode by default, each statement as its own transaction); commit and rollback (only with autocommit switched off, otherwise SQLException)"
---

# Application Access & Security

## Learning objectives

After this topic you can …

- break a database application down into three layers and distinguish a two-tier from a three-tier architecture,
- explain what ODBC, JDBC, the Python DB-API and drivers are for, and describe the sequence connection → statement → result → completion,
- show in code how SQL injection arises, which SQL text an input produces and what it does,
- fix unsafe code with a prepared statement and justify whitelisting as well as least privilege,
- grant and revoke privileges for users and roles with `GRANT` and `REVOKE` in Firebird 3 and name differences from PostgreSQL.

## Database applications and layers

A **database application** is a program that does not store its data in files itself but manages it via a database system. Most people only see the database through such applications.

The running example is a company's **canteen app**: view the menu, pre-order lunch, pay with a prepaid account (card number). Tables: `gericht`, `bestellung`, `konto`.

"Security" here means **access control** from t01: only authorized persons read or change data (confidentiality, integrity). Backups against data loss do not belong here.

**Layered architecture** (generally *n-tier*): each layer has a clearly defined task and uses only the services of lower layers, via their interface. Classically there are three:

| Layer | Task | In the canteen app |
| --- | --- | --- |
| **Presentation layer** (front end) | display, accept input | menu in the browser or the mobile app, order button |
| **Logic layer** (business logic) | rules, checks, SQL to the database | check the 10 a.m. order cutoff, debit the balance, validate input |
| **Data storage layer** (back end) | store, search, enforce integrity and privileges | Firebird server with `gericht`, `bestellung`, `konto` |

![Three-tier architecture of the canteen app](diagrams/drei-schichten-kantine.dot)

In operation, the layers are usually distributed across machines:

- **Two tiers (classic client-server):** Every workstation has a program with user interface **and** logic (*fat client*) that connects directly to the database server. Each one needs a driver and credentials; a changed rule must be rolled out everywhere again.
- **Three tiers:** The client is often just a browser (*thin client*) and talks to an application server via HTTP. Only the application server connects to the database: logic and credentials are in one place, and the database cannot be reached from outside.

> **Terminology trap:** The three-tier architecture distributes the *software of an application*; the ANSI-SPARC model (t02) describes *levels of schema description* within the database system.

## Interfaces: ODBC, JDBC and Python DB-API

Every DBMS has its own network protocol. **Database interfaces** (*database API*) offer uniform calls for connecting, sending SQL and reading results; one **driver** per DBMS, usually from the vendor, translates them into that DBMS's protocol. When switching the DBMS, you swap the driver and the connection details; the SQL dialect must still fit (t09/t10).

- **ODBC** (*Open Database Connectivity*): language-independent function interface to any DBMS with an ODBC driver, originally from Microsoft, today also available on Unix.
- **JDBC** (*Java Database Connectivity*): the counterpart of the Java platform (`java.sql`, `javax.sql`). Driver types:

  | Type | How it works |
  | --- | --- |
  | 1 | JDBC-ODBC bridge to an installed ODBC driver |
  | 2 | calls a platform-dependent client library of the DBMS |
  | 3 | network protocol to a middleware server that translates for the DBMS |
  | 4 | speaks the DBMS's network protocol directly |

  > **Source variant:** The JDBC-ODBC bridge shipped with the JDK was removed with **Java 8**. One of the sources gives Java 9 for this. Bridges from other vendors still exist.
- **Python DB-API** (PEP 249): the common interface of the Python database modules.

The sequence is the same everywhere:

| Step | JDBC | Python DB-API |
| --- | --- | --- |
| 1. connect | `Connection con = DriverManager.getConnection(url, benutzer, passwort)` | `con = treiber.connect(...)` |
| 2. create statement | `con.createStatement()` or `con.prepareStatement(sql)` | `cur = con.cursor()` |
| 3. execute | `executeQuery()` (queries), `executeUpdate()` (INSERT/UPDATE/DELETE) | `cur.execute(sql, parameter)` |
| 4. read row by row | `ResultSet rs`, `while (rs.next()) { … rs.getString("name") … }` | `cur.fetchone()` (`None` at the end), `cur.fetchall()` |
| 5. complete | after `con.setAutoCommit(false)`: `commit()` or `rollback()`; `close()` | `commit()` or `rollback()`, `close()` |

**Autocommit** is initially on in JDBC; `commit()`/`rollback()` then throw an `SQLException`. In the DB-API it is initially off; without `commit()`, changes are lost on closing.

The **cursor** or the `ResultSet` is positioned on one result row; this is how the program processes the set of rows of a query one after another.

## SQL injection

**SQL injection** (German *SQL-Einschleusung*) is an attack in which an input **changes the SQL text** that the application sends to the DBMS. The cause always lies in the program: it assembles the text from fixed parts and the input by **concatenation** (also string formatting, f-strings). The DBMS can no longer distinguish the program part from the user part: the input moves from the data part into the command part.

> **Two equivalent formulations of the cause:** *mechanism* – the input is inserted into the SQL text; *gap* – it is not checked, and metacharacters such as `'`, `;` or `--` are not masked. The remedy targets the mechanism: with parameter binding, the input never gets into the text at all, and a forgotten masking opens no gap.

Example: the canteen app shows the orders for a card number.

```python
nr = formular["karten_nr"]
sql = ("SELECT b.bestell_id, b.datum, g.name FROM bestellung b "
       "JOIN gericht g ON g.gericht_id = b.gericht_id "
       "JOIN konto k ON k.konto_id = b.konto_id "
       "WHERE k.karten_nr = '" + nr + "'")
cur.execute(sql)        # unsafe!
```

With `x' OR '1'='1`, the result is `… WHERE k.karten_nr = 'x' OR '1'='1'`. The first apostrophe of the input ends the literal, and the program's closing apostrophe matches the last `'1`. The condition is always true: the app shows **all orders of all employees**.

| Pattern | Input (idea) | Effect |
| --- | --- | --- |
| override the condition | `' OR '1'='1`; for numbers without an apostrophe `0 OR 1=1` | WHERE true for every row |
| cut off the rest | `…' --` | the rest becomes a comment, e.g. a further condition |
| `UNION` | `' UNION SELECT … FROM konto --` | rows from other tables; same number of columns, matching types, gaps filled with `NULL`/constants |
| metadata | `' UNION SELECT NULL, NULL, RDB$RELATION_NAME FROM RDB$RELATIONS --` | table and column names from the system catalog |
| second statement | `'; DELETE FROM konto --` | only if the interface/driver executes several statements per call (system-dependent) |
| blind | yes/no conditions, time delay | reads data without visible output or error message |

**Numeric parameters** appear in the text without quotation marks (`"… WHERE konto_id = " + eingabe`). No literal needs to be ended, so masking or forbidding apostrophes does not help; only parameter binding plus a type check does (`int(eingabe)`, otherwise reject).

**Consequences:** reading, changing or deleting data, bypassing logins, escalating privileges, sometimes executing commands on the server. What succeeds depends on the **privileges of the application's database account**.

## Protection: prepared statements, whitelisting, least privilege

### Prepared statements and parameter binding

A **prepared statement** is SQL text with **placeholders** instead of values: **prepare** (the DBMS analyzes it, the structure is fixed), **bind** (pass values separately from the text, *parameter binding*), **execute**, as often as you like with new values. The input is now only a **value**: `x' OR '1'='1` is a nonexistent card number, and the result is no rows.

```python
sql = "... WHERE k.karten_nr = ?"     # SELECT and JOINs as above
cur.execute(sql, (nr,))
```

```java
PreparedStatement ps = con.prepareStatement(
    "SELECT name, preis FROM gericht WHERE kategorie = ?");
ps.setString(1, kategorie);
ResultSet rs = ps.executeQuery();
```

- Placeholders **without quotation marks**; `'?'` would be a text literal consisting of a question mark.
- With `LIKE`, bind the whole pattern: `LIKE ?` with `"%" + suchwort + "%"`.
- The character is determined by the interface: `?` (JDBC, ODBC, SQLite), `:name` (e.g. SQLite, PHP PDO), `$1` (PostgreSQL); in the DB-API, the driver names it in `paramstyle`, and `%s` can also be a genuine placeholder. Only what is passed to `execute` as a separate argument is safe, not `% nr` or an f-string.

Repeated execution is faster because the statement is analyzed only once. **Limit:** placeholders stand only for **values**, not for table and column names, `ASC`/`DESC` or entire conditions.

### Whitelisting

**Whitelisting** (*allow-list*) admits only intended inputs and secures everything that is not a value: the sort order, for example, is chosen from `{"preis": "preis", "name": "name"}`, only the stored building block is inserted, and anything unknown is rejected. Values are checked against a format (card number: five digits). A *deny-list* is never complete.

### Least privilege

According to the **principle of least privilege**, the app account gets only what it needs: no `DELETE`, no schema changes, never an administrator or owner account. This does not prevent injection, but it limits the damage.

**Access only via procedures.** The tightest option: no table privileges, only `EXECUTE` on stored procedures (t12), each of which carries out one business step. In Firebird 3, the **procedure** receives the table privileges:

```sql
GRANT SELECT ON gericht TO PROCEDURE bestellen;
GRANT SELECT, UPDATE ON konto TO PROCEDURE bestellen;
GRANT INSERT ON bestellung TO PROCEDURE bestellen;
GRANT EXECUTE ON PROCEDURE bestellen TO kantine_app;
```

`kantine_app` can place orders but can neither read `konto` nor change it arbitrarily; an injection can at most call the procedure with other, typed values. PostgreSQL needs a function with `SECURITY DEFINER` for this (privileges of the owner instead of the caller), from which the automatically granted `EXECUTE` is revoked from `PUBLIC`, otherwise anyone could call it; in addition, a fixed `search_path`.

> **Source variants:**
>
> - **Escaping** (masking special characters, e.g. doubling the apostrophe): one source lists it as a countermeasure if you use the functions of the respective DBMS. Another rates it as error-prone because it does not cover all cases. There is agreement that parameter binding takes precedence. With numeric parameters without quotation marks, escaping has no effect at all.
> - **Stored procedures**: one source sees no general protection in them, another lists them among the recommended measures. Classification: a procedure that uses its parameters only as values works like a prepared statement. If it internally assembles SQL text from parameters (in Firebird e.g. with `EXECUTE STATEMENT`), it is just as vulnerable. Its greatest contribution to security lies in the privilege pattern above: the application may do only what the procedures offer.

## Granting privileges with GRANT and REVOKE

The DBMS separates **authentication** (who is logging in?) from **authorization** (may they execute this statement?) and checks the latter for every statement. Privileges are granted and revoked by the DCL (`GRANT`, `REVOKE`, t09). Users are created the same way in Firebird 3 and PostgreSQL: `CREATE USER kantine_app PASSWORD 'Kt-2025-app';`.

**Owner.** Whoever creates an object is its **owner** with all privileges; on tables and views, others initially have none, except administrators. Owners, administrators and holders of a grant option may grant privileges. PostgreSQL gives `PUBLIC` some privileges in advance, including `EXECUTE` on new functions and `CONNECT`/`TEMPORARY` on databases; for least privilege you revoke them explicitly.

**Object privileges in Firebird 3:**

| Privilege | allows | Column list |
| --- | --- | --- |
| `SELECT` / `INSERT` | read / insert | no (PostgreSQL: yes) |
| `UPDATE` | change | **yes** |
| `DELETE` | delete | no |
| `REFERENCES` | create a foreign key referencing the table | **yes** |
| `ALL` | all five | – |
| `EXECUTE` | call a procedure or function | – |
| `USAGE` | advance a sequence (in FB3 also exceptions) | – |

```sql
GRANT SELECT ON gericht TO kantine_app;
GRANT SELECT, INSERT ON bestellung TO kantine_app;
GRANT UPDATE (status) ON bestellung TO koch_jan;
GRANT SELECT ON gericht TO lea WITH GRANT OPTION;   -- Lea may pass it on
GRANT SELECT ON gericht TO PUBLIC;                  -- all users, including future ones
```

**Views as access protection (t12).** In Firebird, you hide columns by granting `SELECT` only on a view; a WHERE condition additionally restricts the **rows** by their values:

```sql
CREATE VIEW v_bestellung_heute AS
SELECT bestell_id, gericht_id, status FROM bestellung WHERE datum = CURRENT_DATE;
GRANT SELECT ON v_bestellung_heute TO r_kueche;   -- no privilege on bestellung itself
```

**Roles.** A **role** (not the one from the ER model) is a named bundle of privileges for a task; when someone's task changes, only the assignment changes.

```sql
CREATE ROLE r_kueche;
GRANT SELECT ON bestellung TO r_kueche;
GRANT UPDATE (status) ON bestellung TO r_kueche;
GRANT r_kueche TO koch_jan;                    -- with WITH ADMIN OPTION, Jan could assign it further
```

Firebird recommends unambiguous grantees (`TO ROLE r_kueche`, `TO USER koch_jan`); otherwise the server first looks for a role of that name. PostgreSQL does not know these keywords here; `TO r_kueche` works in both.

**Firebird 3:** **Exactly one role per session** is active, specified when connecting or switched with `SET ROLE r_kueche;` (`CURRENT_ROLE` shows it, otherwise `NONE`). What counts are its privileges, the direct ones and those of `PUBLIC`, not those of other assigned roles. Roles can only be granted to users: `GRANT r_kasse TO r_kueche;` runs without an error but assigns `r_kasse` to a *user* `R_KUECHE`.

**Revoking with REVOKE.**

```sql
REVOKE INSERT ON bestellung FROM kantine_app;
REVOKE GRANT OPTION FOR SELECT ON gericht FROM lea;   -- only the grant option
REVOKE r_kueche FROM koch_jan;
REVOKE SELECT ON gericht FROM PUBLIC;
```

- REVOKE affects only **your own grant**. If there is none, it revokes nothing, possibly **without an error message**. If the person executing it lacks grant options, PostgreSQL warns or aborts.
- **Privileges add up** from direct grants, roles and `PUBLIC`. `REVOKE … FROM tom` takes away only the direct privilege; privileges granted to `PUBLIC` are revoked from `PUBLIC`. If Tom has a privilege from two grantors, he keeps it until **both** have revoked it.
- **Grant chains:** In PostgreSQL, REVOKE without a clause (`RESTRICT`) fails if the privilege has been passed on; with `CASCADE`, anyone who had it only via the revoked chain loses it too. Anyone who also has it from another source keeps it.

> **Dialect Firebird 3 ↔ PostgreSQL:**
>
> | Point | Firebird 3 | PostgreSQL |
> | --- | --- | --- |
> | users | in the server's security database, can only be created by its administrators | `CREATE USER` = role with `LOGIN` |
> | column privileges | only `UPDATE`, `REFERENCES` | `SELECT`, `INSERT`, `UPDATE`, `REFERENCES` |
> | role can be granted to | only users (no hierarchy) | also roles (hierarchies) |
> | role takes effect | exactly one active per session, `SET ROLE` | inherited (`INHERIT` of the member, default on); additionally `SET ROLE` |
> | REVOKE with grant chains | no `RESTRICT`/`CASCADE`; behavior not described, no statement on it | `RESTRICT` (default, error) or `CASCADE` |
> | revoking on behalf of others | administrator with `GRANTED BY` | superuser acts as the owner |
> | revoking everything | `REVOKE ALL ON ALL FROM tom` (admin, all directly granted privileges and roles) | e.g. `REVOKE ALL ON ALL TABLES IN SCHEMA public FROM tom` |
> | several tables per GRANT | one statement per table | `ON bestellung, gericht` allowed |
> | sequences | – | need their own privileges in addition to the table privilege |
> | procedure with its own privileges | `GRANT … TO PROCEDURE p` | `SECURITY DEFINER`; revoke `EXECUTE` from `PUBLIC` beforehand |

**Cheat sheet:**

```
GRANT {recht [, …] | ALL} ON tabelle TO {benutzer | rolle | PUBLIC} [WITH GRANT OPTION];  -- ¹
GRANT UPDATE (spalte [, …]) ON tabelle TO …;     -- FB3: column list only UPDATE/REFERENCES
GRANT EXECUTE ON PROCEDURE p TO …;
GRANT recht ON tabelle TO PROCEDURE p;           -- FB3: privileges for the procedure itself
CREATE ROLE r;   GRANT r TO benutzer [WITH ADMIN OPTION];
SET ROLE r;                                      -- switch the active role (FB3 and PG)
REVOKE [GRANT OPTION FOR] recht ON tabelle FROM … [RESTRICT | CASCADE];  -- ²
REVOKE [ADMIN OPTION FOR] r FROM benutzer;
```

¹ No grant options to `PUBLIC`: not permitted in PostgreSQL; Firebird 3 warns against granting a role `WITH ADMIN OPTION` to `PUBLIC`, and `WITH GRANT OPTION` to `PUBLIC` is avoided just the same.
² The SQL standard requires one of the two clauses; PostgreSQL makes them optional (default `RESTRICT`), Firebird 3 does not know them.

## At a glance

- Three tiers: presentation, logic (rules, SQL), data storage (DBMS); not ANSI-SPARC. Two tiers: a client with logic connects to the DB itself; three: browser → application server → DB, only the application server knows the credentials.
- ODBC, JDBC, Python DB-API: uniform API, one driver per DBMS. Sequence: connect → statement → execute → read row by row → commit/rollback, close.
- SQL injection: inputs get into the SQL text unchecked via concatenation. Patterns: `' OR '1'='1`, numbers without an apostrophe, `--`, `UNION SELECT` (also the system catalog), appended statement, blind. The damage depends on the privileges of the app account.
- Protection no. 1: prepared statement, value as a separate argument, placeholder without quotation marks, bind the whole LIKE pattern. Identifiers and sort direction via whitelisting, numbers additionally via a type check.
- Least privilege limits the damage, most tightly with "only `EXECUTE` on procedures". The sources assess escaping and stored procedures differently.
- Privileges add up from direct grants, roles and `PUBLIC`; REVOKE takes away only your own grant.
- Firebird 3: column privileges only UPDATE/REFERENCES, roles only to users, one active role per session. PostgreSQL: more column privileges, role hierarchies, `RESTRICT`/`CASCADE`.
