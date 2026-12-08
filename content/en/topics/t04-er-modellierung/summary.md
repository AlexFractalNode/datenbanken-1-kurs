---
id: t04
lang: en
title: ER Modeling
order: 4
status: draft
reviews: []
sources:
  - id: wp-entity-relationship-modell
    ref: "Sections “Begriffe” (basic components; special cases: degree, cardinality, weak entity types, recursive relationships), “Beziehungen mit spezieller Semantik” (specialization and generalization via is-a: subset, total, partial, disjoint, overlapping; aggregation and decomposition via is-part-of: aggregate, component, role and set aggregation), “ER-Diagramme” (list of notations: MC notation, (min,max) notation after Abrial 1974) (German page)"
  - id: wpen-entity-relationship-model
    ref: "Sections “Components” (entity sets, relationship sets as mathematical relations; roles; cardinalities: double line = total participation, look-across vs. same-side, Abrial (min,max)), “Related diagramming convention techniques” (Crow's foot notation), section on modeling problems (fan trap, chasm trap)"
  - id: oer-informatik-erm
    ref: "Sections “Entitätstyp”, “Attribut” (optional/mandatory), “Beziehungstyp”, “Wo steht welche Zahl? Kardinalitäten lesen”, “Feste Anzahlen und Optionalität” (extended Chen notation 1, C, N, M, NC, MC), “Besondere Beziehungstypen”, “Erweiterte Notationsmittel …” (multivalued/derived attributes, weak entity types, weak key), “Notation … nach Martin und Chen”, “Zeiträume und Verläufe: die Historie modellieren”, “Schlüssel im ER-Diagramm kennzeichnen” (foreign keys only on request), “Typische Fehler” (German page)"
  - id: oer-informatik-relationenmodell
    ref: "Sections “Transformationsschritte – Primärschlüssel wählen” (candidate keys, natural vs. artificial key) and “Kardinalitäten in Fremdschlüssel transformieren” (M:N with composite key) (German page)"
  - id: inf-schule-datenbanksysteme
    ref: "Entwurf von Datenbanken, subpage https://inf-schule.de/datenbanksysteme/ermodelle/kardinalitaet (one sentence per reading direction; lower and upper bound), fetched live on 2026-11-05; not in the source cache (German page)"
  - id: wp-schluessel-datenbank
    ref: "Sections “Einführung” (superkey), “Schlüsselkandidat”, “Primärschlüssel und Alternativschlüssel”, “Sekundärschlüssel”, “Stellvertretender Schlüssel”, “Fremdschlüssel” (German page)"
  - id: wp-normalisierung-datenbank
    ref: "Sections on the second and third normal form (term non-key attribute) (German page)"
  - id: wpen-database-normalization
    ref: "Section “Normal forms” (non-prime attribute)"
  - id: wpen-relational-model
    ref: "Sections “Conceptualization – Constraints – Keys / Foreign keys”, “Set-theoretic formulation” (relation as subset of a Cartesian product)"
  - id: watt-database-design-2e
    ref: "Ch. 8 The Entity Relationship Data Model (weak entity as existence-dependent). Direct retrieval not possible (HTTP 403), statement checked only via a search excerpt; supplementary source, core statements supported elsewhere"
  - id: wp-datenmodellierung
    ref: "Sections “Verfahren” (conceptual schema) and “Methoden” (German page)"
  - id: wp-unified-modeling-language
    ref: "Section “Spracheinheiten – Klassen” (multiplicity with lower and upper bound) (German page)"
  - id: wp-temporale-datenbank
    ref: "Section “Kriterien” (valid time, transaction time, timestamping) (German page)"
  - id: wp-sql
    ref: "Section on NULL (missing value) (German page)"
---

# ER Modeling

## Learning objectives

After this topic you can …

- name the building blocks of an ER model (entity type, attribute, relationship type, key), draw them in **Chen notation** and explain each with an example of your own,
- state cardinalities in Chen notation and in **(min,max) notation** and convert them in both directions, also without a requirements text according to the course's standard convention (detail side of a 1:n relationship (1,1), otherwise min = 0),
- recognize and represent weak entity types, existence dependency, participation constraints, roles, recursive and n-ary relationships,
- use generalization/specialization and aggregation (part-whole) and tell them apart,
- represent time reference (history via validity periods) in the model,
- create an ER diagram from a text or from sample tables, read a given diagram and find modeling errors.

## Why an ER model?

The *entity-relationship model* (ER model, ERM; in German also *Gegenstands-Beziehungs-Modell*) describes a part of the real world, the *mini-world*, at the **conceptual level**: Which things exist, what properties do they have, how are they connected? Tables, data types and DBMS only come in when mapping to the relational schema (t06). An ER model consists of the diagram (ERD) and a short textual description; extended by generalization, aggregation and the like, it is often called the *enhanced ER model* (EERM).

The running example is a **beekeeping operation**: beekeepers tend bee colonies, inspect them and place them at sites.

## Entity, entity type and kinds of attributes

An **entity** is a single, uniquely distinguishable object of the mini-world, such as bee colony no. 17. Entities of the same kind form an **entity type**, here `Colony`; the entities of a type that currently exist are called the **entity set**. In the diagram: **rectangle**, name in the singular.

**Attributes** describe properties of an entity type or relationship type and are attached as an **ellipse**. Each contrasting pair answers a question of its own; an attribute has exactly one property from each row:

| Question | Contrasting pair | Example (beekeeper) | Representation |
|---|---|---|---|
| Does the value have parts? | **simple/atomic** vs. **composite** | date of birth vs. name = first name + last name | ellipse vs. ellipse with sub-ellipses |
| How many values per entity? | **single-valued** vs. **multivalued** | date of birth vs. phone (landline, cell phone) | ellipse vs. double ellipse |
| Stored or computed? | **stored** vs. **derived** | date of birth vs. age | ellipse vs. dashed ellipse |
| Must a value be present? | **mandatory** vs. **optional** | name vs. membership in the beekeepers' association | no uniform symbol, e.g. “(0,1)” or “opt.” |

Whether an attribute is mandatory is determined by requirements analysis; in the table, a missing value becomes `NULL`, mandatory attributes become `NOT NULL`.

![Basic model of the beekeeping operation in Chen notation with simple, composite, multivalued and derived attributes](diagrams/imkerei-grundmodell.dot)

**Notation variant:** Some sources also count group attributes such as an address (street, ZIP code, city) as multivalued and draw them with a double ellipse. This course separates strictly: *multivalued* = several values of the same kind, *composite* = one value made of several parts.

**Entity or attribute?** A piece of information becomes an entity type of its own if it has properties itself, participates in relationships or is to be maintained as a uniform selection list.

## Kinds of keys

A key uniquely identifies every entity of a type; in the ER diagram it is **underlined** (composite: all attributes involved).

- **Superkey**: any unique set of attributes, even with superfluous attributes, e.g. {colony no., bee breed}.
- **Candidate key**: a **minimal** superkey; there can be several (colony no., official hive record card no.).
- **Primary key**: the chosen candidate, as short and unchanging as possible; the others are called **alternate keys**. **Variant:** Some accounts also call them *secondary keys*. Others understand a secondary key more generally as any search attribute, which need not be unique. If in doubt, use “alternate key”.
- **Non-key attribute**: does not occur in any candidate (e.g. bee breed), counterpart key attribute; important for normalization (t07).
- **Surrogate key** (artificial): attribute without business meaning, used when no natural candidate is stable, short and always present; the business key (*natural key*) remains a unique attribute.
- **Foreign key** (outlook): **Convention:** not in the ER diagram, because the relationship type already expresses the connection; it is created during mapping (t06), and on explicit request it is marked (e.g. “FK”). Some sample diagrams additionally show the partners' keys on the dependent type or on the relationship. In that case, check whether this is meant as an anticipation of the mapping.

## Relationship types and cardinalities in Chen notation

A **relationship** connects concrete entities (“beekeeper Lea tends colony 17”); relationships of the same kind form a **relationship type** (in German also *Relationstyp*), drawn as a **diamond**. An attribute such as “tends since” describes the pair and belongs on the diamond; with 1:n it could technically also be placed on the n side.

**Formal view.** The *relationship set* is a subset of the Cartesian product of the entity sets: `tends ⊆ Beekeeper × Colony`. The same tuple therefore occurs at most **once**; repetitions of the same combination need an entity type of their own (see time reference). A relationship is identified by the keys of the partners (m:n: their combination, 1:n: key of the n side, 1:1: either of the two); this key is not drawn.

The **cardinality** states with **at most** how many partners an entity is connected: **1:1**, **1:n**, **n:1** (drawn like 1:n, the side matters when converting) and **m:n**.

**Chen reading rule (*look-across*):** The value at A says how many A entities belong to **one** entity at the other end: the “1” at `Beekeeper` (a colony has at most one beekeeper), the “n” at `Colony`. Always check **both** directions. The relationship name is chosen as a verb in reading direction (left to right, top to bottom); otherwise an arrow shows the direction.

**Participation constraint.** Whether every entity *must* participate is shown by the **double line** between rectangle and diamond (**total** participation, min ≥ 1); a single line then means **partial** (min = 0). This applies only in diagrams that mark participation throughout; otherwise the standard convention below applies. Example: every colony *must* be tended, a beekeeper may be without a colony.

![Participation constraint: double line for total, single line for partial participation](diagrams/teilnahme-imkerei.dot)

**Caution:** “total/partial” is also the name of a property of specialization. Say whether you mean a **relationship** or an **is-a hierarchy**.

**Modified Chen notation (MC notation)** writes optionality on the edge: `1` (exactly one), `c` (none or one), `m` or `n` (at least one), `mc` or `nc` (any number, including none); fixed upper bounds may be written as a number. **Notation variants:** The name varies between “modified” (MC notation), “extended” and names after the symbols (e.g. “1-c-m-mc notation”). Some write `cn` instead of `nc`. Above all, the many-symbol does not mean the same thing everywhere: in MC notation, `m`/`n` means “at least one”, in other accounts the same symbol includes zero. So when reading other people's diagrams, read the legend first.

## (min,max) notation and conversion to Chen notation

The **(min,max) notation** (J.-R. Abrial, 1974) asks: *In at least and at most how many relationships of this type does an entity participate?* The value is placed **at its own entity type** (*same-side*). For “any number”, `n`, `m` and `*` are equivalent; `(0,*)`, `(0:*)` and `[0;*]` also mean the same.

![The same relationship in Chen notation and in (min,max) notation](diagrams/kardinalitaet-chen-vs-minmax.dot)

In the example, `(0,*)` is at Beekeeper and `(1,1)` at Colony, whereas the Chen “1” is at Beekeeper: for binary relationships the upper bounds appear **swapped**.

**Conversion rules (binary, A — R — B):**

1. **Chen → (min,max):** The Chen value at **B** becomes the **max** at **A**, and vice versa.
2. **Lower bounds** from the text (“must”, “exactly”, “at least” → ≥ 1; “can”, “at most”, “also none” → 0) or from the double line, otherwise according to the standard convention.
3. **(min,max) → Chen:** The max at A becomes the value at B (max > 1 → n/m or a fixed number). The min is lost, except with a double line or MC notation.

**Standard convention of this course for plain Chen cardinalities** (without text, double line or MC symbols):

| Chen (A : B) | (min,max) at A | (min,max) at B |
|---|---|---|
| 1 : 1 | (0,1) | (0,1) |
| 1 : n (A master, B detail) | (0,*) | **(1,1)** |
| n : 1 (A detail, B master) | **(1,1)** | (0,*) |
| m : n | (0,*) | (0,*) |

By default, a detail entity belongs to **exactly one** master; exceptions are stated explicitly (text, `c`, participation). With 1:1 and m:n there is no detail, hence min = 0. With “a colony can temporarily be without a beekeeper”, Colony becomes (0,1). If a task specifies something else, the task applies.

**Variant of other sources (not the course standard):** Some accounts assume min = 0 everywhere when information is missing, i.e. (0,1) also for the detail side of a 1:n relationship. They justify this by saying that plain Chen notation says nothing about mandatory participation. If you come across this reading, you will recognize it by the source stating it explicitly. In this course and in the tasks, the table above applies.

**Separate from this: MC notation**, whose symbols carry lower bounds of their own (applies **only** to MC values):

| MC value at B | 1 | c | m or n | mc or nc |
|---|---|---|---|---|
| (min,max) at A | (1,1) | (0,1) | (1,n) | (0,n) |

So the same symbol yields a different lower bound depending on the notation; state which notation you are reading.

**With n-ary relationships**, swapping does not help: Chen counts X per fixed *combination* of the other partners, (min,max) counts the relationships of one X.

**Other notations:** **Crow's foot** (Martin): bar = 1, fork = many, circle = optional, no diamond. **UML multiplicities** (`0..1`, `1..*`, `*`) have a lower and an upper bound but, like Chen, are placed **opposite**.

## Weak entity types, existence dependency and roles

**Existence dependency** means **min ≥ 1** at A: an A entity exists only with at least one B partner. One-sided: Colony (1,1), Beekeeper (0,n); mutual: both sides min ≥ 1, in which case the partners are created together.

A **weak entity type**
1. is **existence-dependent** on an **identifying (strong) entity type**, the *owner* (in forms *master* and *detail*),
2. can only be identified **together with the owner's key**, and
3. therefore has only a **partial key**.

The connection to the owner is the **identifying relationship**. **Source variants:** Some textbooks define the weak type solely via existence dependency, others solely via the borrowed identification. In exams, name both features. The converse does not hold: a colony is existence-dependent on its beekeeper but has a key of its own, the colony no. It is therefore **not** weak.

Example: an **inspection** exists only for a colony; only `colony no. + date` is unique, the date is the partial key.

![Weak entity type Inspection with identifying relationship](diagrams/schwache-entitaet-durchsicht.dot)

Notation: **double frame**, **double diamond**, double line at the weak type, partial key **underlined with a dashed line**. From the owner's side almost always 1:n; every weak entity has exactly one owner: (1,1).

A **role** states in which function an entity type participates (name on the edge); it is mandatory as soon as the same type is involved more than once.

## Recursive and n-ary relationships

The **degree** (in German also *Stelligkeit*) is the **number of entity types involved**: binary (2) is the normal case, ternary (3) and more are rare. **Terminology trap:** Some sources also call the degree “complexity”. Others use “degree” or “complexity” to mean the cardinality (1:n etc.), i.e. something entirely different. Pay attention to the context.

- **Recursive (reflexive) relationship:** An entity type is connected to itself via two **roles**; by this count it is *unary* (degree 1); those who count the roles arrive at 2, so many accounts list it as a category of its own. Animal shelter example: “Animal *is mother of* Animal”, role **Mother** (Chen 1, `(0,n)`), role **Offspring** (Chen n, `(0,1)`). With **hierarchical** recursions, **both** roles get min = 0, otherwise there would be no root; with symmetric ones without a hierarchy (doubles partner), min ≥ 1 can be permissible.
- **n-ary relationship:** A diamond connects three or more entity types, e.g. “A beekeeper uses a particular treatment against varroa mites at a site.” Three binary relationships lose the three-way combination (**not lossless**). An equivalent alternative is an entity type `Treatment` with three binary relationships, which can additionally carry a date.

![Generalization Animal with subtypes Dog and Cat as well as recursive relationship “is mother of” with roles](diagrams/generalisierung-tierheim.dot)

## Generalization/specialization and aggregation

**Generalization** combines what is common in a **supertype** (bottom-up), **specialization** derives **subtypes** with additional properties (top-down); the relationship is called **is-a** (“a dog *is an* animal”). Subtypes are a **subset** of the supertype, **inherit** key, attributes and relationships, and are **one-sidedly existence-dependent** on the supertype. Some accounts therefore call them “weak”; unlike the weak entity type above, however, they take over the whole key and have no partial one.

The original Chen model has no symbol of its own for is-a. This course draws a **triangle** with “is-a”; other diagrams use a diamond with “is-a” or a circle.

Two independent properties (total/partial also *complete/incomplete*):

| | **disjoint**: at most one subtype | **overlapping**: several possible |
|---|---|---|
| **total**: every entity in a subtype | a colony is a production colony or a nucleus colony | an association contact person is a board member and/or a bee health expert |
| **partial**: also without a subtype | animal shelter: dog, cat, rabbit only as “animal” (as in the diagram) | a beekeeper can be a course instructor and/or an assessor |

**Aggregation** here means the **part-whole relationship** (*is-part-of*): **components** form an **aggregate**; the reverse view is called **decomposition**. A *hive* (beehive box) consists of a bottom board, a cover and boxes; a box *is* not a hive but a *part* of one. One of the course sources distinguishes **role aggregation** (different kinds of parts, each at most once: bottom board and cover, each 1:c) and **set aggregation** (many parts of the same kind: boxes, 1:nc). Drawn as a labeled diamond with cardinalities; can be combined with is-a (`Box` → `Brood box`, `Honey super`, disjoint and total).

![Part-whole hierarchy (is-part-of) of a hive with role and set aggregation, combined with an is-a specialization of the box](diagrams/aggregation-imkerei.dot)

**Reading tip for other people's diagrams:** In English-language EER accounts, “aggregation” sometimes stands for something else. There, a relationship type together with its entity types is framed and participates as a unit in a further relationship. This reading is not supported by the sources of this course and is not used here. It can be recognized by the frame around the diamond and the rectangles.

## Time reference in the ER model

A simple ER model shows only the **current state**: with “Colony *is located at* Site” (n:1), every move to another site overwrites the old assignment. For a history (**historization**):

1. **Assignment as an entity type of its own** with a **validity period**: `Relocation` (`from`, `to`), each 1:n with colony and site. Because (colony, site) may repeat, it needs an artificial key or becomes a weak type of `Colony` with the partial key `from`.
2. **Time as an entity type of its own** in a ternary relationship: a return yields a new tuple (colony, site, *different* period).

**Not equivalent: time attributes on an m:n diamond**, because an attribute cannot distinguish two relationships with the same pair; this only works if each pair occurs at most once. Some accounts allow it anyway if it is explicitly agreed that `from` belongs to the key of the relationship. That is then a simplifying notation extension and not a consequence of the set view.

An empty `to` marks the **current** assignment. What the diagram does not show is noted next to it as an additional constraint (“the periods of a colony do not overlap”). Usually only **valid time** (real world) is modeled, not **transaction time** (storage); both together are called *bitemporal*.

## Creating, reading and checking an ER model from a text

**Creating:** mark nouns (*noun extraction*; with properties or relationships of its own, an entity type), determine keys, verbs as relationship types, cardinalities **in both directions** (*must, exactly, at least* vs. *can, at most, also none*), classify attributes (entity or diamond, mandatory or optional). Special cases: “two kinds of …” (is-a), “consists of” (part-whole), “no. within …” (weak), “… of other …” (recursion), “previous”, “from … to” (time).

**From sample tables:** groups of columns that are empty together point to subtypes, repeated values with additional columns of their own to an entity type. Lower bounds **cannot** be read reliably from samples.

**Checking:** no connection rectangle–rectangle or diamond–diamond; every diamond has at least two edges, every attribute exactly one connection; a relationship type is unique via **name plus connected entity types**; nothing isolated or unnamed, every requirement can be found again. A relationship in a cycle is **redundant** if it follows from the others and means nothing else.

**Reading:** For each relationship type, two sentences with lower and upper bound: “Every colony is tended by **exactly one** beekeeper. A beekeeper tends **zero to any number of** colonies.”

## At a glance

- Rectangle = entity type, diamond = relationship type, ellipse = attribute, key underlined; double = multivalued, dashed = derived.
- Superkey ⊇ candidate key ⊇ primary key; foreign key only in the relational model.
- Chen reads **across** (upper bounds only), (min,max) at the **own** type; course standard 1:n → master (0,*), detail (1,1), otherwise min = 0; MC symbols carry lower bounds of their own.
- Weak = existence-dependent + owner key needed + partial key.
- Recursion needs roles; do not decompose n-ary into binary.
- is-a: subtype ⊆ supertype, total/partial × disjoint/overlapping; is-part-of = aggregation.
- History via an entity type of its own, not via attributes on the diamond.
