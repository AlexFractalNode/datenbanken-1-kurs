/**
 * Languages, UI dictionaries and localised routes (#6).
 *
 * German pages keep their original URLs; the English site lives below `en/` with English route names.
 * Ids in the URL (`t04`, `e01`) are the same in both languages, so every page has a counterpart.
 */
import { de, type Dict } from './de';
import { en } from './en';

export type Lang = 'de' | 'en';
export type { Dict };

export const LANGS: readonly Lang[] = ['de', 'en'];
export const DEFAULT_LANG: Lang = 'de';

const DICTS: Record<Lang, Dict> = { de, en };

/** The UI dictionary of a language. */
export function ui(lang: Lang): Dict {
  return DICTS[lang];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'de' ? 'en' : 'de';
}

export function isLang(value: unknown): value is Lang {
  return value === 'de' || value === 'en';
}

export type RouteKey =
  | 'home'
  | 'studyPlan'
  | 'topics'
  | 'cards'
  | 'quiz'
  | 'tasks'
  | 'exams'
  | 'playground'
  | 'glossary'
  | 'cheatsheet'
  | 'cribSheet'
  | 'downloads'
  | 'settings';

/** Section paths below the base (no leading slash, trailing slash; '' is the German home page). */
export const ROUTES: Record<Lang, Record<RouteKey, string>> = {
  de: {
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
  },
  en: {
    home: 'en/',
    studyPlan: 'en/study-plan/',
    topics: 'en/topics/',
    cards: 'en/cards/',
    quiz: 'en/quiz/',
    tasks: 'en/tasks/',
    exams: 'en/exams/',
    playground: 'en/playground/',
    glossary: 'en/glossary/',
    cheatsheet: 'en/cheatsheet/',
    cribSheet: 'en/crib-sheet/',
    downloads: 'en/downloads/',
    settings: 'en/settings/',
  },
};

/** Path of a section below the base, e.g. `routePath('en', 'topics', 't04/')` → `en/topics/t04/`. */
export function routePath(lang: Lang, key: RouteKey, rest = ''): string {
  return ROUTES[lang][key] + rest.replace(/^\/+/, '');
}

function normalizeBase(base: string): string {
  return base.endsWith('/') ? base : `${base}/`;
}

/** Path below the base without `index.html`, with a trailing slash (unless it is the root ''). */
function relativePath(pathname: string, base: string): string {
  const b = normalizeBase(base);
  const rest = (pathname.startsWith(b) ? pathname.slice(b.length) : pathname.replace(/^\/+/, '')).replace(/index\.html$/, '');
  return rest === '' || rest.endsWith('/') ? rest : `${rest}/`;
}

export function langOfPath(pathname: string, base: string = import.meta.env.BASE_URL ?? '/'): Lang {
  return relativePath(pathname, base).startsWith('en/') ? 'en' : 'de';
}

/** The section (route key and the rest after its path) that a path belongs to, or null. */
export function routeOfPath(pathname: string, base: string = import.meta.env.BASE_URL ?? '/'): { lang: Lang; key: RouteKey; rest: string } | null {
  const rel = relativePath(pathname, base);
  const lang = langOfPath(pathname, base);
  let best: { key: RouteKey; path: string } | null = null;
  for (const [key, path] of Object.entries(ROUTES[lang]) as [RouteKey, string][]) {
    if (key === 'home') continue;
    if (rel.startsWith(path) && (!best || path.length > best.path.length)) best = { key, path };
  }
  if (best) return { lang, key: best.key, rest: rel.slice(best.path.length) };
  return rel === ROUTES[lang].home ? { lang, key: 'home', rest: '' } : null;
}

/** Full path (with base) of the same page in the other language; unknown pages lead to its home page. */
export function counterpartPath(pathname: string, base: string = import.meta.env.BASE_URL ?? '/'): string {
  const b = normalizeBase(base);
  const route = routeOfPath(pathname, base);
  const target = otherLang(langOfPath(pathname, base));
  return b + (route ? routePath(target, route.key, route.rest) : ROUTES[target].home);
}

/** The page in every language (paths with base, for `hreflang` links), or null for pages outside the sections. */
export function alternatePaths(pathname: string, base: string = import.meta.env.BASE_URL ?? '/'): Record<Lang, string> | null {
  const route = routeOfPath(pathname, base);
  if (!route) return null;
  const b = normalizeBase(base);
  return { de: b + routePath('de', route.key, route.rest), en: b + routePath('en', route.key, route.rest) };
}
