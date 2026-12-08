---
id: t07
lang: en
title: Normalization
order: 7
status: draft
reviews: []
sources:
  - id: wp-normalisierung-datenbank
    ref: "Sections “Vorgehen” (goal: increasing consistency by avoiding redundancy), “Normalformen” (1NF, 2NF, 3NF, BCNF, 4NF, each with an explanation), “Bemerkungen” (lossless join, dependency preservation) (German page)"
  - id: wp-funktionale-abhaengigkeit
    ref: "Sections “Formale Definition”, “Axiome von Armstrong” (incl. the pseudotransitivity rule), “Normalisierung mit funktionalen Abhängigkeiten”, “Attributhülle” (German page)"
  - id: wp-denormalisierung
    ref: "Sections “Bereiche der Denormalisierung” (reversing 1NF, reversing 2NF/3NF, pre-computed aggregation, index) and “Nachteile” (German page)"
  - id: wpen-database-normalization
    ref: "Sections “Objectives” (insertion, update, deletion anomalies), “Normal forms”, “Example” (Satisfying 1NF, 2NF, 3NF, 4NF)"
  - id: wpen-functional-dependency
    ref: "Sections “Properties and axiomatization of functional dependencies”, “Closure” (Closure of a set of attributes), “Applications to normalization” (Heath's theorem)"
  - id: wikibooks-en-relational-database-design
    ref: "Chapter “Normalization” (https://en.wikibooks.org/wiki/Relational_Database_Design/Normalization): “Why perform normalization?”, “The normal forms” (BCNF and 3NF decomposition, dependency preservation), “Normal Forms, without the logic fetish”, “Denormalization”"
  - id: oer-informatik-datenbanken
    ref: "Normalisierung (https://oer-informatik.de/normalisierung): “Redundanz und Inkonsistenz”, “Anomalien”, “Die erste/zweite/dritte Normalform (1NF/2NF/3NF)”, “Bewusst gegen die Normalform: Denormalisierung” (German page)"
  - id: oer-informatik-relationenmodell
    ref: "Section “Transformationsschritte” / “Kardinalitäten in Fremdschlüsselbeziehungen transformieren” (marking foreign keys with ↑…↑ or (FK)) (German page)"
---

# Normalization

## Learning objectives

After this topic you can …

- demonstrate insertion, update and deletion anomalies on concrete rows of a table,
- read functional dependencies off business rules and distinguish trivial, full, partial and transitive dependencies,
- determine candidate keys and separate prime attributes from non-key attributes, using the attribute closure for complex sets of FDs (going further),
- convert an unnormalized table step by step into first, second and third normal form and justify each step with a concrete dependency,
- check whether a decomposition is lossless and dependency-preserving,
- use denormalization in a justified way and classify BCNF and 4NF with one example each.

## What it is about

**Normalization** decomposes relations step by step based on their functional dependencies until every fact is stored in only one place: redundancy is avoided and consistency is ensured. The **normal forms** (NF) build on one another; a relation in 3NF is also in 2NF and 1NF. The criteria and procedures together are called **normal form theory** (*Normalformenlehre*).

**Notations:** 1NF, 1.NF and “1st normal form” (likewise 2NF, 3NF) mean the same thing.

Running example: a **coffee roastery** that supplies cafés and has so far kept everything in a single delivery list.

**Course convention for relation schemas** (as in t06): the *primary key* is <u>underlined</u> (with a composite key, all its attributes), a *foreign key* carries a trailing arrow to the target relation: Lieferung(<u>LiefNr</u>, Datum, CafeNr → Cafe). In Position(<u>LiefNr → Lieferung, SortenNr → Sorte</u>, Menge_kg), two foreign keys together form the primary key. **Risk of confusion:** the same arrow is also used for functional dependencies. In a schema it is followed by a **relation name**; an FD stands on a line of its own outside the schema and connects **attributes** (CafeNr → CafeName).

**Notation variants for foreign keys:** Some texts enclose the attribute name in arrows (↑CafeNr↑) or append (PK), (FK) or (PK, FK). In some representations, an appended # generally marks an identifying key attribute, not specifically a foreign key. If you use a notation other than the course notation, briefly explain it in your answer.

## Anomalies

The delivery list in flat form (one row per delivery item):

| LiefNr | Datum | CafeNr | CafeName | SortenNr | Sortenname | FarmNr | Farmname | Kilopreis | Menge_kg |
|---|---|---|---|---|---|---|---|---|---|
| L-501 | 03.03.2027 | C7 | Café Bohne | S12 | Bergnebel | F3 | Finca Alta | 24,00 | 5 |
| L-501 | 03.03.2027 | C7 | Café Bohne | S15 | Rotblüte | F8 | Las Nubes | 21,50 | 2 |
| L-502 | 04.03.2027 | C9 | Rösterbar Süd | S12 | Bergnebel | F3 | Finca Alta | 24,00 | 3 |
| L-503 | 05.03.2027 | C7 | Café Bohne | S20 | Seeufer | F3 | Finca Alta | 19,00 | 4 |

The name of C7 and “Finca Alta” each appear three times. This **redundancy** leads to **anomalies**, undesired effects when the data set is changed:

- **Update anomaly:** Café Bohne will be called “Bohne & Blatt” from now on. If one of the three rows is forgotten, C7 has two names.
- **Insertion anomaly:** The variety S31 “Morgentau” has never been delivered. Without a LiefNr, part of the key is missing; it could only be entered with a fake delivery or an empty key part.
- **Deletion anomaly:** If L-501 is canceled and deleted, the only information about Rotblüte and Las Nubes disappears.

Cause: one table contains several facts that exist independently of one another (delivery, café, variety, farm, item).

## Functional dependency

**Formally:** For attribute sets X, Y of a relation R, the **functional dependency** (FD) X → Y holds if, in every permissible instance r of R, the following holds for any two tuples t₁, t₂:

t₁[X] = t₂[X] ⇒ t₁[Y] = t₂[Y]

Read “X (functionally) determines Y” or “Y is functionally dependent on X”; X is called the **determinant**. Throughout the course, ⇒ stands for “implies”. Intuitively: for each X value there is exactly one Y value, for example SortenNr → Sortenname (every row with S12 says “Bergnebel”).

**Wording variant:** Some texts say “**at most** one” instead of “exactly one” Y value, because of null values and information not yet recorded: if Y is empty, there is no Y value for the X value, but never two different ones. Both readings mean the same formal condition.

FDs are **rules of the mini-world**; sample data can only refute them. Above, each date matches exactly one CafeNr, yet Datum → CafeNr does not hold: several cafés may be supplied on the same day.

Set braces are usually omitted (LiefNr, SortenNr → Menge_kg); X → A, B stands for X → A and X → B. X → Y is **trivial** (*trivial functional dependency*) if Y ⊆ X, for example {LiefNr, SortenNr} → SortenNr; normal forms only check non-trivial FDs. All further FDs follow from **Armstrong's axioms** (going further): reflexivity, augmentation, transitivity; derived: union, decomposition, pseudotransitivity (t07-c008, t07-c037).

## Full, partial and transitive dependency

- **Full** (*full functional dependency*): X → Y holds, but not for any proper subset X' ⊊ X. Menge_kg is fully dependent on {LiefNr, SortenNr}, because a delivery has several varieties and a variety has several deliveries.
- **Partial** (*partial dependency*): a **proper part** of X already determines Y, e.g. {LiefNr, SortenNr} → Datum because of LiefNr → Datum. Requires a determinant with at least two attributes.
- **Transitive** (*transitive dependency*): Z is transitively dependent on X if there is an attribute set Y with (1) X → Y and Y → Z, (2) **not** Y → X, (3) Y not contained in any candidate key (usually a non-key attribute), (4) Z neither in X nor in Y. Example: SortenNr → FarmNr → Farmname; FarmNr is a non-key attribute and does not determine the variety (one farm supplies several varieties). Condition 3 separates transitive from partial: in {LiefNr, SortenNr} → LiefNr → Datum, the intermediate link is a key part, so the dependency is partial. Condition 2 rules out that Y in turn determines X (for example a unique tax number per café); then Y is a candidate key and no redundancy arises.

**Notation variant (transitive dependency):** Many representations only require X → Y and Y → Z with Y not a key (candidate key) or with Y a non-key attribute, without a separate Y ↛ X. For normalization this is equivalent, because there X is a key: if Y → X held, Y would itself be a candidate key. The version with Y ↛ X only makes this explicit; both are correct as an answer.

**Notation variant (arrow symbols):** Some texts write the full FD with a double arrow (X ⇒ Y) and also have separate arrows for the transitive one. In the course, ⇒ always means “implies” (FD definition, Armstrong's axioms), and ↠ stands for multivalued dependencies (4NF); we write full, partial and transitive FDs with → and name the kind in words. In other texts, check what a double arrow means.

## Attribute closure and candidate keys (going further)

The **attribute closure** X⁺ contains all attributes that can be derived from X using the set of FDs F: start with X⁺ := X, then for every FD A → B with A ⊆ X⁺ add the side B, until nothing changes any more. X → Y holds if and only if Y ⊆ X⁺. X is a **superkey** if X⁺ contains all attributes, and a **candidate key** if, in addition, no attribute can be omitted.

The following hold for the delivery list:

- F1: LiefNr → Datum, CafeNr
- F2: CafeNr → CafeName
- F3: SortenNr → Sortenname, FarmNr, Kilopreis
- F4: FarmNr → Farmname
- F5: LiefNr, SortenNr → Menge_kg

Via F1 to F5, {LiefNr, SortenNr}⁺ comprises all ten attributes, {LiefNr}⁺ and {SortenNr}⁺ do not: {LiefNr, SortenNr} is a candidate key, and the only one, because neither attribute appears on any right-hand side (rules of thumb: t07-c015).

Needed for every normal form: a **prime attribute** is contained in at least one candidate key, a **non-key attribute** (also *non-prime attribute*) in none. Here only LiefNr and SortenNr are prime.

## The normal forms 0NF to 3NF

### 0NF: unnormalized form

The delivery list as originally kept, one delivery note per row:

| LiefNr | Datum | Café | Positionen |
|---|---|---|---|
| L-501 | 03.03.2027 | C7 Café Bohne | S12 Bergnebel (F3 Finca Alta, 24,00 €/kg): 5 kg; S15 Rotblüte (F8 Las Nubes, 21,50 €/kg): 2 kg |
| L-502 | 04.03.2027 | C9 Rösterbar Süd | S12 Bergnebel (F3 Finca Alta, 24,00 €/kg): 3 kg |
| L-503 | 05.03.2027 | C7 Café Bohne | S20 Seeufer (F3 Finca Alta, 19,00 €/kg): 4 kg |

Typical of the **unnormalized form** (UNF): **repeating groups**, i.e. several groups of values of the same kind in one cell (the items) or numbered columns such as Sorte1, Sorte2, and **non-atomic values** (“C7 Café Bohne”).

**Notation variant:** “0th normal form” (0NF) is common mainly in German-language textbooks; the sources speak of the *unnormalized form* (UNF) or *non-first normal form* (NF²). Caution: NF² literally only means “not in first normal form”, but it also denotes **deliberately nested relations**, in which an attribute value is itself a relation, as object-relational systems allow. There the nesting is intended and not a design error.

### 1NF: atomic values, no repeating groups

**Definition:** A relation is in **first normal form** (1NF) if every attribute has a fixed, uniformly typed **domain** (Kilopreis only decimal numbers, not also “on request”), this domain is **unstructured** (every value is **atomic**: no set, list, composite record or embedded table) and there are **no repeating groups**, not even as numbered columns.

**Step:** Each item gets a row of its own, the header data are repeated, and “C7 Café Bohne” becomes CafeNr and CafeName. The result is the flat table from “Anomalies” with the key {LiefNr, SortenNr}: 1NF does not remove the redundancy, it makes it visible. Equally common: moving the repeating group straight into a relation of its own, which anticipates part of 2NF.

**Notation variant:** Some definitions of 1NF additionally require that no two rows are identical or that a primary key is specified; others do not count this as part of 1NF.

**Note:** What is “atomic” depends on the use: a delivery address as a single text field is unproblematic as long as nobody ever searches or sorts by city.

### 2NF: no partial dependencies

**Definition:** A relation is in **second normal form** (2NF) if it is in 1NF and every non-key attribute is fully functionally dependent on **every** candidate key, i.e. on no proper part of a candidate key.

**Check:** Only Menge_kg is fully dependent on the key; Datum, CafeNr, CafeName already depend on LiefNr (F1, F2), the variety data including Farmname already on SortenNr (F3, F4). **Step:** For each partial dependency, the determinant moves with its dependent attributes into a relation of its own (where it is the primary key) and remains in the original relation as a foreign key:

- Lieferung(<u>LiefNr</u>, Datum, CafeNr, CafeName)
- Sorte(<u>SortenNr</u>, Sortenname, FarmNr, Farmname, Kilopreis)
- Position(<u>LiefNr → Lieferung, SortenNr → Sorte</u>, Menge_kg)

**Notation variant (important):** Many representations formulate 2NF in terms of the **primary key**. This is where the rule of thumb “single-attribute primary key ⇒ a 1NF relation is automatically in 2NF” or “2NF is only relevant for composite keys” comes from. If the primary key is the **only** candidate key (the most common case), both versions agree and the rule of thumb is correct. A difference only arises with an additional **composite alternate key**: according to the course version (all candidate keys), a non-key attribute can be partially dependent on it, and the relation is not in 2NF despite its single-attribute primary key. In the primary key version, the attributes of the alternate key count as non-key attributes, and the same dependency usually only shows up at 3NF as a transitive one; the decomposed relations are the same in the end. Precise in both versions: if **all** candidate keys consist of a single attribute, a 1NF relation is in 2NF. State which version you are relying on.

### 3NF: no transitive dependencies

**Definition:** A relation is in **third normal form** (3NF) if it is in 2NF and no non-key attribute is transitively dependent on a candidate key. Equivalent and often quicker: for every non-trivial FD X → A, X is a superkey **or** A is a prime attribute.

**Check:** LiefNr → CafeNr → CafeName and SortenNr → FarmNr → Farmname violate 3NF. **Step:** The transitively dependent attribute moves with its direct determinant into a relation of its own; the determinant remains as a foreign key:

- Cafe(<u>CafeNr</u>, CafeName)
- Lieferung(<u>LiefNr</u>, Datum, CafeNr → Cafe)
- Farm(<u>FarmNr</u>, Farmname)
- Sorte(<u>SortenNr</u>, Sortenname, Kilopreis, FarmNr → Farm)
- Position(<u>LiefNr → Lieferung, SortenNr → Sorte</u>, Menge_kg)

Check: renaming C7 affects one row, Morgentau can be entered without a delivery, and after deleting L-501, Rotblüte and Las Nubes remain.

**Notation variants:**

- The mnemonic “non-key attributes depend only on the key, not on each other” does not cover every case: by it, a determinant made of a key part **and** a non-key attribute looks harmless. Example: Position(<u>LiefNr, SortenNr</u>, Menge_kg, Verpackung, Versandart) with {LiefNr, Verpackung} → Versandart (a fixed shipping method per delivery and type of packaging). The determinant is not a superkey and Versandart is not prime: 3NF is violated.
- Some texts speak only of the primary key instead of all candidate keys (see 2NF).
- The justification “a non-key attribute is transitively dependent on the key” is equivalent to the course version; the test via superkey and prime attribute is just quicker to check.
- Some textbooks call BCNF (see Outlook) “third normal form according to Boyce-Codd” and the 3NF defined here “3NF according to Codd”. If such a text then just writes “3NF”, it often means the stricter BCNF; check which definition is behind the abbreviation.

## Lossless decomposition and dependency preservation

Every normalization step is a **decomposition** into projections with two goals:

**Lossless** (*lossless decomposition*, also *lossless join*): the natural join of the parts yields exactly the original relation for every permissible instance: π_{R1}(r) ⋈ π_{R2}(r) = r. “Loss” means that additional **spurious tuples** arise, not that rows are missing. **Criterion for two parts:** R1 ∩ R2 is a superkey of R1 or R2. Counterexample: if on March 4 L-502 goes to C9 and L-504 to C7, A(LiefNr, Datum) ⋈ B(Datum, CafeNr) yields four tuples for that day, including the spurious tuple (L-502, 04.03., C7). Correct: (LiefNr, Datum) and (LiefNr, CafeNr).

**Dependency-preserving** (*dependency preservation*): the entire original set of FDs can be derived from the FDs that hold in the individual parts; every FD thus remains checkable within the parts.

**Wording variant:** Often, more simply, it is required that every original FD lies completely within one part. This is a sufficient special case: decomposing this way keeps you on the safe side; the course version additionally allows an FD to be derivable only from the FDs of several parts. Counterexample: decomposing Lieferung(LiefNr, Datum, CafeNr, CafeName) into (LiefNr, Datum, CafeNr) and (LiefNr, CafeName) is lossless, but CafeNr → CafeName lies in no part; the DBMS cannot prevent two deliveries to C7 from carrying different café names. Correct is (CafeNr, CafeName).

3NF can always be reached losslessly **and** dependency-preserving, BCNF always losslessly, but not always dependency-preserving.

## Denormalization

**Denormalization** deliberately reverses normalization: first normalize completely, then introduce redundancy selectively in the physical design, above all for faster reading with fewer joins. Forms: bringing attributes back (Farmname in Sorte for the label print list), pre-computed aggregates (total quantity per delivery), reversing 1NF (formatted address as a single field). Risks, alternatives (index, materialized view) and the duty to document: t07-c029.

**Distinction:** Storing the price per kilo *at the time of delivery* in Position is a fact of its own (SortenNr → Lieferpreis does not hold; the list price can change). Some representations nevertheless call this a deliberate deviation from the normal form; formally it violates none.

## Outlook: BCNF and 4th normal form

Classifying them and recognizing them in an example is enough; the focus is on 1NF to 3NF.

**Boyce-Codd normal form** (BCNF): for every non-trivial FD X → A, X is a superkey. Compared with 3NF, the exception “A is a prime attribute” is dropped; a difference only arises with overlapping composite candidate keys. Example: Bezug(Café, Sorte, Röster:in) with Röster:in → Sorte and Café, Sorte → Röster:in. Candidate keys {Café, Sorte} and {Café, Röster:in}, everything prime, so 3NF; but Röster:in is not a superkey, so not BCNF. The decomposition into (Röster:in, Sorte) and (Café, Röster:in) is lossless, but Café, Sorte → Röster:in can no longer be checked in any part afterwards.

**4th normal form** (4NF): BCNF, and every non-trivial **multivalued dependency** (MVD) X ↠ Y (an X value is associated with a set of Y values that is independent of the remaining attributes) has a superkey on the left. Example: Lehrkraft(Kürzel, Sprache, Spezialkurs); Tom Berg with German and English as well as night diving and drift diving needs four rows. The relation is all-key, so it is in BCNF, but a new language costs two rows. Solution: (Kürzel, Sprache) and (Kürzel, Spezialkurs).

**5NF** concerns join dependencies, see t07-c036.

## At a glance

- Redundancy causes insertion, update and deletion anomalies.
- X → Y: equal X values force equal Y values (a rule of the mini-world).
- Trivial: Y ⊆ X. Full: no proper part of X suffices. Partial: a proper part suffices. Transitive: X → Y → Z, Y not a key part, Y ↛ X.
- Superkey ⇔ X⁺ = all attributes; candidate key = minimal superkey.
- 1NF: uniform, unstructured domain, atomic values, no repeating groups.
- 2NF: no non-key attribute depends on a proper part of a candidate key.
- 3NF: no transitive dependency; quick test: X superkey or A prime attribute.
- Decompositions lossless (common attributes are a key of one part), dependency-preserving where possible.
- Denormalization only selectively, justified, with consistency safeguards.
- Outlook: BCNF: every determinant is a superkey. 4NF: no independent multivalued facts. 5NF: join dependencies.
- Schemas: primary key <u>underlined</u>, foreign key with an arrow to the target relation.
