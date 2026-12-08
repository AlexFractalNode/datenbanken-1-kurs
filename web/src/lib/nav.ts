/** Site navigation and base-path aware URLs. */
import { ROUTES, routeOfPath, ui, type Lang, type RouteKey } from './i18n';

export interface NavItem {
  /** Section key, the same in every language. */
  key: RouteKey;
  /** Path below the base, without leading slash; '' is the German dashboard, 'en/' the English one. */
  path: string;
  label: string;
}

export interface NavGroup {
  /** Lowercase ASCII id, used in element ids and `data-verify-group` (the same in every language). */
  id: 'lernen' | 'ueben' | 'nachschlagen' | 'mehr';
  label: string;
  items: readonly NavItem[];
}

/** The sections grouped by what learners do there (#10); the order is the order in the rail and menu. */
const GROUPS: readonly { id: NavGroup['id']; keys: readonly RouteKey[] }[] = [
  { id: 'lernen', keys: ['home', 'studyPlan', 'topics'] },
  { id: 'ueben', keys: ['cards', 'quiz', 'tasks', 'exams', 'playground'] },
  { id: 'nachschlagen', keys: ['glossary', 'cheatsheet', 'cribSheet'] },
  { id: 'mehr', keys: ['downloads', 'settings'] },
];

/** Navigation groups with labels and paths of one language. */
export function navGroups(lang: Lang): readonly NavGroup[] {
  const t = ui(lang).nav;
  return GROUPS.map((g) => ({
    id: g.id,
    label: t.groups[g.id],
    items: g.keys.map((key) => ({ key, path: ROUTES[lang][key], label: t.items[key] })),
  }));
}

/** All sections of one language in navigation order. */
export function navItems(lang: Lang): readonly NavItem[] {
  return navGroups(lang).flatMap((g) => g.items);
}

/** German navigation (the original site). */
export const NAV_GROUPS: readonly NavGroup[] = navGroups('de');

/** All German sections in navigation order. */
export const NAV: readonly NavItem[] = NAV_GROUPS.flatMap((g) => g.items);

export const REPO_URL = 'https://github.com/AlexFractalNode/datenbanken-1-kurs';

/** Joins the configured base (`import.meta.env.BASE_URL`) with a site path. */
export function withBase(path: string, base: string = import.meta.env.BASE_URL ?? '/'): string {
  const b = base.endsWith('/') ? base : `${base}/`;
  return b + path.replace(/^\/+/, '');
}

/**
 * Nav path of the section the pathname belongs to (longest prefix), for aria-current. The home page
 * of a language only matches itself; pages outside the navigation (404) match nothing ('' on German
 * pages, which only the German home page link carries when the page *is* the home page).
 */
export function activeNavPath(pathname: string, base: string = import.meta.env.BASE_URL ?? '/'): string {
  const route = routeOfPath(pathname, base);
  return route ? ROUTES[route.lang][route.key] : '';
}
