import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { routePath, ui, type Lang } from '../lib/i18n';
import { de } from '../lib/i18n/de';
import { progress, recordActivity, storageNotice, type FsrsCard } from '../lib/progress';
import { withBase } from '../lib/nav';
import { GRADES, formatInterval, isDue, loadSrs, type Grade, type Srs } from '../lib/srs';
import { onLocalMidnight } from '../lib/day';
import { newCardAllowance, readIntroducedToday, readNewCardLimit, recordIntroduced } from '../lib/settings';
import { topicFromUrl, writeTopicToUrl, type TopicOption } from '../lib/topic-filter';

/** One card with Markdown already rendered (and sanitised) at build time by `renderMarkdown`. */
export interface FlashcardItem {
  id: string;
  topic: string;
  front: string;
  back: string;
  /** Optional diagram figure (inline SVG rendered at build time). */
  figure?: string;
}

export type { TopicOption };

interface Props {
  cards: FlashcardItem[];
  topics: TopicOption[];
  /** Topic filter; if omitted, the `?thema=` URL parameter is used. */
  initialTopic?: string;
  /** Injection point for tests. */
  loadScheduler?: () => Promise<Srs>;
  lang?: Lang;
}

type UnitState = 'loading' | 'empty' | 'ready' | 'error';

export const SCHEDULER_ERROR = de.flashcards.schedulerError;

/**
 * Due cards of the filter: known cards (oldest due first) before new ones (content order). New cards
 * are capped by the daily limit; `held` is how many new cards the limit keeps back for later.
 */
function buildQueue(cards: FlashcardItem[], stored: Record<string, FsrsCard>, now: Date): { queue: string[]; held: number } {
  const due = cards.filter((c) => isDue(stored[c.id], now));
  const reviews = due.filter((c) => stored[c.id]).sort((a, b) => Date.parse(stored[a.id].dueAt) - Date.parse(stored[b.id].dueAt));
  const fresh = due.filter((c) => !stored[c.id]);
  const allowed = fresh.slice(0, newCardAllowance(readNewCardLimit(), readIntroducedToday(now).length));
  return { queue: [...reviews, ...allowed].map((c) => c.id), held: fresh.length - allowed.length };
}

export default function Flashcards({ cards, topics, initialTopic, loadScheduler = loadSrs, lang = 'de' }: Props) {
  const t = ui(lang);
  const f = t.flashcards;
  const dateFormat = useMemo(() => new Intl.DateTimeFormat(t.lang.locale, { dateStyle: 'medium', timeStyle: 'short' }), [lang]);
  const [srs, setSrs] = useState<Srs | null>(null);
  const [error, setError] = useState('');
  const [stored, setStored] = useState<Record<string, FsrsCard>>({});
  const [topic, setTopic] = useState('');
  const [queue, setQueue] = useState<string[]>([]);
  /** New cards that the daily limit keeps back. */
  const [held, setHeld] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const [recovered, setRecovered] = useState(false);
  const [message, setMessage] = useState('');
  const revealRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const emptyRef = useRef<HTMLHeadingElement>(null);
  const focusNext = useRef<'reveal' | 'back' | 'empty' | null>(null);
  /** Cards rated "Nochmal" in this round: they stay in the queue although they are not due yet. */
  const again = useRef(new Set<string>());
  /** Latest topic and queue for the refresh listeners (registered once). */
  const live = useRef({ topic: '', queue: [] as string[] });
  live.current = { topic, queue };

  const knownTopics = useMemo(() => new Set(topics.map((t) => t.id)), [topics]);
  const titleOf = useMemo(() => new Map(topics.map((t) => [t.id, t.title])), [topics]);
  const byId = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards]);
  const inFilter = useMemo(() => cards.filter((c) => !topic || c.topic === topic), [cards, topic]);

  useEffect(() => {
    let active = true;
    const wanted = initialTopic ?? topicFromUrl();
    const start = knownTopics.has(wanted) ? wanted : '';
    const loaded = progress.loadDetailed();
    setNotice(storageNotice(loaded, lang));
    setRecovered(loaded.recovered.length > 0);
    setStored(loaded.progress.cards);
    setTopic(start);
    const built = buildQueue(cards.filter((c) => !start || c.topic === start), loaded.progress.cards, new Date());
    setQueue(built.queue);
    setHeld(built.held);
    loadScheduler().then(
      (s) => active && setSrs(s),
      () => active && setError(f.schedulerError),
    );
    return () => {
      active = false;
    };
    // Mount only: the props are static build output.
  }, []);

  // Due cards and the daily limit depend on the time and on other tabs: re-evaluate the queue when the
  // tab becomes visible again and at local midnight. The card on screen and "Nochmal" cards stay.
  useEffect(() => {
    const refresh = () => {
      const loaded = progress.loadDetailed();
      const { topic: current, queue: before } = live.current;
      const built = buildQueue(cards.filter((c) => !current || c.topic === current), loaded.progress.cards, new Date());
      const head = before[0];
      const kept = before.filter((id) => again.current.has(id) && !built.queue.includes(id));
      let next = [...built.queue, ...kept];
      if (head !== undefined && next.includes(head)) next = [head, ...next.filter((id) => id !== head)];
      else setRevealed(false);
      setStored(loaded.progress.cards);
      setQueue(next);
      setHeld(built.held);
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') refresh();
    };
    document.addEventListener('visibilitychange', onVisible);
    const stopMidnight = onLocalMidnight(refresh);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      stopMidnight();
    };
    // Registered once; the current topic and queue come from `live`.
  }, []);

  useEffect(() => {
    if (focusNext.current === 'reveal') revealRef.current?.focus();
    if (focusNext.current === 'back') backRef.current?.focus();
    if (focusNext.current === 'empty') emptyRef.current?.focus();
    focusNext.current = null;
  });

  const state: UnitState = error ? 'error' : !srs ? 'loading' : queue.length === 0 ? 'empty' : 'ready';
  const currentId = state === 'ready' ? queue[0] : undefined;
  const current = currentId ? byId.get(currentId) : undefined;

  const previews = useMemo(() => {
    if (!srs || !current || !revealed) return null;
    const now = new Date();
    const due = srs.preview(current.id, stored[current.id], now);
    return Object.fromEntries(GRADES.map((g) => [g, formatInterval(due[g].getTime() - now.getTime(), lang)])) as Record<Grade, string>;
  }, [srs, current, revealed, stored]);

  const onTopic = (event: Event) => {
    const value = (event.currentTarget as HTMLSelectElement).value;
    const next = knownTopics.has(value) ? value : '';
    setTopic(next);
    setRevealed(false);
    setMessage('');
    again.current.clear();
    const built = buildQueue(cards.filter((c) => !next || c.topic === next), stored, new Date());
    setQueue(built.queue);
    setHeld(built.held);
    writeTopicToUrl(next);
  };

  const onReveal = () => {
    setRevealed(true);
    focusNext.current = 'back';
  };

  const onRate = (grade: Grade) => {
    if (!srs || !current) return;
    const now = new Date();
    const next = srs.review(current.id, stored[current.id], grade, now);
    // A card without stored state is new: it counts against today's limit from its first rating on.
    if (!stored[current.id]) recordIntroduced(current.id, now);
    const saved = progress.update((p) => {
      p.cards[current.id] = next;
      recordActivity(p, now);
    });
    setStored(saved.progress.cards);
    // The general notice already says that nothing is stored; otherwise warn about this failed write.
    setSaveFailed(!saved.persisted && notice === null);
    const rest = queue.slice(1);
    if (grade === 'again') again.current.add(current.id);
    else again.current.delete(current.id);
    const nextQueue = grade === 'again' ? [...rest, current.id] : rest;
    setQueue(nextQueue);
    setRevealed(false);
    const interval = formatInterval(Date.parse(next.dueAt) - now.getTime(), lang);
    setMessage(grade === 'again' ? f.again : saved.persisted ? f.saved(interval) : f.notSaved(interval));
    focusNext.current = nextQueue.length === 0 ? 'empty' : 'reveal';
  };

  const nextDue = useMemo(() => {
    const times = inFilter.map((c) => stored[c.id]).filter(Boolean).map((s) => Date.parse(s.dueAt));
    return times.length ? new Date(Math.min(...times)) : null;
  }, [inFilter, stored]);

  const withCards = topics.filter((t) => cards.some((c) => c.topic === t.id));

  return (
    <section
      class="trainer"
      aria-label={f.label}
      data-verify-unit="flashcards"
      data-verify-state={state}
      data-verify-count={state === 'loading' || state === 'error' ? 0 : queue.length}
      data-topic={topic}
      {...(state === 'error' ? { 'data-verify-error': error } : {})}
    >
      <div class="trainer__bar">
        <div class="field">
          <label for="fc-topic">{f.topic}</label>
          <select id="fc-topic" value={topic} onChange={onTopic} disabled={state === 'loading'}>
            <option value="">{f.allTopics(cards.length)}</option>
            {withCards.map((x) => (
              <option value={x.id}>
                {x.id} · {x.title} ({cards.filter((c) => c.topic === x.id).length})
              </option>
            ))}
          </select>
        </div>
        <p class="trainer__count">
          {state === 'loading' ? f.loading : state === 'error' ? '' : f.due(queue.length)}
        </p>
      </div>

      {notice && <p class="notice notice--warn">{notice}</p>}
      {recovered && <p class="notice notice--warn">{t.storage.recovered}</p>}
      {saveFailed && (
        <p role="alert" class="notice notice--warn">
          {t.storage.saveFailed}
        </p>
      )}
      {error && (
        <p role="alert" class="notice notice--error">
          {error}
        </p>
      )}

      {state === 'ready' && current && (
        <article class="flashcard" aria-labelledby="fc-front-label">
          <header class="flashcard__head">
            <span class="key">{current.id}</span>
            <span class="flashcard__topic">{titleOf.get(current.topic) ?? current.topic}</span>
          </header>
          <h2 id="fc-front-label" class="flashcard__label">
            {f.front}
          </h2>
          <div class="prose flashcard__face" dangerouslySetInnerHTML={{ __html: current.front }} />
          {!revealed ? (
            <div class="button-row">
              <button ref={revealRef} type="button" class="button" onClick={onReveal}>
                {f.reveal}
              </button>
            </div>
          ) : (
            <>
              <div class="flashcard__back" role="group" ref={backRef} tabIndex={-1} aria-labelledby="fc-back-label">
                <h2 id="fc-back-label" class="flashcard__label">
                  {f.back}
                </h2>
                <div class="prose flashcard__face" dangerouslySetInnerHTML={{ __html: current.back }} />
                {current.figure && <div dangerouslySetInnerHTML={{ __html: current.figure }} />}
              </div>
              <div class="rating" role="group" aria-labelledby="fc-rate-label">
                <p id="fc-rate-label" class="rating__label">
                  {f.rate}
                </p>
                <div class="rating__buttons">
                  {GRADES.map((g) => (
                    <button type="button" class={`button rating__button rating__button--${g}`} onClick={() => onRate(g)}>
                      {t.srs.grades[g]}
                      {previews && <span class="rating__hint"> {previews[g]}</span>}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </article>
      )}

      {state === 'empty' && (
        <div class="empty-state">
          {inFilter.length === 0 ? (
            <>
              <h2 ref={emptyRef} tabIndex={-1}>
                {f.noneHeading}
              </h2>
              <p>{f.noneText}</p>
            </>
          ) : (
            <>
              <h2 ref={emptyRef} tabIndex={-1}>
                {f.doneHeading}
              </h2>
              <p>{f.doneText}</p>
              {held > 0 && <p dangerouslySetInnerHTML={{ __html: f.limitReachedHtml(held, withBase(routePath(lang, 'settings'))) }} />}
              {nextDue && <p class="meta">{f.nextDue(dateFormat.format(nextDue))}</p>}
            </>
          )}
        </div>
      )}

      {state === 'ready' && held > 0 && (
        <p class="meta">{f.heldBack(held)}</p>
      )}

      <p role="status" class="status-line">
        {message}
      </p>
    </section>
  );
}
