# Datenbanken 1 – Offline-Übungspaket

Dieses Paket gehört zum offenen, inoffiziellen Lernkurs „Datenbanken 1“. Damit übst du ohne Browser und ohne Internet: Es enthält die beiden Beispieldatenbanken des Kurses, alle Aufgaben mit Lösungen als Markdown und eine Docker-Compose-Datei, die einen Firebird-3-Server samt Daten startet.

## Inhalt

| Pfad | Was ist das? |
| --- | --- |
| `INHALT.md` | Verzeichnis aller Aufgaben-, Lösungs- und Klausurdateien |
| `aufgaben/` | eine Datei pro Thema: Papier-Aufgaben und SQL-Aufgaben, ohne Lösungen |
| `loesungen/` | dieselben Aufgaben mit Musterlösung, Bewertungsraster und Quellen |
| `klausuren/` | Probeklausuren (`exam-NN.md`) und ihre Lösungen (`exam-NN-loesung.md`) |
| `diagramme/` | Graphviz-Quellen (`.dot`) der Diagramme, auf die sich Aufgaben beziehen |
| `init/musikschule/`, `init/firma/` | die Beispieldatenbanken: `schema.sql` (Firebird 3), `schema.pg.sql` (PostgreSQL), `seed.sql` (Daten für beide), `README.md` (Tabellen und Besonderheiten der Daten) |
| `init/postgres.sql` | lädt beide Datenbanken in PostgreSQL |
| `init/firebird/laden.sh` | lädt beide Datenbanken in den Firebird-Container |
| `init/DIALECT-NOTES.md` | Unterschiede zwischen Firebird 3 und PostgreSQL, die für die Aufgaben wichtig sind |
| `docker-compose.yml` | Firebird 3 und, auf Wunsch, PostgreSQL 17 |

Die SQL-Aufgaben nennen jeweils die Datenbank, auf die sie sich beziehen (`musikschule` oder `firma`). Lies zuerst die Aufgabe in `aufgaben/`, schreib deine Lösung und vergleiche dann mit `loesungen/`. Ergebnisse von Abfragen prüfst du am besten, indem du deine und die Musterlösung nacheinander ausführst.

## Mit Docker

Du brauchst Docker mit dem Compose-Plugin (Befehl `docker compose`). Alle Befehle laufen im entpackten Paketordner.

1. Firebird starten:

   ```sh
   docker compose up -d
   ```

   Beim ersten Start legt der Dienst `firebird-init` die Datenbanken `musikschule.fdb` und `firma.fdb` an und lädt Schema und Daten. Mit `docker compose logs firebird-init` siehst du, ob das geklappt hat; am Ende steht „Fertig.“.

2. Mit `isql` im Container verbinden, zum Beispiel mit der Musikschule:

   ```sh
   docker compose exec firebird /opt/firebird/bin/isql -user SYSDBA -password masterkey -ch UTF8 localhost:/var/lib/firebird/data/musikschule.fdb
   ```

   In `isql` endet jede Anweisung mit `;`, `SHOW TABLES;` listet die Tabellen und `QUIT;` beendet die Sitzung. Ein grafisches Werkzeug auf deinem Rechner (etwa DBeaver oder FlameRobin) verbindet sich mit Host `localhost`, Port `3050`, Benutzer `SYSDBA`, Passwort `masterkey` und dem Datenbankpfad `/var/lib/firebird/data/musikschule.fdb` bzw. `/var/lib/firebird/data/firma.fdb`.

3. Optional PostgreSQL dazunehmen:

   ```sh
   docker compose --profile postgres up -d
   docker compose exec postgres psql -U postgres -d musikschule
   ```

   Das Image lädt beide Datenbanken beim ersten Start über `init/postgres.sql`. Von außen erreichst du PostgreSQL unter `localhost:5432` mit Benutzer `postgres` und Passwort `postgres`. In `psql` zeigt `\dt` die Tabellen, `\q` beendet die Sitzung.

4. Aufräumen: `docker compose stop` hält die Container an und behält die Daten. Mit

   ```sh
   docker compose --profile postgres down -v
   ```

   entfernst du Container und Daten. Danach baut `docker compose up -d` beide Datenbanken frisch auf, nützlich nach DML- oder DDL-Übungen.

Passwörter und Ports lassen sich vor dem Start über Umgebungsvariablen ändern: `FB_PASSWORD`, `FB_PORT`, `PG_PASSWORD`, `PG_PORT` (etwa `FB_PORT=3051 docker compose up -d`). Die Ports sind nur auf deinem eigenen Rechner (`127.0.0.1`) erreichbar. Die voreingestellten Passwörter sind nur für diese Übungsumgebung gedacht.

## Ohne Docker

Du kannst die Datenbanken auch in eine lokale Installation laden. Die Skripte unter `init/` sind UTF-8-kodiert.

### Firebird 3

1. Firebird 3 von der Projektseite <https://firebirdsql.org/en/firebird-3-0/> installieren und dabei das Passwort für `SYSDBA` festlegen. Nimm Version 3, denn die Aufgaben beziehen sich auf deren SQL-Dialekt.
2. Im entpackten Paketordner `isql` starten (unter Windows liegt es im Installationsordner von Firebird, unter Linux oft als `isql-fb`):

   ```sh
   isql -user SYSDBA -password DEIN_PASSWORT -ch UTF8
   ```

3. In `isql` eine leere Datenbank anlegen und die Skripte einspielen. Der Pfad zur `.fdb`-Datei ist frei wählbar, muss aber für den Firebird-Server beschreibbar sein:

   ```sql
   CREATE DATABASE 'localhost:/pfad/zu/musikschule.fdb' DEFAULT CHARACTER SET UTF8;
   INPUT 'init/musikschule/schema.sql';
   INPUT 'init/musikschule/seed.sql';
   COMMIT;
   ```

   Für die zweite Datenbank dasselbe mit `firma` statt `musikschule`. `INPUT` sucht die Dateien relativ zu dem Ordner, in dem du `isql` gestartet hast; sonst gibst du den vollständigen Pfad an.

### PostgreSQL

1. PostgreSQL von <https://www.postgresql.org/download/> installieren. Der Kurs bezieht sich auf Version 17.
2. Im entpackten Paketordner beide Datenbanken anlegen und laden:

   ```sh
   psql -U postgres -f init/postgres.sql
   ```

   Das Skript erstellt die Datenbanken `musikschule` und `firma` und wechselt dazwischen mit `\connect`; je nach Einstellung fragt `psql` dabei erneut nach dem Passwort. Existieren die Datenbanken schon, bricht es ab. Zum Neuaufbau vorher `DROP DATABASE musikschule;` und `DROP DATABASE firma;` ausführen.
3. Verbinden mit `psql -U postgres -d musikschule` bzw. `-d firma`.

PostgreSQL lädt `schema.pg.sql` statt `schema.sql`. Die meisten SQL-Aufgaben laufen auf beiden Systemen; Aufgaben nur für Firebird sind in `aufgaben/` mit „nur Firebird 3“ gekennzeichnet.

## Lizenz und Herkunft

Die Lerninhalte (Aufgaben, Lösungen, Beispieldaten, Texte) stehen unter CC BY-SA 4.0 (`LICENSE-CONTENT`), Code und Skripte unter MIT (`LICENSE`). Das Paket wird aus dem Repository des Kurses erzeugt. Alle Daten sind erfunden. Der Kurs ist inoffiziell und macht keine Aussagen über Inhalte oder Gewichtung echter Prüfungen.
