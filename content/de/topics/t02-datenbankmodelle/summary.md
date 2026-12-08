---
id: t02
lang: de
title: Datenbankmodelle & Architektur
order: 2
status: reviewed
reviews: [fach, aufgaben, leak]
sources:
  - id: wp-datenbankmodell
    ref: "Abschnitt „Definition“ (drei Bestandteile nach Codd: generische Datenstruktur, generische Operatoren, Integritätsbedingungen, die zulässige Inhalte über die Struktur hinaus einschränken; konkrete Relationen bilden das Schema) und „Beispiele“ (Liste der Datenbankmodelle inkl. Graph)"
  - id: wp-datenmodellierung
    ref: "Einleitung (formale Abbildung der relevanten Objekte eines Ausschnitts der realen Welt; „Datenmodell“ als Ergebnis der Modellierung) und Abschnitt „Verfahren“ (konzeptuelles Schema als semantisches Modell, logisches und physisches Schema, angelehnt an ANSI-SPARC)"
  - id: inf-schule-datenbanksysteme
    ref: "Entwurf von Datenbanken › Die Miniwelt, Abschnitt 3.3.2 „Ein Ausschnitt der Schulwelt“ (Miniwelt als modellierter, für die Anwendung relevanter Ausschnitt der realen Welt; daraus ein vereinfachtes konzeptionelles Modell): https://inf-schule.de/datenbanksysteme/ermodelle/miniwelt"
  - id: wp-datenbank
    ref: "Abschnitte „Geschichte“ (Dateien als Vorläufer, eigene Softwareschicht ab den 1960ern, IMS mit DL/I hierarchisch, CODASYL-Netzwerkmodell, Codd und System R, Ingres, Oracle, Ablösung in den 1980ern, NoSQL ab etwa 2001), „Beispiele“ (relationale Produkte) und „Datenbankmodell“ (hierarchisch, Netzwerk, relational, objektorientiert, dokumentenorientiert, Mischformen)"
  - id: wp-hierarchisches-datenbankmodell
    ref: "Abschnitte „Bedeutung“ (IMS/DB von IBM, Altsysteme bei Banken und Versicherungen, XML, LDAP) und „Aufbau“ (Baum, Wurzel, Blätter, Eltern-Kind-Beziehung, nur 1:1 und 1:n, n:m über Redundanz oder virtuelle Eltern-Kind-Beziehungen)"
  - id: wp-relationale-datenbank
    ref: "Abschnitte „Grundlegende Konzepte“, „Abgrenzung“ (Ältere Ansätze: Struktur beim Entwurf festgelegt; Objektorientierte und Objektrelationale Datenbanken; SQL-99) und „Kritik am relationalen Datenbankmodell“ (Segmentierung, künstliche Schlüssel, mengen- vs. satzorientiert, Verhalten nicht abbildbar)"
  - id: wpen-relational-model
    ref: "Sections „History“ (Codd 1969/1970, general model of data), „Relational operations“ (declarative querying; recursive queries need an additional fixpoint operator), „SQL and the relational model“ (duplicates, NULL), „Alternatives“ (hierarchical and network models still in high-volume data centers; object-oriented databases)"
  - id: wp-edgar-f-codd
    ref: "Abschnitt „Leben“ (IBM, Aufsatz von 1970, Turing Award 1981). Hinweis: Die dort genannten zwölf Regeln betreffen OLAP und werden hier nicht verwendet"
  - id: oer-informatik-datenbanken
    ref: "Seite DBMS (https://oer-informatik.de/dbms): relationale DBMS und marktübliche Produkte (u. a. Oracle, MySQL, MariaDB, SQL Server, PostgreSQL, Db2, SQLite); Abgrenzung zu Key-Value-, Dokument- und Graphdatenbanken"
  - id: wp-objektdatenbank
    ref: "Anforderungen an ein ODBMS (komplexe Objekte, Objektidentität, Kapselung, Klassenhierarchien, späte Bindung), ODMG mit OQL/ODL, Vor- und Nachteile, Geschichte (Entstehung Ende der 1980er, untergeordnete Marktrolle, Systeme wie db4o)"
  - id: wp-objektrelationale-datenbank
    ref: "Einleitung (Brücke zwischen relationalen und Objektdatenbanken), „Weitere Details“ (Entstehung durch Spracherweiterung relationaler Systeme um objektorientierte Methoden und Datentypen; Anwendungsbeispiel Geoinformationssysteme)"
  - id: postgresql-17-docs-sql
    ref: "5.11 Inheritance (INHERITS, ONLY; UNIQUE, PRIMARY KEY und FOREIGN KEY werden nicht vererbt; Abgrenzung zur SQL:1999-Typvererbung): https://www.postgresql.org/docs/17/ddl-inherit.html; 7.8 WITH Queries (rekursive Anfragen mit WITH RECURSIVE): https://www.postgresql.org/docs/17/queries-with.html"
  - id: wp-ansi-sparc-architektur
    ref: "Einleitung und Ebenenbeschreibung (ANSI/SPARC 1975, Alternativnamen Drei-Ebenen-/Drei-Schema-Architektur, externe/konzeptionelle/interne bzw. physische Ebene, Normalisierung des relationalen Schemas auf der konzeptionellen Ebene, physische und logische Datenunabhängigkeit inkl. Wechsel von Speichermedium oder Datenbankprodukt)"
  - id: wpen-three-schema-approach
    ref: "Sections „Overview“ (external, conceptual, internal schema; conceptual schema as single integrated, application-neutral definition of the concepts as users think of them, later called conceptual model with entities and their relationships; mappings to databases and programming languages) and „History“ (1975, ANSI/X3/SPARC)"
  - id: wp-schema-informatik
    ref: "Abschnitt „Schemata in Datenbanken“ (externes, konzeptionelles, internes Schema; Data-Dictionary)"
  - id: wp-datenunabhaengigkeit
    ref: "Datenunabhängigkeit über eine stabile Schnittstelle; physische Datenunabhängigkeit (Index als Beispiel; Netzwerk- und hierarchische Datenbanken an Zugriffspfade gebunden), logische Datenunabhängigkeit (nur bei einfachen Schemaänderungen, Sicht als Mittel)"
  - id: wpen-codds-12-rules
    ref: "Rules 8 (physical data independence) and 9 (logical data independence, information-preserving changes)"
  - id: firebird-30-language-reference
    ref: "Kap. 5 Data Definition (DDL) Statements: CREATE VIEW, CREATE TABLE, CREATE INDEX als typische Anweisungen je Ebene"
  - id: watt-database-design-2e
    ref: "Geprüft über die inhaltsgleiche CC-BY-Ausgabe auf LibreTexts (https://eng.libretexts.org/Bookshelves/Computer_Science/Databases_and_Data_Structures/Database_Design_2e_(Watt)): Kap. 1 Before the Advent of Database Systems (dateibasierte Systeme, Redundanz, Integritätsregeln in Programmen); Kap. 3 Characteristics and Benefits (Datenunabhängigkeit, mehrere Sichten); Kap. 4 Types of Data Models (hierarchisch als Baum, Netzwerk mit Satztypen und Set-Typen, relational); Kap. 5 Data Modelling (Datenmodell als Konzepte für Daten, Beziehungen, Semantik und Bedingungen samt Grundoperationen; Abstraktionsebenen extern, konzeptionell als Gesamtsicht, meist als ERD dargestellt, intern, physisch; logische und physische Datenunabhängigkeit); Kap. 6 Classification of DBMS (relational: Oracle, SQL Server, DB2, MySQL; objektorientiert: O2, ObjectStore, Jasmine, weniger verbreitet als erwartet; hierarchisch/Netzwerk noch auf Großrechnern)"
  - id: wp-objektrelationale-abbildung
    ref: "Prinzip (Objekte einer objektorientierten Anwendung werden in einer relationalen Datenbank abgelegt): Alternative zu objektrelationalen DBMS-Merkmalen"
  - id: wp-modell
    ref: "Abschnitt „Wissenschaftliche Hauptmerkmale“ (Abbildungs-, Verkürzungs- und Pragmatismusmerkmal nach Stachowiak)"
  - id: wpen-object-relational-database
    ref: "Sections „Overview“ (object–relational mapping als Alternative) und „History“ (relationale Produkte mit objektrelationalen Erweiterungen, u. a. Db2, Oracle, PostgreSQL)"
  - id: wpen-network-model
    ref: "CODASYL-Netzwerkmodell; Abschnitt „Database systems“ (u. a. IDMS)"
  - id: wp-netzwerkdatenbankmodell
    ref: "CODASYL-Netzwerkmodell (Satztypen, Set-Typen); Vertreter u. a. UDS"
---
# Datenbankmodelle & Architektur

## Lernziele

Nach diesem Thema kannst du …

- den Begriff *Datenbankmodell* mit seinen drei Bestandteilen erklären, ihn vom *Schema* einer Anwendung abgrenzen und den allgemeinen Modellbegriff an einem eigenen Beispiel zeigen,
- hierarchisches, Netzwerk-, relationales, objektorientiertes und objektrelationales Modell zeitlich einordnen, ihre Struktur skizzieren, typische Vertreter nennen und je Vor- und Nachteile angeben,
- begründen, warum sich das relationale Modell durchgesetzt hat,
- die drei Ebenen der ANSI-SPARC-Architektur mit ihren Aufgaben an einem Beispiel erläutern und Bestandteile einer Datenbank der richtigen Ebene zuordnen,
- logische und physische Datenunabhängigkeit unterscheiden, konkrete Änderungen einer der beiden zuordnen und die Grenzen der logischen Datenunabhängigkeit benennen.

## Modellbegriff

Ein **Modell** (*model*) ist ein vereinfachtes Abbild eines Originals für einen bestimmten Zweck. Eine Datenbank bildet so einen Ausschnitt der realen Welt ab, die *Miniwelt* (siehe t01), und übernimmt nur, was für die Anwendung relevant ist.

**Vertiefung:** Die allgemeine Modelltheorie (nach Herbert Stachowiak) nennt drei Merkmale, hier an einer Kletterhalle: **Abbildungsmerkmal** (der Datensatz „Mitglied 4711, Lina Berger“ steht für eine reale Person), **Verkürzungsmerkmal** (nur zweckrelevante Eigenschaften wie Tarif und Schuhgröße für Leihschuhe, keine Augenfarbe) und **pragmatisches Merkmal** (gemacht für Zweck, Nutzer und Zeit: Einlass und Abrechnung, nicht den Routenbau). Es gibt also nicht *das* richtige Modell, nur ein für den Zweck geeignetes.

Zwei Ebenen musst du auseinanderhalten:

1. **Datenbankmodell** bzw. **Datenmodell** im allgemeinen Sinn (*data model*, *database model*): die allgemeinen Beschreibungsmittel für die Daten beliebiger Anwendungen. Nach Codd besteht es aus drei Teilen:
   - **generische Datenstrukturen** – **statisch**: wie Daten aufgebaut sind (relational: Relationen aus Tupeln),
   - **generische Operatoren** – **dynamisch**: wie man Daten abfragt, einfügt, ändert und ableitet (relational: relationale Algebra, t08),
   - **Integritätsbedingungen** für zulässige Datenbankzustände und Zustandsübergänge, teils **modellinhärent** (hierarchisch: jeder Satz hat genau einen Elternsatz; relational: jedes Tupel einer Relation hat dieselben Attribute), teils **explizit** im Schema definiert (Primär- und Fremdschlüssel, „Tarifpreis ≥ 0“, t05; als Übergangsbedingung etwa „der Jahresbeitrag sinkt bei einer Verlängerung nicht“).
2. **Schema** einer Anwendung: das mit diesen Mitteln beschriebene konkrete Ergebnis, etwa die Tabellen der Kletterhalle. Schema vs. Ausprägung: siehe t01.

Als Bild: Das Datenbankmodell ist die Bauweise (Holzrahmenbau, Stahlbeton), das Schema der Bauplan eines bestimmten Hauses. **Begriffsvariante:** In der Entwurfsliteratur heißt auch das Ergebnis einer Modellierung „Datenmodell“, etwa „das ER-Modell der Kletterhalle“ (t03, t04). Achte auf den Zusammenhang: Geht es um *die Art*, Daten zu strukturieren, oder um die Struktur *einer* Anwendung?

## Hierarchisches Modell und Netzwerkmodell

Vor den Datenbanksystemen verwaltete jede Anwendung eigene Dateien, im einfachsten Fall **flache Dateien** (*flat files*): ein Satz pro Zeile, ohne Beziehungen zwischen Dateien, oft je Programm kopiert. In den 1960ern wurde die Datenverwaltung eine eigene Softwareschicht; die ersten großen Systeme folgten zwei Modellen.

**Hierarchisches Modell.** Das älteste Datenbankmodell speichert Daten als **Baum**: Ein Satztyp (*record type*) ist die **Wurzel**, jeder andere hat **genau einen** Elternsatztyp (Eltern-Kind-Beziehung, *parent-child relationship*); Satztypen ohne Kinder heißen Blätter. Bekanntester Vertreter: **IMS** von IBM mit der Sprache DL/I (1960er).

Beispiel Sportverein: Verein → Abteilung → Mannschaft → Spieler:in. „Wer spielt in Handball Damen 1?“ beantwortet man durch Absteigen im Baum. Spielt Jana in zwei Mannschaften, muss ihr Satz **zweimal** gespeichert werden, weil er nur einen Elternsatz hat; eine neue Telefonnummer muss in beiden Kopien geändert werden (Änderungsanomalie, t07).

![Hierarchisches Modell: Baum mit doppelt gespeicherter Spielerin](diagrams/hierarchie-sportverein.dot)

- Direkt darstellbar sind nur 1:1- und 1:n-Beziehungen; m:n nur über Kopien oder **virtuelle Eltern-Kind-Beziehungen** (Verweise in einen anderen Baum).
- **Vorteile:** passt zu natürlich hierarchischen Daten; Zugriffe entlang der vorgesehenen Pfade sind einfach und schnell. Altsysteme bei Banken und Versicherungen laufen teils noch damit; die Idee lebt in XML und LDAP weiter.
- **Nachteile:** m:n nur mit Redundanz, Arbeit immer innerhalb eines Baums, Struktur beim Entwurf festgelegt, Programme an die Zugriffspfade gebunden.

**Netzwerkmodell.** Parallel dazu definierte das Gremium **CODASYL** Ende der 1960er ein netzwerkartiges Modell; Systeme danach (z. B. **IDMS** und **UDS** von Siemens) waren wie IMS vor allem in den 1970ern verbreitet. Es verallgemeinert den Baum zum **Graphen**: Ein Datensatz darf mit **mehreren** übergeordneten Datensätzen verknüpft sein. Jana wird einmal gespeichert und ist mit beiden Mannschaften verbunden.

![Netzwerkmodell: Spielerin einmal gespeichert, mit zwei Mannschaften verknüpft](diagrams/netzwerk-sportverein.dot)

- **Vorteile:** flexibler als der Baum, m:n-Zusammenhänge ohne Kopien.
- **Nachteile:** komplexe Struktur und Programme. Wie beim hierarchischen Modell ist der Zugriff **navigierend** (*navigational access*): Das Programm folgt Satz für Satz den gespeicherten Verweisen und muss die Zugriffspfade kennen; ändern sie sich, muss es mitgeändert werden.

## Relationales Modell (Überblick)

**Edgar F. Codd** (IBM) stellte es 1970 vor („A Relational Model of Data for Large Shared Data Banks“; Turing Award 1981). Daraus entstand der Prototyp **System R**, in Berkeley parallel Ingres; Oracle und später IBM machten SQL kommerziell erfolgreich. In den 1980ern verdrängten relationale Systeme in den meisten Organisationen die älteren.

**Grundidee:** Alle Daten stehen als **Werte in Relationen** (Tabellen aus Tupeln). Beziehungen entstehen nicht über Zeiger, sondern über **gleiche Werte**, etwa einen Fremdschlüssel (Begriffe: t05; Fremdschlüssel: t04, t05). Der Sportverein relational (Primärschlüssel unterstrichen, Fremdschlüssel mit Pfeil auf die Zieltabelle, wie in t05):
- spieler(<u>spieler_nr</u>, name, telefon)
- mannschaft(<u>mannschaft_nr</u>, bezeichnung, abteilung)
- einsatz(<u>spieler_nr → spieler, mannschaft_nr → mannschaft</u>)

Jana steht genau einmal in spieler; „Wer spielt in Damen 1?“ und „Wo spielt Jana?“ sind gleich einfach. Abfragen sind **deklarativ** (*declarative*): Man beschreibt, **was** man haben will; **wie** die Daten gefunden werden, entscheidet das DBMS, das SQL intern in Operatoren der relationalen Algebra übersetzt (t08). Heutige Vertreter: Tabelle unten, dazu u. a. MariaDB; auch das im Kurs genutzte Firebird ist relational.

- **Vorteile:** einheitliche, einfache Struktur; mathematische Grundlage; deklarative Anfragen; Datenunabhängigkeit; Normalisierung gegen Redundanz (t07); SQL als verbreiteter Standard.
- **Kritik:** *Verhalten* – keine Methoden bei den Daten. *Zugriff* – mengenorientiertes SQL passt schlecht zu satzorientierten Programmiersprachen; rekursive Anfragen kann die klassische relationale Algebra nicht ausdrücken (SQL bekam dafür später `WITH RECURSIVE`). *Struktur* – ein fachliches Objekt ist auf viele Tabellen verteilt und muss per Join zusammengesetzt werden, oft mit künstlichen Schlüsseln nur zur Verwaltung.
- **Hinweis:** SQL weicht in Details vom Modell ab, etwa durch doppelte Zeilen und NULL (t05, t10).

## Objektorientierte und objektrelationale Modelle

**Objektorientierte Datenbanken** (*object databases*, ODBMS) entstanden Ende der 1980er; in den 1990ern wurden sie breiter diskutiert und standardisiert. Sie speichern Objekte so, wie eine objektorientierte Programmiersprache sie kennt. Grundprinzipien: **komplexe**, auch geschachtelte **Objekte**; **Objektidentität** (systemweit eindeutige **OID**, die auch bei geänderten Attributwerten bleibt, anders als ein Primärschlüssel, t04); **Kapselung** von Daten und Methoden; **Nachrichten** (Methodenaufrufe zwischen Objekten); **Klassen, Vererbung und Spezialisierung** mit später Bindung (die Methode wird erst zur Laufzeit gewählt).

Für Anfragen standardisierte die ODMG die Sprache **OQL**; ein Vertreter ist **db4o** (mittlerweile eingestellt). Beispiel: `Torte` spezialisiert `Backware`, enthält `Zutat`-Objekte und schickt in `preisBerechnen()` jeder Zutat die Nachricht `kostenJeGramm()`; das Objekt wird als Ganzes gespeichert und geladen.

- **Vorteile:** kein *impedance mismatch* (Lücke zwischen objektorientierter Programmierung und relationaler Speicherung); komplexe Objekte ohne Joins lesbar; keine künstlichen Schlüssel.
- **Nachteile:** an das Klassenmodell einer Programmiersprache gebunden, für andere Sprachen und spontane Auswertungen schwer zugänglich; uneinheitliche Schnittstellen, aufwendiger Systemwechsel; kleiner Markt, daher wenig Werkzeugunterstützung (ODBC/JDBC, Auswertung); bei manchen Anfragen und beim Sperren vieler Objekte leidet die Leistung.

**Objektrelationale Datenbanken** (ORDBMS) schlagen eine Brücke: Grundlage bleibt ein **relationales** System mit Tabellen und SQL, erweitert um eigene strukturierte Datentypen, Methoden und Vererbung, vor allem bei Tabellendefinitionen. Sie entstanden in den 1990ern durch Spracherweiterung relationaler Systeme; **SQL:1999** enthält entsprechende Sprachmittel. Die Tabellenvererbung in PostgreSQL ist **PostgreSQL-spezifisch** (nicht die Typvererbung aus SQL:1999) und kommt in den Firebird-Musterlösungen des Kurses nicht vor:

    CREATE TABLE backware (name VARCHAR(40), preis NUMERIC(6,2));
    CREATE TABLE torte (stockwerke INTEGER) INHERITS (backware);

Eine Abfrage auf `backware` liefert auch die Torten; `FROM ONLY backware` schränkt auf die Elterntabelle ein.

- **Vorteile:** bewährte relationale Basis, SQL und Werkzeuge bleiben; komplexere Strukturen möglich.
- **Nachteile:** herstellerspezifische Mischform; Vererbung mit Lücken – in PostgreSQL gehen Primärschlüssel-, `UNIQUE`- und Fremdschlüsselbedingungen nicht auf Untertabellen über.
- **Verbreitung:** Reine Objektdatenbanken sind Nischensysteme geblieben; objektrelationale Merkmale stecken als Erweiterung in relationalen Systemen und sind überall verfügbar, wo diese laufen. **Einschätzungsvariante:** Wie stark sie tatsächlich genutzt werden, wird unterschiedlich bewertet. Viele Anwendungen speichern weiter in klassischen Tabellen und bilden ihre Objekte im Programm darauf ab (objektrelationale Abbildung, *object-relational mapping*). Merke: *Verfügbar* heißt nicht *genutzt*.

**Ausblick:** Außerhalb dieser fünf Modelle gibt es **semistrukturierte** Daten wie XML (baumartig, ähnlich dem hierarchischen Modell) und die nicht-relationalen Systeme, die etwa ab 2001 unter **NoSQL** wichtiger wurden: **Key-Value-Speicher** (Schlüssel → beliebiger Wert), **dokumentenorientierte** Datenbanken (z. B. JSON-Dokumente), **Graphdatenbanken** (Knoten und Kanten) und **spaltenorientierte** Systeme. Letzteres hat zwei Bedeutungen: *Column Stores* legen Tabellenwerte spaltenweise statt zeilenweise ab, *Wide-Column*-Systeme gruppieren Daten je Zeilenschlüssel in flexible Spaltenfamilien.

| Modell | entstanden | Hauptverbreitung | Vertreter | Struktur | Beziehungen | Zugriff | typischer Nachteil |
|---|---|---|---|---|---|---|---|
| hierarchisch | 1960er | 1970er | IMS | Baum | 1:1, 1:n; m:n nur mit Kopien | navigierend | Redundanz, starre Struktur |
| Netzwerk | Ende 1960er (CODASYL) | 1970er | IDMS, UDS | Graph | auch mehrere Elternsätze | navigierend | komplex, an Zugriffspfade gebunden |
| relational | 1970 (Codd) | ab 1980er | Firebird, MySQL, SQL Server, SQLite; Oracle, Db2, PostgreSQL | Relationen | über gleiche Werte | deklarativ (SQL) | Objekte zerlegt, Joins nötig |
| objektorientiert | Ende 1980er | 1990er (Nischen) | db4o, ObjectStore, O2 | Objekte mit OID | Referenzen, Vererbung | Methoden, OQL | wenig verbreitet, uneinheitlich |
| objektrelational | 1990er (SQL:1999) | als Erweiterung relationaler Systeme | Oracle, Db2, PostgreSQL | Tabellen + eigene Typen | Werte, teils Vererbung | SQL | herstellerspezifisch |

Oracle, Db2 und PostgreSQL stehen bewusst in zwei Zeilen: relationaler Kern, durch ihre Erweiterungen zugleich objektrelational.

**Hinweis zu Jahreszahlen:** Manche Darstellungen nennen die *Entstehung*, andere die *Hauptverbreitung* (z. B. Objektdatenbanken: Ende der 1980er bzw. 1990er) – nenne am besten beides.

## ANSI-SPARC-Drei-Ebenen-Architektur

1975 schlug das **ANSI/X3/SPARC**-Komitee vor, die Beschreibung einer Datenbank in drei Ebenen zu trennen (auch **Drei-Ebenen-Modell**, *Drei-Ebenen-Architektur*, *Drei-Schema-Architektur*, *three-schema approach*). Ziel: Benutzer und Anwendungen sollen von Änderungen an der Datenbankstruktur möglichst nicht betroffen sein.

- **Externe Ebene** (*external level*, auch *Benutzer-* oder *Sichtenebene*): zeigt jeder Benutzergruppe und Anwendung genau ihren Ausschnitt in passender Form und verbirgt den Rest; typisch ist eine Sicht (*view*, `CREATE VIEW`, t12). Es gibt **viele** externe Schemata.
- **Konzeptionelle Ebene** (*conceptual level*, teils *logische Ebene*): die **eine**, integrierte, anwendungsneutrale Gesamtbeschreibung – welche Daten es gibt, wie sie zusammenhängen, welche Integritätsbedingungen gelten; vollständig und redundanzfrei. Relational: die normalisierten Tabellen (`CREATE TABLE` mit Schlüsseln und Fremdschlüsseln).
- **Interne Ebene** (*internal level*, auch *physische Ebene*): **wie und wo** gespeichert wird, damit der Zugriff schnell ist – Dateien und Seiten, Satzformat, Dateiorganisation (unsortierter Heap, B-Baum, Hash), Indexe (`CREATE INDEX`), Speicherreihenfolge. Bewusste Redundanz ist erlaubt (ein Index kopiert Spaltenwerte).

Das DBMS übersetzt über **Abbildungen** (*mappings*) extern ↔ konzeptionell und konzeptionell ↔ intern: Eine Anfrage an eine Sicht geht **nach unten** in Tabellen-, dann Datei- und Indexzugriffe, das Ergebnis **nach oben** zurück in die Form der Sicht. Die Schemata stehen im Data Dictionary (t01).

Beispiel Kletterhalle (Details im Diagramm):
- **extern:** Sichten für Theke (Name, Tarif, „Abo gültig bis“, offener Betrag), Routenbau-Team (Routen mit Durchschnittsbewertung) und Mitglieder-App (nur eigene Besuche).
- **konzeptionell:** mitglied(<u>mitglied_nr</u>, vorname, nachname, geburtsdatum, tarif, abo_ende), besuch(<u>mitglied_nr → mitglied, datum, uhrzeit</u>), route(<u>route_nr</u>, wand, grad, farbe, schraubdatum), bewertung(<u>mitglied_nr → mitglied, route_nr → route</u>, sterne).
- **intern:** eine Datenbankdatei auf SSD, Indexe auf besuch(datum) und mitglied(nachname), Seitengröße, Pufferverwaltung.

Die Durchschnittsbewertung wird nicht gespeichert, sondern bei jeder Anfrage an die Routenbau-Sicht aus bewertung berechnet (Abbildung nach oben).

![ANSI-SPARC-Architektur am Beispiel einer Kletterhalle](diagrams/ansi-sparc-kletterhalle.dot)

**Zwei Lesarten der konzeptionellen Ebene.** Was dort steht, wird unterschiedlich weit gefasst:

1. **Enge Lesart (Architektur):** das gemeinsame logische Gesamtschema der *laufenden* Datenbank, das das DBMS verwaltet, relational also die Tabellen mit ihren Integritätsbedingungen. Das ER-Diagramm gehört zum Entwurf, nicht zur Architektur.
2. **Weite Lesart (viele Lehrbücher und Lehrveranstaltungen):** Die drei Ebenen werden mit dem Datenbankentwurf verbunden; auf der konzeptionellen Ebene stehen dann das **semantische Schema bzw. ER-Schema** und das daraus abgeleitete **Datenbankschema** (Tabellen).

Beide beschreiben dort das *Was* (welche Daten es gibt, wie sie zusammenhängen) unabhängig von Speicherung und einzelnen Anwendungen; die weite betont zusätzlich die Herkunft aus dem konzeptuellen Entwurf (t03, t04). **Lerntipp:** Nutze die Lesart deiner Lehrveranstaltung und nenne sie in deiner Antwort.

**Notationsvariante: vier statt drei Stufen.** Manche Lehrbücher unterscheiden vier Modelle: *extern* (Sichten), *konzeptionell* (Gesamtsicht, meist als ER-Diagramm), *intern* (das Modell aus Sicht des gewählten DBMS, z. B. Tabellen) und *physisch* (Dateiorganisation, Zugriffsverfahren, Speicherung). Dort heißt das Tabellenschema „intern“; erst die vierte Stufe entspricht der internen Ebene des Drei-Ebenen-Modells. Wer diese Variante nutzt, sollte sie ausdrücklich nennen.

**Begriffsfallen:** „Konzeptionell“ und „konzeptuell“ sind Synonyme. Das Phasenmodell des Entwurfs (t03) nennt das ER-Modell *konzeptuell* und das Tabellenschema *logisch* – sag dazu, welches Begriffssystem du meinst. Im Drei-Ebenen-Modell stehen Tabellen in beiden Lesarten auf der konzeptionellen, nie auf der internen Ebene.

**Abgrenzung: Systemsicht.** ANSI-SPARC betrachtet die Architektur aus Sicht der Anwendungen (welche Beschreibungen gibt es, wer sieht welche?). Aus Systemsicht beschreibt man ein DBMS als **Schichtenmodell** seines inneren Aufbaus, gebräuchlich als **Fünf-Schichten-Modell** (nach Theo Härder), grob von oben nach unten: Übersetzung und Optimierung mengenorientierter Anfragen, satzweiser Zugriff über Zugriffspfade, Abbildung von Sätzen auf Seiten, Pufferverwaltung im Hauptspeicher und schließlich die Dateien auf dem Externspeicher. Es wird hier nicht vertieft; wichtig ist nur, die Blickwinkel nicht zu vermischen.

## Logische und physische Datenunabhängigkeit

**Datenunabhängigkeit** (*data independence*) bedeutet: Anwendungen arbeiten mit den Daten, ohne zu wissen, wie sie gespeichert sind. Eine Änderung auf einer Ebene erreicht die darüberliegenden nicht – angepasst wird nur die Abbildung. Codd nahm beide Arten in seine Regeln für relationale Systeme auf (Regeln 8 und 9, siehe t01).

**Physische Datenunabhängigkeit** (*physical data independence*): Die **interne Ebene** lässt sich ändern, ohne konzeptionelles Schema und Anwendungen zu ändern – etwa ein Index auf besuch(datum) für die langsame Tagesstatistik, ein neues Speichersystem oder eine nach Jahren getrennte Ablage von besuch. Die Thekenanwendung schickt dieselben deklarativen Anfragen; den neuen Index nutzt das DBMS von selbst. **Quellenvariante:** Eine Quelle zählt auch den Wechsel des Datenbankprodukts dazu. Das klappt in der Praxis nur so weit, wie beide Systeme dasselbe Schema und denselben SQL-Dialekt verstehen – Firebird und PostgreSQL unterscheiden sich z. B. bei `FIRST`/`LIMIT` (t10).

**Logische Datenunabhängigkeit** (*logical data independence*): Das **konzeptionelle Schema** lässt sich ändern, ohne externe Schemata und Anwendungen zu ändern. Beispiele:
- mitglied bekommt die neue Spalte schuhgroesse – die Theken-Sicht nennt ihre Spalten ausdrücklich und bleibt gleich.
- Die Adressdaten wandern aus mitglied in eine eigene Tabelle; die Basistabelle wird umbenannt, und eine Sicht mit dem alten Namen `mitglied` setzt beide per Join wieder zusammen. Lesende Anwendungen merken nichts; schreibende brauchen eine änderbare Sicht (in Firebird bei Join-Sichten über Trigger, t12).
- Eine Tabelle wird umbenannt – eine Sicht mit dem alten Namen fängt das ab (Firebird 3 kann nicht umbenennen: neu anlegen, umkopieren, alte löschen, Sicht anlegen).

**Grenzen:** Logische Datenunabhängigkeit gelingt nur bei **informationserhaltenden** Änderungen; ohne die Spalte Geburtsdatum kann keine Sicht das Alter für die Jugendtarif-Prüfung liefern. Außerdem braucht sie eine stabile Schnittstelle: Wer mit `SELECT *` direkt auf die Basistabelle zugreift, bekommt die neue Spalte plötzlich mitgeliefert. Physische Datenunabhängigkeit erreichen relationale Systeme also weitgehend, logische nur eingeschränkt. Hierarchische und Netzwerkdatenbanken bieten kaum physische Datenunabhängigkeit: Ihre Programme navigieren selbst über die Zugriffspfade und brechen bei geänderter Speicherstruktur – ein Hauptgrund für den Erfolg des relationalen Modells.

**Zuordnen einer Änderung:** Index, Speichermedium, Dateiorganisation → intern (`CREATE INDEX`) → **physisch**. Tabelle, Spalte, Datentyp, Schlüssel, Beziehung → konzeptionell (`CREATE TABLE`/`ALTER TABLE`) → **logisch**. Nur eine Sicht oder Maske → extern (`CREATE VIEW`); dann ist keine Datenunabhängigkeit nötig.

## Auf einen Blick

- Modell = zweckgebundenes, vereinfachtes Abbild. Datenbankmodell = Strukturen + Operatoren + Integritätsbedingungen; das konkrete Ergebnis einer Anwendung ist ihr Schema.
- Hierarchisch (1960er, IMS): Baum, genau ein Elternsatz. Netzwerk (etwa gleichzeitig, CODASYL): Graph, mehrere Elternsätze. Beide navigierend.
- Relational (Codd 1970, verbreitet ab den 1980ern): Werte in Relationen, Beziehungen über gleiche Werte, deklarative Anfragen.
- Objektorientiert (Ende 1980er/1990er): OID, Kapselung, Vererbung – Nische. Objektrelational (1990er, SQL:1999): relational plus eigene Typen, Methoden, Vererbung; breit verfügbar, Nutzung unterschiedlich eingeschätzt.
- ANSI-SPARC (1975): viele externe, ein konzeptionelles, ein internes Schema, verbunden über Abbildungen. Lesarten, Vier-Stufen-Variante und Systemsicht beachten.
- Physische Datenunabhängigkeit: interne Änderung, Schema und Anwendungen bleiben. Logische: konzeptionelle Änderung, Sichten und Anwendungen bleiben – nur informationserhaltend und mit stabiler Schnittstelle.
