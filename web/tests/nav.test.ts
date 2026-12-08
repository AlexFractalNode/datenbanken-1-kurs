import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { NAV, NAV_GROUPS, activeNavPath, withBase } from '../src/lib/nav';

const BASE = '/datenbanken-1-kurs/';

describe('navigation', () => {
  it('groups the thirteen sections into Lernen, Üben, Nachschlagen and Mehr', () => {
    expect(NAV_GROUPS.map((g) => [g.label, g.items.map((i) => i.label)])).toEqual([
      ['Lernen', ['Dashboard', 'Lernplan', 'Themen']],
      ['Üben', ['Karten', 'Quiz', 'Aufgaben', 'Klausur', 'Playground']],
      ['Nachschlagen', ['Glossar', 'Cheatsheet', 'Spickzettel']],
      ['Mehr', ['Downloads', 'Einstellungen']],
    ]);
  });

  it('gives every group a unique id usable in element ids', () => {
    const ids = NAV_GROUPS.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z]+$/);
  });

  it('flattens the groups in order into NAV, each section exactly once', () => {
    expect(NAV).toEqual(NAV_GROUPS.flatMap((g) => g.items));
    expect(NAV).toHaveLength(13);
    expect(new Set(NAV.map((n) => n.path)).size).toBe(13);
  });

  it('points every entry at an existing page', () => {
    for (const { path } of NAV) {
      const name = path.replace(/\/$/, '');
      const candidates = name === '' ? ['src/pages/index.astro'] : [`src/pages/${name}.astro`, `src/pages/${name}/index.astro`];
      expect(
        candidates.some((c) => existsSync(resolve(c))),
        `no page for "${path}"`,
      ).toBe(true);
    }
  });

  it('prefixes paths with the base', () => {
    expect(withBase('', BASE)).toBe('/datenbanken-1-kurs/');
    expect(withBase('/themen/t04/', BASE)).toBe('/datenbanken-1-kurs/themen/t04/');
    expect(withBase('glossar/', '/datenbanken-1-kurs')).toBe('/datenbanken-1-kurs/glossar/');
  });

  it('finds the active section, including nested pages', () => {
    expect(activeNavPath('/datenbanken-1-kurs/', BASE)).toBe('');
    expect(activeNavPath('/datenbanken-1-kurs/themen/t04/', BASE)).toBe('themen/');
    expect(activeNavPath('/datenbanken-1-kurs/glossar', BASE)).toBe('glossar/');
    expect(activeNavPath('/datenbanken-1-kurs/quiz/index.html', BASE)).toBe('quiz/');
    expect(activeNavPath('/datenbanken-1-kurs/cheatsheet/', BASE)).toBe('cheatsheet/');
    expect(activeNavPath('/datenbanken-1-kurs/spickzettel/', BASE)).toBe('spickzettel/');
    expect(activeNavPath('/datenbanken-1-kurs/klausur/e01/', BASE)).toBe('klausur/');
  });
});
