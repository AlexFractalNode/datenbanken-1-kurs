/**
 * Glossary page logic: definitions with cross-references (`siehe g-…`), the trailing topic marker
 * (`(t04)` / `(t08, t10)`), letter groups and the search/filter. Pure functions, used at build time
 * to prepare the island props and in the browser to filter.
 */
import type { GlossaryEntry } from './content';
import type { Lang } from './i18n';

export interface GlossaryTopicLink {
  id: string;
  href: string;
}

/** One entry as the island renders it. `defHtml` is escaped and contains only anchor links. */
export interface GlossaryItem {
  id: string;
  /** Language of the page: the term, definition, letter and order follow it (#6). */
  lang: Lang;
  de: string;
  en: string;
  /** The term shown on the page and its language (English pages keep the German term if there is no English one). */
  term: string;
  termLang: Lang;
  keepEnglish: boolean;
  letter: string;
  defHtml: string;
  topics: GlossaryTopicLink[];
  /** Normalised text to search in (term, English term, both definitions, id). */
  search: string;
}

/** Group letter: umlauts sort with their base letter (Ä → A); everything else lands under `#`. */
export function letterOf(term: string): string {
  const first = term.trim().charAt(0).toLocaleUpperCase('de');
  const base = first.normalize('NFD').replace(/[̀-ͯ]/g, '');
  return /^[A-Z]$/.test(base) ? base : '#';
}

/** Lower case, without diacritics, ß as ss: the form used to compare search terms. */
export function searchKey(text: string): string {
  return text
    .toLocaleLowerCase('de')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

const TOPIC_SUFFIX = /\s*\((t(?:0[1-9]|1[0-4])(?:\s*,\s*t(?:0[1-9]|1[0-4]))*)\)\s*$/;

/** Splits the trailing topic marker `(t04)` / `(t08, t10)` off; unknown topics stay in the text. */
export function parseDefinition(def: string, topicIds: ReadonlySet<string>): { text: string; topics: string[] } {
  const match = TOPIC_SUFFIX.exec(def);
  if (!match) return { text: def.trim(), topics: [] };
  const ids = match[1].split(/\s*,\s*/);
  if (!ids.every((id) => topicIds.has(id))) return { text: def.trim(), topics: [] };
  return { text: def.slice(0, match.index).trim(), topics: ids };
}

/** HTML escaping (kept local so the browser bundle of the island does not pull in the diagram renderer). */
function escapeAttr(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

const GLOSSARY_REF = /\bg-[a-z0-9]+(?:-[a-z0-9]+)*/g;

/** Escapes the text and turns every known `g-…` id into an anchor link with the term as label. */
function linkRefs(text: string, terms: ReadonlyMap<string, string>): string {
  let out = '';
  let last = 0;
  for (const match of text.matchAll(GLOSSARY_REF)) {
    const label = terms.get(match[0]);
    if (label === undefined) continue;
    out += escapeAttr(text.slice(last, match.index)) + `<a href="#${match[0]}">${escapeAttr(label)}</a>`;
    last = match.index + match[0].length;
  }
  return out + escapeAttr(text.slice(last));
}

/** Some entries have no English term of their own (`en: –`). */
function hasEnglishTerm(e: GlossaryEntry): boolean {
  return /[\p{L}\p{N}]/u.test(e.en);
}

/**
 * Items for the glossary page of a language: German pages show `de`/`def_de`, English pages
 * `en`/`def_en` (sorted in English; the topics come from the German marker if the English one has none).
 */
export function buildGlossaryItems(
  entries: readonly GlossaryEntry[],
  topicIds: ReadonlySet<string>,
  hrefTopic: (id: string) => string,
  lang: Lang = 'de',
): GlossaryItem[] {
  const termLangOf = (e: GlossaryEntry): Lang => (lang === 'en' && hasEnglishTerm(e) ? 'en' : 'de');
  const termOf = (e: GlossaryEntry) => (termLangOf(e) === 'en' ? e.en : e.de);
  const terms = new Map(entries.map((e) => [e.id, termOf(e)]));
  return [...entries]
    .sort((a, b) => termOf(a).localeCompare(termOf(b), lang) || a.id.localeCompare(b.id))
    .map((e) => {
      const defDe = parseDefinition(e.def_de, topicIds);
      const defEn = parseDefinition(e.def_en, topicIds);
      const def = lang === 'en' ? defEn : defDe;
      const topics = def.topics.length > 0 ? def.topics : defDe.topics;
      return {
        id: e.id,
        lang,
        de: e.de,
        en: e.en,
        term: termOf(e),
        termLang: termLangOf(e),
        keepEnglish: e.keep_english,
        letter: letterOf(termOf(e)),
        defHtml: linkRefs(def.text, terms),
        topics: topics.map((id) => ({ id, href: hrefTopic(id) })),
        search: searchKey([e.de, e.en, defDe.text, defEn.text, e.id].join(' ')),
      };
    });
}

/** Entries that contain every word of the query (any order) and, if set, belong to the topic. */
export function filterGlossary(items: readonly GlossaryItem[], query: string, topic: string): GlossaryItem[] {
  const words = searchKey(query).split(/\s+/).filter(Boolean);
  return items.filter((i) => (!topic || i.topics.some((t) => t.id === topic)) && words.every((w) => i.search.includes(w)));
}
