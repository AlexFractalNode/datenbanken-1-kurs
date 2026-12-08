---
id: t08
lang: de
title: Relationale Algebra
order: 8
status: reviewed
reviews: [fach, aufgaben, leak]
sources:
  - id: wp-relationale-algebra
    ref: "Abschnitte „Allgemein“ (prozedurale Sprache vs. deskriptive Kalküle, Codds Zielsetzung), „Operationen“ (Mengenoperationen mit Typkompatibilität, Kartesisches Produkt als eigener Abschnitt, Projektion, Selektion, Join mit Equi-, Natural, Semi, Outer und Anti Join inkl. SQL-Entsprechung „not exists“ (Beleg 1 für die Herleitung Semi-Join ↔ EXISTS im Abschnitt „Übersetzung nach SQL“), Funktionsschreibweisen JOIN/NATURALJOIN/LEFTOUTERJOIN, Umbenennung mit ρ[neu←alt] und linear R[alt→neu], Division), „Minimalität und Vollständigkeit“, „Erweiterungen – Nullwerte, Multimengensemantik“"
  - id: wpen-relational-algebra
    ref: "Sections „Set operators“ (union, difference and Cartesian product taken from set theory; union compatibility = same set of attributes; disjoint headers for the product), „Projection“, „Selection“, „Rename“, „Outer joins“, „Use of algebraic properties for query optimization“ (disjunction as union of selections, selection and intersection, projection and union/difference)"
  - id: wpen-relational-model
    ref: "Abschnitt zu Anfragen: relationale Algebra und relationaler Kalkül als zwei Wege, Anfragen zu formulieren; deklarativer Grundgedanke des Modells"
  - id: wikibooks-relationenalgebra-und-sql
    ref: "Unterseiten „Einleitung“ (Abgeschlossenheit, Sicherheit gegenüber Kalkülen), „Selektion (Restriktion)“, „Projektion“, „Umbenennung“, „Kartesisches Produkt“, „Join“ (Equi-, Natural-, Semi-, Outer-Join), „Mengenoperationen“ (jeweils Definition, Beispiel, SQL)"
  - id: wp-relation-datenbank
    ref: "Abschnitte „Relationen als Tabellen“ und „Definition“ (Relation als Menge, Grad, Kardinalität)"
  - id: wp-join-sql
    ref: "Abschnitte „Kartesisches Produkt (CROSS JOIN)“, „Innerer Verbund“, „NATURAL JOIN“, „JOIN ... USING ...“, „JOIN ... ON ...“, „Äußerer Verbund (OUTER JOIN)“"
  - id: wpen-join-sql
    ref: "Sections „Cross join“, „Inner join“ (Equi-join, Natural join), „Outer join“ (Beispiel, in dem Left, Right und Full verschiedene Zeilen liefern; Primär-/Fremdschlüssel im Beispielschema)"
  - id: wikibooks-en-relational-database-design
    ref: "Chapter „Retrieving data“, section „Relational Algebra“ (u. a. Division)"
  - id: firebird-30-language-reference
    ref: "Kap. 6.1 SELECT: 6.1.4 Joins (NATURAL, USING, OUTER, CROSS), 6.1.8 UNION; DISTINCT in der Spaltenliste; Kap. 4 Prädikate EXISTS und IN"
  - id: postgresql-17-docs-sql
    ref: "Kap. 7 Queries: 7.2.1.1 Joined Tables, 7.4 Combining Queries (UNION, INTERSECT, EXCEPT; union compatible = gleiche Spaltenzahl, verträgliche Typen); 9.24 Subquery Expressions (EXISTS wahr, sobald die Unterabfrage mindestens eine Zeile liefert, Beleg 2 für die Herleitung Semi-Join ↔ EXISTS; IN; NOT IN bei NULL)"
  - id: wpen-join-relational-algebra
    ref: "Sections „Semijoin“ (R ⋉ S: Tupel von R mit Partner, nur Attribute von R; Symbol ⋊ für die rechte Richtung), „Antijoin“ (R ▷ S = R − (R ⋉ S), Schreibweise als ⋉ mit Querstrich), „θ-join and equijoin“, „Natural join“"
---

# Relationale Algebra

## Lernziele

Nach diesem Thema kannst du …

- die Algebra vom Relationenkalkül abgrenzen und ihre Operatoren nach Stelligkeit und Herkunft (mengen-/relationenorientiert) einteilen,
- σ, π, ρ, ×, ⋈, ⟕/⟖/⟗, ⋉/⋊, ∪, ∩, −, ÷ in Standard- und Variantennotation lesen und an eigenen Beispielen erklären,
- Ausdrücke von Hand auswerten (Ergebnistabelle mit Attributen), in Worten beschreiben und aus Anfragen (geschachtelte) Ausdrücke und Operatorbäume bilden,
- Ausdrücke äquivalent umformen, vor allem Selektionen früh, und das begründen,
- zwischen Algebra und SQL übersetzen und dabei Mengen von Multimengen unterscheiden.

## Grundlage: Relationen sind Mengen

Die *relationale Algebra (relational algebra)* ist eine formale Anfragesprache: Jeder Operator macht aus einer oder zwei Relationen wieder eine Relation, daher sind Operatoren beliebig schachtelbar (Abgeschlossenheit); jede Anfrage kombiniert endlich viele Grundoperatoren zu einem endlichen Ergebnis. Codd entwarf sie mit dem relationalen Modell, damit Nutzer die interne Speicherung nicht kennen müssen.

### Algebra und Relationenkalkül

Die **Algebra** ist **prozedural**: `π_{name}(σ_{stufe='Profi'}(Mitglied))` gibt die Rechenschritte an. Der *Relationenkalkül (relational calculus)* ist **deklarativ**: Er nennt nur die Bedingung an die Ergebnistupel, ohne Rechenweg. SQL ist überwiegend deklarativ, wird intern aber in Algebra übersetzt.

### Einteilung der Operatoren

- **nach Stelligkeit:** *unäre* Operatoren haben eine Eingaberelation, *binäre* zwei (×, alle Joins, ∪, ∩, −, ÷). Als unäre nennt der Kursstandard σ und π; ρ ist ebenfalls einstellig, wird aber nicht in jeder Einteilung mitgezählt, weil es nur Namen ändert. Wer ρ als dritten unären Operator nennt, liegt nicht falsch.
- **nach Herkunft:** *mengenorientierte* Operatoren stammen aus der Mengenlehre und betrachten Tupel als Ganzes (∪, ∩, −). *Relationenorientierte* nutzen die Attributstruktur (σ, π, ρ, ×, Joins, ÷).

**Zuordnung des Kreuzprodukts:** Im Kursstandard, der auch für die Klausur gilt, zählt × zu den **relationenorientierten** Operatoren, weil es Tupel zu längeren Tupeln zusammensetzt und das Schema ändert. *Variante:* Andere Darstellungen zählen × zu den mengenorientierten Operatoren, weil es aus dem kartesischen Produkt der Mengenlehre kommt. Wer diese Variante verwendet, sollte die Zuordnung kurz begründen.

### Relationen als Mengen

Eine *Relation* ist eine **Menge** von *Tupeln (tuples)* über festen Attributen: **keine Duplikate**, **keine Reihenfolge**. Die Zahl der Attribute heißt *Grad (degree)*, die der Tupel *Kardinalität*. SQL arbeitet mit *Multimengen (multisets, bags)*: Gleiche Zeilen dürfen mehrfach vorkommen, wenn kein Schlüssel das verhindert, und `SELECT` entfernt sie nur mit `DISTINCT`. Exakt gleich sind SQL und Algebra nur ohne Duplikate.

### Laufendes Beispiel: Vereinssternwarte

Schlüsselattribute sind fett.

`Mitglied(`**mnr**`, name, stufe)`

| mnr | name | stufe |
| --- | --- | --- |
| 1 | Ada | Profi |
| 2 | Ben | Neuling |
| 3 | Cem | Profi |
| 4 | Dana | Neuling |

`Teleskop(`**tnr**`, modell, oeffnung)`, Öffnung in cm

| tnr | modell | oeffnung |
| --- | --- | --- |
| T1 | Refraktor | 15 |
| T2 | Dobson | 40 |
| T3 | Schmidt-Cassegrain | 28 |

`Sitzung(`**mnr, tnr, objekt**`)`: Wer hat mit welchem Teleskop was beobachtet?

| mnr | tnr | objekt |
| --- | --- | --- |
| 1 | T2 | Saturn |
| 1 | T3 | Orionnebel |
| 2 | T2 | Mond |
| 3 | T2 | Saturn |

## Selektion, Projektion, Umbenennung

### Selektion σ

Die *Selektion (selection)*, auch *Restriktion*, `σ_{Bedingung}(R)` filtert **Zeilen** (Attribut gegen Konstante oder Attribut, verknüpft mit ∧, ∨, ¬); Grad gleich, Kardinalität ≤ |R|. `σ_{stufe='Profi'}(Mitglied)` liefert Ada und Cem. Geprüft wird **jedes Tupel einzeln**: `σ_{tnr='T2' ∧ tnr='T3'}(Sitzung)` ist immer leer, obwohl Ada beide Teleskope benutzt hat.

### Projektion π

Die *Projektion (projection)* `π_{Attributliste}(R)` wählt **Spalten**; gleich gewordene Tupel bleiben einmal. `π_{objekt}(Sitzung)` = {Saturn, Orionnebel, Mond}; `SELECT objekt FROM sitzung` liefert vier Zeilen, erst `SELECT DISTINCT` entspricht π.

Geschachtelt wird von innen nach außen: `π_{name}(σ_{stufe='Profi'}(Mitglied))` = {Ada, Cem}; andersherum fehlt `stufe` (typische Fehler Nr. 7).

### Umbenennung ρ

ρ ändert Namen, nicht Inhalte: `ρ_{neu←alt}(R)` ein Attribut, `ρ_{S}(R)` die Relation, `ρ_{S(A, B, C)}(R)` beides. Nötig beim Selbstverbund, bei Namenskollisionen im Produkt und zum Angleichen für Mengenoperationen oder natürlichen Join. **Merkregel:** Der Pfeil zeigt immer **auf den neuen Namen** (`Mitglied[nummer←mnr]` = `Mitglied[mnr→nummer]`); in der Schrägstrich-Form `ρ_{nummer/mnr}` steht der neue Name vorn.

### Notationsvarianten

| Operator | Standard in diesem Kurs | Varianten in der Literatur |
| --- | --- | --- |
| Selektion | `σ_{preis>10}(R)` | Postfix linear `R[preis>10]`; Präfix mit abgekürztem Operatornamen (je nach Text verschieden), Bedingung eckig, Relation rund geklammert, z. B. `SEL[preis>10](R)` |
| Projektion | `π_{A,B}(R)` | linear `R[A,B]`, großes `Π` (englische Texte) |
| Umbenennung | `ρ_{neu←alt}(R)` | `ρ[neu←alt](R)`, `ρ_{neu/alt}(R)`; linear ohne ρ entweder `R[neu←alt]` (neuer Name zuerst) oder `R[alt→neu]` (alter Name zuerst) |
| Produkt | `R × S` | `R * S` in manchen Texten (Vorsicht: andere Texte schreiben `*` für den natürlichen Join) |
| Theta-/Equi-Join | `R ⋈_{Bedingung} S` | Bedingung handschriftlich unter dem Symbol; Funktionsschreibweise `JOIN(R, Bedingung, S)` |
| natürlicher Join | `R ⋈ S` | `NATURALJOIN(R, S)` |
| äußere Joins | `R ⟕_{Bedingung} S` usw. | `LEFTOUTERJOIN(R, Bedingung, S)`, `RIGHTOUTERJOIN(…)`, `FULLOUTERJOIN(…)`; auch ohne „OUTER“ wie `LEFTJOIN(R, Bedingung, S)` |
| Semi-/Anti-Join | `R ⋉ S`, `R ▷ S` | `SEMIJOIN(R, Bedingung, S)`, `ANTIJOIN(R, Bedingung, S)`; Anti-Join auch als ⋉ mit Querstrich darüber |
| Differenz | `R − S` | `R ∖ S` |
| Füllwert äußerer Joins | `NULL` | `ω` |

In der Funktionsschreibweise steht die **Bedingung in der Mitte**. Gib im Zweifel an, welche Schreibweise du verwendest.

## Kartesisches Produkt

`R × S` (*kartesisches Produkt, Cartesian product*, Kreuzprodukt) kombiniert **jedes** Tupel von R mit **jedem** von S: Grade addieren, Kardinalitäten multiplizieren sich (`Mitglied × Teleskop`: 6 Attribute, 12 Tupel). Vereinigungsverträglichkeit ist **nicht** nötig. Gleichnamige Attribute werden qualifiziert (`Mitglied.mnr`); manche Darstellungen verlangen disjunkte Namen, dann vorher mit ρ umbenennen. Allein paart es auch Ada mit Bens Sitzungen; nützlich wird es erst mit Selektion, also als Join.

## Theta-, Equi- und natürlicher Verbund (Join)

### Theta-Join

Der *Theta-Join* ist der *Verbund (join)* mit beliebiger Vergleichsbedingung θ (=, ≠, <, ≤, >, ≥, verknüpfbar): `R ⋈_{θ} S = σ_{θ}(R × S)`. Teleskop-Paare mit kleinerer erster Öffnung (ρ für den Selbstvergleich):

`π_{tnr, tnr2}(Teleskop ⋈_{oeffnung<oeffnung2} ρ_{T(tnr2, modell2, oeffnung2)}(Teleskop))` = {(T1, T2), (T1, T3), (T3, T2)}

### Equi-Join

Ein *Equi-Join* (*Gleichverbund*) ist ein Theta-Join nur mit Gleichheit; beide Vergleichsattribute bleiben stehen: `Mitglied ⋈_{Mitglied.mnr=Sitzung.mnr} Sitzung` hat 6 Attribute (mit `Mitglied.mnr` und `Sitzung.mnr`) und 4 Tupel. Typisch: Fremdschlüssel = Primärschlüssel.

### Natürlicher Join

Der *natürliche Verbund (natural join)* `R ⋈ S` hat keinen Index: Gleichheit auf **allen** gleichnamigen Attributen, jedes gemeinsame Attribut nur **einmal**.

`Mitglied ⋈ Sitzung` (gemeinsam: `mnr`):

| mnr | name | stufe | tnr | objekt |
| --- | --- | --- | --- | --- |
| 1 | Ada | Profi | T2 | Saturn |
| 1 | Ada | Profi | T3 | Orionnebel |
| 2 | Ben | Neuling | T2 | Mond |
| 3 | Cem | Profi | T2 | Saturn |

Dana fehlt (kein Partner). Ohne gemeinsames Attribut entsteht das Produkt; bei mehreren müssen alle übereinstimmen, zufällig gleich benannte Spalten verlieren so Tupel. Formal: Equi-Join plus Projektion, also **nicht** dasselbe (Grad 5 statt 6). Er ist kommutativ und assoziativ; zum Umklammern beim Theta-Join siehe Karte t08-c034.

## Äußerer Verbund und Semi-Join

### Äußerer Join

Der *äußere Verbund (outer join)* behält partnerlose Tupel und füllt fehlende Attribute mit **NULL**:

| Symbol | Name | zusätzlich erhalten bleiben |
| --- | --- | --- |
| `R ⟕ S` | Left Outer Join | partnerlose Tupel von R |
| `R ⟖ S` | Right Outer Join | partnerlose Tupel von S |
| `R ⟗ S` | Full Outer Join | partnerlose Tupel beider Seiten |

Die verlängerten Striche stehen auf der Seite, die **vollständig** erhalten bleibt. `Mitglied ⟕ Sitzung` = natürlicher Join plus `(4, Dana, Neuling, NULL, NULL)`; `Sitzung ⟖ Teleskop` ergänzt T1 als `(NULL, T1, NULL, Refraktor, 15)`. `⟗` unterscheidet sich von `⟕` und `⟖` erst, wenn **beide** Seiten partnerlose Tupel haben (typisch ohne Fremdschlüsselbeziehung).

**Mit oder ohne Bedingung.** Ohne Index ist der natürliche äußere Join gemeint: Gemeinsame Attribute erscheinen einmal, bei rechts partnerlosen Tupeln mit dem rechten Wert (T1 oben). Für eine Index-Bedingung wie `R ⟕_{R.a=S.b} S` gibt es zwei Darstellungen:

- **Kursstandard (Klausur):** Bei einer Gleichheitsbedingung wird die Join-Spalte nur **einmal** notiert, wie beim natürlichen äußeren Join. Ihr Wert kommt aus der Seite, die das Tupel liefert.
- **Variante:** Wie beim Equi-Join bleiben **beide** Vergleichsattribute stehen (`R.a` und `S.b`), und auf der Seite ohne Partner steht NULL. Diese Form ist ebenfalls richtig und bei Ungleichheitsbedingungen ohnehin nötig.

Schreib in der Klausur dazu, welche Form du verwendest, und qualifiziere doppelte Namen. Die klassische Algebra kennt keine Nullwerte, erst äußere Joins führen sie ein; spätere Selektionen darauf folgen der dreiwertigen Logik.

### Semi-Join

`R ⋉ S` (*Semi-Join*, genauer *linker* Semi-Join) liefert die Tupel von R mit **mindestens einem** Partner in S, **nur mit R-Attributen**: `R ⋉ S = π_{Attribute von R}(R ⋈ S)`. `Mitglied ⋉ Sitzung` = Ada, Ben, Cem mit `mnr, name, stufe`, Ada nur einmal.

Der *rechte Semi-Join* `R ⋊ S = π_{Attribute von S}(R ⋈ S) = S ⋉ R` liefert Tupel von **S** mit Partner: `Sitzung ⋊ Teleskop` = T2, T3 (je einmal), `Mitglied ⋊ Sitzung` = alle vier Sitzungen. Für die Richtung zählt allein die Definition, auf wessen Attribute projiziert wird; manche Beispielsammlungen beschriften links und rechts uneinheitlich.

**Ergänzung: Anti-Join** `R ▷ S = R − (R ⋉ S)`: Tupel von R **ohne** Partner (`Mitglied ▷ Sitzung` = Dana); nicht in jeder Darstellung, aber für SQL nützlich.

## Vereinigung, Durchschnitt, Differenz

`R ∪ S`: Tupel aus R **oder** S (gemeinsame einmal). `R ∩ S`: aus R **und** S. `R − S`: aus R, **nicht** in S (nicht kommutativ). Es gilt `R ∩ S = R − (R − S)`.

### Vereinigungsverträglichkeit

Sie sind nur für *vereinigungsverträgliche (union-compatible)* Relationen definiert (auch *Typkompatibilität*), was die Literatur unterschiedlich fasst:

- **namensbezogen (Standard in diesem Kurs und für die Klausur):** gleicher Grad, **gleiche Attributnamen** (notfalls nach einer Umbenennung mit ρ), gleiche Wertebereiche und gleiche Reihenfolge der Attribute,
- **positionsbezogen:** nur gleicher Grad, und die Attribute an gleicher Position haben denselben Wertebereich; die Namen dürfen abweichen. So arbeitet auch SQL: `UNION`, `INTERSECT` und `EXCEPT` verlangen nur gleiche Spaltenzahl und verträgliche Typen.

`Kundin(name, ort) ∪ Lieferant(firma, ort)` ist nur positionsbezogen erlaubt, nach Kursstandard erst `Kundin ∪ ρ_{name←firma}(Lieferant)`. Sicher ist die Projektion auf dieselben Attribute: statt `Mitglied − Sitzung` also `π_{mnr}(Mitglied) − π_{mnr}(Sitzung)` = {4} (ohne Sitzung).

### Beispiel

Mit `A = π_{mnr}(σ_{tnr='T2'}(Sitzung)) = {1, 2, 3}` und `B = π_{mnr}(σ_{tnr='T3'}(Sitzung)) = {1}`:

| Ausdruck | Ergebnis | Bedeutung |
| --- | --- | --- |
| `A ∪ B` | {1, 2, 3} | T2 oder T3 |
| `A ∩ B` | {1} | T2 **und** T3 |
| `A − B` | {2, 3} | T2, nicht T3 |
| `B − A` | ∅ | T3, nicht T2 |

„Sowohl … als auch“ über verschiedene Tupel also mit ∩, nicht mit ∧ in einer Selektion.

### Ausblick: Division ÷

Die *Division (division)* beantwortet „für alle“-Fragen: Wer hat **alle** Teleskope über 20 cm benutzt? `π_{mnr, tnr}(Sitzung) ÷ π_{tnr}(σ_{oeffnung>20}(Teleskop))` hat die Dividenden-Attribute ohne die des Divisors (`mnr`) und enthält die Werte, die mit **jedem** Divisor-Tupel {T2, T3} vorkommen: nur Ada. Mit X = Attribute von R, die nicht in S stehen (Idee: Karte t08-c019):

`R ÷ S = π_{X}(R) − π_{X}((π_{X}(R) × S) − R)`

Übliche **minimale Grundmenge**: σ, π, ρ, ×, ∪, −; Join, ∩, Semi-Join und ÷ sind ableitbar.

## Ausdrücke auswerten und schachteln

### Vorgehen beim Formulieren

„Namen der Profis, die den Saturn beobachtet haben“: Relationen (Mitglied, Sitzung), Verbindung (`mnr`), Filter (`stufe`, `objekt`), Ausgabe (`name`, außen):

`π_{name}(σ_{stufe='Profi' ∧ objekt='Saturn' ∧ Mitglied.mnr=Sitzung.mnr}(Mitglied × Sitzung))`

### Operatorbaum

Im *Operatorbaum (operator tree)* sind Basisrelationen die Blätter, Operatoren die inneren Knoten (ein oder zwei Kinder), die Wurzel der letzte Operator; ausgewertet wird **von unten nach oben**.

![Operatorbaum des direkt hingeschriebenen Ausdrucks: π über σ über Mitglied × Sitzung](diagrams/operatorbaum-naiv.dot)

### Ausdruck in Worten beschreiben

Von innen nach außen lesen und sagen, **welche Objekte** mit **welchen Attributen** unter **welcher Bedingung** herauskommen: `π_{name}(Mitglied ⋉ σ_{tnr='T3'}(Sitzung))` = „Namen der Mitglieder mit mindestens einer Sitzung an T3“. Wörter wie „mindestens eine“, „keine“, „sowohl … als auch“ zählen.

### Äquivalente Umformungen: Selektion früh (Vertiefung)

Datenbanksysteme formen Operatorbäume so um, dass Zwischenergebnisse klein bleiben:

- `σ_{a ∧ b}(R) = σ_{a}(σ_{b}(R))` (Kaskade, Reihenfolge beliebig); `σ_{a ∨ b}(R) = σ_{a}(R) ∪ σ_{b}(R)`.
- `σ_{c}(R × S) = σ_{c}(R) × S`, wenn c nur R-Attribute nutzt; ebenso bei ⋈ und ∩.
- `σ_{R.a=S.a}(R × S) = R ⋈_{R.a=S.a} S` gilt exakt nur für den **Equi-Join**; der natürliche Join hat eine Spalte weniger und passt nur unter einer äußeren Projektion.
- σ verteilt sich über ∪, ∩, −; π nur über ∪, **nicht** über − oder ∩ (Gegenbeispiel: Karte t08-c023).

Angewandt (wegen der äußeren Projektion ist der natürliche Join gleichwertig):

`π_{name}(σ_{stufe='Profi'}(Mitglied) ⋈ σ_{objekt='Saturn'}(Sitzung))`

![Optimierter Operatorbaum: Selektionen direkt über den Basisrelationen, darüber natürlicher Join und Projektion](diagrams/operatorbaum-optimiert.dot)

Statt 4 · 4 = 16 Produkt-Tupeln werden nur je 2 vorgefilterte verbunden; Ergebnis beide Male {Ada, Cem}.

## Übersetzung nach SQL

Beispiele: Musikschul-Datenbank (`kurs`, `raum`, `instrument`, `ausleihe`), Firebird-3-Syntax.

| Algebra | SQL |
| --- | --- |
| `σ_{Bedingung}(R)` | `WHERE Bedingung` |
| `π_{A, B}(R)` | `SELECT DISTINCT A, B` |
| `ρ` | `AS` (Spalten- oder Tabellenalias) |
| `R × S` | `R CROSS JOIN S` oder `FROM R, S` |
| `R ⋈_{θ} S` | `R JOIN S ON θ` |
| `R ⋈ S` | `R NATURAL JOIN S` oder `R JOIN S USING (…)` |
| `R ⟕ S`, `R ⟖ S`, `R ⟗ S` | `LEFT`, `RIGHT`, `FULL OUTER JOIN` |
| `R ⋉ S` | `WHERE EXISTS (SELECT … FROM S WHERE …)` oder `… IN (SELECT … FROM S)` |
| `R ▷ S` | `WHERE NOT EXISTS (…)` |
| `R ∪ S` | `UNION` (`UNION ALL` behält Duplikate) |
| `R ∩ S`, `R − S` | PostgreSQL `INTERSECT`, `EXCEPT`; Firebird 3 nur `UNION`, daher `EXISTS`/`IN` bzw. `NOT EXISTS` |
| `R ÷ S` | kein Operator, verschachtelte Unterabfragen |

**Selektion, Projektion, Join.** `π_{titel, bezeichnung}(σ_{niveau='Anfaenger'}(kurs) ⋈_{kurs.raum_id=raum.raum_id} raum)`:

```sql
SELECT DISTINCT k.titel, r.bezeichnung
FROM kurs k
JOIN raum r ON k.raum_id = r.raum_id
WHERE k.niveau = 'Anfaenger';
```

Ohne `DISTINCT` käme derselbe Titel im selben Raum einmal je Kurs. `LEFT OUTER JOIN` (ohne WHERE) ergibt `π_{titel, bezeichnung}(kurs ⟕ raum)`, inklusive Kurs ohne festen Raum (`bezeichnung` NULL).

**Semi-Join.** `raum ⋉ kurs`, Räume mit mindestens einem Kurs:

```sql
SELECT r.*
FROM raum r
WHERE EXISTS (SELECT 1 FROM kurs k WHERE k.raum_id = r.raum_id);
```

Dass `EXISTS` dem Semi-Join entspricht, ist eine Herleitung (keine Quelle sagt es direkt): `EXISTS` ist wahr, sobald die korrelierte Unterabfrage **mindestens einen** Partner liefert, und jeder Raum kommt höchstens einmal mit seinen Spalten heraus. Gegenprobe: `NOT EXISTS` entspricht dem Anti-Join, und wegen `R ⋉ S = R − (R ▷ S)` behält `EXISTS` genau den Rest. `JOIN` mit `SELECT DISTINCT r.*` geht auch, erzeugt aber erst eine Raumzeile je Kurs.

**∩ und − in Firebird 3:** ∩ als `SELECT DISTINCT … WHERE EXISTS (…)` oder `IN (…)`, − als `WHERE NOT EXISTS (…)`; ausgearbeitet in Aufgabe t08-p004 und typische Fehler Nr. 8. `NOT IN` bleibt leer, sobald die Unterabfrage NULL liefert.

**NULL-Hinweis.** `INTERSECT`/`EXCEPT` behandeln zwei NULL als gleich, der Vergleich in `EXISTS` nie. Enthalten **beide** Vergleichsspalten NULL (etwa `kurs.raum_id` und `termin.raum_id`), weichen die Ausweichformen um eine NULL-Zeile ab (Karte t08-c035); bei NOT-NULL-Spalten nicht.

SQL → Algebra von innen nach außen: `FROM`/`JOIN` → ×/⋈, `WHERE` → σ, `SELECT`-Liste → π, korreliertes `EXISTS` → ⋉. Vorsicht mit `NATURAL JOIN`: `kurs` und `termin` teilen auch `raum_id` (typische Fehler Nr. 3).

## Auf einen Blick

- Algebra prozedural, Kalkül deklarativ. Relationen sind Mengen, SQL-Tabellen Multimengen (`DISTINCT`).
- σ Zeilen, π Spalten ohne Duplikate, ρ Namen (Pfeil auf den neuen Namen); `R × S`: Grade addieren, Kardinalitäten multiplizieren.
- `R ⋈_{θ} S = σ_{θ}(R × S)`; Equi-Join behält beide Vergleichsspalten, natürlicher Join jede gleichnamige einmal.
- ⟕/⟖/⟗ behalten partnerlose Tupel (NULL); ⋉/⋊ liefern Tupel der linken/rechten Seite mit Partner, ▷ ohne.
- ∪, ∩, − nur vereinigungsverträglich; ÷ für „für alle“.
