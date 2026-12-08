/** Site navigation and base-path aware URLs. */

export interface NavItem {
  /** Path below the base, without leading slash; '' is the dashboard. */
  path: string;
  label: string;
}

export interface NavGroup {
  /** Lowercase ASCII id, used in element ids and `data-verify-group`. */
  id: string;
  label: string;
  items: readonly NavItem[];
}

/** The sections grouped by what learners do there (#10); the order is the order in the rail and menu. */
export const NAV_GROUPS: readonly NavGroup[] = [
  {
    id: 'lernen',
    label: 'Lernen',
    items: [
      { path: '', label: 'Dashboard' },
      { path: 'lernplan/', label: 'Lernplan' },
      { path: 'themen/', label: 'Themen' },
    ],
  },
  {
    id: 'ueben',
    label: 'Üben',
    items: [
      { path: 'karten/', label: 'Karten' },
      { path: 'quiz/', label: 'Quiz' },
      { path: 'aufgaben/', label: 'Aufgaben' },
      { path: 'klausur/', label: 'Klausur' },
      { path: 'playground/', label: 'Playground' },
    ],
  },
  {
    id: 'nachschlagen',
    label: 'Nachschlagen',
    items: [
      { path: 'glossar/', label: 'Glossar' },
      { path: 'cheatsheet/', label: 'Cheatsheet' },
      { path: 'spickzettel/', label: 'Spickzettel' },
    ],
  },
  {
    id: 'mehr',
    label: 'Mehr',
    items: [
      { path: 'downloads/', label: 'Downloads' },
      { path: 'einstellungen/', label: 'Einstellungen' },
    ],
  },
];

/** All sections in navigation order. */
export const NAV: readonly NavItem[] = NAV_GROUPS.flatMap((g) => g.items);

export const REPO_URL = 'https://github.com/AlexFractalNode/datenbanken-1-kurs';

/** Joins the configured base (`import.meta.env.BASE_URL`) with a site path. */
export function withBase(path: string, base: string = import.meta.env.BASE_URL ?? '/'): string {
  const b = base.endsWith('/') ? base : `${base}/`;
  return b + path.replace(/^\/+/, '');
}

/** Nav path that matches the current pathname best (longest prefix), for aria-current. */
export function activeNavPath(pathname: string, base: string = import.meta.env.BASE_URL ?? '/'): string {
  const b = base.endsWith('/') ? base : `${base}/`;
  const rest = (pathname.startsWith(b) ? pathname.slice(b.length) : pathname.replace(/^\/+/, '')).replace(/index\.html$/, '');
  const normalized = rest === '' || rest.endsWith('/') ? rest : `${rest}/`;
  let best = '';
  for (const item of NAV) if (item.path !== '' && normalized.startsWith(item.path) && item.path.length > best.length) best = item.path;
  return best;
}
