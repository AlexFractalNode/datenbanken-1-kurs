# Changelog

## [Unreleased]

## [1.1.0] – 2026-12-08

### Inhalt
- Checkliste `reviews/stichproben-v1.1.md` für das Stichproben-Review: je Thema drei Elemente (in der Gegenprüfung geänderte zuerst, Rest per festem Zufallsstartwert); Status `verified` wird erst nach dem Gegenlesen gesetzt (#11).
- Zusammenfassungen aller 13 Themen auf etwa 2600–2700 Wörter gestrafft; herausgelöste Detailaussagen stehen in 72 neuen Karteikarten (Entwurf), Varianten-Passagen sind vollständig erhalten (#15).
- Glossar: „Namenskonflikt“ hat jetzt die englische Entsprechung *naming conflict*, „Krähenfuß-Notation“ ist nicht mehr als „bleibt englisch“ markiert; die übrigen offenen Fälle (`en: "–"`, strittige `keep_english`) stehen als Vorschlag für die Maintainer an (#12).
- Zweitquellen in `sources.yml` und in den Quellenangaben von t03, t05, t12 und t13: Konfliktarten der Sichtenintegration, Requirements-Engineering-Begriffe (Lastenheft, Pflichtenheft, User Story, Stakeholder), Übergangsbedingungen und `CREATE ASSERTION`, Auto-Commit als JDBC-Voreinstellung; für das Fünf-Schichten-Modell (t02) fand sich keine offene Quelle (#13).
- Bonusthema t14 „NoSQL-Ausblick“ (Entwurf): Zusammenfassung zu Key-Value-, Dokument-, Wide-Column- und Graphdatenbanken, Schema-on-read, ACID/BASE und CAP-Theorem mit offenen Quellen (Wikipedia, Lizenz geprüft), 17 Karten, 8 Quizfragen, 2 Papier-Aufgaben, typische Fehler, Property-Graph-Diagramm und 11 Glossarbegriffe. Themen-IDs reichen jetzt bis t14; das neue optionale Feld `bonus: true` in `content/topics.yml` kennzeichnet Bonusthemen, die Web-App zeigt sie mit Badge „Bonus“, der Lernplan führt sie getrennt von den vier Phasen, und die Abdeckung im Dashboard zählt nur Pflichtthemen; die Probeklausuren bleiben unverändert (#8).
- Englische Fassung unter `content/en` (Entwurf, amerikanische Schreibweise): alle 14 Themen mit 557 Karten, 242 Quizfragen, 114 Papier- und 61 SQL-Aufgaben, die fünf Probeklausuren (67 Aufgaben) sowie Cheatsheet, Spickzettel-Inhaltsliste und Lernplan. SQL, Bezeichner und Beispieldaten bleiben deutsch; die Paritätsregel in `validate.py` greift jetzt, unvollständige englische Themen und Klausuren tragen `translation: pending` (#6).

### Web-App
- Fortschritts-Export enthält die Tageszählung neuer Karten; ein Import übernimmt sie nur vom selben lokalen Tag, ältere Exportdateien bleiben importierbar (#19).
- Playground: Der Auto-Check erkennt an der Transaktions-ID, ob eine Anweisung die Prüf-Transaktion beendet hat (auch bei `COMMIT; BEGIN; …` mit anschließendem Fehler oder nachgebauter Markierung), und baut die Prüfdatenbank dann neu auf; Browser ohne Modul-Web-Worker bekommen einen verständlichen Hinweis (#18).
- Die 13 Navigationseinträge sind in die Gruppen Lernen, Üben, Nachschlagen und Mehr geordnet (benannte Listen, mit der Tastatur in Gruppenreihenfolge erreichbar); auf dem Handy stehen die Gruppen nebeneinander, und das geöffnete Menü scrollt in sich, sodass jeder Eintrag auch im Querformat erreichbar bleibt (#10).
- Englische Oberfläche unter `/en/` mit englischen Routen (z. B. `en/topics/`, `en/study-plan/`), einem typisierten Wörterbuch je Sprache, Sprachumschalter auf jeder Seite, `hreflang`-Verweisen und einem Hinweis mit Link zur deutschen Seite, wo eine Übersetzung noch fehlt; Glossar auf Englisch (`en`/`def_en`), Lernfortschritt für beide Sprachen gemeinsam; die deutschen Adressen bleiben unverändert (#6).

### Technik und CI
- GitHub Actions auf Node-24-Versionen aktualisiert und weiter per SHA gepinnt (#16).
- CI lädt bei fehlgeschlagenen Playwright-Tests Traces, Screenshots und den HTML-Report als Artefakt hoch (7 Tage) (#17).
- Web-Test-Fixtures angeglichen: `content_empty` übernimmt die schemakonforme Themenliste von `content_ok` (bisher leere `subtopics`), und ein Test prüft beide Fixtures mit `tools/validate.py` gegen `schema/`, damit Schemaänderungen nicht unbemerkt an ihnen vorbeigehen (#20).
- Das Cheatsheet-PDF zeigt jetzt den Inhalt von `content/de/cheatsheet.md` wie die Seite /cheatsheet/ (Tabellen, SQL-Blöcke, Hervorhebungen) statt Themenliste und Glossar (#9).
- Offline-Übungspaket `db1-uebungspaket.zip` (`tools/build_package.py`, Vorlage `package/`): Docker-Compose-Datei mit Firebird 3 (dasselbe Image wie die SQL-Tests) und optional PostgreSQL 17, beide Beispieldatenbanken samt Ladeskripten, Aufgaben, Lösungen und Probeklausuren als Markdown und eine Anleitung mit und ohne Docker. Das Paket ist deterministisch, jede Datei wird mit den Leakguard-Regeln geprüft; es liegt auf der Downloads-Seite und an jedem Release, `tools/check.py` baut es im Schritt `package` (#7).
- `tools/render_diagrams.mjs` legt Diagramme anderer Sprachen unter `<out>/<lang>/<tNN>/` ab, damit englische Diagramme die deutschen nicht überschreiben; `anki_export.py` und `pdf.py` suchen sprachabhängig, die deutsche Ausgabe bleibt gleich (#6).

## [1.0.0] – 2026-11-08

### Inhalt
- 13 Themen mit Zusammenfassung, typischen Fehlern, Karteikarten, Quiz, Papier-Aufgaben (Lösung und Bewertungsraster) und SQL-Aufgaben, alle mit Status `reviewed`.
- Zwei Probeklausuren (je 90 Minuten) mit Musterlösung und Bewertungsraster.
- Glossar, Cheatsheet, Spickzettel-Checkliste und Lernplan.
- Beispieldatenbanken `musikschule` und `firma` für Firebird 3 und PostgreSQL, Dialekt-Notizen mit am System geprüften Unterschieden.
- Quellenverzeichnis `sources.yml` mit Lizenzangaben.

### Web-App
- Themenseiten, Karteikarten (FSRS), Quiz, Aufgaben mit Selbstbewertung, Klausursimulation mit Timer.
- SQL-Playground im Browser (PGlite) mit Auto-Check, Ohne-Rechner-Modus und Schema-Diagramm.
- Dashboard mit Fortschritt, fälligen Karten und Tageslimit für neue Karten.
- Glossar-, Cheatsheet-, Spickzettel-, Lernplan- und Downloads-Seite.
- Fortschritt lokal im Browser, mit Export, Import und Reset.

### Werkzeuge und CI
- Schema-Validierung, SQL-Runner für Firebird 3 und PostgreSQL, Ergebnisvergleich, Link-Check.
- PDF-Export (Typst) und Anki-Export.
- CI mit Tests, SQL-Tests, Web-Build, Playwright-Smoke und Deploy auf GitHub Pages; Actions per SHA gepinnt.
