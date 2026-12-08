---
id: t14
lang: de
title: NoSQL-Ausblick
order: 14
status: draft
reviews: []
sources:
  - id: wp-nosql
    ref: "Einleitung (nicht-relationaler Ansatz, keine festen Tabellenschemata, Joins vermeiden, horizontale Skalierung), „Geschichte“ (Strozzi 1998, Oskarsson 2009 „Not only SQL“, Verzicht auf ACID, Markt weiter von relationalen Systemen dominiert, Stand 2025) und „Architektur“ (schwache Konsistenzgarantien wie Eventual Consistency, Transaktionen nur auf einzelnen Datensätzen, Replikation auf viele Server)"
  - id: wpen-nosql
    ref: "Lead (Key-Value, Wide Column, Graph, Dokument; kein festes Schema; horizontale Skalierung; Eventual Consistency und veraltete Lesezugriffe; einige Systeme mit ACID; polyglotte Persistenz), „Barriers to adoption“ (keine Ad-hoc-Joins, keine Standardschnittstelle, vorhandene Investitionen), „Types and examples“ (Key-Value als assoziatives Array; Dokumente mit Schlüssel und inhaltsbasierter Abfrage, Collections vs. Tabellen) und „Handling relational data“ (mehrere Abfragen, denormalisierte Kopien, Einbetten)"
  - id: wp-schluessel-werte-datenbank
    ref: "Einleitung (Schlüssel identifiziert Wert eindeutig; meist nur PUT, GET, DELETE; Werte unterschiedlicher Struktur) und „Eigenschaften und Anwendungsbereiche“ (horizontale Skalierung durch Sharding, Caching von Session-Daten)"
  - id: wp-dokumentenorientierte-datenbank
    ref: "Einleitung (Dokument als Grundeinheit mit eindeutigem Identifikator, schemafrei, Abgrenzung zu Key-Value: Dokumentinhalt auswertbar; JSON, YAML, XML; Redundanz mangels Normalisierung, Konsistenz in der Anwendung; JSON-Unterstützung in PostgreSQL und MySQL)"
  - id: wp-spaltenorientierte-datenbank
    ref: "Einleitung und „Beschreibung“ (spaltenweise statt zeilenweise physische Ablage) sowie „Vor- und Nachteile“ (Aggregate über wenige Spalten effizient, ganze Zeilen und OLTP zeilenweise günstiger) und „Kompression“"
  - id: wpen-wide-column-store
    ref: "Lead (Tabellen, Zeilen und Spalten, deren Namen und Format sich von Zeile zu Zeile unterscheiden dürfen; als zweidimensionaler Key-Value-Speicher deutbar), „Definition“ (Wert über Zeilen- und Spaltenschlüssel; Spalten zu Spaltenfamilien gruppiert; „column store“ früher für spaltenweise ablegende relationale Systeme, später für Bigtable-artige Systeme) und „Versus relational databases“ (denormalisiert, Spalten dynamisch hinzufügbar)"
  - id: wp-graphdatenbank
    ref: "Einleitung (Knoten und Kanten), „Eigenschaften“ (Beziehungen gespeichert statt per Join berechnet, Traversieren, kürzeste Pfade), „Graph-Modelle“ (gerichtete Kanten, Labeled-Property-Graph, RDF-Tripel, SPARQL), „Abgrenzung › Relationale Datenbanken“ (Personen- und Beziehungstabelle, rekursive Common Table Expressions) und „Abfragesprachen“ (kein Standard; Cypher, Gremlin, SPARQL)"
  - id: wp-acid
    ref: "„Eigenschaften“ (Atomarität, Konsistenz, Isolation, Dauerhaftigkeit) und „Probleme und Einschränkungen“ (ACID plus hohe Verfügbarkeit in verteilten Datenbanken, CAP-Theorem, BASE im NoSQL-Umfeld)"
  - id: wp-cap-theorem
    ref: "Einleitung und „Eigenschaften“ (Konsistenz aller Replikate, Verfügbarkeit, Partitionstoleranz; Dreiecksdarstellung ungenau, Wahl zwischen C und A im Fall einer Partition; Abgrenzung zum C in ACID; BASE), „Geschichte“ (Brewer 2000, Beweis Gilbert/Lynch 2002) und „Beispiele“ (DNS als AP, relationale DBMS bzw. RDBMS-Cluster streben vor allem Konsistenz an, Geldautomat als CP)"
  - id: wp-konsistenz-datenspeicherung
    ref: "„Verteilte Systeme“ (Konsistenz als Gleichheit aller Replikate, strikte Konsistenz, schwache Konsistenz, Eventual Consistency) und „Konsistenz in klassischen relationalen Datenbanken“ (Konsistenz als Erfüllung aller Integritätsbedingungen)"
  - id: wpen-eventual-consistency
    ref: "Lead (ohne neue Updates liefern alle Zugriffe schließlich den zuletzt geschriebenen Wert; BASE als Gegenstück zu ACID: basically available, soft state, eventually consistent) und „Conflict resolution“ (Abgleich gleichzeitiger Änderungen, z. B. „last writer wins“)"
  - id: wpen-semi-structured-data
    ref: "Lead (Datenmodell wird beim Lesen interpretiert, kein vordefiniertes Datenbankschema) und „Pros and cons of semi-structured data formats“ (Schema-on-read: Speichern ohne vorherige Schemaänderung, flexibel; Nachteile: keine Strukturgarantie, Datenqualität)"
  - id: wp-datenbank
    ref: "Abschnitt „Datenbankmodell“ (neben relational u. a. dokumentenorientiert und Mischformen) und „Geschichte“ (NoSQL ab etwa 2001)"
---

# NoSQL-Ausblick

## Lernziele

Nach diesem Bonusthema kannst du …

- erklären, warum neben relationalen Datenbanken nicht-relationale Systeme entstanden sind und was der Name „NoSQL“ meint,
- die vier großen Familien Key-Value-, Dokument-, Wide-Column- und Graphdatenbank mit ihrer Datenstruktur und je einem passenden Einsatzfall beschreiben,
- die zwei Bedeutungen von „spaltenorientiert“ auseinanderhalten,
- Schema-on-write und Schema-on-read gegenüberstellen und sagen, wer bei Schemafreiheit für gültige Daten sorgt,
- ACID und BASE vergleichen und das CAP-Theorem in eigenen Worten wiedergeben,
- für eine Anforderung begründen, ob ein relationales System oder eine NoSQL-Familie besser passt.

Dieses Thema ist ein **Bonus**: Es geht über den Pflichtstoff hinaus und greift auf Begriffe aus t02 (Datenbankmodelle), t05 (Integrität), t07 (Normalisierung) und t11 (Transaktionen) zurück.

## Worum es geht

Durchgehendes Beispiel ist der **Radverleih „Flussrad“**, ein Leihfahrradsystem mit App in einer mittelgroßen Stadt. Er hat sehr unterschiedliche Daten:

- Kundenkonten, Tarife und Rechnungen, bei denen jeder Cent stimmen muss,
- Anmeldesitzungen der App, die nur kurz leben und sehr oft gelesen werden,
- Stationen mit wechselnden Ausstattungsmerkmalen (Ladesäule, Überdachung, Lastenradplätze, …),
- Sensordaten: Jedes Rad meldet alle paar Sekunden Position und Akkustand,
- „Wer fährt mit wem?“-Gruppen und Empfehlungen wie „Wer diese Strecke fährt, fährt oft auch …“.

Bisher liegt alles in einer relationalen Datenbank. Für die Konten passt das gut. Bei den anderen Daten stößt das Team auf Grenzen: sehr viele kleine Schreibzugriffe, Strukturen, die sich ständig ändern, und Abfragen über viele Beziehungsstufen. Genau für solche Fälle sind die NoSQL-Familien entstanden.

## Warum überhaupt NoSQL?

**NoSQL** ist ein Sammelbegriff für Datenbanken, die **nicht dem relationalen Modell folgen**. Typisch sind drei Merkmale: Sie verlangen **kein festes Tabellenschema**, sie **vermeiden Joins**, und sie sind dafür gebaut, **horizontal** zu skalieren, also durch mehr Rechner statt durch einen größeren Rechner. Die Daten werden dazu meist auf viele Server verteilt und mehrfach (repliziert) gespeichert, damit das System den Ausfall einzelner Server übersteht.

Zum Namen:

- 1998 nannte Carlo Strozzi eine kleine Datenbank „NoSQL“, weil sie **keine SQL-Schnittstelle** hatte. Sie war aber selbst relational.
- 2009 griff Johan Oskarsson den Begriff für ein Treffen über **verteilte, nicht-relationale Datenspeicher** wieder auf. Seitdem wird er meist als **„Not only SQL“** gelesen: Diese Systeme ergänzen relationale Datenbanken, statt sie zu ersetzen.

Ganz neu ist die Idee nicht. Schon vor dem relationalen Modell gab es nicht-relationale Systeme (hierarchisch und Netzwerk, siehe t02), und dokumentenorientierte Datenbanken gab es vor dem Schlagwort. Wichtig für die Einordnung: Auch heute dominieren relationale Systeme den Markt deutlich.

**Merke:** „NoSQL“ beschreibt, was ein System **nicht** ist. Es ist kein einheitliches Modell und keine gemeinsame Sprache. Jede Familie hat ihre eigene Struktur und ihre eigene Abfrageschnittstelle.

## Die vier Familien im Überblick

| Familie | Grundstruktur | Zugriff vor allem über | Flussrad-Beispiel |
|---|---|---|---|
| Key-Value | Schlüssel → Wert (Wert für die DB undurchsichtig) | den Schlüssel | Sitzung `sess:8f3a` → Sitzungsdaten |
| Dokument | Schlüssel → strukturiertes Dokument (z. B. JSON) | Schlüssel und Inhalt der Dokumente | Station als JSON-Dokument mit eigenen Merkmalen |
| Wide Column | Zeilenschlüssel → Spaltenfamilien, je Zeile andere Spalten | Zeilenschlüssel | Messwerte je Rad und Tag |
| Graph | Knoten und Kanten, beide mit Eigenschaften | Traversieren entlang der Kanten | Fahrer:innen, Strecken, „fährt mit“ |

### Key-Value-Datenbanken

Eine **Key-Value-Datenbank** (Schlüssel-Werte-Datenbank) speichert Paare aus einem eindeutigen **Schlüssel** und einem **Wert**. Sie arbeitet wie ein großes assoziatives Array (Map, Dictionary). Meist gibt es nur drei Grundbefehle:

- `PUT(schluessel, wert)` speichert oder überschreibt,
- `GET(schluessel)` liest,
- `DELETE(schluessel)` löscht.

Was im Wert steht, interessiert die Datenbank nicht: Er kann ein Text, eine Zahl oder ein ganzer Datenblock sein, und zwei Werte dürfen völlig verschieden aufgebaut sein. Weil die Paare in der Regel unabhängig voneinander sind, lassen sie sich leicht auf viele Server verteilen (**Sharding**): Jeder Server bekommt einen Teil der Schlüssel.

Bei Flussrad passt das für die **Anmeldesitzungen**: Die App fragt bei jedem Klick „Gehört Sitzung `sess:8f3a` zu einem angemeldeten Konto?“. Das ist genau ein Zugriff über den Schlüssel. Ein typischer Einsatz ist deshalb ein **Cache**, der eine relationale Datenbank entlastet.

Grenze: Fragen wie „Welche Sitzungen gehören zu Konto 4711?“ kann ein reiner Key-Value-Speicher nicht gezielt beantworten, denn er kennt nur die Schlüssel, nicht den Inhalt der Werte.

### Dokumentenorientierte Datenbanken

Eine **dokumentenorientierte Datenbank** speichert **Dokumente**, jedes mit einem eindeutigen Identifikator. Heute sind das meist semistrukturierte Daten in Formaten wie **JSON**, YAML oder XML. Anders als beim Key-Value-Speicher kann die Datenbank **in die Dokumente hineinschauen**: Man kann nach Feldern suchen, filtern und einzelne Felder ändern.

Eine Flussrad-Station als Dokument (eigenes, gekürztes Beispiel):

```json
{
  "_id": "station-17",
  "name": "Hafenbrücke",
  "plaetze": 12,
  "lage": { "breite": 51.43, "laenge": 6.76 },
  "ausstattung": ["ladesaeule", "ueberdacht"],
  "lastenrad": { "plaetze": 2, "max_kg": 80 }
}
```

Eine andere Station hat vielleicht kein Feld `lastenrad`, dafür `oeffnungszeiten`. Beide dürfen in derselben **Collection** (Sammlung) liegen. Eine Collection ähnelt einer Tabelle und ein Dokument einer Zeile, aber in einer Tabelle hat jede Zeile dieselben Spalten, in einer Collection darf jedes Dokument andere Felder haben.

Beziehungen löst man oft durch **Einbetten** statt durch Fremdschlüssel: Die Kommentare zu einer Station stehen direkt im Stationsdokument, sodass ein einziger Lesezugriff alles liefert. Der Preis: Wird dieselbe Information an mehreren Stellen gespeichert (z. B. der Anzeigename eines Kontos in jedem Kommentar), entsteht **Redundanz**, wie sie die Normalisierung (t07) gerade vermeiden will. Ändert sich der Name, muss die **Anwendung** alle Kopien nachziehen. Solche Kopien lohnen sich deshalb vor allem, wenn viel öfter gelesen als geschrieben wird.

Auch relationale Systeme wie PostgreSQL und MySQL können semistrukturierte Daten wie JSON in Tabellen speichern und auswerten. Die Grenze zwischen den Welten ist also nicht starr.

### Spaltenorientiert: zwei verschiedene Dinge

„Spaltenorientiert“ wird für zwei Ideen gebraucht, die man nicht verwechseln sollte (schon in t02 angesprochen):

1. **Spaltenweise Ablage (Column Store):** Eine ganz normale Tabelle wird physisch **Spalte für Spalte** statt Zeile für Zeile gespeichert. Aus der Tabelle `fahrt(nr, rad, minuten)` wird intern erst die Folge aller `nr`-Werte, dann aller `rad`-Werte, dann aller `minuten`-Werte. Das lohnt sich für Auswertungen über viele Zeilen, aber wenige Spalten, etwa `SELECT AVG(minuten) FROM fahrt`, weil nur eine Spalte gelesen werden muss. Gleichartige Werte nebeneinander lassen sich außerdem gut komprimieren. Für viele kleine Transaktionen, die ganze Zeilen lesen und schreiben (OLTP), ist die zeilenweise Ablage meist günstiger. Das ist eine Frage der **internen Ebene** (t02), das Modell bleibt dabei relational.
2. **Wide-Column-Datenbanken (Spaltenfamilien):** ein NoSQL-**Datenmodell**. Es gibt Zeilen mit einem **Zeilenschlüssel** und Spalten, die zu **Spaltenfamilien** gruppiert sind. Anders als in einer Tabelle darf jede Zeile **andere Spalten** haben, mit anderen Namen und Formaten. Man kann sich das als zweidimensionalen Key-Value-Speicher vorstellen: Zeilenschlüssel und Spaltenname führen zum Wert.

Bei Flussrad passt das zweite Modell zu den **Sensordaten**: Zeilenschlüssel `rad-0815#2026-12-08`, Spaltenfamilie `messung` mit je einer Spalte pro Meldezeitpunkt (`08:00:05`, `08:00:10`, …). Jede Zeile hat so viele Spalten, wie an diesem Tag Meldungen kamen. Der Abruf „alle Meldungen von Rad 0815 am 8. Dezember“ ist ein Zugriff über einen einzigen Zeilenschlüssel.

### Graphdatenbanken

Eine **Graphdatenbank** speichert Daten als **Knoten** (Dinge wie Personen, Stationen, Strecken) und **Kanten** (Beziehungen zwischen ihnen). Kanten können **gerichtet** sein und haben einen Typ. Im verbreiteten **Property-Graph** (Labeled-Property-Graph) tragen Knoten **und** Kanten Eigenschaften, z. B. eine Kante `FAEHRT_MIT {seit: 2025}`. Ein zweiter Ansatz ist **RDF**, das Aussagen als Tripel Subjekt–Prädikat–Objekt speichert und mit SPARQL abgefragt wird.

![Property-Graph: Fahrer:innen, Strecken und Stationen des Radverleihs](diagrams/graph-flussrad.dot)

Der Unterschied zum relationalen Modell liegt im Umgang mit Beziehungen:

- **Relational** steht eine Beziehung als Fremdschlüsselwert in einer Zeile oder als Zeile einer Beziehungstabelle. Wer Beziehungen über mehrere Stufen verfolgen will („Mitfahrende von Mitfahrenden von Mia“), braucht einen Join pro Stufe oder eine rekursive Abfrage (`WITH RECURSIVE`, siehe t02).
- **Im Graphen** ist die Beziehung selbst gespeichert. Die Datenbank **traversiert**: Sie geht von einem Startknoten aus die Kanten entlang und schaut nur die Nachbarschaft an, die das Abfragemuster erreicht.

Graphdatenbanken passen deshalb zu stark vernetzten Daten: soziale Netze, Empfehlungen, Wegenetze, Netzwerktopologien. Für Flussrad heißt das: „Welche Strecken fahren Leute, die mit Mia fahren?“ ist im Graphen ein kurzes Muster. Eine standardisierte Abfragesprache wie SQL gibt es für Graphdatenbanken bisher nicht, verbreitet sind z. B. Cypher, Gremlin und SPARQL.

## Schemafreiheit: Schema-on-write und Schema-on-read

Relationale Datenbanken arbeiten nach dem Prinzip **Schema-on-write**: Zuerst legt man mit DDL das Schema fest (t09), danach prüft das DBMS **jeden Schreibzugriff** gegen Datentypen, `NOT NULL`, Schlüssel und Fremdschlüssel. Was gespeichert ist, passt garantiert zum Schema.

Viele NoSQL-Systeme sind **schemafrei** (genauer: schemaflexibel). Die Datenbank nimmt Daten ohne vorher festgelegte Struktur an. Die Struktur steckt in den Daten selbst und wird erst **beim Lesen** gedeutet: **Schema-on-read**. Die Anwendung, die ein Stationsdokument liest, entscheidet, was ein fehlendes Feld `lastenrad` bedeutet.

| | Schema-on-write (relational) | Schema-on-read (schemafrei) |
|---|---|---|
| Struktur festgelegt | vor dem Speichern, im DBMS | beim Lesen, in der Anwendung |
| neue Eigenschaft | `ALTER TABLE` | einfach mitspeichern |
| ungültige Daten | lehnt das DBMS ab | landen in der Datenbank, wenn die Anwendung nicht prüft |
| Vorteil | Integrität zentral gesichert (t05) | schnelle Änderungen, verschieden aufgebaute Datensätze |

**Merke:** Schemafrei heißt nicht „ohne Struktur“. Eine Struktur gibt es immer, sie steht nur nicht im DBMS, sondern verteilt im Programmcode. Die Prüfungen, die in t05 das DBMS übernimmt, wandern in die Anwendung.

## Konsistenz in verteilten Systemen

### ACID zur Erinnerung

Relationale DBMS sichern Transaktionen mit den **ACID**-Eigenschaften (t11): **Atomarität** (ganz oder gar nicht), **Konsistenz** (von einem gültigen Zustand in einen gültigen Zustand, alle Integritätsbedingungen erfüllt), **Isolation** (gleichzeitige Transaktionen beeinflussen sich nicht oder nur kontrolliert) und **Dauerhaftigkeit** (bestätigte Änderungen überleben Abstürze). In einer verteilten Datenbank mit vielen Replikaten ist es schwierig, all das zu garantieren **und** zugleich hochverfügbar zu sein.

### Das CAP-Theorem

Das **CAP-Theorem** (Eric Brewer, Vermutung im Jahr 2000, Beweis 2002 durch Seth Gilbert und Nancy Lynch) sagt: Ein verteiltes System kann nicht alle drei folgenden Eigenschaften zugleich garantieren.

- **C – Consistency (Konsistenz):** Alle Replikate liefern denselben, aktuellen Stand.
- **A – Availability (Verfügbarkeit):** Jede Anfrage wird in akzeptabler Zeit beantwortet.
- **P – Partition Tolerance (Partitionstoleranz):** Das System arbeitet weiter, auch wenn das Netz in Teile zerfällt, deren Knoten sich nicht mehr erreichen.

Da es um verteilte Systeme geht, kann man auf Partitionstoleranz nicht einfach verzichten. Die übliche Lesart ist deshalb: **Kommt es zu einer Partition, muss man zwischen C und A wählen.** Entweder verweigert ein Teil des Systems die Antwort, bis die Replikate wieder abgeglichen sind (CP), oder er antwortet mit dem Stand, den er hat, auch wenn der veraltet sein kann (AP). Die oft gezeigte Dreiecksgrafik „wähle zwei von drei“ ist daher ungenau.

Achtung, Begriffsfalle: Das **C in CAP** meint gleiche Replikate. Das **C in ACID** meint erfüllte Integritätsbedingungen innerhalb eines Datenbestands. Das sind zwei verschiedene Konsistenzbegriffe.

Flussrad-Beispiele: Die **Kontostände** sollen bei einer Netzstörung lieber kurz nicht verfügbar sein, als falsch abgebucht zu werden (CP-Verhalten). Die **Anzeige freier Räder** an einer Station darf ein paar Sekunden veraltet sein, Hauptsache, die App antwortet (AP-Verhalten).

### BASE und Eventual Consistency

Viele NoSQL-Systeme setzen statt auf ACID auf das Gegenmodell **BASE**:

- **Basically Available:** Das System antwortet grundsätzlich, auch bei Teilausfällen.
- **Soft State:** Der Zustand der Replikate kann sich noch ändern, auch ohne neue Schreibzugriffe, weil Änderungen noch unterwegs sind.
- **Eventual Consistency:** Kommen keine neuen Änderungen mehr, haben nach einiger Zeit alle Replikate denselben Stand. Bis dahin kann ein Lesezugriff einen veralteten Wert liefern.

Das ist eine bewusste Abwägung: Man gewinnt Verfügbarkeit und Geschwindigkeit und nimmt kurze Zeitfenster mit unterschiedlichen Ständen in Kauf. Ob das akzeptabel ist, entscheidet der Anwendungsfall. Einige NoSQL-Systeme bieten auch ACID-Transaktionen an, manche nur eingeschränkt, etwa auf einzelne Datensätze. Was ein System genau garantiert, muss man in seiner Dokumentation nachlesen.

## Abgrenzung zum relationalen Modell

| Merkmal | relational | NoSQL (typisch) |
|---|---|---|
| Struktur | Relationen aus Tupeln, ein Modell für alles | je Familie eigene Struktur |
| Schema | fest, im DBMS (Schema-on-write) | flexibel, oft in der Anwendung (Schema-on-read) |
| Beziehungen | Fremdschlüssel, Joins zur Abfragezeit | Einbetten, Kopien, mehrere Abfragen; im Graphen gespeicherte Kanten |
| Redundanz | durch Normalisierung vermeiden | oft bewusst in Kauf genommen (Denormalisierung) |
| Abfragesprache | SQL, standardisiert | je System eigene Schnittstelle oder Sprache |
| Transaktionen | ACID | häufig BASE, ACID eingeschränkt oder je System verschieden |
| Skalierung | vorrangig auf Konsistenz ausgelegt, auch im Cluster | auf horizontale Skalierung über viele Rechner ausgelegt |
| Stärke | Integrität, Ad-hoc-Abfragen über beliebige Verknüpfungen | sehr hohe Last, wechselnde Strukturen, spezielle Zugriffsmuster |

Gegen einen Wechsel sprechen oft ganz praktische Gründe: keine Ad-hoc-Joins, keine einheitliche Abfrageschnittstelle und die vorhandenen Investitionen in relationale Systeme und Know-how.

## Wann was?

Es gibt keine beste Datenbank, nur eine passende. Hilfreiche Fragen:

1. **Wie wichtig ist sofortige Konsistenz?** Geld, Bestände, Verträge → relational mit ACID (oder ein System, das für diesen Fall nachweislich ACID garantiert).
2. **Wird fast nur über einen Schlüssel gelesen?** Sitzungen, Caches, Einstellungen → Key-Value.
3. **Haben die Datensätze wechselnde, verschachtelte Strukturen, die meist als Ganzes gelesen werden?** Produktkataloge, Profile, Stationsbeschreibungen → Dokument.
4. **Kommen riesige Mengen gleichartiger Einträge je Schlüssel, oft zeitlich geordnet?** Messwerte, Protokolle → Wide Column.
5. **Stecken die interessanten Fragen in den Beziehungen über viele Stufen?** Netzwerke, Empfehlungen, Wege → Graph.
6. **Werden ständig neue, nicht vorhersehbare Auswertungen über viele Tabellen gebraucht?** → relational mit SQL.

Große Anwendungen kombinieren oft mehrere Systeme, je eines für den passenden Teil der Daten (**polyglotte Persistenz**). Flussrad könnte die Konten relational behalten, die Sitzungen in einen Key-Value-Speicher legen, die Sensordaten in eine Wide-Column-Datenbank schreiben und die Empfehlungen aus einem Graphen berechnen. Der Preis: mehr Systeme, die betrieben, gesichert und untereinander abgeglichen werden müssen.

## Auf einen Blick

- NoSQL = nicht-relationale Datenbanken, heute meist als „Not only SQL“ gelesen. Typisch: kein festes Schema, Joins vermeiden, horizontale Skalierung, Replikation.
- Key-Value: Schlüssel → undurchsichtiger Wert, PUT/GET/DELETE, gut für Caches und Sitzungen.
- Dokument: Schlüssel → JSON-artiges Dokument, Inhalt abfragbar, Collections mit verschieden aufgebauten Dokumenten, Einbetten statt Fremdschlüssel.
- „Spaltenorientiert“: entweder spaltenweise **Ablage** einer Tabelle (gut für Auswertungen, Modell bleibt relational) oder **Wide Column** mit Zeilenschlüssel und Spaltenfamilien, je Zeile andere Spalten.
- Graph: Knoten und Kanten mit Eigenschaften, Traversieren statt Joins, gut für vernetzte Daten.
- Schema-on-write (DBMS prüft beim Speichern) vs. Schema-on-read (Anwendung deutet beim Lesen). Schemafrei verschiebt Integritätsprüfungen in die Anwendung.
- CAP: Bei einer Netzpartition muss ein verteiltes System zwischen Konsistenz der Replikate und Verfügbarkeit wählen. C in CAP ≠ C in ACID.
- BASE: Basically Available, Soft State, Eventual Consistency, das Gegenmodell zu ACID.
- Auswahl nach Zugriffsmuster und Konsistenzbedarf; oft mehrere Systeme nebeneinander (polyglotte Persistenz).
