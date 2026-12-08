# Nachtlauf 2026-12-07

Fortschrittsprotokoll der unbeaufsichtigten Cloud-Session (Start am 2026-12-08, Ausgangsstand `main` @ e47d050).

**Branch:** `claude/gracious-tesla-l1j7yh`. Die Cloud-Umgebung erlaubt Pushes nur auf diesen von der Session vorgegebenen Branch, deshalb wurde `nachtlauf/2026-12-07` nicht angelegt (existierte auch nicht auf `origin`).

## Einrichtung

| Schritt | Ergebnis |
|---|---|
| `uv sync`, `npm ci` (Wurzel und `web/`) | ok |
| Playwright | in der Umgebung vorinstalliert (Chromium unter `/opt/pw-browsers`), kein `playwright install` nötig |
| Docker | **nicht verfügbar** (`docker info` schlägt fehl, kein Podman). Firebird-Prüfungen entfallen, alle SQL-Prüfungen nur mit `--engines pg`. |
| `gh` | verfügbar (nur REST über `gh api`) |
| `.gitignore` | `!/NACHTLAUF.md` und `!/reviews/` ergänzt |

## Entscheidungen

- Arbeitsbranch ist der Session-Branch (siehe oben).
- Ohne Docker: keine Änderungen an `db/DIALECT-NOTES.md`, #14 bleibt offen.
- Karteikarten: Es gibt 468 Karten (der Auftrag nennt 469); gezählt mit `yaml.safe_load` über alle `cards.yml`.

## Stand

| Teil | Stand |
|---|---|
| A Gegenprüfung | erledigt (435 Elemente, 13 Korrekturen + 1 Zusammenfassung), Bericht `reviews/2026-12-07-gegenpruefung.md` |
| B Probeklausuren | exam-03, exam-04, exam-05 als Entwurf committet; Blindlösung und Korrektur laufen |
| D Version 1.1 | läuft (#16, #17, #19, #9 erledigt) |
| C Karteikarten | offen |

## Geändert, erneut prüfen

Elemente mit Status `reviewed`, deren Inhalt in diesem Lauf geändert wurde:

| ID | Teil | Änderung |
|---|---|---|
| t03-q013 | A | Erklärung zu (A): Alternative mit optionaler Mannschaft als schwächer statt gleichwertig eingeordnet |
| t05-p004 | A | Regel 4 präzisiert (gilt auch bei laufender Ausleihe), Trigger auf `instrument` nur für offene Ausleihen |
| t05-q006 | A | Erklärung zu (B): PK als Normalfall, allgemein jeder Schlüsselkandidat als Ziel eines Fremdschlüssels |
| t02-p002 | A | Lösung: Fremdschlüssel von `fahrstunde` vor dem Ersetzen durch die Sicht auf `schueler_basis` umgehängt |
| t02-p004 | A | Lösung und Raster b): genau ein Owner je Set, m:n über Verbindungssatz |
| t04-q020 | A | Frage nennt die Kurskonvention für fehlende Untergrenzen ausdrücklich |
| t07-q007 | A | Frage bezieht sich auf die Kursdefinition; Erklärungen zu (B) und (C) präzisiert |
| t06-p006 | A | Lösung d): Begründung für `NOT NULL` an `produktart` korrigiert |
| t07-p001 | A | Lösung und Raster erkennen auch die Definition ohne „Y kein Schlüsselteil“ an |
| t12-p002 | A | Aufgabe a): R2 als dauerhafte Bedingung formuliert |
| e01-p001 | A | Beispiel zu „Transaktionen“ um das Speichern nach dem Löschen ergänzt |
| t06 (summary) | A | Satz zur Gesamttabelle: welche Zeilen der CHECK bei `bootsart = NULL` durchlässt |
| t10-s013 | A | Aufgabe verlangt einen auch in Firebird 3 richtig gerundeten Durchschnitt |
| t10-s030 | A | Aufgabe verlangt einen auch in Firebird 3 genauen Durchschnitt (analog zu s013, Nachtrag aus der Gegenprüfung) |

## Teil A: Gegenprüfung

- Je Thema und je Probeklausur ein Löser-Agent (blind, nur Aufgabenstellungen und DB-Schemas), ein Vergleichs-Agent und bei Widersprüchen ein dritter Gutachter-Agent mit offener Quelle. Details und Tabellen: `reviews/2026-12-07-gegenpruefung.md`.
- Ergebnis: 420 stimmt, 6 Musterlösung falsch, 7 mehrdeutig, 2 Löser falsch. Alle 13 bestätigten Fälle behoben, ein Commit je Thema (`content(tNN): …`).
- SQL: alle Musterlösungen mit `sqltest --engines pg` grün; Löser- und Musterlösungen zusätzlich auf PGlite verglichen. **Firebird nicht ausgeführt (kein Docker).**
- Schwäche des Verfahrens: In den Löser-Ordnern lag auch die Datei mit den Musterlösungen; die Löser bestätigten, sie nicht geöffnet zu haben. Die Vergleichs-Agenten durften Zusammenfassungen lesen.
- Basis-Fix vorab: `web/tests/dashboard.test.tsx` war seit 2026-11-10 rot (festes Testdatum gegen echte Uhr), Uhr im Test fixiert.

## Offene Punkte für Alexander

- t02 summary.md (Netzwerkmodell, ca. Zeile 107) und pitfalls.md (Punkt 3) sprechen vereinfacht von „mehreren übergeordneten Datensätzen“ ohne Verbindungssatz; Präzisierung wie in t02-p004 empfohlen (Teil A, nicht geändert, weil außerhalb der Aufgaben).
- Firebird-3-Aussagen in t09-q019/q020, t10-s013 und t12 wurden nur gegen Doku und `db/DIALECT-NOTES.md` geprüft, nicht am System (kein Docker).

## Teil D: Version 1.1

| Issue | Stand | Commits | Offener Rest |
|---|---|---|---|
| #16 Actions/Node 24 | erledigt | `ci: update all actions to their Node 24 releases` | – (ersetzt Dependabot-PRs #1–#5; #3 schlug v7.1.0 vor, übernommen ist v7.2.0) |
| #17 Playwright-Report | erledigt | `ci: upload Playwright traces, screenshots and report when E2E fails`, `test(web): type the reporter tuples as readonly in the config test` | – |
| #19 Export Tageszähler | erledigt | `feat(web): carry the daily count of new cards in the progress export` | – (neues optionales Feld `newToday` auf oberster Ebene der Exportdatei, Import nur vom selben lokalen Tag; kein Formatwechsel, `db1:progress:version` bleibt 1, daher keine Migration. Kein eigener UI-Hinweis, ob der Zähler übernommen wurde.) |
| #9 Cheatsheet-PDF | erledigt | `feat(pdf): render the cheatsheet PDF from content/de/cheatsheet.md` | – (Hinweis: `tools/render_diagrams.mjs` verarbeitet nur `tNN`-Ordner; Diagramme im Cheatsheet würden noch nicht gerendert, derzeit keine vorhanden) |
