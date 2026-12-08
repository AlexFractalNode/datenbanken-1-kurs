---
id: t07
lang: de
title: Normalisierung
order: 7
status: reviewed
reviews: [fach, aufgaben, leak]
sources:
  - id: wp-normalisierung-datenbank
    ref: "Abschnitte „Vorgehen“ (Ziel: Konsistenzerhöhung durch Redundanzvermeidung), „Normalformen“ (1NF, 2NF, 3NF, BCNF, 4NF jeweils mit Erläuterung), „Bemerkungen“ (Verbundtreue, Abhängigkeitstreue)"
  - id: wp-funktionale-abhaengigkeit
    ref: "Abschnitte „Formale Definition“, „Axiome von Armstrong“ (inkl. Pseudotransitivitätsregel), „Normalisierung mit funktionalen Abhängigkeiten“, „Attributhülle“"
  - id: wp-denormalisierung
    ref: "Abschnitte „Bereiche der Denormalisierung“ (Rücknahme 1NF, Rücknahme 2NF/3NF, vorweggenommene Aggregation, Index) und „Nachteile“"
  - id: wpen-database-normalization
    ref: "Sections „Objectives“ (insertion, update, deletion anomalies), „Normal forms“, „Example“ (Satisfying 1NF, 2NF, 3NF, 4NF)"
  - id: wpen-functional-dependency
    ref: "Sections „Properties and axiomatization of functional dependencies“, „Closure“ (Closure of a set of attributes), „Applications to normalization“ (Heath's theorem)"
  - id: wikibooks-en-relational-database-design
    ref: "Kapitel „Normalization“ (https://en.wikibooks.org/wiki/Relational_Database_Design/Normalization): „Why perform normalization?“, „The normal forms“ (BCNF- und 3NF-Zerlegung, Abhängigkeitserhaltung), „Normal Forms, without the logic fetish“, „Denormalization“"
  - id: oer-informatik-datenbanken
    ref: "Normalisierung (https://oer-informatik.de/normalisierung): „Redundanz und Inkonsistenz“, „Anomalien“, „Die erste/zweite/dritte Normalform (1NF/2NF/3NF)“, „Bewusst gegen die Normalform: Denormalisierung“"
  - id: oer-informatik-relationenmodell
    ref: "Abschnitt „Transformationsschritte“ / „Kardinalitäten in Fremdschlüsselbeziehungen transformieren“ (Kennzeichnung von Fremdschlüsseln mit ↑…↑ bzw. (FK))"
---

# Normalisierung

## Lernziele

Nach diesem Thema kannst du …

- Einfüge-, Änderungs- und Löschanomalien an konkreten Zeilen einer Tabelle nachweisen,
- funktionale Abhängigkeiten aus Geschäftsregeln ablesen und triviale, volle, partielle und transitive Abhängigkeiten unterscheiden,
- Schlüsselkandidaten bestimmen und Primattribute von Nichtschlüsselattributen trennen, bei unübersichtlichen FD-Mengen mit der Attributhülle (Vertiefung),
- eine unnormalisierte Tabelle schrittweise in die 1., 2. und 3. Normalform überführen und jeden Schritt mit einer konkreten Abhängigkeit begründen,
- prüfen, ob eine Zerlegung verlustfrei und abhängigkeitserhaltend ist,
- Denormalisierung begründet einsetzen und BCNF sowie 4NF an je einem Beispiel einordnen.

## Worum es geht

**Normalisierung** (*normalization*) zerlegt Relationen schrittweise anhand ihrer funktionalen Abhängigkeiten, bis jede Tatsache nur an einer Stelle steht: Redundanz wird vermieden, die Konsistenz gesichert. Die **Normalformen** (*normal forms*, NF) bauen aufeinander auf; eine Relation in 3NF ist auch in 2NF und 1NF. Kriterien und Verfahren zusammen heißen **Normalformenlehre**.

**Schreibweisen:** 1NF, 1.NF und „1. Normalform“ (ebenso 2NF, 3NF) meinen dasselbe.

Durchgehendes Beispiel: eine **Kaffeerösterei**, die Cafés beliefert und bisher alles in einer Lieferliste führt.

**Kurskonvention für Relationenschemata** (wie in t06): Der *Primary Key (Primärschlüssel)* ist <u>unterstrichen</u> (bei zusammengesetztem Schlüssel alle Attribute), ein *Foreign Key (Fremdschlüssel)* trägt einen nachgestellten Pfeil auf die Zielrelation: Lieferung(<u>LiefNr</u>, Datum, CafeNr → Cafe). In Position(<u>LiefNr → Lieferung, SortenNr → Sorte</u>, Menge_kg) bilden zwei Fremdschlüssel zusammen den Primärschlüssel. **Verwechslungsgefahr:** Derselbe Pfeil steht auch für funktionale Abhängigkeiten. Im Schema folgt auf ihn ein **Relationsname**; eine FD steht als eigene Zeile außerhalb des Schemas und verbindet **Attribute** (CafeNr → CafeName).

**Notationsvarianten für Fremdschlüssel:** Manche Texte umschließen den Attributnamen mit Pfeilen (↑CafeNr↑) oder hängen (PK), (FK) bzw. (PK, FK) an. Ein angehängtes # kennzeichnet in manchen Darstellungen allgemein ein identifizierendes Schlüsselattribut, nicht speziell einen Fremdschlüssel. Wer eine andere als die Kursschreibweise benutzt, sollte sie in der Antwort kurz erklären.

## Anomalien

Die Lieferliste in flacher Form (je Lieferposition eine Zeile):

| LiefNr | Datum | CafeNr | CafeName | SortenNr | Sortenname | FarmNr | Farmname | Kilopreis | Menge_kg |
|---|---|---|---|---|---|---|---|---|---|
| L-501 | 03.03.2027 | C7 | Café Bohne | S12 | Bergnebel | F3 | Finca Alta | 24,00 | 5 |
| L-501 | 03.03.2027 | C7 | Café Bohne | S15 | Rotblüte | F8 | Las Nubes | 21,50 | 2 |
| L-502 | 04.03.2027 | C9 | Rösterbar Süd | S12 | Bergnebel | F3 | Finca Alta | 24,00 | 3 |
| L-503 | 05.03.2027 | C7 | Café Bohne | S20 | Seeufer | F3 | Finca Alta | 19,00 | 4 |

Der Name von C7 und „Finca Alta“ stehen je dreimal da. Diese **Redundanz** (*redundancy*) führt zu **Anomalien** (*anomalies*), unerwünschten Effekten beim Ändern des Bestands:

- **Änderungsanomalie** (*update anomaly*): Café Bohne heißt künftig „Bohne & Blatt“. Wird eine der drei Zeilen vergessen, hat C7 zwei Namen.
- **Einfügeanomalie** (*insertion anomaly*): Die Sorte S31 „Morgentau“ wurde noch nie geliefert. Ohne LiefNr fehlt ein Schlüsselteil; eintragen ginge nur mit Scheinlieferung oder leerem Schlüsselteil.
- **Löschanomalie** (*deletion anomaly*): Wird L-501 storniert und gelöscht, verschwinden die einzigen Angaben zu Rotblüte und Las Nubes.

Ursache: Eine Tabelle enthält mehrere unabhängig existierende Sachverhalte (Lieferung, Café, Sorte, Farm, Position).

## Funktionale Abhängigkeit

**Formal:** Für Attributmengen X, Y einer Relation R gilt die **funktionale Abhängigkeit** (*functional dependency*, FD) X → Y, wenn in jeder zulässigen Ausprägung r von R für je zwei Tupel t₁, t₂ gilt:

t₁[X] = t₂[X] ⇒ t₁[Y] = t₂[Y]

Gelesen „X bestimmt Y (funktional)“ oder „Y ist funktional abhängig von X“; X heißt **Determinante** (*determinant*). ⇒ steht im ganzen Kurs für „daraus folgt“. Anschaulich: Zu einem X-Wert gibt es genau einen Y-Wert, etwa SortenNr → Sortenname (jede Zeile mit S12 nennt „Bergnebel“).

**Formulierungsvariante:** Manche Texte sagen „**höchstens** ein“ statt „genau ein“ Y-Wert, wegen Nullwerten und noch nicht erfasster Angaben: Ist Y leer, gibt es zum X-Wert keinen Y-Wert, aber nie zwei verschiedene. Beide Lesarten meinen dieselbe formale Bedingung.

FDs sind **Regeln der Miniwelt**; Beispieldaten können sie nur widerlegen. Oben passt zu jedem Datum genau eine CafeNr, trotzdem gilt Datum → CafeNr nicht: An einem Tag dürfen mehrere Cafés beliefert werden.

Mengenklammern lässt man meist weg (LiefNr, SortenNr → Menge_kg); X → A, B steht für X → A und X → B. **Trivial** (*trivial functional dependency*) ist X → Y bei Y ⊆ X, etwa {LiefNr, SortenNr} → SortenNr; Normalformen prüfen nur nicht-triviale FDs. Alle weiteren FDs folgen aus den **Armstrong-Axiomen** (*Armstrong's axioms*, Vertiefung): Reflexivität, Verstärkung, Transitivität; abgeleitet: Vereinigung, Zerlegung, Pseudotransitivität (t07-c008, t07-c037).

## Volle, partielle und transitive Abhängigkeit

- **Voll** (*full functional dependency*): X → Y gilt, aber für keine echte Teilmenge X' ⊊ X. Menge_kg hängt voll von {LiefNr, SortenNr} ab, denn eine Lieferung hat mehrere Sorten und eine Sorte mehrere Lieferungen.
- **Partiell** (*partial dependency*): Schon ein **echter Teil** von X bestimmt Y, z. B. {LiefNr, SortenNr} → Datum wegen LiefNr → Datum. Setzt eine mindestens zweiattributige Determinante voraus.
- **Transitiv** (*transitive dependency*): Z hängt transitiv von X ab, wenn es eine Attributmenge Y gibt mit (1) X → Y und Y → Z, (2) **nicht** Y → X, (3) Y in keinem Schlüsselkandidaten enthalten (meist ein Nichtschlüsselattribut), (4) Z weder in X noch in Y. Beispiel: SortenNr → FarmNr → Farmname; FarmNr ist Nichtschlüsselattribut und bestimmt die Sorte nicht (eine Farm liefert mehrere Sorten). Bedingung 3 trennt von partiell: In {LiefNr, SortenNr} → LiefNr → Datum ist das Zwischenglied ein Schlüsselteil, die Abhängigkeit also partiell. Bedingung 2 schließt aus, dass Y seinerseits X bestimmt (etwa eine eindeutige Steuernummer je Café); dann ist Y Schlüsselkandidat und es entsteht keine Redundanz.

**Notationsvariante (transitive Abhängigkeit):** Viele Darstellungen verlangen nur X → Y und Y → Z mit Y kein Schlüssel(kandidat) bzw. Nichtschlüsselattribut, ohne eigenes Y ↛ X. Für die Normalisierung ist das gleichwertig, denn dort ist X ein Schlüssel: Gälte Y → X, wäre Y selbst Schlüsselkandidat. Die Fassung mit Y ↛ X macht das nur ausdrücklich; beide sind als Antwort richtig.

**Notationsvariante (Pfeilsymbole):** Manche Texte schreiben die volle FD mit Doppelpfeil (X ⇒ Y) und haben auch für die transitive eigene Pfeile. Im Kurs heißt ⇒ immer „daraus folgt“ (FD-Definition, Armstrong-Axiome), ↠ steht für mehrwertige Abhängigkeiten (4NF); volle, partielle und transitive FDs schreiben wir mit → und nennen die Art in Worten. Prüfe in anderen Texten, was ein Doppelpfeil bedeutet.

## Attributhülle und Schlüsselkandidaten (Vertiefung)

Die **Attributhülle** (*attribute closure*) X⁺ enthält alle Attribute, die sich mit der FD-Menge F aus X herleiten lassen: Start mit X⁺ := X, dann für jede FD A → B mit A ⊆ X⁺ die Seite B hinzufügen, bis sich nichts mehr ändert. X → Y gilt genau dann, wenn Y ⊆ X⁺. X ist **Superschlüssel** (*superkey*), wenn X⁺ alle Attribute enthält, **Schlüsselkandidat** (Kandidatenschlüssel, *candidate key*), wenn zusätzlich kein Attribut weglassbar ist.

Für die Lieferliste gelten:

- F1: LiefNr → Datum, CafeNr
- F2: CafeNr → CafeName
- F3: SortenNr → Sortenname, FarmNr, Kilopreis
- F4: FarmNr → Farmname
- F5: LiefNr, SortenNr → Menge_kg

{LiefNr, SortenNr}⁺ umfasst über F1 bis F5 alle zehn Attribute, {LiefNr}⁺ und {SortenNr}⁺ nicht: {LiefNr, SortenNr} ist Schlüsselkandidat, und zwar der einzige, weil beide Attribute auf keiner rechten Seite stehen (Faustregeln: t07-c015).

Für jede Normalform nötig: Ein **Primattribut** (*prime attribute*) liegt in mindestens einem Schlüsselkandidaten, ein **Nichtschlüsselattribut** (*non-prime attribute*, auch Nichtprimattribut) in keinem. Hier sind nur LiefNr und SortenNr prim.

## Die Normalformen 0NF bis 3NF

### 0NF: unnormalisierte Form

Die Lieferliste ursprünglich, ein Lieferschein pro Zeile:

| LiefNr | Datum | Café | Positionen |
|---|---|---|---|
| L-501 | 03.03.2027 | C7 Café Bohne | S12 Bergnebel (F3 Finca Alta, 24,00 €/kg): 5 kg; S15 Rotblüte (F8 Las Nubes, 21,50 €/kg): 2 kg |
| L-502 | 04.03.2027 | C9 Rösterbar Süd | S12 Bergnebel (F3 Finca Alta, 24,00 €/kg): 3 kg |
| L-503 | 05.03.2027 | C7 Café Bohne | S20 Seeufer (F3 Finca Alta, 19,00 €/kg): 4 kg |

Typisch für die **unnormalisierte Form** (*unnormalized form*, UNF): **Wiederholungsgruppen** (*repeating groups*), also mehrere gleichartige Wertgruppen in einer Zelle (die Positionen) oder nummerierte Spalten wie Sorte1, Sorte2, und **nicht atomare Werte** („C7 Café Bohne“).

**Notationsvariante:** „0. Normalform“ (0NF) ist vor allem in deutschsprachigen Lehrtexten üblich; die Quellen sprechen von *unnormalisierter Form* (UNF) oder *Non-First-Normal-Form* (NF²). Vorsicht: NF² heißt wörtlich nur „nicht in erster Normalform“, bezeichnet aber auch **bewusst geschachtelte Relationen**, in denen ein Attributwert selbst eine Relation ist, wie objektrelationale Systeme sie erlauben. Dort ist die Schachtelung gewollt und kein Entwurfsfehler.

### 1NF: atomare Werte, keine Wiederholungsgruppen

**Definition:** Eine Relation ist in **erster Normalform** (1NF), wenn jedes Attribut einen festen, einheitlich typisierten **Wertebereich** (*domain*) hat (Kilopreis nur Dezimalzahlen, nicht auch „auf Anfrage“), dieser **unstrukturiert** ist (jeder Wert **atomar**: keine Menge, Liste, kein zusammengesetzter Datensatz, keine eingebettete Tabelle) und es **keine Wiederholungsgruppen** gibt, auch nicht als nummerierte Spalten.

**Schritt:** Jede Position erhält eine eigene Zeile, die Kopfdaten werden wiederholt, „C7 Café Bohne“ wird zu CafeNr und CafeName. Ergebnis ist die flache Tabelle aus „Anomalien“ mit Schlüssel {LiefNr, SortenNr}: Die 1NF beseitigt die Redundanz nicht, sie macht sie sichtbar. Ebenso üblich: die Wiederholungsgruppe gleich als eigene Relation auslagern, was einen Teil der 2NF vorwegnimmt.

**Notationsvariante:** Manche Definitionen verlangen für die 1NF zusätzlich, dass keine zwei Zeilen gleich sind bzw. ein Primärschlüssel festgelegt ist; andere zählen das nicht zur 1NF.

**Hinweis:** Was „atomar“ ist, hängt von der Verwendung ab: Eine Lieferadresse als ein Textfeld ist unproblematisch, solange nie nach Ort gesucht oder sortiert wird.

### 2NF: keine partiellen Abhängigkeiten

**Definition:** Eine Relation ist in **zweiter Normalform** (2NF), wenn sie in 1NF ist und jedes Nichtschlüsselattribut von **jedem** Schlüsselkandidaten voll funktional abhängt, also von keinem echten Teil eines Schlüsselkandidaten.

**Prüfung:** Nur Menge_kg hängt voll vom Schlüssel ab; Datum, CafeNr, CafeName hängen schon von LiefNr ab (F1, F2), die Sortenangaben samt Farmname schon von SortenNr (F3, F4). **Schritt:** Je partieller Abhängigkeit wandert die Determinante mit ihren abhängigen Attributen in eine eigene Relation (dort Primärschlüssel) und bleibt in der Ursprungsrelation als Fremdschlüssel:

- Lieferung(<u>LiefNr</u>, Datum, CafeNr, CafeName)
- Sorte(<u>SortenNr</u>, Sortenname, FarmNr, Farmname, Kilopreis)
- Position(<u>LiefNr → Lieferung, SortenNr → Sorte</u>, Menge_kg)

**Notationsvariante (wichtig):** Viele Darstellungen formulieren die 2NF über den **Primärschlüssel**. Daher stammt die Faustregel „einattributiger Primärschlüssel ⇒ 1NF-Relation automatisch in 2NF“ bzw. „2NF nur bei zusammengesetztem Schlüssel relevant“. Ist der Primärschlüssel der **einzige** Schlüsselkandidat (der häufigste Fall), stimmen beide Fassungen überein und die Faustregel ist richtig. Ein Unterschied entsteht nur bei einem zusätzlichen **zusammengesetzten Alternativschlüssel**: Nach der Kursfassung (alle Schlüsselkandidaten) kann ein Nichtschlüsselattribut partiell von ihm abhängen, und die Relation ist trotz einattributigem Primärschlüssel nicht in 2NF. In der Primärschlüssel-Fassung gelten die Attribute des Alternativschlüssels als Nichtschlüsselattribute, und dieselbe Abhängigkeit fällt meist erst bei der 3NF als transitive auf; die zerlegten Relationen sind am Ende dieselben. Präzise in beiden Fassungen: Sind **alle** Schlüsselkandidaten einattributig, ist eine 1NF-Relation in 2NF. Gib an, auf welche Fassung du dich stützt.

### 3NF: keine transitiven Abhängigkeiten

**Definition:** Eine Relation ist in **dritter Normalform** (3NF), wenn sie in 2NF ist und kein Nichtschlüsselattribut transitiv von einem Schlüsselkandidaten abhängt. Gleichwertig und oft schneller: Für jede nicht-triviale FD X → A ist X Superschlüssel **oder** A Primattribut.

**Prüfung:** LiefNr → CafeNr → CafeName und SortenNr → FarmNr → Farmname verletzen die 3NF. **Schritt:** Das transitiv abhängige Attribut wandert mit seiner direkten Determinante in eine eigene Relation; die Determinante bleibt als Fremdschlüssel:

- Cafe(<u>CafeNr</u>, CafeName)
- Lieferung(<u>LiefNr</u>, Datum, CafeNr → Cafe)
- Farm(<u>FarmNr</u>, Farmname)
- Sorte(<u>SortenNr</u>, Sortenname, Kilopreis, FarmNr → Farm)
- Position(<u>LiefNr → Lieferung, SortenNr → Sorte</u>, Menge_kg)

Probe: C7 umbenennen betrifft eine Zeile, Morgentau ist ohne Lieferung eintragbar, nach dem Löschen von L-501 bleiben Rotblüte und Las Nubes.

**Notationsvarianten:**

- Der Merksatz „Nichtschlüsselattribute hängen nur vom Schlüssel ab, nicht voneinander“ erfasst nicht jeden Fall: Eine Determinante aus Schlüsselteil **und** Nichtschlüsselattribut wirkt danach unauffällig. Beispiel: Position(<u>LiefNr, SortenNr</u>, Menge_kg, Verpackung, Versandart) mit {LiefNr, Verpackung} → Versandart (je Lieferung und Verpackungsart eine feste Versandart). Die Determinante ist kein Superschlüssel, Versandart nicht prim: 3NF verletzt.
- Manche Texte sprechen nur vom Primärschlüssel statt von allen Schlüsselkandidaten (siehe 2NF).
- Die Begründung „ein Nichtschlüsselattribut hängt transitiv vom Schlüssel ab“ ist gleichwertig zur Kursfassung; der Test über Superschlüssel und Primattribut ist nur schneller prüfbar.
- Manche Lehrtexte nennen die BCNF (siehe Ausblick) „dritte Normalform nach Boyce-Codd“ und die hier definierte 3NF „3NF nach Codd“. Schreibt ein solcher Text danach nur „3NF“, ist oft die strengere BCNF gemeint; prüfe, welche Definition hinter dem Kürzel steht.

## Verlustfreie Zerlegung und Abhängigkeitserhaltung

Jeder Normalisierungsschritt ist eine **Zerlegung** (*decomposition*, auch Dekomposition) in Projektionen mit zwei Zielen:

**Verlustfrei** (*lossless decomposition*, auch *lossless join*, verlustlos, verbundtreu): Der natürliche Verbund der Teile ergibt für jede zulässige Ausprägung genau die Ausgangsrelation: π_{R1}(r) ⋈ π_{R2}(r) = r. „Verlust“ heißt, dass zusätzliche **Scheintupel** (*spurious tuples*, unechte Tupel) entstehen, nicht dass Zeilen fehlen. **Kriterium für zwei Teile:** R1 ∩ R2 ist Superschlüssel von R1 oder R2. Gegenbeispiel: Gehen am 04.03. L-502 an C9 und L-504 an C7, liefert A(LiefNr, Datum) ⋈ B(Datum, CafeNr) für diesen Tag vier Tupel, darunter das Scheintupel (L-502, 04.03., C7). Richtig: (LiefNr, Datum) und (LiefNr, CafeNr).

**Abhängigkeitserhaltend** (*dependency preservation*, abhängigkeitstreu): Aus den FDs, die in den einzelnen Teilen gelten, lässt sich die ganze ursprüngliche FD-Menge herleiten; jede FD bleibt also innerhalb der Teile prüfbar.

**Formulierungsvariante:** Häufig wird einfacher verlangt, dass jede ursprüngliche FD vollständig in einem Teil liegt. Das ist ein hinreichender Spezialfall: Wer so zerlegt, ist auf der sicheren Seite; die Kursfassung erlaubt zusätzlich, dass sich eine FD erst aus den FDs mehrerer Teile herleiten lässt. Gegenbeispiel: Lieferung(LiefNr, Datum, CafeNr, CafeName) in (LiefNr, Datum, CafeNr) und (LiefNr, CafeName) ist verlustfrei, aber CafeNr → CafeName liegt in keinem Teil; das DBMS kann nicht verhindern, dass zwei Lieferungen an C7 verschiedene Café-Namen tragen. Richtig ist (CafeNr, CafeName).

Die 3NF ist immer verlustfrei **und** abhängigkeitserhaltend erreichbar, die BCNF immer verlustfrei, aber nicht immer abhängigkeitserhaltend.

## Denormalisierung

**Denormalisierung** (*denormalization*) nimmt die Normalisierung bewusst zurück: erst vollständig normalisieren, dann im physischen Entwurf gezielt Redundanz einführen, vor allem für schnelleres Lesen mit weniger Verbunden. Formen: Attribute zurückholen (Farmname in Sorte für die Etiketten-Druckliste), vorberechnete Aggregate (Gesamtmenge je Lieferung), Rücknahme der 1NF (formatierte Anschrift als ein Feld). Risiken, Alternativen (Index, materialisierte Sicht) und Dokumentationspflicht: t07-c029.

**Abgrenzung:** Den Kilopreis *zum Lieferzeitpunkt* in Position zu speichern, ist eine eigene Tatsache (SortenNr → Lieferpreis gilt nicht, der Listenpreis kann sich ändern). Manche Darstellungen nennen das trotzdem eine bewusste Abweichung von der Normalform; formal verletzt es keine.

## Ausblick: BCNF und 4. Normalform

Einordnen und an einem Beispiel erkennen genügt; der Schwerpunkt liegt bei 1NF bis 3NF.

**Boyce-Codd-Normalform** (BCNF): Für jede nicht-triviale FD X → A ist X Superschlüssel. Gegenüber der 3NF fällt die Ausnahme „A ist Primattribut“ weg; ein Unterschied entsteht nur bei sich überlappenden zusammengesetzten Schlüsselkandidaten. Beispiel: Bezug(Café, Sorte, Röster:in) mit Röster:in → Sorte und Café, Sorte → Röster:in. Schlüsselkandidaten {Café, Sorte} und {Café, Röster:in}, alles prim, also 3NF; Röster:in ist aber kein Superschlüssel, also keine BCNF. Die Zerlegung in (Röster:in, Sorte) und (Café, Röster:in) ist verlustfrei, doch Café, Sorte → Röster:in ist danach in keinem Teil prüfbar.

**4. Normalform** (4NF): BCNF, und jede nicht-triviale **mehrwertige Abhängigkeit** (*multivalued dependency*, MVD) X ↠ Y (zu einem X-Wert gehört eine von den übrigen Attributen unabhängige Menge von Y-Werten) hat einen Superschlüssel links. Beispiel: Lehrkraft(Kürzel, Sprache, Spezialkurs); Tom Berg mit Deutsch und Englisch sowie Nacht- und Strömungstauchen braucht vier Zeilen. Die Relation ist schlüsselvoll, also in BCNF, doch eine neue Sprache kostet zwei Zeilen. Lösung: (Kürzel, Sprache) und (Kürzel, Spezialkurs).

Die **5NF** betrifft Verbundabhängigkeiten (*join dependencies*), siehe t07-c036.

## Auf einen Blick

- Redundanz verursacht Einfüge-, Änderungs- und Löschanomalien.
- X → Y: gleiche X-Werte erzwingen gleiche Y-Werte (Regel der Miniwelt).
- Trivial: Y ⊆ X. Voll: kein echter Teil von X reicht. Partiell: ein echter Teil reicht. Transitiv: X → Y → Z, Y kein Schlüsselteil, Y ↛ X.
- Superschlüssel ⇔ X⁺ = alle Attribute; Schlüsselkandidat = minimaler Superschlüssel.
- 1NF: einheitlicher, unstrukturierter Wertebereich, atomare Werte, keine Wiederholungsgruppen.
- 2NF: kein Nichtschlüsselattribut hängt von einem echten Teil eines Schlüsselkandidaten ab.
- 3NF: keine transitive Abhängigkeit; Kurztest: X Superschlüssel oder A Primattribut.
- Zerlegungen verlustfrei (gemeinsame Attribute Schlüssel eines Teils), möglichst abhängigkeitserhaltend.
- Denormalisierung nur gezielt, begründet, mit Konsistenzsicherung.
- Ausblick: BCNF: jede Determinante Superschlüssel. 4NF: keine unabhängigen mehrwertigen Fakten. 5NF: Verbundabhängigkeiten.
- Schemata: Primärschlüssel <u>unterstrichen</u>, Fremdschlüssel mit Pfeil auf die Zielrelation.
