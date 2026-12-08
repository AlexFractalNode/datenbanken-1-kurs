import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { de } from '../src/lib/i18n/de';
import { en } from '../src/lib/i18n/en';
import { LANGS, ROUTES, alternatePaths, counterpartPath, langOfPath, otherLang, routePath, ui, type RouteKey } from '../src/lib/i18n';
import { activeNavPath, navGroups, navItems } from '../src/lib/nav';

const BASE = '/datenbanken-1-kurs/';

/** Leaf paths of a dictionary with the kind of each leaf (string, or function with its arity). */
function shape(value: unknown, prefix = ''): Record<string, string> {
  if (typeof value === 'string') return { [prefix]: 'string' };
  if (typeof value === 'function') return { [prefix]: `function/${value.length}` };
  if (Array.isArray(value)) return { [prefix]: `array/${value.length}` };
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) Object.assign(out, shape(v, prefix ? `${prefix}.${k}` : k));
  return out;
}

describe('dictionaries', () => {
  it('have exactly the same keys, and each entry has the same kind in both languages', () => {
    expect(shape(en)).toEqual(shape(de));
  });

  it('contain no empty strings', () => {
    for (const dict of [de, en]) {
      for (const [key, kind] of Object.entries(shape(dict))) {
        if (kind !== 'string') continue;
        const value = key.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown>)[k], dict);
        expect((value as string).trim(), key).not.toBe('');
      }
    }
  });

  it('name their own language for the language switch', () => {
    expect(ui('de').lang.name).toBe('Deutsch');
    expect(ui('en').lang.name).toBe('English');
    expect(ui('de').lang.switchLabel).toMatch(/Deutsch/);
    expect(ui('en').lang.switchLabel).toMatch(/English/);
  });
});

describe('routes', () => {
  it('keep every German path and put the English site below en/ with English names', () => {
    expect(ROUTES.de).toEqual({
      home: '',
      studyPlan: 'lernplan/',
      topics: 'themen/',
      cards: 'karten/',
      quiz: 'quiz/',
      tasks: 'aufgaben/',
      exams: 'klausur/',
      playground: 'playground/',
      glossary: 'glossar/',
      cheatsheet: 'cheatsheet/',
      cribSheet: 'spickzettel/',
      downloads: 'downloads/',
      settings: 'einstellungen/',
    });
    for (const [key, path] of Object.entries(ROUTES.en)) {
      expect(path, key).toMatch(/^en\/([a-z-]+\/)?$/);
    }
    expect(ROUTES.en.home).toBe('en/');
    expect(new Set(Object.values(ROUTES.en)).size).toBe(Object.keys(ROUTES.en).length);
  });

  it('point at an existing page in both languages', () => {
    for (const lang of LANGS) {
      for (const path of Object.values(ROUTES[lang])) {
        const name = path.replace(/\/$/, '');
        const candidates = name === '' || name === 'en' ? [`src/pages/${name ? `${name}/` : ''}index.astro`] : [`src/pages/${name}.astro`, `src/pages/${name}/index.astro`];
        expect(
          candidates.some((c) => existsSync(resolve(c))),
          `no page for "${path}"`,
        ).toBe(true);
      }
    }
  });

  it('builds paths below the base with an optional rest', () => {
    expect(routePath('de', 'topics', 't04/')).toBe('themen/t04/');
    expect(routePath('en', 'topics', 't04/')).toBe('en/topics/t04/');
    expect(routePath('en', 'home')).toBe('en/');
    expect(routePath('de', 'home')).toBe('');
  });

  it('detects the language of a path', () => {
    expect(langOfPath('/datenbanken-1-kurs/', BASE)).toBe('de');
    expect(langOfPath('/datenbanken-1-kurs/themen/t04/', BASE)).toBe('de');
    expect(langOfPath('/datenbanken-1-kurs/en/', BASE)).toBe('en');
    expect(langOfPath('/datenbanken-1-kurs/en', BASE)).toBe('en');
    expect(langOfPath('/datenbanken-1-kurs/en/topics/t04/', BASE)).toBe('en');
    expect(otherLang('de')).toBe('en');
    expect(otherLang('en')).toBe('de');
  });

  it.each([
    ['/datenbanken-1-kurs/', '/datenbanken-1-kurs/en/'],
    ['/datenbanken-1-kurs/index.html', '/datenbanken-1-kurs/en/'],
    ['/datenbanken-1-kurs/en/', '/datenbanken-1-kurs/'],
    ['/datenbanken-1-kurs/themen/', '/datenbanken-1-kurs/en/topics/'],
    ['/datenbanken-1-kurs/themen/t04/', '/datenbanken-1-kurs/en/topics/t04/'],
    ['/datenbanken-1-kurs/en/topics/t04/', '/datenbanken-1-kurs/themen/t04/'],
    ['/datenbanken-1-kurs/aufgaben/t04/', '/datenbanken-1-kurs/en/tasks/t04/'],
    ['/datenbanken-1-kurs/klausur/e01/', '/datenbanken-1-kurs/en/exams/e01/'],
    ['/datenbanken-1-kurs/en/exams/e01/', '/datenbanken-1-kurs/klausur/e01/'],
    ['/datenbanken-1-kurs/spickzettel/', '/datenbanken-1-kurs/en/crib-sheet/'],
    ['/datenbanken-1-kurs/lernplan/', '/datenbanken-1-kurs/en/study-plan/'],
    ['/datenbanken-1-kurs/einstellungen/', '/datenbanken-1-kurs/en/settings/'],
    ['/datenbanken-1-kurs/en/settings', '/datenbanken-1-kurs/einstellungen/'],
    ['/datenbanken-1-kurs/quiz/', '/datenbanken-1-kurs/en/quiz/'],
    // pages without a counterpart (404) lead to the home page of the other language
    ['/datenbanken-1-kurs/gibt-es-nicht/', '/datenbanken-1-kurs/en/'],
    ['/datenbanken-1-kurs/en/missing/', '/datenbanken-1-kurs/'],
  ])('maps %s to its counterpart %s', (from, to) => {
    expect(counterpartPath(from, BASE)).toBe(to);
  });
});

describe('alternatePaths', () => {
  it('lists the page in every language (for hreflang links), the current one included', () => {
    expect(alternatePaths('/datenbanken-1-kurs/themen/t04/', BASE)).toEqual({
      de: '/datenbanken-1-kurs/themen/t04/',
      en: '/datenbanken-1-kurs/en/topics/t04/',
    });
    expect(alternatePaths('/datenbanken-1-kurs/en/', BASE)).toEqual({ de: '/datenbanken-1-kurs/', en: '/datenbanken-1-kurs/en/' });
  });

  it('has no alternates for pages outside the sections (404)', () => {
    expect(alternatePaths('/datenbanken-1-kurs/404.html', BASE)).toBeNull();
  });
});

describe('localised navigation', () => {
  it('has the same groups and sections in both languages, with English labels and paths', () => {
    const deGroups = navGroups('de');
    const enGroups = navGroups('en');
    expect(enGroups.map((g) => g.id)).toEqual(deGroups.map((g) => g.id));
    expect(enGroups.map((g) => [g.label, g.items.map((i) => i.label)])).toEqual([
      ['Learn', ['Dashboard', 'Study plan', 'Topics']],
      ['Practice', ['Cards', 'Quiz', 'Tasks', 'Exam', 'Playground']],
      ['Look up', ['Glossary', 'Cheat sheet', 'Crib sheet']],
      ['More', ['Downloads', 'Settings']],
    ]);
    expect(navItems('en').map((i) => i.path)).toEqual(navItems('de').map((i) => ROUTES.en[i.key as RouteKey]));
  });

  it('marks the active English section, but not the home page for nested pages', () => {
    expect(activeNavPath('/datenbanken-1-kurs/en/', BASE)).toBe('en/');
    expect(activeNavPath('/datenbanken-1-kurs/en/topics/t04/', BASE)).toBe('en/topics/');
    expect(activeNavPath('/datenbanken-1-kurs/en/exams/e01/', BASE)).toBe('en/exams/');
    expect(activeNavPath('/datenbanken-1-kurs/themen/t04/', BASE)).toBe('themen/');
  });
});
