/**
 * German UI dictionary: the reference for the shape of every other dictionary (`Dict = typeof de`).
 * Strings that contain links are functions returning HTML; their arguments are internal URLs only.
 * Entries that only make sense on English pages (e.g. the translation notices) still need a German
 * value, so both dictionaries keep exactly the same keys.
 */

const n = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

export const de = {
  lang: {
    locale: 'de-DE',
    /** Own name, shown on the switch of the other language's pages. */
    name: 'Deutsch',
    switchLabel: 'Diese Seite auf Deutsch',
  },

  site: {
    title: 'DB1 – Lernkurs Datenbanken',
    description: 'Offener, deutschsprachiger Lernkurs zu den Grundlagen relationaler Datenbanken.',
    brand: 'Lernkurs',
    skipLink: 'Zum Inhalt springen',
    menu: 'Menü',
    footerDisclaimer: 'Inoffizieller, von Studierenden erstellter Lernkurs – ohne Gewähr. Inhalte CC BY-SA 4.0, Code MIT.',
    footerSource: 'Quelltext und Inhalte auf GitHub',
    footerIssues: 'Fehler melden',
  },

  nav: {
    label: 'Hauptnavigation',
    groups: { lernen: 'Lernen', ueben: 'Üben', nachschlagen: 'Nachschlagen', mehr: 'Mehr' },
    items: {
      home: 'Dashboard',
      studyPlan: 'Lernplan',
      topics: 'Themen',
      cards: 'Karten',
      quiz: 'Quiz',
      tasks: 'Aufgaben',
      exams: 'Klausur',
      playground: 'Playground',
      glossary: 'Glossar',
      cheatsheet: 'Cheatsheet',
      cribSheet: 'Spickzettel',
      downloads: 'Downloads',
      settings: 'Einstellungen',
    },
  },

  labels: {
    status: { draft: 'Entwurf', reviewed: 'geprüft', verified: 'verifiziert' },
    bonus: 'Bonus',
    bonusNote:
      'Bonusthema: ein Ausblick über den Pflichtstoff hinaus. Es zählt nicht zur Abdeckung im Dashboard und kommt in den Probeklausuren nicht vor.',
    inProgress: 'in Arbeit',
    taskType: {
      'define-example': 'Definieren & Beispiel',
      'erm-model': 'ER-Modell erstellen',
      'erm-read': 'ER-Modell lesen',
      'erm-to-sql': 'ERM → SQL',
      normalize: 'Normalisieren',
      relalg: 'Relationale Algebra',
      'sql-write': 'SQL schreiben',
      'sql-predict': 'SQL-Ergebnis vorhersagen',
      '3vl': 'Dreiwertige Logik',
      explain: 'Erklären',
    },
    difficulty: { 1: 'leicht', 2: 'mittel', 3: 'anspruchsvoll' },
    points: (p: number) => `${p} Punkte`,
    pointsShort: (p: number) => `(${p} P.)`,
    minutes: (m: number) => `ca. ${m} Min.`,
    scoreOf: (score: number, max: number) => `${score} von ${max} Punkten`,
    subtopics: (count: number) => n(count, 'Unterpunkt', 'Unterpunkte'),
    sourcesHeading: 'Quellen',
    basedOn: 'Basiert auf:',
    diagram: (name: string) => `Diagramm ${name}`.trim(),
    cardDiagram: (id: string) => `Diagramm zur Karte ${id}`,
    erDiagram: (db: string) => `ER-Diagramm der Beispieldatenbank ${db} (Chen-Notation)`,
    databases: { musikschule: 'Musikschule', firma: 'Firma' },
  },

  /** Notices on English pages whose content is not translated yet. */
  translation: {
    badge: 'Übersetzung in Arbeit',
    heading: 'Übersetzung in Arbeit',
    topicHtml: (href: string) =>
      `Dieses Thema wird gerade übersetzt. Hier stehen nur die Teile, die schon übersetzt sind. Vollständig: <a href="${href}" hreflang="de" lang="de">das Thema auf Deutsch</a>.`,
    topicMissing: 'Für dieses Thema gibt es noch keine Übersetzung.',
    examHtml: (href: string) =>
      `Diese Probeklausur wird gerade übersetzt. Vollständig: <a href="${href}" hreflang="de" lang="de">die Probeklausur auf Deutsch</a>.`,
    examEmpty: 'Es sind noch keine Aufgaben übersetzt.',
    docHtml: (href: string) =>
      `Dieses Dokument ist noch nicht übersetzt. Lies es bis dahin <a href="${href}" hreflang="de" lang="de">auf Deutsch</a>.`,
    listHtml: (href: string) =>
      `Einige Themen sind noch nicht vollständig übersetzt; hier stehen nur die übersetzten Einträge. Alle Einträge: <a href="${href}" hreflang="de" lang="de">deutsche Fassung</a>.`,
    tasksHtml: (href: string) =>
      `Die Aufgaben dieses Themas sind noch nicht übersetzt. Bearbeite sie bis dahin <a href="${href}" hreflang="de" lang="de">auf Deutsch</a>.`,
    subtopicsInGerman: 'Die Liste der Unterpunkte gibt es nur auf Deutsch.',
  },

  pages: {
    dashboard: {
      eyebrow: 'Offener Lernkurs',
      heading: 'Datenbanken verstehen – von ER-Modell bis SQL',
      topicCount: (total: number, mandatory: number, bonus: number) =>
        bonus === 0 ? `${total} Themen` : `${mandatory} Themen und ${bonus === 1 ? 'ein Bonusthema' : `${bonus} Bonusthemen`}`,
      lead: (topicCount: string) =>
        `${topicCount} mit Zusammenfassungen, Lernkarten, Quizfragen, Papier-Aufgaben und SQL-Übungen. Dein Fortschritt bleibt in deinem Browser.`,
      statsLabel: 'Kursumfang',
      stats: { cards: 'Karten', quiz: 'Quizfragen', tasks: 'Aufgaben', sqlTasks: 'SQL-Aufgaben', exams: 'Probeklausuren' },
      progressHeading: 'Dein Stand',
      coverage: (done: number, total: number, percent: number) =>
        `Inhaltsstand: ${done} von ${total} Themen haben eine Zusammenfassung (${percent} %).`,
      topicsHeading: 'Themen',
      rowCards: (c: number) => `${c} Karten`,
      rowQuiz: (c: number) => `${c} Quiz`,
      rowTasks: (c: number) => `${c} Aufgaben`,
    },
    topics: {
      title: 'Themen',
      description: 'Alle Themen des Lernkurses Datenbanken 1 im Überblick.',
      lead: 'Die Reihenfolge folgt dem Weg vom Begriff über das Modell bis zur Abfrage.',
    },
    topic: {
      description: (id: string, title: string) => `${id}: ${title} – Zusammenfassung, typische Fehler und Übungen.`,
      summary: 'Zusammenfassung',
      emptyHeading: 'Zusammenfassung folgt',
      emptyText: 'Für dieses Thema sind noch keine Inhalte veröffentlicht. Diese Punkte werden behandelt:',
      pitfalls: 'Typische Fehler',
      diagrams: 'Diagramme',
      aside: 'Zum Thema',
      practice: 'Üben',
      contents: 'Inhalte',
      jumpCards: 'Karten lernen',
      jumpQuiz: 'Quiz',
      jumpTasks: 'Papier-Aufgaben',
      jumpPlayground: 'SQL-Playground',
      pager: 'Weitere Themen',
    },
    tasks: {
      title: 'Aufgaben',
      description: 'Papier-Aufgaben mit Lösung und Bewertungsraster.',
      heading: 'Papier-Aufgaben',
      lead: 'Erst auf Papier lösen, dann Lösung und Bewertungsraster aufdecken. So trainierst du für eine Klausur ohne Rechner.',
      emptyHeading: 'Noch keine Aufgaben veröffentlicht',
      emptyHtml: (topicsHref: string) => `Die Aufgaben entstehen gerade. Schau solange in die <a href="${topicsHref}">Themen</a>.`,
      withSelfAssessment: (id: string) => `Mit Selbstbewertung bearbeiten (${id})`,
      taskHeading: (id: string, type: string) => `Aufgabe ${id}: ${type}`,
      showSolution: 'Lösung und Bewertungsraster anzeigen',
      rubricCaption: (id: string) => `Bewertungsraster ${id}`,
      criterion: 'Kriterium',
      pointsColumn: 'Punkte',
      sum: 'Summe',
    },
    topicTasks: {
      title: (id: string) => `Aufgaben ${id}`,
      description: (title: string) => `Papier-Aufgaben mit Selbstbewertung: ${title}.`,
      heading: (title: string) => `Papier-Aufgaben: ${title}`,
      lead: 'Löse jede Aufgabe zuerst auf Papier. Dann deckst du Lösung und Raster auf, hakst ab, was du hattest, und speicherst deine Punkte.',
      meta: (tasks: number, points: number, minutes: number) => `${tasks} Aufgaben · ${points} Punkte · ca. ${minutes} Minuten`,
      pager: 'Weiter',
      toSummary: (id: string) => `Zur Zusammenfassung ${id}`,
      allTasks: 'Alle Aufgaben',
    },
    exams: {
      title: 'Klausur',
      description: 'Klausur-Simulation mit 90-Minuten-Timer und Selbstbewertung.',
      heading: 'Klausur-Simulation',
      lead: 'Schreibe eine Probeklausur unter Zeitdruck auf Papier und bewerte dich danach selbst anhand des Rasters. Das Ergebnis siehst du als Prozentwert.',
      emptyHeading: 'Noch keine Probeklausur veröffentlicht',
      emptyHtml: (tasksHref: string, cardsHref: string) =>
        `Die Probeklausuren entstehen gerade. Bis dahin übst du mit den <a href="${tasksHref}">Papier-Aufgaben</a> oder den <a href="${cardsHref}">Karteikarten</a>.`,
      meta: (minutes: number, tasks: number, points: number) => `${minutes} Minuten · ${tasks} Aufgaben · ${points} Punkte`,
    },
    exam: {
      description: (title: string, minutes: number) => `Klausur-Simulation: ${title} (${minutes} Minuten).`,
      noscript: 'Die Klausur-Simulation braucht JavaScript für Timer und Selbstbewertung.',
    },
    cards: {
      title: 'Karten',
      description: 'Karteikarten mit verteilter Wiederholung (FSRS).',
      heading: 'Karteikarten',
      lead: 'Lies die Frage, antworte im Kopf oder auf Papier und decke dann auf. Deine Einschätzung bestimmt, wann die Karte wiederkommt: Sichere Karten seltener, schwierige öfter.',
      noscriptHtml: (topicsHref: string) =>
        `Der Kartentrainer braucht JavaScript. Ohne JavaScript findest du die Inhalte in den <a href="${topicsHref}">Zusammenfassungen der Themen</a>.`,
    },
    quiz: {
      title: 'Quiz',
      description: 'Quizfragen mit Sofort-Feedback.',
      heading: 'Quiz',
      lead: 'Wähle deine Antwort und prüfe sie sofort. Zu jeder Antwort gibt es eine Erklärung, auch zu den falschen.',
      noscriptHtml: (tasksHref: string) =>
        `Das Quiz braucht JavaScript. Ohne JavaScript übst du mit den <a href="${tasksHref}">Papier-Aufgaben</a>.`,
    },
    glossary: {
      title: 'Glossar',
      description: 'Fachbegriffe der Datenbanken mit deutscher und englischer Bezeichnung.',
      lead: 'Fachbegriffe kurz erklärt – mit der englischen Bezeichnung, die dir in Dokumentationen begegnet. Jeder Eintrag hat einen eigenen Anker, Verweise wie „siehe …“ sind Links.',
    },
    cheatsheet: {
      title: 'Cheatsheet',
      description: 'Kompaktüberblick über alle Themen: Notationen, Regeln und SQL-Bausteine auf einen Blick.',
      lead: 'Der Überblick über alle Themen zum Nachschlagen. Details und Begründungen stehen in den Lerntexten.',
    },
    cribSheet: {
      title: 'Spickzettel',
      description: 'Inhaltsliste für den handschriftlichen Spickzettel, nach Priorität geordnet.',
      lead: 'Was auf einen handschriftlichen Zettel gehört, nach Priorität geordnet. Schreib selbst auf, was du dir noch nicht merken kannst.',
    },
    doc: {
      missingHeading: 'Dieses Dokument ist noch nicht veröffentlicht',
      missingHtml: (topicsHref: string, glossaryHref: string) =>
        `Bis dahin helfen dir die <a href="${topicsHref}">Zusammenfassungen der Themen</a> und das <a href="${glossaryHref}">Glossar</a>.`,
    },
    studyPlan: {
      title: 'Lernplan',
      description: 'Zwölf-Wochen-Plan und Reihenfolge der Themen für die Klausurvorbereitung.',
      lead: 'Ein Vorschlag, wie du die Themen über mehrere Wochen verteilst. Plane pro Thema eine Lerneinheit plus Wiederholung mit den Karten.',
      phasesHeading: 'Reihenfolge nach Themen',
      phasesLead: 'Dieselben Themen in vier Phasen. Jede Phase baut auf der vorherigen auf.',
      phasesBonus: ' Bonusthemen stehen am Ende: Sie gehen über den Pflichtstoff hinaus und sind freiwillig.',
      phases: [
        { title: 'Begriffe und Modelle', goal: 'Grundbegriffe sicher erklären und Architekturen einordnen.' },
        { title: 'Modellieren', goal: 'ER-Modelle aus Texten erstellen und in Relationen überführen.' },
        { title: 'Theorie der Relationen', goal: 'Normalformen prüfen und Ausdrücke der relationalen Algebra auswerten.' },
        { title: 'SQL und Anwendung', goal: 'Tabellen anlegen, Daten ändern und Abfragen schreiben – auch ohne Rechner.' },
      ],
      taskMinutes: (m: number) => ` – Aufgaben ca. ${m} Min.`,
      rehearsal: 'Generalprobe',
      rehearsalText: (exams: number) =>
        exams > 0
          ? `Schreibe ${exams === 1 ? 'die Probeklausur' : `die ${exams} Probeklausuren`} unter Echtbedingungen (90 Minuten, ohne Hilfsmittel) und bewerte dich mit dem Raster.`
          : 'Sobald die Probeklausuren veröffentlicht sind, schreibst du sie unter Echtbedingungen (90 Minuten).',
      toExams: 'Zur Klausur-Simulation',
      bonusHeading: 'Zum Weiterlesen',
      bonusText: 'Freiwilliger Ausblick über den Pflichtstoff hinaus. Er kommt in den Probeklausuren nicht vor; nimm ihn dir vor, wenn noch Zeit bleibt.',
    },
    downloads: {
      title: 'Downloads',
      description: 'Anki-Deck, Probeklausuren, Cheatsheet und Offline-Übungspaket zum Herunterladen.',
      lead: 'Material zum Offline-Lernen: Anki-Decks, Probeklausuren mit Lösung, Cheatsheet, Aufgabenblätter und ein Übungspaket mit den Beispieldatenbanken.',
      languageNote: 'Alle Downloads sind auf Deutsch.',
      emptyHtml: (releasesHref: string) =>
        `In diesem Build liegen noch keine fertigen Dateien bei. Sie entstehen beim Veröffentlichen eines Releases und stehen dann hier und unter <a href="${releasesHref}">Releases auf GitHub</a> bereit.`,
      groups: {
        anki: 'Anki',
        exam: 'Probeklausuren',
        material: 'Lernmaterial',
        'anki-topic': 'Anki-Decks pro Thema',
        sheets: 'Aufgabenblätter pro Thema',
      },
      download: (file: string) => `${file} herunterladen`,
      unavailableBadge: 'noch nicht verfügbar',
      unavailableHtml: (releasesHref: string) =>
        `Diese Datei liegt in diesem Build nicht bei. Du findest sie bei den <a href="${releasesHref}">Releases auf GitHub</a>, sobald ein Release veröffentlicht ist.`,
      allVersionsHtml: (releasesHref: string) => `Alle Versionen und Änderungen: <a href="${releasesHref}">Releases auf GitHub</a>.`,
      sourcesHeading: 'Verwendete Quellen',
      accessed: (date: string) => `abgerufen am ${date}`,
      furtherReading: 'Weiterführende Literatur',
      items: {
        ankiAllTitle: 'Anki-Kartenstapel (alle Themen)',
        ankiAllText: 'Alle Lernkarten als Anki-Deck, ein Unterdeck pro Thema. Lässt sich mit dem Fortschritt in Anki weiterlernen.',
        ankiTopicText: (cards: number) => `${cards} Karten dieses Themas.`,
        examText: (minutes: number) => `Zum Ausdrucken, ${minutes} Minuten Bearbeitungszeit.`,
        examSolutionTitle: (title: string) => `${title} – Lösung`,
        examSolutionText: 'Musterlösung mit Bewertungsraster zur Selbstkontrolle.',
        cheatsheetTitle: 'Cheatsheet',
        cheatsheetText: 'Die wichtigsten Begriffe, Notationen und SQL-Bausteine kompakt zum Ausdrucken.',
        cribTitle: 'Spickzettel-Vorlage',
        cribText: 'Raster für den handschriftlichen Zettel; die Inhaltsliste steht auf der Seite Spickzettel.',
        packageTitle: 'Offline-Übungspaket',
        packageText:
          'ZIP zum Üben ohne Browser: beide Beispieldatenbanken für Firebird 3 und PostgreSQL, eine Docker-Compose-Datei, alle Aufgaben und Probeklausuren mit Lösungen als Markdown und eine Anleitung mit und ohne Docker.',
        sheetTitle: (topic: string) => `${topic} – Aufgaben`,
        sheetText: (tasks: number) => `${tasks} Aufgaben zum Ausdrucken.`,
        solutionTitle: (topic: string) => `${topic} – Lösungen`,
        solutionText: 'Lösungen mit Bewertungsraster.',
      },
    },
    settings: {
      title: 'Einstellungen',
      description: 'Farbschema und Kartenlimit wählen, Lernfortschritt sichern.',
      lead: 'Alles bleibt lokal in deinem Browser. Es gibt kein Konto und keinen Server, der deine Daten sieht.',
    },
    playground: {
      title: 'SQL-Playground',
      description: 'SQL im Browser üben: PostgreSQL läuft lokal in deinem Browser, mit automatischer Prüfung.',
      lead: 'Übe SQL direkt im Browser. Eine PostgreSQL-Datenbank (PGlite) läuft lokal bei dir, nichts wird an einen Server gesendet. Die Aufgaben zeigen die Firebird-Lösung und, falls nötig, die PostgreSQL-Variante.',
      noDbHeading: 'Keine Beispieldatenbanken gefunden',
      noDbHtml: (tasksHref: string) =>
        `Die Beispieldatenbanken fehlen im Build. Bis dahin: Übe mit den <a href="${tasksHref}">Papier-Aufgaben</a>.`,
      noscriptHtml: (tasksHref: string) =>
        `Der Playground braucht JavaScript. Ohne JavaScript übst du mit den <a href="${tasksHref}">Papier-Aufgaben</a>.`,
    },
    notFound: {
      title: 'Seite nicht gefunden',
      heading: 'Diese Seite gibt es nicht',
      lead: 'Vielleicht hat sich die Adresse geändert.',
      toHome: 'Zum Dashboard',
    },
  },

  storage: {
    recovered: 'Ein Teil des gespeicherten Fortschritts war beschädigt und wurde zurückgesetzt.',
    unknownVersion:
      'Der gespeicherte Fortschritt stammt aus einer unbekannten Version und bleibt unverändert. Neuer Fortschritt gilt nur in diesem Tab.',
    saveFailed:
      'Speichern fehlgeschlagen (Speicher voll oder gesperrt). Dein Fortschritt gilt nur in diesem Tab. Sichere ihn in den Einstellungen als Datei.',
    unavailable: 'Speicher nicht verfügbar – Fortschritt wird nur in diesem Tab gehalten.',
    importErrors: {
      notJson: 'Die Datei enthält kein JSON.',
      newTodayBroken: 'Der Tageszähler neuer Karten ist beschädigt.',
      progressVersion: (v: string) => `Nicht unterstützte Fortschritts-Version ${v}.`,
      areaBroken: (area: string) => `Bereich „${area}“ ist beschädigt.`,
      unknownFormat: 'Unbekanntes Format.',
      notCourseFile: 'Unbekanntes Format – keine Fortschrittsdatei dieses Kurses.',
      version: (v: string) => `Nicht unterstützte Version ${v}.`,
      noData: 'Unbekanntes Format – Datenteil fehlt.',
      unexpectedKey: (key: string) => `Unerwarteter Schlüssel „${key}“.`,
      invalidValue: (key: string) => `Ungültiger Wert für „${key}“.`,
      unavailable: 'Speicher nicht verfügbar – Fortschritt wird nur in diesem Tab gehalten.',
      saveFailed: 'Speichern fehlgeschlagen (Speicher voll?). Alter Stand wiederhergestellt.',
    },
  },

  theme: {
    legend: 'Farbschema',
    options: { system: 'System', light: 'Hell', dark: 'Dunkel' },
    hint: '„System“ folgt der Einstellung deines Geräts.',
    toggle: (current: string, next: string) => `Farbschema: ${current}. Wechseln zu ${next}`,
    title: (current: string) => `Farbschema: ${current}`,
  },

  srs: {
    grades: { again: 'Nochmal', hard: 'Schwer', good: 'Gut', easy: 'Einfach' },
    minutes: (v: number) => `${v} Min.`,
    hours: (v: number) => `${v} Std.`,
    days: (v: number) => (v === 1 ? '1 Tag' : `${v} Tage`),
    months: (v: number) => `${v} Mon.`,
    years: (v: number) => `${v.toFixed(1).replace('.', ',')} J.`,
  },

  dashboard: {
    loading: 'Lade deinen Stand …',
    due: 'Heute fällig',
    cards: (c: number) => (c === 1 ? '1 Karte' : `${c} Karten`),
    dueDetail: (reviews: number, fresh: number) => `${reviews} Wiederholungen, ${fresh} neu`,
    coverage: 'Abdeckung',
    coverageDetail: (hasBonus: boolean) => `der Karten schon einmal bewertet${hasBonus ? ' (ohne Bonusthemen)' : ''}`,
    streak: 'Lernserie',
    streakDays: (d: number) => (d === 1 ? '1 Tag' : `${d} Tage`),
    streakActive: 'in Folge aktiv',
    streakStart: 'Übe heute, um eine Serie zu starten',
    practice: 'Karten üben',
    toCards: 'Zu den Karten',
    empty:
      'Noch kein Lernfortschritt gespeichert. Fortschritt pro Thema und deine Lernserie erscheinen hier, sobald du mit Karten und Quiz übst.',
    perTopic: 'Fortschritt pro Thema',
    cardsLearned: 'Karten gelernt',
    noCards: 'keine Karten',
    learnedLabel: (title: string) => `${title}: gelernte Karten`,
    learnedOf: (learned: number, total: number, percent: number) => `${learned} von ${total} (${percent} %)`,
    quizRate: 'Quiz-Quote',
    quizNone: 'noch nichts beantwortet',
    quizResult: (correct: number, seen: number, percent: number) => `${correct} von ${seen} richtig (${percent} %)`,
    taskPoints: 'Aufgabenpunkte',
    noTasks: 'keine Aufgaben',
    tasksUnrated: (total: number) => `noch nichts bewertet (${total} Punkte möglich)`,
    tasksResult: (score: number, max: number, percent: number) => `${score} von ${max} Punkten (${percent} %)`,
    limitHtml: (limit: number, started: number, open: number, settingsHref: string) =>
      `Tageslimit für neue Karten: ${limit} (heute ${started} begonnen${limit > 0 ? `, noch ${open} möglich` : ''}). Du änderst es in den <a href="${settingsHref}">Einstellungen</a>.`,
  },

  flashcards: {
    schedulerError: 'Der Kartentrainer konnte nicht geladen werden. Bitte lade die Seite neu.',
    label: 'Kartentrainer',
    topic: 'Thema',
    allTopics: (c: number) => `Alle Themen (${c})`,
    loading: 'Lade Karten …',
    due: (c: number) => `${c} fällig`,
    front: 'Frage',
    back: 'Antwort',
    reveal: 'Antwort zeigen',
    rate: 'Wie gut wusstest du es?',
    again: 'Die Karte kommt in dieser Runde noch einmal.',
    saved: (interval: string) => `Gespeichert – nächste Wiederholung in ${interval}.`,
    notSaved: (interval: string) => `Bewertet, aber nicht gespeichert – nächste Wiederholung in ${interval}, nur in diesem Tab.`,
    noneHeading: 'Keine Karten vorhanden',
    noneText: 'Zu dieser Auswahl gibt es noch keine Karteikarten.',
    doneHeading: 'Keine Karten fällig',
    doneText: 'Alle fälligen Karten dieser Auswahl sind wiederholt.',
    limitReachedHtml: (held: number, settingsHref: string) =>
      `Das Tageslimit für neue Karten ist erreicht, ${held === 1 ? 'eine neue Karte wartet' : `${held} neue Karten warten`} bis morgen. Das Limit änderst du in den <a href="${settingsHref}">Einstellungen</a>.`,
    nextDue: (date: string) => `Nächste Karte fällig: ${date}`,
    heldBack: (held: number) =>
      `Tageslimit: ${held === 1 ? 'eine weitere neue Karte folgt' : `${held} weitere neue Karten folgen`} an einem anderen Tag.`,
  },

  quiz: {
    label: 'Quiz',
    invalid: (id: string) => `Quizfrage ${id} hat keine eindeutige richtige Antwort.`,
    topic: 'Thema',
    allTopics: (c: number) => `Alle Themen (${c})`,
    progress: (i: number, total: number) => `Frage ${i} von ${total}`,
    finished: (total: number) => `${total} von ${total}`,
    loading: 'Lade Fragen …',
    multiHint: 'Mehrere Antworten können richtig sein. Wähle alle richtigen aus.',
    correctOption: 'Richtige Antwort',
    wrongOption: 'Falsche Antwort',
    yourChoice: ' – deine Wahl',
    check: 'Antwort prüfen',
    right: 'Richtig',
    wrong: 'Leider falsch',
    rightText: 'Gut gemacht.',
    wrongText: 'Die richtigen Antworten sind markiert; die Erklärungen stehen bei jeder Antwort.',
    summary: 'Auswertung',
    next: 'Nächste Frage',
    roundDone: 'Runde beendet',
    score: (right: number, answered: number, percent: number) => `${right} von ${answered} richtig (${percent} %)`,
    newRound: 'Neue Runde',
    noneHeading: 'Keine Fragen vorhanden',
    noneText: 'Zu dieser Auswahl gibt es noch keine Quizfragen.',
  },

  taskCard: {
    heading: (id: string, type: string) => `Aufgabe ${id}: ${type}`,
    last: (score: number, max: number) => `Zuletzt: ${score} von ${max} Punkten`,
    reveal: 'Lösung und Bewertungsraster aufdecken',
    solution: 'Lösung',
    rubric: 'Selbstbewertung nach Raster',
    sum: 'Summe:',
    save: 'Bewertung speichern',
    saved: (score: number, max: number) => `Gespeichert: ${score} von ${max} Punkten.`,
    notSaved: (score: number, max: number) =>
      `Nicht gespeichert: Die Bewertung ${score} von ${max} Punkten gilt nur in diesem Tab (Speicher nicht verfügbar).`,
  },

  exam: {
    label: (title: string) => `Klausur-Simulation ${title}`,
    loading: 'Lade Klausur …',
    timeUp: 'Die Zeit ist abgelaufen. Eingaben sind gesperrt.',
    minutesLeft: (m: number) => (m === 1 ? 'Noch 1 Minute.' : `Noch ${m} Minuten.`),
    discardQuestion: 'Diesen Versuch verwerfen? Notizen und Selbstbewertung gehen verloren.',
    discard: 'Ja, Versuch verwerfen',
    back: 'Zurück',
    noneHeading: 'Keine Aufgaben',
    noneText: 'Diese Probeklausur enthält noch keine Aufgaben.',
    introHeading: 'So läuft die Simulation',
    introTimeHtml: (minutes: number, tasks: number, points: number) =>
      `Du hast <strong>${minutes} Minuten</strong> für ${tasks} Aufgaben mit zusammen ${points} Punkten.`,
    introPersist: 'Die Zeit läuft weiter, auch wenn du die Seite schließt oder neu lädst.',
    introNoStorage: 'Ohne Speicher gilt der Versuch nur, solange dieser Tab offen bleibt. Neuladen beendet ihn.',
    introPaper: 'Schreibe auf Papier, ohne Hilfsmittel. Die Notizfelder sind optional.',
    introGrading: 'Nach Ablauf oder Abgabe bewertest du dich selbst nach dem Raster. Das Ergebnis siehst du in Prozent.',
    start: 'Klausur starten',
    remaining: 'Restzeit',
    submit: 'Abgeben',
    cancel: 'Versuch abbrechen',
    submitQuestion: 'Jetzt abgeben? Danach sind die Notizfelder gesperrt.',
    submitConfirm: 'Ja, jetzt abgeben',
    keepWriting: 'Weiter schreiben',
    grading: 'Selbstbewertung',
    submitted: 'Abgegeben. Eingaben sind gesperrt.',
    gradingHint: 'Vergleiche deine Lösung mit der Musterlösung und hake ab, was du erfüllt hast.',
    tasks: 'Aufgaben',
    task: (i: number) => `Aufgabe ${i}`,
    notes: (id: string) => `Notizen zu Aufgabe ${id} (optional)`,
    solution: 'Musterlösung',
    rubric: (id: string) => `Raster für ${id}`,
    sum: 'Summe:',
    total: (score: number, max: number, percent: number) => `${score} von ${max} Punkten (${percent} %)`,
    finish: 'Auswertung abschließen',
    result: (percent: number) => `Ergebnis: ${percent} %`,
    resultText: (score: number, max: number) => `${score} von ${max} Punkten nach deiner Selbstbewertung.`,
    perTask: 'Punkte je Aufgabe',
    taskColumn: 'Aufgabe',
    pointsColumn: 'Punkte',
    again: 'Neuer Versuch',
  },

  glossary: {
    emptyHeading: 'Das Glossar wird gerade aufgebaut',
    emptyText: 'Hier erscheinen bald die wichtigsten Begriffe aller Themen.',
    search: 'Glossar durchsuchen',
    query: 'Begriff suchen',
    topic: 'Thema',
    allTopics: 'Alle Themen',
    reset: 'Filter zurücksetzen',
    count: (shown: number, total: number) => `${shown} von ${total} Einträgen`,
    total: (total: number) => `${total} Einträge`,
    noHitsHeading: 'Keine Einträge gefunden',
    noHitsText: 'Prüfe die Schreibweise oder suche nach einem Teil des Begriffs. Die englische Bezeichnung wird ebenfalls durchsucht.',
    letters: 'Buchstaben',
    letterIdPrefix: 'buchstabe',
    otherLetters: 'sonstige',
    keepEnglish: 'Fachbegriff bleibt englisch',
    more: 'Mehr dazu:',
  },

  settings: {
    limitError: (max: number) => `Bitte eine ganze Zahl zwischen 0 und ${max} eingeben.`,
    limitNone: 'Limit gespeichert: Es werden keine neuen Karten angeboten.',
    limitSaved: (v: number) => `Limit gespeichert: ${v} neue Karten pro Tag.`,
    limitNotSaved: (v: number, dflt: number) =>
      `Das Limit wurde nicht gespeichert (Speicher nicht verfügbar). ${v} neue Karten pro Tag gelten nur, solange diese Seite geöffnet ist; ` +
      `andere Seiten wie der Kartentrainer verwenden weiter das zuletzt gespeicherte Limit (sonst den Standard von ${dflt}).`,
    look: 'Darstellung',
    learn: 'Lernen',
    limitLabel: 'Neue Karten pro Tag',
    limitHint:
      'So viele noch nie gesehene Karten bietet der Kartentrainer pro Tag an (Standard: 20; 0 = keine neuen Karten). Fällige Wiederholungen zählen nicht dazu.',
    limitApply: 'Limit übernehmen',
  },

  transfer: {
    heading: 'Fortschritt',
    intro: 'Dein Lernstand liegt nur in diesem Browser. Sichere ihn als Datei, um ihn auf ein anderes Gerät zu übertragen.',
    stored: 'Gespeicherte Bereiche:',
    export: 'Fortschritt exportieren',
    fileName: (date: string) => `db1-fortschritt-${date}.json`,
    exported: (c: number) => `${c} Bereiche exportiert.`,
    exportFailed: 'Export fehlgeschlagen: Der Browser erlaubt keinen Download.',
    importLabel: 'Fortschritt importieren (JSON-Datei)',
    importHint: 'Der Import ersetzt den aktuellen Stand.',
    readFailed: 'Die Datei konnte nicht gelesen werden.',
    imported: (c: number) => `${c} Bereiche importiert.`,
    importFailed: (error: string) => `Import fehlgeschlagen: ${error}`,
    reset: 'Fortschritt zurücksetzen',
    resetDone: (c: number) => `Fortschritt zurückgesetzt (${c} Bereiche gelöscht).`,
    resetQuestion: 'Gesamten Fortschritt unwiderruflich löschen?',
    resetConfirm: 'Ja, alles löschen',
    cancel: 'Abbrechen',
  },

  sqlcheck: {
    columns: (expected: number, actual: number) => `Spaltenanzahl: erwartet ${expected}, erhalten ${actual}.`,
    incomparable: 'Das Ergebnis ist nicht vergleichbar (uneinheitliche Zeilen).',
    rows: (expected: number, actual: number) => `Zeilenanzahl: erwartet ${expected}, erhalten ${actual}.`,
    rowDiffers: (row: number) => `Zeile ${row} weicht ab (Reihenfolge oder Werte).`,
    mismatch: (missing: number) =>
      `Die Zeilen stimmen nicht überein: ${n(missing, 'erwartete Zeile fehlt', 'erwartete Zeilen fehlen')}, ` +
      `${n(missing, 'Zeile ist zu viel', 'Zeilen sind zu viel')}.`,
  },

  engine: {
    transactionBlocked:
      'Transaktionsbefehle (BEGIN, COMMIT, ROLLBACK, START TRANSACTION ...) sind im Playground gesperrt: Jede Ausführung läuft für sich. ' +
      'ROLLBACK TO SAVEPOINT ist erlaubt.',
    rebuiltAfterTransactionEnd:
      'Die Anweisung hat die Prüf-Transaktion beendet, deshalb ist das Ergebnis nicht verwertbar. ' +
      'Die Prüf-Datenbank wurde aus Schema und Beispieldaten neu aufgebaut.',
    checkDbBroken: (detail: string) => `Die Prüf-Datenbank ist nicht mehr nutzbar (${detail}). Bitte lade die Seite neu.`,
    checkDb: (detail: string) => `Prüf-Datenbank: ${detail}`,
    buildFailed: (detail: string) => `Beispieldatenbank konnte nicht aufgebaut werden: ${detail}`,
    timeout: (seconds: number) =>
      `Abgebrochen: Die Anweisung lief länger als ${seconds} Sekunden (zum Beispiel eine rekursive Abfrage ohne Abbruchbedingung). ` +
      'Die Datenbank wurde aus Schema und Beispieldaten neu aufgebaut; eigene Änderungen aus dem freien Üben sind dabei verloren gegangen.',
    workerCrash:
      'Die Datenbank im Hintergrund ist abgestürzt (zum Beispiel, weil der Speicher nicht reichte). ' +
      'Sie wurde aus Schema und Beispieldaten neu aufgebaut; eigene Änderungen aus dem freien Üben sind dabei verloren gegangen.',
    noWorker:
      'Dein Browser kann die Übungsdatenbank nicht starten: Sie läuft im Hintergrund als Modul-Web-Worker, und das unterstützt dieser Browser nicht. ' +
      'Öffne den Playground bitte in einer aktuellen Version von Firefox, Chrome, Edge oder Safari. ' +
      'Aufgaben, Hinweise und Musterlösungen kannst du hier trotzdem lesen und auf Papier bearbeiten.',
    notOpen: 'Die Datenbank ist noch nicht geöffnet.',
  },

  dialect: {
    firstSkip: (first: string, skip: string | undefined) =>
      `FIRST ${first}${skip ? ` SKIP ${skip}` : ''} ist Firebird-Syntax. In PostgreSQL steht die Begrenzung am Ende der Abfrage: ` +
      `\`LIMIT ${first}${skip ? ` OFFSET ${skip}` : ''}\` oder standardnah ` +
      `\`${skip ? `OFFSET ${skip} ROWS ` : ''}FETCH FIRST ${first} ROWS ONLY\`.`,
    skip: (m: string) => `SKIP ${m} gibt es nur in Firebird. In PostgreSQL überspringst du Zeilen mit \`OFFSET ${m} ROWS\` am Ende der Abfrage.`,
    rows: (from: number) => `ROWS ${from} ist Firebird-Syntax. In PostgreSQL schreibst du \`LIMIT ${from}\`.`,
    rowsTo: (from: number, to: number) =>
      `ROWS ${from} TO ${to} ist Firebird-Syntax. In PostgreSQL schreibst du \`LIMIT ${to - from + 1} OFFSET ${from - 1}\` ` +
      `(Zeilen ${from} bis ${to}).`,
    genId:
      'GEN_ID(...) ist ein Firebird-Generator. In PostgreSQL nimmst du eine Identity-Spalte ' +
      '(`GENERATED BY DEFAULT AS IDENTITY`, der Wert wird beim INSERT vergeben) oder eine Sequenz: ' +
      "`CREATE SEQUENCE name;` und `nextval('name')`.",
    nextValue: (seq: string) => `NEXT VALUE FOR ${seq} ist Firebird-Syntax. In PostgreSQL liefert \`nextval('${seq}')\` den nächsten Sequenzwert.`,
    generator:
      'Generatoren heißen in PostgreSQL Sequenzen: `CREATE SEQUENCE name;`, `setval(\'name\', wert)`. ' +
      'Für Schlüsselspalten ist eine Identity-Spalte meist einfacher.',
    rdbDatabase:
      'RDB$DATABASE ist eine Firebird-Systemtabelle, die man für SELECT ohne Tabelle braucht. PostgreSQL kommt ohne FROM aus: `SELECT 1;`.',
    rdbTables:
      'RDB$-Tabellen sind Firebird-Systemtabellen. Die Metadaten von PostgreSQL findest du im `information_schema` ' +
      '(z. B. `information_schema.tables`, `information_schema.columns`).',
    list: "LIST(spalte, ', ') ist Firebird. In PostgreSQL heißt die Funktion `STRING_AGG(spalte, ', ')`.",
    containing: "CONTAINING ist Firebird-Syntax. In PostgreSQL schreibst du `spalte ILIKE '%text%'` (ohne Groß-/Kleinschreibung) oder `LIKE '%text%'`.",
    dateAdd:
      "DATEADD/DATEDIFF gibt es in PostgreSQL nicht. Tage addierst du mit `datum + 1` oder `datum + INTERVAL '1 month'`, " +
      'Tage zwischen zwei Daten ergibt `datum2 - datum1`.',
    extract: 'In PostgreSQL heißen die Felder `DOW` (Wochentag, 0 = Sonntag) und `DOY` (Tag im Jahr, der 1. Januar ist 1): `EXTRACT(DOW FROM datum)`.',
    iif: 'IIF(bedingung, a, b) gibt es in PostgreSQL nicht. Nimm `CASE WHEN bedingung THEN a ELSE b END`.',
    decode: 'DECODE ist Firebird-Syntax. In PostgreSQL schreibst du `CASE ausdruck WHEN wert THEN ergebnis ... END`.',
    psql:
      'SET TERM und EXECUTE BLOCK gehören zu PSQL, der Prozedursprache von Firebird. Im Playground genügen einzelne SQL-Anweisungen ' +
      'mit `;`. Trigger und Prozeduren laufen nur in Firebird (bei PostgreSQL wäre es PL/pgSQL).',
    blob: 'BLOB SUB_TYPE TEXT ist Firebird. In PostgreSQL nimmst du `TEXT` für langen Text.',
    recreate: 'RECREATE gibt es nur in Firebird. In PostgreSQL: `DROP TABLE IF EXISTS name;` und danach `CREATE TABLE name (...)`.',
    renameColumn: 'Spalten benennst du in PostgreSQL so um: `ALTER TABLE tabelle RENAME COLUMN alt TO neu;` (Firebird: `ALTER COLUMN alt TO neu`).',
    updateOrInsert: 'UPDATE OR INSERT ist Firebird. In PostgreSQL schreibst du `INSERT ... ON CONFLICT (schluessel) DO UPDATE SET ...`.',
  },

  playground: {
    kind: { query: 'Abfrage', ddl: 'Tabellen anlegen/ändern (DDL)', dml: 'Daten ändern (DML)' },
    nullHidden: ' (kein Wert)',
    resultTable: 'Ergebnistabelle',
    nullLegend: 'im Rahmen: SQL-NULL, also kein Wert (nicht der Text „NULL“).',
    firstRows: (max: number, total: number) => `Angezeigt werden die ersten ${max} von ${total} Zeilen.`,
    dbMissing: (name: string) => `Die Beispieldatenbank ${name} fehlt.`,
    noCheckQuery: 'Diese Aufgabe hat keine Prüfabfrage. Vergleiche dein Ergebnis mit der Musterlösung.',
    noExpected: 'Für diese Aufgabe gibt es keinen Vergleichswert. Vergleiche dein Ergebnis mit der Musterlösung.',
    correct: 'Richtig: Dein Ergebnis stimmt mit dem erwarteten überein.',
    wrong: (reason: string) => `Noch nicht richtig: ${reason}`,
    differs: 'Das Ergebnis weicht ab.',
    result: 'Ergebnis',
    afterCheck: 'Ergebnis der Prüfabfrage nach deiner Anweisung',
    fbOnlyBlocked:
      'Diese Aufgabe gibt es nur für Firebird. Bearbeite sie auf Papier oder in einer lokalen Firebird-Installation; hier lässt sie sich nicht ausführen.',
    loadingDb: 'Die Datenbank wird geladen …',
    noWorkerShort: 'Dieser Browser kann die Übungsdatenbank nicht starten.',
    loadFailed: 'Die Datenbank konnte nicht geladen werden.',
    enterSql: 'Gib zuerst eine SQL-Anweisung ein.',
    predictFirst: 'Ohne Rechner: Schreibe zuerst deine Vorhersage und halte sie fest.',
    commitFirst: 'Ohne Rechner: Halte deine Vorhersage fest, dann kannst du ausführen.',
    exercise: 'Übung',
    topic: 'Thema',
    allTopics: 'Alle Themen',
    task: 'Aufgabe',
    free: 'Freies Üben (ohne Aufgabe)',
    fbOnlyOption: ' – nur Firebird (Papier/lokal)',
    database: 'Beispieldatenbank',
    ordered: 'Reihenfolge der Zeilen zählt',
    unordered: 'Reihenfolge der Zeilen egal',
    viaQuery: 'Prüfung über eine Abfrage',
    fbOnlyLabel: 'Nur Firebird',
    fbOnlyHtml:
      '<strong>Nur Firebird.</strong> Diese Aufgabe nutzt Firebird-Eigenheiten und läuft nicht in PostgreSQL. Schreibe die Lösung auf Papier (oder lokal in Firebird) und vergleiche sie dann mit der Musterlösung. Eine automatische Prüfung gibt es hier nicht.',
    paperHint: (predict: boolean) =>
      `Diese Aufgabe ist auch für Papier gedacht (${predict ? 'Ergebnis vorhersagen' : 'Anweisung zuerst aufschreiben'}). Schalte „Ohne Rechner“ ein, um erst zu denken und dann zu prüfen.`,
    freshState: 'Aufgaben laufen immer auf dem frischen Ausgangszustand der Datenbank; deine Änderungen bleiben nicht erhalten.',
    showHint: (i: number, total: number) => `Hinweis anzeigen (${i} von ${total})`,
    hideSolution: 'Musterlösung verbergen',
    showSolution: 'Musterlösung anzeigen',
    hints: 'Hinweise',
    solution: 'Musterlösung',
    fbSolution: 'Firebird-Lösung',
    pgSolution: 'PostgreSQL-Variante (läuft im Playground)',
    samePg: 'Die Lösung läuft unverändert auch in PostgreSQL.',
    freeText:
      'Freies Üben: Probiere SQL auf der Beispieldatenbank aus. Deine Änderungen gelten nur in diesem Tab: Sie bleiben, bis du die Seite verlässt oder neu lädst oder die Datenbank zurücksetzt; gespeichert werden sie nicht. Oder wähle oben eine Aufgabe mit automatischer Prüfung.',
    yourSolution: 'Deine Lösung',
    sqlLabel: 'SQL-Anweisung',
    keys: 'Tastatur: Strg + Enter (Mac: Cmd + Enter) führt aus. Mit Tab verlässt du das Feld.',
    paperMode: 'Ohne Rechner (erst vorhersagen, dann ausführen)',
    predictionLabel: 'Deine Vorhersage: Was liefert deine Anweisung?',
    changePrediction: 'Vorhersage ändern',
    commitPrediction: 'Vorhersage festhalten',
    run: 'Ausführen',
    reset: 'Datenbank zurücksetzen',
    runningHtml: (seconds: number) =>
      `<strong>Abfrage läuft …</strong> Die Datenbank arbeitet im Hintergrund, die Seite bleibt bedienbar. Liegt nach ${seconds} Sekunden kein Ergebnis vor, wird die Anweisung abgebrochen und die Datenbank neu aufgebaut.`,
    ready: 'Bereit.',
    resetNote: 'Das Zurücksetzen betrifft das freie Üben; Aufgaben starten ohnehin immer vom Ausgangszustand.',
    unavailable: 'Playground in diesem Browser nicht verfügbar.',
    reload: 'Erneut laden',
    nothingYet: 'Noch nichts ausgeführt. Das Ergebnis erscheint hier.',
    running: 'Läuft …',
    error: 'Fehler:',
    hintLabel: 'Hinweis zu Firebird-Syntax',
    hintHeading: 'Firebird-Syntax?',
    prediction: 'Deine Vorhersage',
    shape: (rows: number, cols: number) => `${n(rows, 'Zeile', 'Zeilen')}, ${n(cols, 'Spalte', 'Spalten')}`,
    executed: 'Ausgeführt.',
    affected: (rows: number) => ` ${n(rows, 'Zeile', 'Zeilen')} betroffen.`,
    noTable: ' Die Anweisung liefert keine Ergebnistabelle.',
    schema: (db: string) => `Schema: ${db}`,
    schemaSql: 'Tabellen als SQL anzeigen',
  },
};

export type Dict = typeof de;
