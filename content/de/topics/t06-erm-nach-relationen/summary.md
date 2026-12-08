---
id: t06
lang: de
title: ERM → Relationen
order: 6
status: reviewed
reviews: [fach, aufgaben, leak]
sources:
  - id: oer-informatik-relationenmodell
    ref: "Abschnitte „Vom konzeptuellen ins logische Modell“, „Transformationsschritte“ (Primärschlüssel wählen; Kardinalitäten in Fremdschlüsselbeziehungen transformieren: 1:N, M:N, 1:1), „Transformation von schwachen Entitätstypen mit identifizierender Assoziation“, „Optionalitäten transformieren“, „Mehrere Beziehungen zwischen denselben Relationen“, „Beziehungen mit drei Beteiligten“ (Primärschlüssel je nach Anforderung, wiederholte Kombination mit Datum im Schlüssel), „Referentielle Integrität“ (ON DELETE/ON UPDATE CASCADE), „Was das Relationenmodell nicht ausdrücken kann“; im Abschnitt 1:1 Zusammenlegen als erste und einfachste Möglichkeit; im Abschnitt M:N Auflösung in zwei 1:N-Beziehungen"
  - id: wp-entity-relationship-modell
    ref: "Abschnitte „Überführung in ein relationales Modell“ (starke/schwache Entitätstypen, 1:1 mit Fremdschlüssel auf einer der beiden Seiten, 1:N, N:M, mehrwertige Attribute, n-äre Beziehungen mit n−1 Fremdschlüsseln im Schlüssel) und „Spezialisierung und Generalisierung mittels is-a-Beziehung“ (Subtypen als eigene oder gemeinsame Tabellen)"
  - id: inf-schule-datenbanksysteme
    ref: "Entwurf von Datenbanken – Unterseite „Relationales Datenmodell“ (https://inf-schule.de/datenbanksysteme/ermodelle/datenmodell)"
  - id: wikibooks-en-relational-database-design
    ref: "Kapitel „Relationships“, Abschnitt „Entity-Relationship diagrams“ (1:n über Fremdschlüssel auf der n-Seite, m:n als eigene Tabelle)"
  - id: wpen-entity-relationship-model
    ref: "Sections „Introduction“ (relationship implemented as foreign key), „Components – Role naming“"
  - id: wp-schluessel-datenbank
    ref: "Abschnitte „Primärschlüssel und Alternativschlüssel“ (zusammengesetzter Primärschlüssel), „Fremdschlüssel“, „Fremdschlüssel und Beziehungstypen“ (Verknüpfungsrelation bei m:n)"
  - id: wp-referentielle-integritaet
    ref: "Abschnitte zu Löschweitergabe/Änderungsweitergabe, Master- und Detailtabelle sowie zu rekursiven Beziehungen (Master- und Detailtabelle identisch)"
  - id: wikibooks-einfuehrung-in-sql
    ref: "Kapitel „Fremdschlüssel-Beziehungen“ (Einfüge- und Löschreihenfolge, Ringbeziehungen): https://de.wikibooks.org/wiki/Einführung_in_SQL:_Fremdschlüssel-Beziehungen"
  - id: firebird-30-language-reference
    ref: "Kap. 2.3 Identifiers (max. 31 Bytes); Kap. 5.4.1 CREATE TABLE (Spalten- und Tabellen-Constraints, FOREIGN KEY mit ON DELETE/ON UPDATE: NO ACTION, CASCADE, SET DEFAULT, SET NULL; UNIQUE und NULL); Kap. 5.4.2 ALTER TABLE (ADD/DROP CONSTRAINT); Kap. 3 BOOLEAN"
  - id: postgresql-17-docs-sql
    ref: "5.5 Constraints (CHECK, NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY): https://www.postgresql.org/docs/17/ddl-constraints.html"
  - id: postgresql-17-docs-sql-commands
    ref: "CREATE TABLE (DEFERRABLE, RESTRICT), DROP TABLE (CASCADE/RESTRICT, Abschnitt Compatibility: SQL-Standard): https://www.postgresql.org/docs/17/sql-createtable.html ; https://www.postgresql.org/docs/17/sql-droptable.html"
  - id: wp-relationale-datenbank
    ref: "Abschnitte „Beziehungen zwischen Tabellen“, „Datenbankschema und Modellierung“, „Gegenüberstellung von Grundbegriffen“"
  - id: wp-objektrelationale-abbildung
    ref: "Abschnitt „Abbildung von Vererbungshierarchien“ (Tabelle pro Vererbungshierarchie/Single Table mit Diskriminator, Tabelle pro Unterklasse/Joined bzw. Class Table, Tabelle pro konkrete Klasse/Concrete Table; je Nachteile wie fehlendes NOT NULL bzw. keine gemeinsame Abfrage über Klassen)"
  - id: wpen-single-table-inheritance
    ref: "Artikel insgesamt: eine Tabelle für die ganze Hierarchie, Typ-Spalte als Diskriminator, NULL in nicht zutreffenden Spalten; Bezeichnungen Table-Per-Class-Hierarchy und Table-Per-Hierarchy (TPH)"
---

# ERM → Relationen

## Lernziele

Nach diesem Thema kannst du …

- ein ER-Modell (Chen oder (min,max)) in ein **Relationenschema** in Kurzschreibweise überführen,
- je Beziehungsart (1:1, 1:n, m:n, ternär, rekursiv, identifizierend) Fremd- und Primärschlüssel sowie eine eigene Relation begründen,
- aus Unter- und Obergrenzen `NOT NULL`, `UNIQUE` oder `CHECK` ableiten und Nicht-Erzwingbares erkennen,
- die drei Abbildungsvarianten der Generalisierung benennen (vertikale, horizontale, „virtuelle“ Fragmentierung bzw. Class, Concrete, Single Table Inheritance), skizzieren, vergleichen und passend zu total/partiell und disjunkt/überlappend wählen,
- `CREATE TABLE`-Anweisungen in Firebird-3-Syntax in gültiger Reihenfolge schreiben, auch bei zyklischen Fremdschlüsseln.

## Vom ER-Modell zum Relationenschema

Beim *logischen Entwurf* wird das konzeptuelle ER-Modell (Bausteine: t04) nach festen, weitgehend mechanischen Regeln in ein **Relationenschema** (*relational schema*) übersetzt: Tabellen mit Spalten, Primär- und Fremdschlüsseln.

Neu ist der **Fremdschlüssel** (*Foreign Key*): Spalte(n), deren Werte auf den Primärschlüssel (*Primary Key*) oder einen `UNIQUE`-Schlüssel einer anderen oder derselben Tabelle verweisen. Referenziert wird die **Eltern-/Mastertabelle** (*parent*), es verweist die **Kind-/Detailtabelle** (*child*). Das ER-Modell kennt keine Fremdschlüssel: **Jede Beziehung wird ein Fremdschlüssel oder eine eigene Tabelle.**

Die **Ziele** der Abbildung konkurrieren (t06-c039), etwa weniger Tabellen gegen weniger NULL. Deshalb gibt es bei 1:1, attributtragenden Beziehungen und Generalisierung mehrere vertretbare Lösungen, die man begründet.

**Kurzschreibweise in diesem Kurs:** `tabelle(PK, Attribut, FK → Zieltabelle)`. Primärschlüsselspalten sind unterstrichen, Fremdschlüssel tragen einen Pfeil auf die Zieltabelle, z. B. kurs(<u>kurs_nr</u>, titel, ausbilder_nr → ausbilder).
*Notationsvarianten:* Andere Quellen schreiben Zusätze wie `(PK)`, `(FK)` oder `(PK, FK)` hinter die Spalte. Wieder andere markieren Fremdschlüssel grafisch, etwa gestrichelt unterstrichen, kursiv oder mit einem vorangestellten Zeichen wie `#` oder `↑`. Inhaltlich ist das gleich. Gib in Prüfungen und Abgaben an, welche Schreibweise du benutzt.

Beispiel ist eine **Segelschule**: Ausbilder:innen leiten Kurse, Teilnehmer:innen buchen sie und werden je Kurs einem Boot zugeteilt, Boote haben Liegeplätze und werden gewartet.

![Ausgangs-ERM Segelschule in Chen- und (min,max)-Notation: leitet (1:n), ist Mentor:in von (rekursiv), bucht (m:n), wird eingeteilt (ternär), liegt an (1:1)](diagrams/segelschule-grundmodell.dot)

## Entitätstypen und Attribute abbilden

**Regel:** Entitätstyp → Tabelle, einfaches Attribut → Spalte, Schlüssel → Primärschlüssel, weitere Schlüsselkandidaten → `UNIQUE`. Nun legt man auch Datentypen und `NOT NULL` fest.

- **Zusammengesetzte** (*strukturierte*, *komplexe*) Attribute werden aufgelöst: teilnehmer(<u>teilnehmer_nr</u>, vorname, nachname, strasse, plz, ort, geburtsdatum).
- **Mehrwertige** (*mengenwertige*, *Mehrfach-*) Attribute passen nicht in eine atomare Zelle (keine Komma-Liste, t07): **eigene Tabelle**, PK = Besitzer-FK + Wert, z. B. teilnehmer_telefon(<u>teilnehmer_nr → teilnehmer, telefon</u>).
- **Abgeleitete** Attribute (Alter aus Geburtsdatum) werden normalerweise berechnet, nicht gespeichert.

## 1:n-Beziehungen

**Regel:** Der PK der **1-Seite** wird FK in der Tabelle der **n-Seite**, Beziehungsattribute kommen mit (Ausnahmen: „eigene Relation“ unten). „Ausbilder:in *leitet* Kurs“: kurs(<u>kurs_nr</u>, titel, beginn, ende, ausbilder_nr → ausbilder). Umgekehrt hätte `ausbilder` nur **eine** Zelle für viele Kurse.

| (min,max) beim Typ mit dem FK | Fremdschlüsselspalte |
|---|---|
| (1,1): jeder Kurs hat genau eine Leitung | `NOT NULL` |
| (0,1): Leitung darf fehlen | NULL erlaubt |

In Chen kommt der FK auf die Seite mit **n**, in (min,max) auf die mit **max = 1**: dieselbe Seite, vertauscht notiert (t04). **Nicht** erzwingbar mit FK, `NOT NULL` oder `UNIQUE` sind die Untergrenze der 1-Seite („jede Ausbilder:in leitet mindestens einen Kurs“, (1,n)) und feste Obergrenzen („höchstens 8 Teilnehmende“): dafür Trigger (t12) oder Anwendung.

## 1:1-Beziehungen

Bei 1:1 gibt es mehrere korrekte Abbildungen. Die Quellen schreiben keine einzige Lösung vor, sondern nennen dieselben Optionen in unterschiedlicher Reihenfolge:

1. **Zusammenlegen** zu einer Tabelle, in mehreren Darstellungen die erste und einfachste Lösung. Der Schlüssel der eingegliederten Seite bleibt `UNIQUE`. Ideal bei (1,1) zu (1,1) und gemeinsamem Zugriff, bei einer optionalen Seite oft NULL-Spalten.
2. **FK auf einer Seite plus `UNIQUE`** (sonst 1:n). Die Seite ist **frei wählbar**. Der Kurs empfiehlt die **Pflichtseite** (1,1): Dann ist die Spalte `NOT NULL` und die Untergrenze erzwungen. Auf der optionalen Seite ist es auch korrekt, aber NULL-fähig, und die (1,1) der Gegenseite bleibt unerzwungen.
3. **Gemeinsamer PK:** Der PK der abhängigen Tabelle ist zugleich FK (wie vertikale Generalisierung).
4. **Eigene Beziehungstabelle** mit zwei `UNIQUE`-Spalten, wenn **beide Seiten optional** sind oder Attribute mit Zeitbezug vorliegen.

*Variante:* Welche Option als „Standard“ gilt, hängt von der Quelle ab. Manche beginnen mit dem Zusammenlegen, andere mit dem Fremdschlüssel plus `UNIQUE`, und viele lassen die FK-Richtung offen. Bewertet wird die Begründung: NULL-Werte, erzwingbare Untergrenzen, gemeinsamer Zugriff.

„Boot *liegt an* Liegeplatz“ mit Liegeplatz (1,1) und Boot (0,1), denn Jollen haben keinen Platz: liegeplatz(<u>platz_nr</u>, steg, laenge_m, boot_nr → boot) mit `boot_nr NOT NULL UNIQUE`.

## m:n-Beziehungen

**Regel:** m:n wird eine **Zwischentabelle** (*junction table*, Verknüpfungs-/Beziehungstabelle). Die PKs beider Seiten sind FKs und bilden **zusammen** den **zusammengesetzten Primärschlüssel** (*composite primary key*), Beziehungsattribute kommen dazu:

buchung(<u>teilnehmer_nr → teilnehmer, kurs_nr → kurs</u>, buchungsdatum, bezahlt)

So wird m:n **in zwei 1:n aufgelöst** (teilnehmer 1:n buchung, kurs 1:n buchung). Der PK verhindert Doppelbuchungen. Darf ein Paar **mehrfach** vorkommen, kommt z. B. ein Datum in den PK, oder ein künstlicher Schlüssel plus `UNIQUE` (t06-c016).

## Beziehung als eigene Relation (auch bei 1:n und 1:1)

Jede binäre Beziehung geht auch als **eigene Relation**; ihr PK zeigt die Kardinalität: bei **1:n** PK = FK der n-Seite, z. B. leitung(<u>kurs_nr → kurs</u>, ausbilder_nr → ausbilder, honorar), bei **1:1** PK = FK der einen Seite, der andere FK `UNIQUE`. Das lohnt sich bei (1) **optionaler** Teilnahme mit sonst vielen NULLs, (2) **eigenen Attributen**, die nicht zur n-Seite gehören, (3) **Zeitbezug**: Mit Historie wird 1:n über die Zeit m:n, der Beginn gehört in den PK: leitung(<u>kurs_nr → kurs, von</u>, bis, ausbilder_nr → ausbilder) (1:1 mit Zeitbezug: t06-c049). Preis: eine Tabelle und ein Join mehr.

Umgekehrt **fasst** man Tabellen mit **gleichem PK** **zusammen**, wenn der Schlüssel dasselbe bedeutet, kaum NULLs entstehen und gemeinsam abgefragt wird (t06-c040). So geht leitung ohne Zeitbezug und mit Pflicht in `kurs` auf: die Regel „FK auf die n-Seite“.

## Ternäre Beziehungen

**Regel:** Tabelle mit **einem FK je beteiligtem Entitätstyp** plus Beziehungsattributen. Für den **PK** beantwortet die Chen-Kardinalität: „Wie viele X gehören zu einer festen Kombination der beiden anderen?“

- Überall n/m: **alle drei** FKs bilden den PK.
- Eine **1** bei einem Teilnehmer: Die anderen bestimmen ihn, sein FK ist **nicht** im PK, nur `NOT NULL`. FKs mit n/m sind immer im PK.
- Mehrere Einsen: mehrere Schlüsselkandidaten, einer PK, der andere `UNIQUE`.
- **Wiederholbare Kombination:** Zeitattribut in den PK, z. B. bei Wiederholungsprüfungen pruefung(<u>ausbilder_nr → ausbilder, teilnehmer_nr → teilnehmer, art_nr → pruefungsart, datum</u>, ergebnis) (t06-c043).

Viele Beispiele zeigen nur „überall n/m“; alles Weitere folgt aus der Frage, welche Spalten zusammen eindeutig sein müssen. „Teilnehmer:in *wird* in einem Kurs einem Boot *zugeteilt*“ (1 bei Boot): einteilung(<u>kurs_nr → kurs, teilnehmer_nr → teilnehmer</u>, boot_nr → boot); Variante mit zusammengesetztem FK auf `buchung`: t06-c047.

## Rekursive Beziehungen

Der FK verweist auf **dieselbe Tabelle** und trägt, weil der PK-Name vergeben ist, den **Rollennamen**.

- **Rekursiv 1:n** (Mentor:in 1, Schützling n):
  - *FK in derselben Tabelle* (Standard), gefüllt bei der n-Rolle: ausbilder(<u>ausbilder_nr</u>, vorname, nachname, lizenz, mentor_nr → ausbilder). `mentor_nr` muss NULL erlauben, sonst bräuchte schon die erste Ausbilder:in eine Mentor:in.
  - *Beziehungsrelation* mit PK auf der n-Rolle: mentoring(<u>schuetzling_nr → ausbilder</u>, mentor_nr → ausbilder, seit), `mentor_nr NOT NULL`. Keine NULLs, Platz für Attribute und Historie, ein Join mehr.
- **Rekursiv 1:1** (feste Vertretung): FK NULL-fähig und `UNIQUE` in derselben Tabelle (ausbilder(…, vertretung_nr → ausbilder)) oder vertretung(<u>ausbilder_nr → ausbilder</u>, vertreter_nr → ausbilder) mit `vertreter_nr NOT NULL UNIQUE` (keine NULLs, ein Join mehr). **Symmetrische** Beziehungen (Tandempartner:in): beide Richtungen speichern oder nur eine (Folgen: t06-c042, t06-c048).
- **Rekursiv m:n** (Kurs *setzt* Kurse *voraus*): Zwischentabelle mit zwei FKs auf dieselbe Tabelle, nach Rollen benannt: kurs_voraussetzung(<u>kurs_nr → kurs, voraussetzung_nr → kurs</u>), sinnvoll mit `CHECK (kurs_nr <> voraussetzung_nr)`.

## Schwache Entitätstypen

![Spezialisierung Boot (disjunkt, total) und schwacher Entitätstyp Wartung](diagrams/segelschule-boot-wartung.dot)

**Regel:** **PK = Besitzer-FK + partieller Schlüssel**, die identifizierende Beziehung braucht keine eigene Tabelle: wartung(<u>boot_nr → boot, lfd_nr</u>, datum, beschreibung, kosten). Wer darauf verweist, braucht einen **zusammengesetzten FK** `(boot_nr, lfd_nr) → wartung`.

Da eine Wartung ohne Boot sinnlos ist, bekommt der Besitzer-FK **Pflichtwert** (`NOT NULL`, ohnehin PK-Teil), **Löschweitergabe** (`ON DELETE CASCADE`) und **Änderungsweitergabe** (`ON UPDATE CASCADE`): Das DBMS löscht bzw. ändert die Wartungszeilen mit. Das passt auch für Subtyp-Tabellen (vertikal) und `teilnehmer_telefon`. Bei Geschäftsdaten ist diese **referenzielle Aktion** (*referential action*) gefährlich: `CASCADE` von `teilnehmer` auf `buchung` vernichtet still die Buchungshistorie. Firebird 3 kennt `NO ACTION` (Voreinstellung: ablehnen, solange Verweise bestehen), `CASCADE`, `SET NULL`, `SET DEFAULT`.

## Generalisierung: drei Abbildungsvarianten

Das relationale Modell kennt keine Vererbung, eine is-a-Hierarchie wird auf drei Arten nachgebildet. Beispiel: Boot (boot_nr, bootsname, baujahr) mit Jolle (schwertart) und Kielboot (tiefgang_m, kojen), **disjunkt und total**.

**Namen.** Die **Fragmentierungsbegriffe** beschreiben, wie die gedachte Gesamttabelle aller Boote zerschnitten wird, die **Musternamen** stammen aus der objektrelationalen Abbildung (*object-relational mapping*, ORM: Werkzeuge, die Klassen auf Tabellen abbilden). Quellen nummerieren unterschiedlich, manche nach der Tabellenanzahl, dann ist ihre „Variante 1“ die Gesamttabelle. Deshalb Varianten immer **benennen**, nicht nur nummerieren.

| In diesem Kurs | Fragmentierung | ORM-Muster |
|---|---|---|
| 1: Super- und Subtyp-Tabellen | **vertikal** (Attribute spaltenweise verteilt) | **Class Table Inheritance** |
| 2: nur Subtyp-Tabellen | **horizontal** (Entitäten zeilenweise verteilt) | **Concrete Table Inheritance** |
| 3: Gesamttabelle | **„virtuell“** (nichts zerschnitten, Subtypen nur per Typ-Attribut) | **Single Table Inheritance** |

Weitere Namen (TPT, TPC, TPH u. a.): t06-c050.

*Variante bei den Begriffen:* Die meisten Quellen ordnen „vertikal“ der Variante 1 und „horizontal“ der Variante 2 zu. Einzelne ORM-Dokumentationen vertauschen die beiden Wörter. Außerdem meint „Table per Class“ je nach Werkzeug Variante 1 oder Variante 2. In JPA/Hibernate etwa steht `TABLE_PER_CLASS` für Variante 2. Im Zweifel die Variante zusätzlich kurz beschreiben. Manche Kurzüberblicke fassen die drei Fragmentierungen in knappe Formeln, die nicht zu den ausführlichen Definitionen passen. Maßgeblich ist immer die ausführliche Beschreibung: welche Tabellen entstehen und welche Attribute sie enthalten, so wie in der Tabelle oben.

**1 – vertikal:** boot(<u>boot_nr</u>, bootsname, baujahr), jolle(<u>boot_nr → boot</u>, schwertart), kielboot(<u>boot_nr → boot</u>, tiefgang_m, kojen). Der Subtyp-**PK ist zugleich FK** (mit `CASCADE`, siehe oben). Andere Tabellen verweisen auf `boot` **oder** gezielt auf einen Subtyp (etwa `liegeplatz.boot_nr` auf `kielboot`).

**2 – horizontal:** jolle(<u>boot_nr</u>, bootsname, baujahr, schwertart), kielboot(<u>boot_nr</u>, bootsname, baujahr, tiefgang_m, kojen). Ein FK „auf alle Boote“ (etwa aus `einteilung`) ist unmöglich, weil ein FK **eine** Zieltabelle hat. Abfragen über alle Boote brauchen eine Vereinigung (t08/t10). *Erweiterung:* Eine Supertyp-Tabelle nur für Boote **ohne** Subtyp (jede Entität steht vollständig in genau einer Tabelle) erlaubt partiell, die übrigen Nachteile bleiben.

**3 – Gesamttabelle:** boot(<u>boot_nr</u>, bootsname, baujahr, bootsart, schwertart, tiefgang_m, kojen). Ein **Typ-Attribut** (*discriminator*) nennt den Subtyp, fremde Spalten bleiben NULL. FKs auf alle Boote sind möglich. Subtyp-Pflichtfelder gehen nur per `CHECK`, und subtypspezifische Beziehungen lassen sich per FK nicht auf den Subtyp einschränken.

| k Subtypen | 1: vertikal | 2: horizontal | 3: Gesamttabelle |
|---|---|---|---|
| Tabellen | k + 1 | k | 1 |
| Zugriffe für eine Entität | 2 (Join) | 1 bei bekanntem Subtyp, sonst bis zu k | 1 |
| Zugriffe für alle (Supertyp) | 1 | k (Vereinigung) | 1 |
| Zusammengehörigkeit kennt | DBMS (PK = FK) | nur die Anwendung | DBMS (Typ-Attribut, `CHECK`) |
| Speicher | keine Subtyp-NULLs, Schlüssel je Subtyp doppelt | am kompaktesten, bei Überlappung redundant | viele NULLs |
| Supertyp-Attribut ändern | 1 Tabelle | **jede** Subtyp-Tabelle | 1 Tabelle |
| partiell | ja | **nein** (außer mit Rest-Tabelle) | ja (Typ „keiner“ bzw. alle Kennzeichen FALSE) |
| total | nicht deklarativ erzwingbar | von selbst | `NOT NULL`/`CHECK` auf dem Typ |
| disjunkt | nicht deklarativ erzwingbar | Nummern-Eindeutigkeit über Tabellen ungesichert | einzelnes Typ-Attribut |
| überlappend | ja | nur mit Redundanz | ein Kennzeichen je Subtyp (`ist_jolle BOOLEAN`) |

Faustregel: Vertikal ist der flexible Standard. Die Gesamttabelle lohnt bei wenigen Subtyp-Attributen und vielen Abfragen über alle Entitäten, horizontal nur bei **total und disjunkt**, Abfragen fast immer je Subtyp und selten geändertem Supertyp.

## CREATE TABLE in Firebird 3

Grundgerüst laut Firebird-Referenz (verkürzt):

```sql
CREATE TABLE tabelle (
  spalte datentyp [DEFAULT wert] [NOT NULL] [<spalten-constraint>],
  ...
  [CONSTRAINT name] PRIMARY KEY (spalten),
  [CONSTRAINT name] UNIQUE (spalten),
  [CONSTRAINT name] FOREIGN KEY (spalten) REFERENCES ziel [(spalten)]
      [ON DELETE {NO ACTION | CASCADE | SET DEFAULT | SET NULL}]
      [ON UPDATE {NO ACTION | CASCADE | SET DEFAULT | SET NULL}],
  [CONSTRAINT name] CHECK (bedingung)
);
```

Constraints **benennt** man, um sie per `ALTER TABLE … DROP CONSTRAINT` zu entfernen, im Kurs mit Präfixen (`pk_…`, `fk_…`, `uq_…`, `ck_…`). *Variante:* Verbreitet sind auch Großschreibung (`PK_KURS`), Suffixe (`kurs_pk`, `buchung_kurs_fk`) oder andere Kürzel. Wichtig ist nur, dass die Namen eindeutig und sprechend sind. In Firebird 3: Bezeichner höchstens 31 Bytes, `DEFAULT` vor `NOT NULL`, PK-Spalten hier ausdrücklich `NOT NULL`, FK-Ziel ein PK oder `UNIQUE`-Schlüssel mit passenden Typen. Künstliche Schlüssel vergibt eine **Identity-Spalte** (`GENERATED BY DEFAULT AS IDENTITY`, t09); die Beispiele nummerieren von Hand.

Ausschnitt (`ausbilder`, `teilnehmer`, `boot` existieren). Analog: `liegeplatz` mit `UNIQUE (boot_nr)`, `buchung` mit `PRIMARY KEY (teilnehmer_nr, kurs_nr)` und `bezahlt BOOLEAN DEFAULT FALSE NOT NULL`, `einteilung` wie `buchung`, `jolle` wie `wartung`.

```sql
CREATE TABLE kurs (
  kurs_nr      INTEGER     NOT NULL,
  titel        VARCHAR(60) NOT NULL,
  beginn       DATE        NOT NULL,
  ende         DATE        NOT NULL,
  ausbilder_nr INTEGER     NOT NULL,          -- (1,1): Pflicht
  CONSTRAINT pk_kurs PRIMARY KEY (kurs_nr),
  CONSTRAINT fk_kurs_ausbilder FOREIGN KEY (ausbilder_nr)
    REFERENCES ausbilder (ausbilder_nr),
  CONSTRAINT ck_kurs_zeitraum CHECK (ende >= beginn)
);

CREATE TABLE wartung (
  boot_nr      INTEGER  NOT NULL,
  lfd_nr       SMALLINT NOT NULL,
  datum        DATE     NOT NULL,
  beschreibung VARCHAR(200),
  kosten       NUMERIC(8,2),
  CONSTRAINT pk_wartung PRIMARY KEY (boot_nr, lfd_nr),
  CONSTRAINT fk_wartung_boot FOREIGN KEY (boot_nr)
    REFERENCES boot (boot_nr) ON DELETE CASCADE ON UPDATE CASCADE
);
```

Bei der Gesamttabelle sichert ein `CHECK` Disjunktheit und Subtyp-Pflichtfelder. `bootsart` muss `NOT NULL` sein, denn ein `CHECK` gilt schon bei UNKNOWN als erfüllt. Mit `bootsart = NULL` ergäbe jedes OR-Glied UNKNOWN oder FALSE: Zeilen ohne Art, die nur Jollen- oder nur Kielbootwerte (oder gar keine Subtyp-Werte) haben, kämen durch, Zeilen mit Werten beider Subtypen dagegen nicht (dreiwertige Logik, t10).

```sql
  bootsart CHAR(1) NOT NULL,
  ...
  CONSTRAINT ck_boot_art CHECK (
       (bootsart = 'J' AND schwertart IS NOT NULL
                       AND tiefgang_m IS NULL AND kojen IS NULL)
    OR (bootsart = 'K' AND schwertart IS NULL
                       AND tiefgang_m IS NOT NULL))
```

**PostgreSQL/Standard:** PostgreSQL führt die Anweisungen unverändert aus und kennt zusätzlich die Standardformen `RESTRICT`, `DEFERRABLE` und `DROP TABLE name [RESTRICT | CASCADE]`, die oft in allgemeinen Syntaxübersichten stehen. **Firebird 3 nicht:** Dort scheitert `DROP TABLE`, solange ein FK auf die Tabelle zeigt (wie `RESTRICT`). `DROP TABLE … CASCADE` ist als allgemeine SQL-Syntax zulässig, für Firebird 3 falsch.

## Reihenfolge beim Anlegen und Löschen

Ein Fremdschlüssel kann nur auf eine **existierende** Tabelle zeigen:

1. **Anlegen** in Abhängigkeitsreihenfolge (topologische Sortierung), ein Selbstverweis (`mentor_nr`) stört nicht: `ausbilder`, `teilnehmer`, `boot` → `kurs`, `teilnehmer_telefon`, `liegeplatz`, `wartung`, `jolle`, `kielboot` → `buchung`, `kurs_voraussetzung`, `einteilung`.
2. **Einfügen** in derselben Reihenfolge (erst Kurs, dann Buchungen).
3. **Löschen** (Zeilen, `DROP TABLE`) **umgekehrt**; bei Zeilen nimmt `ON DELETE CASCADE` das ab.

**Zyklen** (`boot.bootswart_nr → ausbilder`, `ausbilder.stammboot_nr → boot`) haben keine gültige Reihenfolge. Eine Tabelle entsteht **ohne** den kritischen FK, der per `ALTER TABLE` folgt:

```sql
CREATE TABLE ausbilder ( ... , stammboot_nr INTEGER, ... );   -- noch ohne FK auf boot
CREATE TABLE boot      ( ... , bootswart_nr INTEGER NOT NULL,
  CONSTRAINT fk_boot_bootswart FOREIGN KEY (bootswart_nr)
    REFERENCES ausbilder (ausbilder_nr) );
ALTER TABLE ausbilder ADD CONSTRAINT fk_ausbilder_stammboot
  FOREIGN KEY (stammboot_nr) REFERENCES boot (boot_nr);
```

Firebird prüft jeden FK sofort, also muss eine Spalte im Zyklus NULL erlauben: Ausbilder:in mit `stammboot_nr = NULL`, dann Boot, dann `UPDATE`. Abbau: erst `ALTER TABLE ausbilder DROP CONSTRAINT fk_ausbilder_stammboot`, dann `DROP TABLE` umgekehrt.

**Nachträglich ergänzen** (rekursive Vertretung):

```sql
ALTER TABLE ausbilder ADD vertretung_nr INTEGER;
ALTER TABLE ausbilder ADD CONSTRAINT uq_ausbilder_vertretung UNIQUE (vertretung_nr);
ALTER TABLE ausbilder ADD CONSTRAINT fk_ausbilder_vertretung
  FOREIGN KEY (vertretung_nr) REFERENCES ausbilder (ausbilder_nr);
```

Wann die neue Spalte `NOT NULL` werden kann: t06-c044.

## Auf einen Blick

- Mehrwertig → eigene Tabelle, zusammengesetzt → Teilspalten, abgeleitet → nicht speichern.
- **1:n:** FK auf die n-Seite (Chen „n“, (min,max) „max = 1“), `NOT NULL` bei min = 1 dort.
- **1:1:** Zusammenlegen, FK **mit `UNIQUE`** (bevorzugt Pflichtseite), gemeinsamer PK oder Beziehungstabelle; begründen.
- **m:n:** Zwischentabelle, PK = beide FKs. Wiederholbar (auch ternär) → Zeitattribut in den PK.
- **Ternär:** FK mit Chen-1 nicht im PK. **Rekursiv:** FK mit Rollennamen. **Schwach:** PK = Besitzer-FK + partieller Schlüssel, `CASCADE`.
- **Generalisierung:** vertikal/Class, horizontal/Concrete (nicht partiell), „virtuell“/Single Table (Typ `NOT NULL`).
- Nicht deklarativ: Mindestteilnahme der referenzierten Seite, Obergrenzen > 1, total/disjunkt vertikal.
- Referenzierte Tabellen zuerst anlegen, umgekehrt löschen; Zyklen per `ALTER TABLE`, eine FK-Spalte NULL-fähig.
