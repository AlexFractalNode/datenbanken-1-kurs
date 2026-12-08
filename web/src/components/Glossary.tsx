import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { filterGlossary, type GlossaryItem } from '../lib/glossary';
import { ui, type Lang } from '../lib/i18n';

interface Props {
  items: GlossaryItem[];
  /** Topics for the filter (only those that occur in the glossary are offered). */
  topics: { id: string; title: string }[];
  lang?: Lang;
}

type UnitState = 'loading' | 'empty' | 'ready';


/** The live region speaks the hit count only after typing pauses, not after every key. */
export const ANNOUNCE_DELAY_MS = 400;

/** The id in the URL fragment; a malformed escape (e.g. `#%E0%A4%A`) is no id. */
function hashId(hash: string): string {
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return '';
  }
}

/**
 * Searchable glossary. The full list is rendered on the server, so it also works without JavaScript
 * (only the filter needs it). Every entry keeps its anchor `#g-…`; following a link to an entry that
 * the current filter hides resets the filter.
 */
export default function Glossary({ items, topics, lang = 'de' }: Props) {
  const t = ui(lang).glossary;
  const other = lang === 'en' ? 'de' : 'en';
  const letterId = (letter: string) => `${t.letterIdPrefix}-${letter === '#' ? t.otherLetters : letter.toLowerCase()}`;
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const [mounted, setMounted] = useState(false);
  const pendingId = useRef<string | null>(null);

  const visible = useMemo(() => filterGlossary(items, query, topic), [items, query, topic]);
  const groups = useMemo(() => {
    const map = new Map<string, GlossaryItem[]>();
    for (const item of visible) map.set(item.letter, [...(map.get(item.letter) ?? []), item]);
    return [...map.entries()].sort(([a], [b]) => (a === '#' ? 1 : b === '#' ? -1 : a.localeCompare(b, lang)));
  }, [visible, lang]);
  const topicsInUse = useMemo(() => topics.filter((t) => items.some((i) => i.topics.some((x) => x.id === t.id))), [items, topics]);
  const filtered = query.trim() !== '' || topic !== '';
  const [announced, setAnnounced] = useState(visible.length);

  useEffect(() => {
    if (!mounted) return;
    const timer = setTimeout(() => setAnnounced(visible.length), ANNOUNCE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [mounted, visible.length, query, topic]);

  useEffect(() => {
    setMounted(true);
    const onHash = () => {
      const id = hashId(window.location.hash);
      if (!id || document.getElementById(id) || !items.some((i) => i.id === id)) return;
      // The target exists but the filter hides it: show everything, then jump there after the render.
      pendingId.current = id;
      setQuery('');
      setTopic('');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
    // Mount only: the items are static build output.
  }, []);

  useEffect(() => {
    const id = pendingId.current;
    if (!id) return;
    pendingId.current = null;
    document.getElementById(id)?.scrollIntoView();
  });

  const state: UnitState = !mounted && items.length === 0 ? 'empty' : visible.length === 0 ? 'empty' : mounted ? 'ready' : 'loading';
  const reset = () => {
    setQuery('');
    setTopic('');
  };

  return (
    <div data-verify-unit="glossary" data-verify-state={state} data-verify-count={visible.length}>
      {items.length === 0 ? (
        <section class="empty-state" aria-labelledby="no-glossary">
          <h2 id="no-glossary">{t.emptyHeading}</h2>
          <p>{t.emptyText}</p>
        </section>
      ) : (
        <>
          <form class="glossary-filter" role="search" aria-label={t.search} onSubmit={(e) => e.preventDefault()}>
            <div class="field">
              <label for="gl-query">{t.query}</label>
              <input
                id="gl-query"
                type="search"
                autoComplete="off"
                value={query}
                disabled={!mounted}
                onInput={(e) => setQuery((e.currentTarget as HTMLInputElement).value)}
              />
            </div>
            <div class="field">
              <label for="gl-topic">{t.topic}</label>
              <select id="gl-topic" value={topic} disabled={!mounted} onChange={(e) => setTopic((e.currentTarget as HTMLSelectElement).value)}>
                <option value="">{t.allTopics}</option>
                {topicsInUse.map((t) => (
                  <option value={t.id}>
                    {t.id} · {t.title}
                  </option>
                ))}
              </select>
            </div>
            {filtered && (
              <button type="button" class="button button--ghost" onClick={reset}>
                {t.reset}
              </button>
            )}
          </form>
          <p class="meta" role="status">
            {mounted ? t.count(announced, items.length) : t.total(items.length)}
          </p>

          {visible.length === 0 ? (
            <section class="empty-state" aria-labelledby="no-hits">
              <h2 id="no-hits">{t.noHitsHeading}</h2>
              <p>{t.noHitsText}</p>
            </section>
          ) : (
            <>
              <nav aria-label={t.letters}>
                <ul class="letter-nav">
                  {groups.map(([letter]) => (
                    <li>
                      <a href={`#${letterId(letter)}`}>{letter}</a>
                    </li>
                  ))}
                </ul>
              </nav>
              {groups.map(([letter, list]) => (
                <section class="glossary-group" aria-labelledby={letterId(letter)}>
                  <h2 id={letterId(letter)}>{letter}</h2>
                  <dl class="glossary">
                    {list.map((g) => (
                      <>
                        <dt id={g.id}>
                          {g.termLang === lang ? g.term : <span lang={g.termLang}>{g.term}</span>}
                          {g.termLang === lang && g[other].toLocaleLowerCase(other) !== g.term.toLocaleLowerCase(lang) && (
                            <span class="en" lang={other}>
                              {g[other]}
                            </span>
                          )}
                          {lang === 'de' && g.keepEnglish && <span class="badge">{t.keepEnglish}</span>}
                        </dt>
                        <dd>
                          <span dangerouslySetInnerHTML={{ __html: g.defHtml }} />
                          {g.topics.length > 0 && (
                            <span class="glossary__topics">
                              {' '}
                              {t.more}{' '}
                              {g.topics.map((t, i) => (
                                <>
                                  {i > 0 && ', '}
                                  <a href={t.href}>{t.id}</a>
                                </>
                              ))}
                            </span>
                          )}
                        </dd>
                      </>
                    ))}
                  </dl>
                </section>
              ))}
            </>
          )}
        </>
      )}
    </div>
  );
}
