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
| A Gegenprüfung | läuft |
| B Probeklausuren | offen |
| D Version 1.1 | offen |
| C Karteikarten | offen |

## Geändert, erneut prüfen

Elemente mit Status `reviewed`, deren Inhalt in diesem Lauf geändert wurde:

| ID | Teil | Änderung |
|---|---|---|

## Offene Punkte für Alexander

