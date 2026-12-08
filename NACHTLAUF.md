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

- Prüfung vor dem Push: `check.py --engines pg` und `pytest` laufen in einem eigenen Worktree auf dem jeweiligen HEAD, weil parallel arbeitende Agenten den Arbeitsbaum ändern. **Ausnahme:** Der Push von `content(t04): …` (968fa41) ging trotz eines roten `web-test`-Schritts hinaus (Fehler im Skript-Aufruf). Ursache war ein Zeitlimit (7 s statt 5 s) eines PGlite-Tests unter Last, behoben im nächsten Commit `test(web): give the transaction guard tests a 30 s timeout`; danach wieder alles grün.
- Astro 7 schickt `astro preview` in den Hintergrund, wenn es eine Agenten-Umgebung erkennt; Playwright meldet dann „exited early“ und Port 4329 bleibt belegt. Lokale E2E-Läufe in dieser Sitzung liefen daher teils mit einer Kopie der Konfiguration (eigener Port, `astro preview --ignore-lock`). Das Repo ist dafür nicht geändert.

- Arbeitsbranch ist der Session-Branch (siehe oben).
- Ohne Docker: keine Änderungen an `db/DIALECT-NOTES.md`, #14 bleibt offen.
- Karteikarten: Es gibt 468 Karten (der Auftrag nennt 469); gezählt mit `yaml.safe_load` über alle `cards.yml`.
- Teil C zählt 540 Karten, weil #15 und #8 vor Teil C neue Entwurfskarten angelegt haben (t14 nicht mitgeprüft, da neu und Entwurf).
- #6 Englisch: Zuerst bekommen alle 14 Themen und 5 Klausuren einen Platzhalter mit `translation: pending`, damit die vorhandene Paritätsregel in `validate.py` sofort greift. Danach wird in Themenreihenfolge übersetzt, in Wellen von drei Themen. Die Web-Umstellung läuft parallel. Übersetzt wird ohne externen Dienst (kein DeepL o. Ä.), damit kein Kursinhalt die Umgebung verlässt. Sprache: amerikanisches Englisch, wie das vorhandene Glossar (zuerst war britisches Englisch vorgesehen; nach t01 umgestellt). SQL, Bezeichner und Beispieldaten bleiben deutsch (die Beispieldatenbanken sind deutsch). Jedes EN-Element ist `draft` mit `reviews: []`; die Prüfstufe `en` bleibt dem Maintainer.
- ROADMAP.md bleibt unverändert; erledigte Punkte schließt der PR über `Closes #…`.

## Stand

| Teil | Stand |
|---|---|
| A Gegenprüfung | erledigt (435 Elemente, 13 Korrekturen + 1 Zusammenfassung), Bericht `reviews/2026-12-07-gegenpruefung.md` |
| B Probeklausuren | erledigt: exam-03, exam-04, exam-05 als Entwurf, blind gelöst und korrigiert |
| D Version 1.1 | erledigt bis auf Reste: #16, #17, #19, #18, #9, #10, #15, #8, #6 erledigt; #13, #12, #20, #11, #7 teilweise; #14 offen (kein Docker) |
| C Karteikarten | erledigt: 540 Karten geprüft, 20 korrigiert (19 ungenau, 1 Widerspruch, 0 falsch); Bericht `reviews/2026-12-07-gegenpruefung.md`, Abschnitt „Teil C“ |

## Abschluss

- Letzter Stand: `check.py --engines pg` und `pytest` grün; Playwright mit echtem Inhalt (DE und EN, desktop und mobil, `--workers=1`) 118 bestanden, 2 übersprungen (Snapshot-Test ohne erzeugte Snapshots).
- PR-Beschreibung: siehe Draft-PR gegen `main`.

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
| t01 (summary) | D #15 | auf ca. 2650 Wörter gestrafft, zwei Aussagen in neue Entwurfskarten t01-c032/c033 verschoben |
| t02 (summary) | D #15 | auf ca. 2650 Wörter gestrafft, zwei Aussagen in neue Entwurfskarten t02-c031/c032 verschoben; Listen zu Fließtext; Fünf-Schichten-Absatz und Netzwerkmodell-Satz inhaltlich unverändert |
| t03 (summary) | D #15 | auf ca. 2620 Wörter gestrafft, drei Aussagen in neue Entwurfskarten t03-c037 bis c039 verschoben; Beispiel 1 der Anforderungstabelle entfallen (steht wörtlich in Objekt- und Vorgangsbeschreibung), Beispiele umnummeriert |
| t04 (summary) | D #15 | auf ca. 2570 Wörter gestrafft, vier Aussagen in neue Entwurfskarten t04-c053 bis c056 verschoben; Abschnitt „Weitere Synonyme“ entfallen (alle Synonyme stehen in den Fachabschnitten), englische Klammerbegriffe weitgehend ins Glossar verwiesen |
| t05 (summary) | D #15 | auf ca. 2680 Wörter gestrafft, acht Aussagen in neue Entwurfskarten t05-c028 bis c035 verschoben |
| t06 (summary) | D #15 | auf ca. 2680 Wörter gestrafft, vier Aussagen in neue Entwurfskarten t06-c047 bis c050 verschoben; doppelte DDL-Muster der Segelschule durch die Kernklauseln ersetzt; korrigierter CHECK-Satz aus Teil A wörtlich erhalten |
| t07 (summary) | D #15 | auf ca. 2680 Wörter gestrafft, zwei Aussagen in neue Entwurfskarten t07-c037/c038 verschoben; Abschnitt „Weitere Normalformen“ auf einen Satz mit Verweis auf t07-c036 gekürzt |
| t08 (summary) | D #15 | auf ca. 2680 Wörter gestrafft, zwei Aussagen in neue Entwurfskarten t08-c034/c035 verschoben; kleine Ergebnistabellen in den Text, Divisions-Rechnung und SQL-Blöcke zu ∩/− durch Verweise auf vorhandene Karten/Aufgaben ersetzt |
| t09 (summary) | D #15 | auf ca. 2680 Wörter gestrafft, zwölf Detailaussagen in neue Entwurfskarten t09-c051 bis c062 verschoben; Label „prüfungsrelevant“ entfernt |
| t10 (summary) | D #15 | auf ca. 2690 Wörter gestrafft, 14 Detailaussagen in neue Entwurfskarten t10-c049 bis c062 verschoben; Tabellen zu NULL-Sortierung und Zeilenbegrenzung als Text, Beispiel „Provision“ entfallen (Aussage bleibt) |
| t11 (summary) | D #15 | auf ca. 2640 Wörter gestrafft, vier Aussagen in neue Entwurfskarten t11-c031 bis c034 verschoben |
| t03, t05, t12, t13 (summary) | D #13 | nur Frontmatter `sources`: Zweitquellen ergänzt, Text unverändert |
| t13 (summary) | D #15 | auf ca. 2690 Wörter gestrafft, acht Aussagen in neue Entwurfskarten t13-c028 bis c035 verschoben; Rechtegraph-, Python-Ablauf- und Whitelisting-Beispiel entfallen (stehen in t13-c024/q011, c008, pitfalls Nr. 4/c014) |
| t12 (summary) | D #15 | auf ca. 2700 Wörter gestrafft, sieben Aussagen in neue Entwurfskarten t12-c023 bis c029 verschoben (u. a. vollständiger Code der Storno-Prozedur und des Protokolltriggers) |
| t01-c005 | C | Gefahr ausdrücklich nur für unkontrollierte Redundanz (passend zu t01-c007 und Stolperfalle 4) |
| t01-c009 | C | „Programme überstehen neue Spalte“ nur bei Zugriff über Spaltennamen, nicht bei `SELECT *` oder `INSERT` ohne Spaltenliste |
| t02-c016 | C | `INHERITS` als PostgreSQL-eigene Erweiterung statt als Beispiel für SQL:1999 |
| t02-c022 | C | zweite Grenze ergänzt: stabile Schnittstelle (kein `SELECT *` direkt auf Basistabellen) |
| t05-c015 | C | Ausnahme ergänzt: bei Selbstverweis kann auch `DELETE` Verweise ins Leere erzeugen |
| t06-c037 | C | horizontale Variante: „1 Tabelle je Entität“ nur bei bekanntem Subtyp, sonst bis zu k Tabellen |
| t06-c041 | C | 1:1-Fall ohne Historie ergänzt (PK = FK einer Seite, anderer FK `UNIQUE`) |
| t06-c042 | C | `vertreter_nr` als FK auf `ausbilder` mit `NOT NULL UNIQUE` markiert, wie in der Zusammenfassung |
| t07-c015 | C | Schlüsselsuche: nach dem ersten Schlüssel weitersuchen, nur Kombinationen ohne gefundenen Schlüssel |
| t09-c019 | C | PostgreSQL-DEFAULT: Ausdrücke ohne Spaltenbezug statt „beliebige Ausdrücke“ |
| t10-c031 | C | PostgreSQL akzeptiert nach ANY/ALL auch ein Array |
| t11-c004 | C | INSERT ohne Spaltenliste: „Wert für jede Spalte“ gilt nur für Firebird 3, PostgreSQL abweichend |
| t11-c028 | C | SET NULL: Ausnahme, wenn die geänderte FK-Spalte selbst referenziert wird |
| t13-c017 | C | Autorisierung: direkt, über eine wirksame Rolle (Firebird 3: nur die aktive) oder PUBLIC |
| lernplan.md | D #8 | Regel 6: Bonusthema t14 außerhalb der vier Phasen |
| g-nosql (Glossar) | D #8 | Definition ergänzt, Themen jetzt t02 und t14 |
| t06 summary.md | D #6 | Gesamttabelle/`ck_boot_art`: „(oder gar keine Subtyp-Werte)“ gestrichen; solche Zeilen lehnt der CHECK ab (beide OR-Glieder FALSE). Beim Übersetzen gefunden |
| g-namenskonflikt, g-kraehenfuss-notation (Glossar, ohne Statusfeld) | D #12 | `en` bzw. `keep_english` geändert |

## Teil A: Gegenprüfung

- Je Thema und je Probeklausur ein Löser-Agent (blind, nur Aufgabenstellungen und DB-Schemas), ein Vergleichs-Agent und bei Widersprüchen ein dritter Gutachter-Agent mit offener Quelle. Details und Tabellen: `reviews/2026-12-07-gegenpruefung.md`.
- Ergebnis: 420 stimmt, 6 Musterlösung falsch, 7 mehrdeutig, 2 Löser falsch. Alle 13 bestätigten Fälle behoben, ein Commit je Thema (`content(tNN): …`).
- SQL: alle Musterlösungen mit `sqltest --engines pg` grün; Löser- und Musterlösungen zusätzlich auf PGlite verglichen. **Firebird nicht ausgeführt (kein Docker).**
- Schwäche des Verfahrens: In den Löser-Ordnern lag auch die Datei mit den Musterlösungen; die Löser bestätigten, sie nicht geöffnet zu haben. Die Vergleichs-Agenten durften Zusammenfassungen lesen.
- Basis-Fix vorab: `web/tests/dashboard.test.tsx` war seit 2026-11-10 rot (festes Testdatum gegen echte Uhr), Uhr im Test fixiert.

## Teil B: Probeklausuren

| Klausur | Szenario | Aufgaben | Punkte je Thema | Blindlauf vorher | `minutes` nachher |
|---|---|---|---|---|---|
| exam-03 | Volkssternwarte „Orion“ (Entwurfsweg bis zur Normalform) | 11 | t01 4, t02 5, t03 16, t04 21, t05 7, t06 18, t07 15, t08 4 | ca. 108 min | 81 |
| exam-04 | Wochenmarkt „Am Brunnenplatz“ (Anfragen: Algebra, SQL, NULL, DML) | 13 | t02 4, t07 5, t08 24, t09 7, t10 35, t11 15 | ca. 119 min | 82 |
| exam-05 | Campingplatz „Seeblick“ (Integrität, Sichten, Trigger, Anwendungszugriff) | 15 | t01 4, t03 5, t05 19, t09 10, t10 3, t11 5, t12 24, t13 20 | ca. 118 min | 83 |

- Zusammen decken exam-03 bis exam-05 alle 13 Themen ab. Jede Klausur hat 90 Punkte, alle Aufgaben `status: draft`.
- Einordnung nach Blindlauf: exam-03 7 stimmt / 4 mehrdeutig; exam-04 10 stimmt / 3 mehrdeutig; exam-05 6 stimmt / 8 mehrdeutig / 1 Löser falsch. Keine Musterlösung war falsch; alle Mehrdeutigkeiten wurden präzisiert oder als gleichwertige Alternative ins Raster aufgenommen. Tabellen: `reviews/2026-12-07-gegenpruefung.md`, Abschnitt „Teil B“.
- Nach den Kürzungen liegt die hochgerechnete Löserzeit bei etwa 84 (exam-03) bzw. 90–92 Minuten (exam-04, exam-05); ein zweiter Blindlauf fand nicht statt. Für exam-04/05 ist das knapp.
- Firebird-Teile (PSQL-Trigger, Rollen, `ALTER TABLE`) nur gegen Doku geprüft, nicht am System.
- Web-App: Build grün, vitest grün, E2E mit echtem Inhalt (`smoke.real.spec.ts` um exam-03 bis exam-05 erweitert) 46 bestanden / 2 übersprungen auf Desktop und Mobil.

## Teil C: Karteikarten

- Alle 540 Karten von t01–t13 (inkl. der #15-Entwürfe) gegen `summary.md`, `pitfalls.md` und offene Quellen gelesen; PostgreSQL-Aussagen mit PGlite nachgestellt, Firebird nur gegen Doku.
- Ergebnis: 520 stimmt, 19 ungenau, 1 Widerspruch (t02-c016), 0 falsch. Alle 20 korrigiert, je Thema ein Commit, IDs und Status unverändert. Geänderte `reviewed`-Karten stehen in „Geändert, erneut prüfen“.
- Befunde außerhalb der Karten wurden nicht geändert und stehen im Bericht unter „Offene Punkte außerhalb der Karten“ (u. a. t08 pitfalls Nr. 8, t11 pitfalls Nr. 9, NUMERIC-Speicherung in `db/DIALECT-NOTES.md`).

## Offene Punkte für Alexander

- t02 summary.md (Netzwerkmodell, ca. Zeile 107) und pitfalls.md (Punkt 3) sprechen vereinfacht von „mehreren übergeordneten Datensätzen“ ohne Verbindungssatz; Präzisierung wie in t02-p004 empfohlen (Teil A, nicht geändert, weil außerhalb der Aufgaben).
- Fünf-Schichten-Modell (t02): keine zweite offene Quelle gefunden, die Zusammenfassung hat dafür gar keine Quelle. Entscheiden, ob der Absatz bleibt (#13).
- Firebird-Fragen aus #14 am System prüfen (hier kein Docker).
- Stichprobe `reviews/stichproben-v1.1.md` gegenlesen und Bestätigtes auf `verified` setzen (#11).
- Glossar: offene Fälle im Anhang „Glossar-Vorschläge“ (#12).
- E2E `learn.spec.ts` „quiz › keyboard …“ ist schon vor diesem Lauf instabil: `.quiz-feedback` bekommt gelegentlich keinen Fokus (lokal 2 von 10 Wiederholungen auf dem Stand vor #10, 1 von 6 danach; CI fängt das mit 2 Wiederholungen ab). Nicht behoben, weil außerhalb der Issues.
- Probeklausuren 4 und 5: nach Kürzung hochgerechnet noch 90–92 Minuten Löserzeit; ggf. je eine Teilaufgabe streichen (Teil B).
- Teil C: Befunde außerhalb der Karten (Bericht, Abschnitt „Teil C“ → „Offene Punkte außerhalb der Karten“), u. a. fehlende Quellen für t01-c032/t02-c032 (Entwürfe), DISTINCT-Hinweis in t08 pitfalls Nr. 8, Speicherung von NUMERIC(p≤9) in `db/DIALECT-NOTES.md` (laut Doku SMALLINT/INTEGER).
- #6: englische Fassung vollständig, aber ungeprüft (Prüfstufe `en`); übersetzungsbedingte Wortwahl je Thema in den Commit-Nachrichten bzw. Agentenberichten nicht dokumentiert, Stichprobe empfohlen. Englische Routennamen (`study-plan`, `crib-sheet`, `exams`, `settings`) und das Ausblenden englischer PDFs/Anki-Decks bestätigen.
- „In der Klausur …“-Formulierungen in t08/t09 (DE und EN) lesen sich teils wie Aussagen über eine echte Klausur; siehe Bericht, Teil C, offene Punkte.
- Firebird-3-Aussagen in t09-q019/q020, t10-s013 und t12 wurden nur gegen Doku und `db/DIALECT-NOTES.md` geprüft, nicht am System (kein Docker).

## Teil D: Version 1.1

| Issue | Stand | Commits | Offener Rest |
|---|---|---|---|
| #16 Actions/Node 24 | erledigt | `ci: update all actions to their Node 24 releases` | – (ersetzt Dependabot-PRs #1–#5; #3 schlug v7.1.0 vor, übernommen ist v7.2.0) |
| #17 Playwright-Report | erledigt | `ci: upload Playwright traces, screenshots and report when E2E fails`, `test(web): type the reporter tuples as readonly in the config test` | – |
| #19 Export Tageszähler | erledigt | `feat(web): carry the daily count of new cards in the progress export` | – (neues optionales Feld `newToday` auf oberster Ebene der Exportdatei, Import nur vom selben lokalen Tag; kein Formatwechsel, `db1:progress:version` bleibt 1, daher keine Migration. Kein eigener UI-Hinweis, ob der Zähler übernommen wurde.) |
| #9 Cheatsheet-PDF | erledigt | `feat(pdf): render the cheatsheet PDF from content/de/cheatsheet.md` | – (Hinweis: `tools/render_diagrams.mjs` verarbeitet nur `tNN`-Ordner; Diagramme im Cheatsheet würden noch nicht gerendert, derzeit keine vorhanden) |
| #18 Playground-Schutz | erledigt | `feat(web): harden the playground check transaction guard, explain missing module workers` | – (erkennt beendete Prüf-Transaktion an der Transaktions-ID plus Savepoint; Hinweis für Browser ohne Modul-Worker; E2E mit gestubbtem Worker. Nicht abgedeckt: `PREPARE`-Statements überleben ein Rollback, außerhalb des Issues) |
| #13 Zweitquellen | teilweise | `content: add second open sources for view integration, RE terms, constraints and JDBC auto-commit` | Fünf-Schichten-Modell (t02): keine offene Quelle gefunden (gesucht: de/en-Wikipedia „Datenbank“, „Schichtenarchitektur“, „Theo Härder“, „Database engine“; oer-informatik.de; Wikibooks/Wikiversity; Websuche fand nur geschützte Folien/Bücher). Schwach belegt: Wertebereichskonflikt (nur Näherung über „Content Discrepancy“), statisch/dynamisch (Artikel „Transition constraint“ ohne diese Wörter) |
| #12 Glossar | teilweise | `content: add the English term for naming conflict, unmark crow's foot as English` | Vorschlagsliste im Anhang unten; 9 × `en: "–"` und 11 strittige `keep_english`-Fälle zur Entscheidung |
| #20 Web-Fixtures | teilweise | `test: align web test fixtures with the content schema` | Beide Web-Fixtures werden jetzt gegen `schema/` validiert (`content_empty` war nicht schemakonform). Nicht zusammengelegt mit `tests/fixtures/content_ok`: Python- und Web-Tests prüfen jeweils eigene Platzhaltertexte bzw. Sonderfälle. Offen: die zod-Schemas in `web/src/lib/content.ts` wiederholen Enums und Pflichtfelder aus `schema/*.json` und werden nicht dagegen geprüft (dritte Stelle bei Schemaänderungen) |
| #10 Navigation | erledigt | `feat(web): group the main navigation into Lernen, Üben, Nachschlagen and Mehr` | – (vier beschriftete Listen statt ARIA-Menü; Lernplan rückt an Position 2; mobiles Menü scrollt jetzt innerhalb der Bildschirmhöhe; E2E desktop/mobil mit axe hell/dunkel) |
| #15 Zusammenfassungen | erledigt | 13 × `content(tNN): tighten the summary …` | – (Richtwert 2500 nicht ganz erreicht: alle Themen 2565–2695 Wörter; weiter nur auf Kosten von Varianten-Passagen, Lernzielen oder Kernbeispielen. Wortzahlen und Verschiebungen siehe Abschnitt „#15: Wortzahlen“) |
| #14 Firebird-Verhaltensfragen | offen | – | Kein Docker/Firebird in der Umgebung: die vier Fragen (Sicht mit `EXISTS` + `WITH CHECK OPTION`, eindeutiger `COMPUTED BY`-Index, änderbare Sicht mit nur AFTER-Trigger, kaskadierendes `REVOKE`) sind nicht am System geprüft; `db/DIALECT-NOTES.md`, t12 und t13 unverändert |
| #11 Stichproben | teilweise | `content: add the spot-check list for version 1.1` | Checkliste `reviews/stichproben-v1.1.md` (39 Elemente, Seed 20261207); das Gegenlesen und Setzen von `verified` bleibt dem Maintainer |
| #7 Offline-Paket | teilweise | `feat: offline practice package with Docker Compose (Firebird 3, optional PostgreSQL)` | Paket, Bauwerkzeug, 20 Tests, Downloads-Seite und Release-Asset fertig; `docker compose config` gültig, PostgreSQL-Ladeskript lokal mit PostgreSQL 16 geprüft. **Nicht geprüft:** ein echter Docker-Lauf (kein Docker-Daemon) – ob `firebird-init` die Datenbanken im 3.0.14-Image wirklich anlegt, und die Firebird-Befehle im Paket-README (`isql`, `CREATE DATABASE`, `INPUT`) |
| #8 NoSQL-Ausblick | erledigt | `content: add bonus topic t14 "NoSQL outlook" with bonus flag in schema and web` | – (alles Entwurf: Zusammenfassung ca. 2400 Wörter, 17 Karten, 8 Quiz, 2 Papier-Aufgaben, 9 Stolperfallen, 1 Diagramm, 11 Glossarbegriffe, 12 Wikipedia-Quellen mit geprüfter Lizenz; Feld `bonus` in `topics.yml`; Lernplan führt t14 getrennt unter „Zum Weiterlesen“, Dashboard-Abdeckung zählt nur Pflichtthemen; Klausuren unverändert; axe AA auf Start, Themen, t14, Lernplan ohne Befund) |
| #6 Englische Fassung | erledigt (Entwurf) | `content(en): add placeholders …`, je Thema `content(en): translate tNN (…)`, `content(en): translate the cheat sheet, crib sheet list and study plan`, `content(en): translate the five mock exams`, `feat(web): English version under /en/ with language switch and per-language content` | – inhaltlich vollständig: 14 Themen (557 Karten, 242 Quiz, 114 Papier-, 61 SQL-Aufgaben), 5 Klausuren (67 Aufgaben), 3 Dokumente; kein `translation: pending` mehr. Alles `draft`, die Prüfstufe `en` fehlt noch (Maintainer). Web: `/en/` mit englischen Routen, Sprachumschalter, Hinweis bei fehlender Übersetzung, axe AA. Nicht umgesetzt: englische PDFs und Anki-Decks (Werkzeuge können `--lang en`, Deploy baut sie nicht); englische Routennamen sind ein Vorschlag |

### #15: Wortzahlen

Gezählt: Text nach dem Frontmatter, `split()` (Code-Blöcke zählen mit). Jede herausgenommene Aussage steht entweder knapper in der Zusammenfassung, in einer vorhandenen Karte/Aufgabe/Stolperfalle oder in einer neuen Entwurfskarte. Die Zuordnung je Aussage liegt im Sitzungs-Scratchpad (`D/t15/tNN.md`) und ist hier zusammengefasst; die Kurzbeschreibung je Thema steht in „Geändert, erneut prüfen“.

| Thema | vorher | nachher | neue Karten (draft) |
|---|---|---|---|
| t01 | 3913 | 2650 | t01-c032–c033 |
| t02 | 3362 | 2653 | t02-c031–c032 |
| t03 | 3984 | 2619 | t03-c037–c039 |
| t04 | 4605 | 2565 | t04-c053–c056 |
| t05 | 4029 | 2683 | t05-c028–c035 |
| t06 | 4567 | 2681 | t06-c047–c050 |
| t07 | 3887 | 2676 | t07-c037–c038 |
| t08 | 4662 | 2683 | t08-c034–c035 |
| t09 | 5102 | 2681 | t09-c051–c062 |
| t10 | 5173 | 2691 | t10-c049–c062 |
| t11 | 3814 | 2640 | t11-c031–c034 |
| t12 | 4411 | 2695 | t12-c023–c029 |
| t13 | 4539 | 2689 | t13-c028–c035 |

## Anhang: Glossar-Vorschläge zu `en: "–"` und strittigen `keep_english`-Fällen (#12)

Datei: `content/glossary.yml` (218 Einträge). Glossar-Einträge haben laut `schema/glossary.schema.json` **kein Statusfeld**; es wurde also kein Status geändert, und es gibt keine Einträge mit vorherigem Status `reviewed`. Abschnitt „geändert, erneut prüfen“ siehe unten (der Vollständigkeit halber mit den beiden geänderten Einträgen).

Prüfkriterium für eine Änderung: eine offene Quelle, die genau diesen Begriff im gleichen Sinn führt, ohne konkurrierende Benennung in einer anderen offenen Kursquelle. Wikipedia-Texte: CC BY-SA 4.0 (Fußzeile geprüft). Wikipedia-Abrufe am 2026-12-08.

Zählungen „im Kurs“ = Treffer in `content/de/` (grep, ohne Glossar).

### 1. Geändert in `content/glossary.yml`

| ID | Feld | vorher | nachher | Quelle | eindeutig? |
|---|---|---|---|---|---|
| g-namenskonflikt | `en` | `–` | `naming conflict` | en.wikipedia „Semantic heterogeneity“ (https://en.wikipedia.org/wiki/Semantic_heterogeneity), Abschnitt History: Batini/Lenzerini/Navathe (1986) verglichen Methoden der Schema-Integration und „the naming and structural conflicts each had to resolve“; Abschnitt Classification: Kategorie „Naming“ mit Unterkategorien Synonyms und Homonyms | ja: gleicher Kontext (Schema-/Sichtenintegration), gleiche Unterarten Synonym/Homonym wie `def_de` |
| g-kraehenfuss-notation | `keep_english` | `true` | `false` | de.wikipedia „Entity-Relationship-Modell“ (bereits als `wp-entity-relationship-modell` in `sources.yml`): „[[Martin-Notation]] (Krähenfuß-Notation)“; de.wikipedia „Martin-Notation“: „auch *Krähenfußnotation*; englisch *crow’s foot notation*“. Im Kurs: „Krähenfuß“ 7×, „crow's foot“ 2× (einmal in einer Quellen-ref, einmal als kursiver Klammerzusatz in t04) | ja: deutscher Fachtext verwendet den deutschen Ausdruck, der englische ist ausdrücklich als englisch markiert |

Die Quelle „Semantic heterogeneity“ ist mit #13 als `wpen-semantic-heterogeneity` in `sources.yml` und in der t03-Zusammenfassung eingetragen.

#### geändert, erneut prüfen

Kein geänderter Eintrag hatte vorher den Status `reviewed`, weil Glossar-Einträge kein Statusfeld haben. Der Maintainer sollte beide Änderungen trotzdem kurz gegenlesen:

- g-namenskonflikt (`en`): Die Wikipedia-Klassifikation ordnet „naming conflicts“ als Unterart der „structural conflicts“ ein, der Kurs führt Namens- und Strukturkonflikt nebeneinander. Am englischen Begriff ändert das nichts.
- g-kraehenfuss-notation (`keep_english`): Das Badge „Fachbegriff bleibt englisch“ entfällt auf der Glossarseite. Die englische Bezeichnung wird weiter angezeigt.

### 2. Weiterhin `en: "–"`: Vorschläge (nicht geändert)

| ID / Begriff | Vorschlag | Begründung | offene Quelle | eindeutig? |
|---|---|---|---|---|
| g-informationsanforderung / Informationsanforderung | `information requirements` (alternativ `data requirements`) | en.wikipedia „Database design“ (in `sources.yml` als `wpen-database-design`, die t03-Zusammenfassung verweist schon darauf): ER-Modelle beschreiben „information requirements and / or the types of information to be stored … during the conceptual structure design phase“, also genau der Kursbegriff. Watt/Eng „Database Design 2e“ (`watt-database-design-2e`, CC BY 4.0), Kap. 13 „Requirements Gathering“: „data and functional requirements“, „data requirements document“ | nein: zwei offene Kursquellen benennen es verschieden (information vs. data requirements); in Wikipedia steht es nur im Fließtext, nicht als definierter Begriff |
| g-verarbeitungsanforderung / Verarbeitungsanforderung | `processing requirements` (alternativ `functional requirements`) | Watt/Eng Kap. 13 stellt „functional requirements“ den „data requirements“ gegenüber. „Functional requirement“ ist in der Softwaretechnik aber weiter gefasst (gesamtes Systemverhalten, en.wikipedia „Functional requirement“). „Processing requirements“ ist eine wörtliche Übersetzung ohne gefundenen offenen Beleg | nein |
| g-funktionsanalyse / Funktionsanalyse | `functional analysis` (im DB-Entwurf), alternativ `function analysis` | Wörtliche Entsprechung. Der englische Wikipedia-Artikel „Functional analysis“ behandelt aber die mathematische Disziplin, „Database design“ und „Requirements analysis“ nennen den Begriff nicht | nein: kein offener Beleg im DB-Sinn, Homonym zur Mathematik |
| g-mengengeruest / Mengengerüst | `volume estimates` bzw. `data volumes and frequencies` (beschreibend) | Typisch deutscher Begriff aus der Anforderungsanalyse. Es gibt weder einen de.wikipedia-Artikel „Mengengerüst“ noch eine Erwähnung in Watt Kap. 13 („Requirements Gathering“: keine Mengen/Häufigkeiten) oder in en.wikipedia „Database design“ | nein: kein offener Beleg, `–` beibehalten oder beschreibend ohne Anspruch auf Fachbegriff |
| g-belegungsgrad / Belegungsgrad (Füllgrad) | `fill rate` / `attribute fill rate`, alternativ beschreibend „share of non-null values“ | en.wikipedia „Data profiling“ nennt nur „occurrence of null values“ als Profiling-Kennzahl, keinen Namen für den Anteil gefüllter Werte | nein: kein offener Beleg, `–` beibehalten |
| g-typkonflikt / Typkonflikt | `type conflict` (wörtlich); **nicht** `type mismatch` | In „Semantic heterogeneity“ heißt „Type Mismatch“ (Kategorie unter Conceptual): dasselbe Element wird unterschiedlich *klassifiziert* (z. B. als animal/human being/person). Das passt nicht zur Kursdefinition (Darstellung/Codierung, Einheiten). Die Kursbedeutung entspricht dort eher der Klasse „Domain“ (Kategorien „Scale or Units“, „Data representation“) | nein: falscher Freund, Begriffe der Quelle decken sich nicht mit der Kursabgrenzung |
| g-wertebereichskonflikt / Wertebereichskonflikt | `value domain conflict` (beschreibend); **nicht** `domain conflict` | In „Semantic heterogeneity“ meint „Domain conflicts“ abweichende Semantik/Einheiten/Genauigkeit, nach Kursfaustregel also eher Typkonflikt. „Schema matching“ (`wpen-schema-matching`) nennt Wertebereichskonflikte laut `sources.yml` gar nicht | nein: falscher Freund |
| g-bedingungskonflikt / Bedingungskonflikt | `constraint conflict`, alternativ `constraint mismatch` | „Semantic heterogeneity“, Tabelle in Classification: „Constraint Mismatch“, wenn Attribute für dieselbe Sache „different cardinalities or disjointedness assertions“ haben. Inhaltlich passt das gut zu `def_de` (Schlüssel, Kardinalitäten), die Quelle sagt aber „mismatch“ und stammt aus einer Klassifikation für Datenintegration, nicht aus der Sichtenintegration | nein: Inhalt belegt, Benennung (conflict vs. mismatch) offen; Maintainer-Entscheidung |
| g-strukturkonflikt / Strukturkonflikt | `structural conflict` | „Semantic heterogeneity“ nennt Batini et al. (1986) mit „naming and structural conflicts“ der Schema-Integration. Die Klassifikation im selben Artikel fasst „structural conflicts“ aber weiter (inkl. naming, type, constraint mismatch), der Kurs eng (dasselbe als Attribut vs. Entitätstyp). „Schema matching“: „Structural heterogeneity – differences in the types, structures of the elements“ | eher ja für den Begriff, nein für die Abgrenzung; empfohlen: `structural conflict` übernehmen, sobald der Maintainer die weitere Fassung in der Quelle für unschädlich hält |

### 3. Strittige `keep_english`-Fälle: Vorschläge (nicht geändert)

Bedeutung laut Kopfkommentar: `true`, wenn im deutschen Fachtext der englische Ausdruck selbst verwendet wird. Die Glossarseite zeigt dann das Badge „Fachbegriff bleibt englisch“.

| ID / Begriff | aktuell | Vorschlag | Begründung | offene Quelle | eindeutig? |
|---|---|---|---|---|---|
| g-index / Index | false | false lassen | „Index“ ist ein deutsches Wort und deutscher Fachbegriff. Die Wortgleichheit mit dem Englischen macht ihn nicht zu einem englischen Begriff | de.wikipedia „Datenbankindex“ (`sources.yml`): „Ein Datenbankindex, oder kurz Index (im Plural „Indexe“ oder „Indizes“)“ | ja (Bestätigung des Ist-Zustands) |
| g-alias / Alias | false | false lassen | Deutsches Lehnwort. In der deutschen SQL-Literatur stehen Komposita wie „Spaltenalias“ und „Tabellenalias“ | de.wikipedia „SQL“ (`sources.yml`), Syntaxübersicht: „[AS Spaltenalias]“, „[[AS] Tabellenalias]“ | ja (Bestätigung) |
| g-lost-update / verlorene Änderung (Lost Update) | true | eher **false** | Im Kurs steht immer „verlorene Änderung“ (6×) mit *lost update* nur kursiv als englischer Zusatz, das Badge widerspricht also dem Kursgebrauch. de.wikipedia führt das Lemma „Verlorenes Update (auch englisch *lost update*)“; „Lost Update“ ist dort nur Weiterleitung | de.wikipedia „Verlorenes Update“ (nicht in `sources.yml`) | nein: Die deutsche Quelle nutzt selbst den Mischbegriff „Verlorenes Update“, das deutsche Kurswort „verlorene Änderung“ ist dort nicht belegt. Vorschlag: false, ggf. `de` um „verlorenes Update“ ergänzen |
| g-group-by / Gruppierung (GROUP BY) | true | true lassen (Konsistenz mit HAVING, DISTINCT, UNION ALL …) | Das SQL-Schlüsselwort bleibt im deutschen Text englisch („GROUP BY“ 142× im Kurs, „Gruppierung“ 17×) | de.wikipedia „SQL“: Abschnitt „Gruppierung mit Aggregat-Funktionen (GROUP BY)“, nennt beides | ja für den Gebrauch beider Formen. Eine Grundsatzfrage bleibt: Sollen SQL-Schlüsselwörter überhaupt das Badge bekommen? Siehe Punkt „Konsistenz“ |
| g-use-case / Anwendungsfall (Use Case) | true | offen | Im Kurs nur „Use Case“ (5×, „Anwendungsfall“ 0×) → spricht für true. de.wikipedia führt das Lemma „Anwendungsfall“, „Use Case“ ist nur Weiterleitung → spricht für false | de.wikipedia „Anwendungsfall“ (nicht in `sources.yml`) | nein: Quelle und Kursgebrauch widersprechen sich; Maintainer entscheidet, ob Kursgebrauch oder Quellenlemma zählt |
| g-vertikale-abbildung / … (Class Table Inheritance) | false | offen, eher true | Der Kurs verwendet die englischen Namen häufig (18×) und in derselben Form „deutsch (englisch)“, die bei „Verbund (Join)“, „Sicht (View)“, „Lost Update“ zu true führt, also inkonsistent | de.wikipedia „Objektrelationale Abbildung“ (`sources.yml`): im Text deutsch „Tabelle pro Unterklasse“, die englischen Namen nur als Dateinamen der Abbildungen | nein: Quelle spricht gegen true, Kursgebrauch dafür |
| g-horizontale-abbildung / … (Concrete Table Inheritance) | false | wie oben | Kurs 14×; Quelle: „Tabelle pro konkrete Klasse“ | wie oben | nein |
| g-single-table / … (Single Table Inheritance) | false | wie oben | Kurs 16×; Quelle: „Tabelle pro Vererbungshierarchie“ | wie oben | nein |
| g-constraint / Constraint | true | true lassen | Im Kurs 261× „Constraint“. Für die deutsche Entsprechung gibt es einen eigenen Eintrag g-integritaetsbedingung (false) | de.wikipedia „Integritätsbedingung“ (`sources.yml`) | ja (Bestätigung) |
| g-savepoint / Savepoint | true | true lassen | Kein deutscher Fachbegriff belegt (de.wikipedia „Sicherungspunkt“ leitet auf Alpinismus um), Kurs 1× „Savepoint“ | PostgreSQL-17-Doku SAVEPOINT (`postgresql-17-docs-sql-commands`), Firebird 3.0 Language Reference (`firebird-30-language-reference`) | ja (Bestätigung) |
| g-prototyping, g-stakeholder, g-user-story | true | true lassen | Englischer Ausdruck ist deutsches Lemma | de.wikipedia „Prototyping (Softwareentwicklung)“, „Stakeholder“, „User Story“ | ja (Bestätigung) |

#### Konsistenz (für den Maintainer)

- Muster „deutsch (Englisch)“ im Feld `de`: true bei g-lost-update, g-use-case, g-join, g-natuerlicher-join, g-aeusserer-join, g-view, g-cursor, g-data-dictionary; false bei den drei Vererbungs-Abbildungen. Hier fehlt eine einheitliche Regel. Vorschlag: `keep_english: true` nur, wenn der Kurstext den englischen Ausdruck als Hauptwort verwendet und nicht nur als kursiven Zusatz.
- SQL-Schlüsselwörter (g-having, g-distinct, g-union-all, g-public, g-with-grant-option, g-with-check-option, g-returning, g-commit-rollback, g-insert-select, g-default, g-group-by) sind true. Verbindungen mit Schlüsselwort (g-check-constraint „CHECK-Bedingung“, g-eindeutigkeitsbedingung „UNIQUE-Bedingung“) sind false. Das ist vertretbar, weil das Hauptwort deutsch ist, sollte aber als Regel im Kopfkommentar von `glossary.yml` stehen.
