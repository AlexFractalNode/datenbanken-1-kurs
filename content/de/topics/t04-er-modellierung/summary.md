---
id: t04
lang: de
title: ER-Modellierung
order: 4
status: reviewed
reviews: [fach, aufgaben, leak]
sources:
  - id: wp-entity-relationship-modell
    ref: "Abschnitte „Begriffe“ (Grundlegende Komponenten; Besondere Sachverhalte: Grad, Kardinalität, schwache Entitätstypen, rekursive Beziehungen), „Beziehungen mit spezieller Semantik“ (Spezialisierung und Generalisierung mittels is-a: Teilmenge, total, partiell, disjunkt, überlappend; Aggregation und Zerlegung mittels is-part-of: Aggregat, Komponente, Rollen- und Mengenaggregation), „ER-Diagramme“ (Liste der Notationsformen: MC-Notation, (min,max)-Notation nach Abrial 1974)"
  - id: wpen-entity-relationship-model
    ref: "Sections „Components“ (entity sets, relationship sets as mathematical relations; roles; cardinalities: double line = total participation, look-across vs. same-side, Abrial (min,max)), „Related diagramming convention techniques“ (Crow's foot notation), Abschnitt zu Modellierungsproblemen (fan trap, chasm trap)"
  - id: oer-informatik-erm
    ref: "Abschnitte „Entitätstyp“, „Attribut“ (optional/verpflichtend), „Beziehungstyp“, „Wo steht welche Zahl? Kardinalitäten lesen“, „Feste Anzahlen und Optionalität“ (erweiterte Chen-Notation 1, C, N, M, NC, MC), „Besondere Beziehungstypen“, „Erweiterte Notationsmittel …“ (mehrwertige/abgeleitete Attribute, schwache Entitätstypen, schwacher Schlüssel), „Notation … nach Martin und Chen“, „Zeiträume und Verläufe: die Historie modellieren“, „Schlüssel im ER-Diagramm kennzeichnen“ (Fremdschlüssel nur auf Auftrag), „Typische Fehler“"
  - id: oer-informatik-relationenmodell
    ref: "Abschnitte „Transformationsschritte – Primärschlüssel wählen“ (Schlüsselkandidaten, natürlicher vs. künstlicher Schlüssel) und „Kardinalitäten in Fremdschlüssel transformieren“ (M:N mit zusammengesetztem Schlüssel)"
  - id: inf-schule-datenbanksysteme
    ref: "Entwurf von Datenbanken, Unterseite https://inf-schule.de/datenbanksysteme/ermodelle/kardinalitaet (je Leserichtung ein Satz; Unter- und Obergrenze), am 2026-11-05 live abgerufen; nicht im Quellen-Cache"
  - id: wp-schluessel-datenbank
    ref: "Abschnitte „Einführung“ (Superschlüssel), „Schlüsselkandidat“, „Primärschlüssel und Alternativschlüssel“, „Sekundärschlüssel“, „Stellvertretender Schlüssel“, „Fremdschlüssel“"
  - id: wp-normalisierung-datenbank
    ref: "Abschnitte zur zweiten und dritten Normalform (Begriff Nichtschlüsselattribut)"
  - id: wpen-database-normalization
    ref: "Section „Normal forms“ (non-prime attribute)"
  - id: wpen-relational-model
    ref: "Sections „Conceptualization – Constraints – Keys / Foreign keys“, „Set-theoretic formulation“ (relation as subset of a Cartesian product)"
  - id: watt-database-design-2e
    ref: "Kap. 8 The Entity Relationship Data Model (weak entity als existence-dependent). Direktabruf nicht möglich (HTTP 403), Angabe nur über Suchauszug geprüft; ergänzende Quelle, Kernaussagen anderweitig belegt"
  - id: wp-datenmodellierung
    ref: "Abschnitte „Verfahren“ (konzeptuelles Schema) und „Methoden“"
  - id: wp-unified-modeling-language
    ref: "Abschnitt „Spracheinheiten – Klassen“ (Multiplizität mit unterer und oberer Schranke)"
  - id: wp-temporale-datenbank
    ref: "Abschnitt „Kriterien“ (Gültigkeitszeit, Transaktionszeit, Zeitstempelung)"
  - id: wp-sql
    ref: "Abschnitt zu NULL (fehlender Wert)"
---

# ER-Modellierung

## Lernziele

Nach diesem Thema kannst du …

- die Bausteine eines ER-Modells (Entitätstyp, Attribut, Beziehungstyp, Schlüssel) benennen, in **Chen-Notation** zeichnen und jeweils mit einem eigenen Beispiel erklären,
- Kardinalitäten in Chen-Notation und in **(min,max)-Notation** angeben und in beide Richtungen umrechnen, auch ohne Anforderungstext nach der Standardkonvention des Kurses (Detail-Seite einer 1:n-Beziehung (1,1), sonst min = 0),
- schwache Entitätstypen, Existenzabhängigkeit, Teilnahmebeschränkung, Rollen, rekursive und n-äre Beziehungen erkennen und darstellen,
- Generalisierung/Spezialisierung und Aggregation (Teil-Ganzes) einsetzen und auseinanderhalten,
- Zeitbezug (Historie über Gültigkeitszeiträume) im Modell abbilden,
- aus einem Text oder aus Beispieltabellen ein ER-Diagramm erstellen, ein gegebenes Diagramm lesen und Modellierungsfehler finden.

## Wozu ein ER-Modell?

Das *Entity-Relationship-Modell* (ER-Modell, ERM; deutsch auch *Gegenstands-Beziehungs-Modell*) beschreibt einen Ausschnitt der realen Welt, die *Miniwelt*, auf der **konzeptuellen Ebene**: Welche Dinge gibt es, welche Eigenschaften haben sie, wie hängen sie zusammen? Tabellen, Datentypen und DBMS kommen erst bei der Überführung ins relationale Schema hinzu (t06). Ein ER-Modell besteht aus dem Diagramm (ERD) und einer kurzen textlichen Beschreibung; ergänzt um Generalisierung, Aggregation u. Ä. heißt es oft *erweitertes ER-Modell* (EERM).

Durchgehendes Beispiel ist eine **Imkerei**: Imker:innen betreuen Bienenvölker, kontrollieren sie und stellen sie an Standorten auf.

## Entität, Entitätstyp und Attributarten

Eine **Entität** (*entity*) ist ein einzelnes, eindeutig unterscheidbares Objekt der Miniwelt, etwa Bienenvolk Nr. 17. Gleichartige Entitäten bilden einen **Entitätstyp** (*entity type*), hier `Bienenvolk`; die aktuell vorhandenen Entitäten eines Typs heißen **Entitätsmenge** (*entity set*). Im Diagramm: **Rechteck**, Name im Singular.

**Attribute** beschreiben Eigenschaften eines Entitäts- oder Beziehungstyps und hängen als **Ellipse** daran. Jedes Gegensatzpaar beantwortet eine eigene Frage; ein Attribut hat aus jeder Zeile genau eine Eigenschaft:

| Frage | Gegensatzpaar | Beispiel (Imker:in) | Darstellung |
|---|---|---|---|
| Hat der Wert Teile? | **einfach/atomar** vs. **zusammengesetzt** | Geburtsdatum vs. Name = Vorname + Nachname | Ellipse vs. Ellipse mit Unter-Ellipsen |
| Wie viele Werte je Entität? | **einwertig** vs. **mehrwertig** | Geburtsdatum vs. Telefon (Festnetz, Handy) | Ellipse vs. doppelte Ellipse |
| Gespeichert oder berechnet? | **gespeichert** vs. **abgeleitet** | Geburtsdatum vs. Alter | Ellipse vs. gestrichelte Ellipse |
| Muss ein Wert vorhanden sein? | **Pflicht** vs. **optional** | Name vs. Mitgliedschaft im Imkerverein | kein einheitliches Symbol, z. B. „(0,1)“ oder „opt.“ |

Ob ein Attribut Pflicht ist, legt die Anforderungsanalyse fest; in der Tabelle wird ein fehlender Wert `NULL`, Pflichtattribute werden `NOT NULL`.

![Grundmodell Imkerei in Chen-Notation mit einfachen, zusammengesetzten, mehrwertigen und abgeleiteten Attributen](diagrams/imkerei-grundmodell.dot)

**Notationsvariante:** Manche Quellen zählen auch Sammelattribute wie eine Adresse (Straße, PLZ, Ort) zu den mehrwertigen und zeichnen sie mit doppelter Ellipse. Dieser Kurs trennt streng: *mehrwertig* = mehrere Werte derselben Art, *zusammengesetzt* = ein Wert aus mehreren Teilen.

**Entität oder Attribut?** Eigener Entitätstyp wird eine Information, wenn sie selbst Eigenschaften hat, an Beziehungen teilnimmt oder als einheitliche Auswahlliste gepflegt werden soll.

## Schlüsselarten

Ein Schlüssel identifiziert jede Entität eines Typs eindeutig; im ER-Diagramm wird er **unterstrichen** (zusammengesetzt: alle beteiligten Attribute).

- **Superschlüssel**: jede eindeutige Attributmenge, auch mit überflüssigen Attributen, z. B. {Volk-Nr., Bienenrasse}.
- **Schlüsselkandidat**: ein **minimaler** Superschlüssel; es kann mehrere geben (Volk-Nr., amtliche Stockkarten-Nr.).
- **Primärschlüssel**: der ausgewählte Kandidat, möglichst kurz und unveränderlich; die übrigen heißen **Alternativschlüssel**. **Variante:** Manche Darstellungen nennen sie auch *Sekundärschlüssel*. Andere verstehen unter Sekundärschlüssel allgemeiner jedes Suchattribut, das nicht eindeutig sein muss. Im Zweifel „Alternativschlüssel“ verwenden.
- **Nichtschlüsselattribut**: kommt in keinem Kandidaten vor (z. B. Bienenrasse), Gegenstück Schlüsselattribut; wichtig für die Normalisierung (t07).
- **Surrogatschlüssel** (künstlich): Attribut ohne fachliche Bedeutung, wenn kein natürlicher Kandidat stabil, kurz und immer vorhanden ist; der fachliche Schlüssel (*natural key*) bleibt eindeutiges Attribut.
- **Fremdschlüssel** (Ausblick): **Konvention:** nicht ins ER-Diagramm, denn der Beziehungstyp drückt die Verbindung schon aus; er entsteht bei der Überführung (t06), auf ausdrücklichen Auftrag markiert man ihn (z. B. „FK“). Manche Beispieldiagramme zeigen die Schlüssel der Partner zusätzlich am abhängigen Typ oder an der Beziehung. Prüfe dann, ob das als Vorgriff auf die Überführung gemeint ist.

## Beziehungstypen und Kardinalitäten in Chen-Notation

Eine **Beziehung** verbindet konkrete Entitäten („Imkerin Lea betreut Volk 17“); gleichartige Beziehungen bilden einen **Beziehungstyp** (auch *Relationstyp*), gezeichnet als **Raute**. Ein Attribut wie „betreut seit“ beschreibt das Paar und gehört an die Raute; bei 1:n könnte es technisch auch an der n-Seite stehen.

**Formale Sicht.** Die *Beziehungsmenge* ist eine Teilmenge des kartesischen Produkts der Entitätsmengen: `betreut ⊆ Imker:in × Bienenvolk`. Dasselbe Tupel kommt darum höchstens **einmal** vor; Wiederholungen derselben Kombination brauchen einen eigenen Entitätstyp (siehe Zeitbezug). Identifiziert wird eine Beziehung durch die Schlüssel der Partner (m:n: deren Kombination, 1:n: Schlüssel der n-Seite, 1:1: einer der beiden); gezeichnet wird er nicht.

Die **Kardinalität** gibt an, mit wie vielen Partnern eine Entität **höchstens** verbunden ist: **1:1**, **1:n**, **n:1** (gezeichnet wie 1:n, beim Umrechnen zählt die Seite) und **m:n**.

**Leseregel Chen (*look-across*):** Die Angabe bei A sagt, wie viele A-Entitäten zu **einer** Entität am anderen Ende gehören: die „1“ bei `Imker:in` (ein Volk hat höchstens eine Imker:in), das „n“ bei `Bienenvolk`. Prüfe immer **beide** Richtungen. Den Beziehungsnamen wählt man als Verb in Leserichtung (links nach rechts, oben nach unten), sonst zeigt ein Pfeil die Richtung.

**Teilnahmebeschränkung** (*participation constraint*). Ob jede Entität teilnehmen *muss*, zeigt die **Doppellinie** zwischen Rechteck und Raute (**totale** Teilnahme, *total participation*, min ≥ 1); eine einfache Linie heißt dann **partiell** (min = 0). Das gilt nur in Diagrammen, die Teilnahme durchgängig kennzeichnen; sonst gilt die Standardkonvention unten. Beispiel: Jedes Volk *muss* betreut werden, eine Imker:in darf ohne Volk sein.

![Teilnahmebeschränkung: Doppellinie bei totaler, einfache Linie bei partieller Teilnahme](diagrams/teilnahme-imkerei.dot)

**Achtung:** „total/partiell“ heißt auch eine Eigenschaft der Spezialisierung. Sag dazu, ob du eine **Beziehung** oder eine **is-a-Hierarchie** meinst.

**Modifizierte Chen-Notation (MC-Notation)** schreibt die Optionalität an die Kante: `1` (genau eins), `c` (kein oder eins), `m` bzw. `n` (mindestens eins), `mc` bzw. `nc` (beliebig viele, auch keins); feste Obergrenzen dürfen als Zahl stehen. **Notationsvarianten:** Der Name schwankt zwischen „modifiziert“ (MC-Notation), „erweitert“ und Namen nach den Symbolen (z. B. „1-c-m-mc-Notation“). Manche schreiben `cn` statt `nc`. Vor allem bedeutet das Viele-Symbol nicht überall dasselbe: In der MC-Notation heißt `m`/`n` „mindestens eins“, in anderen Darstellungen schließt dasselbe Symbol die Null ein. Lies bei fremden Diagrammen deshalb zuerst die Legende.

## (min,max)-Notation und Umrechnung zur Chen-Notation

Die **(min,max)-Notation** (J.-R. Abrial, 1974) fragt: *An wie vielen Beziehungen dieses Typs nimmt eine Entität mindestens und höchstens teil?* Die Angabe steht **beim eigenen Entitätstyp** (*same-side*). Für „beliebig viele“ sind `n`, `m` und `*` gleichwertig, auch `(0,*)`, `(0:*)` und `[0;*]` meinen dasselbe.

![Dieselbe Beziehung in Chen-Notation und in (min,max)-Notation](diagrams/kardinalitaet-chen-vs-minmax.dot)

Im Beispiel steht `(0,*)` bei Imker:in und `(1,1)` bei Bienenvolk, die Chen-„1“ dagegen bei Imker:in: Bei binären Beziehungen erscheinen die Obergrenzen **vertauscht**.

**Umrechnungsregeln (binär, A — R — B):**

1. **Chen → (min,max):** Die Chen-Angabe bei **B** wird zum **max** bei **A**, und umgekehrt.
2. **Untergrenzen** aus dem Text („muss“, „genau“, „mindestens“ → ≥ 1; „kann“, „höchstens“, „auch keine“ → 0) oder der Doppellinie, sonst nach der Standardkonvention.
3. **(min,max) → Chen:** max bei A wird zur Angabe bei B (max > 1 → n/m oder feste Zahl). Das min geht verloren, außer mit Doppellinie oder MC-Notation.

**Standardkonvention dieses Kurses für reine Chen-Kardinalitäten** (ohne Text, Doppellinie oder MC-Symbole):

| Chen (A : B) | (min,max) bei A | (min,max) bei B |
|---|---|---|
| 1 : 1 | (0,1) | (0,1) |
| 1 : n (A Master, B Detail) | (0,*) | **(1,1)** |
| n : 1 (A Detail, B Master) | **(1,1)** | (0,*) |
| m : n | (0,*) | (0,*) |

Eine Detail-Entität gehört standardmäßig zu **genau einem** Master; Ausnahmen werden ausdrücklich angegeben (Text, `c`, Teilnahme). Bei 1:1 und m:n gibt es kein Detail, daher min = 0. Mit „ein Volk kann vorübergehend ohne Imker:in sein“ wird Bienenvolk (0,1). Legt eine Aufgabe etwas anderes fest, gilt die Aufgabe.

**Variante anderer Quellen (nicht Kursstandard):** Manche Darstellungen setzen bei fehlenden Angaben überall min = 0 an, also auch für die Detail-Seite einer 1:n-Beziehung (0,1). Sie begründen das damit, dass reine Chen-Notation nichts über Pflicht aussagt. Wenn dir diese Lesart begegnet, erkennst du sie daran, dass die Quelle es so ausdrücklich festlegt. In diesem Kurs und in den Aufgaben gilt die Tabelle oben.

**Davon getrennt: die MC-Notation**, deren Symbole eigene Untergrenzen tragen (gilt **nur** für MC-Angaben):

| MC-Angabe bei B | 1 | c | m bzw. n | mc bzw. nc |
|---|---|---|---|---|
| (min,max) bei A | (1,1) | (0,1) | (1,n) | (0,n) |

Dasselbe Zeichen ergibt je nach Notation also eine andere Untergrenze; schreib dazu, welche Notation du liest.

**Bei n-ären Beziehungen** hilft Vertauschen nicht: Chen zählt X je fester *Kombination* der übrigen Partner, (min,max) die Beziehungen eines X.

**Weitere Notationen:** **Krähenfuß** (Martin): Strich = 1, Gabel = viele, Kreis = optional, keine Raute. **UML-Multiplizitäten** (`0..1`, `1..*`, `*`) haben Unter- und Obergrenze, stehen aber wie Chen **gegenüber**.

## Schwache Entitätstypen, Existenzabhängigkeit und Rollen

**Existenzabhängigkeit** heißt **min ≥ 1** bei A: Eine A-Entität existiert nur mit mindestens einem B-Partner. Einseitig: Bienenvolk (1,1), Imker:in (0,n); wechselseitig: beide Seiten min ≥ 1, dann werden die Partner gemeinsam angelegt.

Ein **schwacher Entitätstyp**
1. ist **existenzabhängig** von einem **identifizierenden (starken) Entitätstyp**, dem Besitzer (*owner*; in Formularen *Master* und *Detail*),
2. ist nur **zusammen mit dem Schlüssel des Besitzers** identifizierbar und
3. hat darum nur einen **partiellen Schlüssel** (auch *Partialschlüssel*).

Die Verbindung zum Besitzer ist die **identifizierende Beziehung**. **Quellenvarianten:** Manche Lehrbücher definieren den schwachen Typ allein über die Existenzabhängigkeit, andere allein über die geliehene Identifikation. Nenne in Prüfungen beide Merkmale. Die Umkehrung gilt nicht: Ein Bienenvolk ist existenzabhängig von seiner Imker:in, hat aber mit der Volk-Nr. einen eigenen Schlüssel. Es ist deshalb **nicht** schwach.

Beispiel: Eine **Durchsicht** gibt es nur zu einem Volk; eindeutig ist erst `Volk-Nr. + Datum`, das Datum ist der partielle Schlüssel.

![Schwacher Entitätstyp Durchsicht mit identifizierender Beziehung](diagrams/schwache-entitaet-durchsicht.dot)

Notation: **doppelter Rahmen**, **doppelte Raute**, Doppellinie beim schwachen Typ, partieller Schlüssel **gestrichelt unterstrichen**. Vom Besitzer aus fast immer 1:n, jede schwache Entität hat genau einen Besitzer: (1,1).

Eine **Rolle** gibt an, in welcher Funktion ein Entitätstyp teilnimmt (Name an der Kante); Pflicht, sobald derselbe Typ mehrfach beteiligt ist.

## Rekursive und n-äre Beziehungen

Der **Grad** (*degree*, Stelligkeit) ist die **Anzahl der beteiligten Entitätstypen**: binär (2) ist der Normalfall, ternär (3) und mehr selten. **Begriffsfalle:** Manche Quellen nennen den Grad auch „Komplexität“. Andere meinen mit „Grad“ oder „Komplexität“ die Kardinalität (1:n usw.), also etwas ganz anderes. Achte auf den Zusammenhang.

- **Rekursive (reflexive) Beziehung:** Ein Entitätstyp ist über zwei **Rollen** mit sich selbst verbunden; nach dieser Zählung *unär* (Grad 1), wer die Rollen zählt, kommt auf 2, viele Darstellungen führen sie deshalb als eigene Kategorie. Beispiel Tierheim: „Tier *ist Mutter von* Tier“, Rolle **Mutter** (Chen 1, `(0,n)`), Rolle **Jungtier** (Chen n, `(0,1)`). Bei **hierarchischen** Rekursionen bekommen **beide** Rollen min = 0, sonst gäbe es keine Wurzel; bei symmetrischen ohne Hierarchie (Doppelpartner:in) kann min ≥ 1 zulässig sein.
- **n-äre Beziehung:** Eine Raute verbindet drei oder mehr Entitätstypen, z. B. „Eine Imker:in setzt an einem Standort ein bestimmtes Mittel gegen Varroa-Milben ein.“ Drei binäre Beziehungen verlieren die Dreierkombination (**nicht verlustfrei**). Gleichwertig ist ein Entitätstyp `Behandlung` mit drei binären Beziehungen, der zusätzlich ein Datum tragen kann.

![Generalisierung Tier mit Subtypen Hund und Katze sowie rekursive Beziehung „ist Mutter von“ mit Rollen](diagrams/generalisierung-tierheim.dot)

## Generalisierung/Spezialisierung und Aggregation

**Generalisierung** fasst Gemeinsames in einem **Obertyp** zusammen (bottom-up), **Spezialisierung** leitet **Untertypen** mit zusätzlichen Eigenschaften ab (top-down); die Beziehung heißt **is-a** („Hund *ist ein* Tier“). Subtypen sind eine **Teilmenge** des Obertyps, **erben** Schlüssel, Attribute und Beziehungen und sind **einseitig existenzabhängig** vom Obertyp. Manche Darstellungen nennen sie deshalb „schwach“; anders als der schwache Entitätstyp oben übernehmen sie aber den ganzen Schlüssel und haben keinen partiellen.

Das ursprüngliche Chen-Modell hat für is-a kein eigenes Symbol. Dieser Kurs zeichnet ein **Dreieck** mit „is-a“; andere Diagramme verwenden eine Raute mit „is-a“ oder einen Kreis.

Zwei unabhängige Eigenschaften (total/partiell auch *vollständig/unvollständig*):

| | **disjunkt**: höchstens ein Subtyp | **überlappend**: mehrere möglich |
|---|---|---|
| **total**: jede Entität in einem Subtyp | Bienenvolk ist Wirtschaftsvolk oder Ableger | Vereins-Ansprechperson ist Vorstand und/oder Bienensachverständige:r |
| **partiell**: auch ohne Subtyp | Tierheim: Hund, Katze, Kaninchen nur als „Tier“ (wie im Diagramm) | Imker:in kann Kursleiter:in und/oder Gutachter:in sein |

**Aggregation** meint hier die **Teil-Ganzes-Beziehung** (*is-part-of*): **Komponenten** bilden ein **Aggregat**, der umgekehrte Blick heißt **Zerlegung**. Eine *Beute* (Bienenkasten) besteht aus Boden, Deckel und Zargen; eine Zarge *ist* keine Beute, sondern *Teil* davon. Eine der Kursquellen unterscheidet **Rollenaggregation** (verschiedenartige Teile je höchstens einmal, Boden und Deckel, je 1:c) und **Mengenaggregation** (viele gleichartige Teile, Zargen, 1:nc). Gezeichnet als beschriftete Raute mit Kardinalitäten; kombinierbar mit is-a (`Zarge` → `Brutraumzarge`, `Honigraumzarge`, disjunkt und total).

![Teil-Ganzes-Hierarchie (is-part-of) einer Beute mit Rollen- und Mengenaggregation, kombiniert mit einer is-a-Spezialisierung der Zarge](diagrams/aggregation-imkerei.dot)

**Lesehinweis für fremde Diagramme:** In englischsprachigen EER-Darstellungen steht „aggregation“ teils für etwas anderes. Dort wird ein Beziehungstyp samt seinen Entitätstypen eingerahmt und nimmt als Einheit an einer weiteren Beziehung teil. Diese Lesart ist in den Quellen dieses Kurses nicht belegt und wird hier nicht verwendet. Erkennbar ist sie am Rahmen um Raute und Rechtecke.

## Zeitbezug im ER-Modell

Ein einfaches ER-Modell zeigt nur den **aktuellen Zustand**: Bei „Bienenvolk *steht an* Standort“ (n:1) überschreibt jede Wanderung die alte Zuordnung. Für einen Verlauf (**Historisierung**):

1. **Zuordnung als eigener Entitätstyp** mit **Gültigkeitszeitraum**: `Standortwechsel` (`von`, `bis`), je 1:n mit Volk und Standort. Weil sich (Volk, Standort) wiederholen darf, braucht er einen künstlichen Schlüssel oder wird schwacher Typ von `Bienenvolk` mit partiellem Schlüssel `von`.
2. **Zeit als eigener Entitätstyp** in einer ternären Beziehung: Eine Rückkehr ergibt ein neues Tupel (Volk, Standort, *anderer* Zeitraum).

**Nicht gleichwertig: Zeitattribute an einer m:n-Raute**, denn ein Attribut kann zwei Beziehungen mit demselben Paar nicht unterscheiden; das taugt nur, wenn sich jedes Paar höchstens einmal ergibt. Manche Darstellungen erlauben sie trotzdem, wenn ausdrücklich vereinbart ist, dass `von` zum Schlüssel der Beziehung gehört. Das ist dann eine vereinfachende Notationserweiterung und keine Folge der Mengensicht.

Ein leeres `bis` kennzeichnet die **aktuelle** Zuordnung. Was das Diagramm nicht zeigt, steht als Zusatzbedingung daneben („Zeiträume eines Volks überschneiden sich nicht“). Modelliert wird meist nur die **Gültigkeitszeit** (reale Welt), nicht die **Transaktionszeit** (Speicherung); beide zusammen heißen *bitemporal*.

## ER-Modell aus Text erstellen, lesen und prüfen

**Erstellen:** Substantive markieren (*Nominalextraktion*; mit eigenen Eigenschaften oder Beziehungen ein Entitätstyp), Schlüssel festlegen, Verben als Beziehungstypen, Kardinalitäten **in beiden Richtungen** (*muss, genau, mindestens* vs. *kann, höchstens, auch keine*), Attribute einordnen (Entität oder Raute, Pflicht oder optional). Sonderfälle: „zwei Arten von …“ (is-a), „besteht aus“ (Teil-Ganzes), „Nr. innerhalb von …“ (schwach), „… von anderen …“ (Rekursion), „bisherige“, „von … bis“ (Zeit).

**Aus Beispieltabellen:** Gemeinsam leere Spaltengruppen deuten auf Subtypen, wiederholte Werte mit eigenen Zusatzspalten auf einen Entitätstyp. Untergrenzen lassen sich aus Stichproben **nicht** sicher ablesen.

**Prüfen:** keine Verbindung Rechteck–Rechteck oder Raute–Raute; jede Raute mindestens zwei Kanten, jedes Attribut genau eine Verbindung; ein Beziehungstyp ist eindeutig über **Name plus verbundene Entitätstypen**; nichts isoliert oder unbenannt, jede Anforderung wiederzufinden. Eine Beziehung in einem Zyklus ist **redundant**, wenn sie aus den anderen folgt und nichts anderes bedeutet.

**Lesen:** Je Beziehungstyp zwei Sätze mit Unter- und Obergrenze: „Jedes Bienenvolk wird von **genau einer** Imker:in betreut. Eine Imker:in betreut **keins bis beliebig viele** Völker.“

## Auf einen Blick

- Rechteck = Entitätstyp, Raute = Beziehungstyp, Ellipse = Attribut, Schlüssel unterstrichen; doppelt = mehrwertig, gestrichelt = abgeleitet.
- Superschlüssel ⊇ Schlüsselkandidat ⊇ Primärschlüssel; Fremdschlüssel erst im Relationenmodell.
- Chen liest **gegenüber** (nur Obergrenzen), (min,max) am **eigenen** Typ; Kursstandard 1:n → Master (0,*), Detail (1,1), sonst min = 0; MC-Symbole tragen eigene Untergrenzen.
- Schwach = existenzabhängig + Besitzerschlüssel nötig + partieller Schlüssel.
- Rekursion braucht Rollen; n-är nicht in binär zerlegen.
- is-a: Subtyp ⊆ Obertyp, total/partiell × disjunkt/überlappend; is-part-of = Aggregation.
- Historie über eigenen Entitätstyp, nicht über Attribute an der Raute.
