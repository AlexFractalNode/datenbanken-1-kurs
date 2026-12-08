import { useEffect, useState } from 'preact/hooks';
import { computeDashboard, type DashboardStats, type DashboardTopic } from '../lib/dashboard';
import { onLocalMidnight } from '../lib/day';
import { routePath, ui, type Lang } from '../lib/i18n';
import { BONUS_CLASS } from '../lib/labels';
import { withBase } from '../lib/nav';
import { progress, storageNotice } from '../lib/progress';
import { readIntroducedToday, readNewCardLimit } from '../lib/settings';

interface Props {
  /** Content structure from the build (ids per topic); the progress comes from the browser. */
  topics: DashboardTopic[];
  lang?: Lang;
}

type UnitState = 'loading' | 'empty' | 'ready';

interface Loaded {
  stats: DashboardStats;
  limit: number;
  introducedToday: number;
  notice: string | null;
  recovered: boolean;
}

function load(topics: DashboardTopic[], lang: Lang): Loaded {
  const result = progress.loadDetailed();
  const now = new Date();
  const limit = readNewCardLimit();
  const introducedToday = readIntroducedToday(now).length;
  return {
    stats: computeDashboard(topics, result.progress, now, { limit, introducedToday }),
    limit,
    introducedToday,
    notice: storageNotice(result, lang),
    recovered: result.recovered.length > 0,
  };
}

export default function Dashboard({ topics, lang = 'de' }: Props) {
  const t = ui(lang);
  const d = t.dashboard;
  const [data, setData] = useState<Loaded | null>(null);

  useEffect(() => {
    setData(load(topics, lang));
    // The data changes in other tabs (storage event, or seen when the tab returns) and with the day:
    // at local midnight the streak and the new-card allowance move on.
    const reload = () => setData(load(topics, lang));
    const onVisible = () => {
      if (document.visibilityState === 'visible') reload();
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key.startsWith('db1:')) reload();
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('storage', onStorage);
    const stopMidnight = onLocalMidnight(reload);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('storage', onStorage);
      stopMidnight();
    };
    // Mount only: the topics are static build output.
  }, []);

  const state: UnitState = !data ? 'loading' : data.stats.hasProgress ? 'ready' : 'empty';
  const stats = data?.stats;
  const open = data ? Math.max(0, data.limit - data.introducedToday) : 0;

  return (
    <div class="dash" data-verify-unit="dashboard-progress" data-verify-state={state} data-verify-count={state === 'ready' ? topics.length : 0}>
      {data?.notice && <p class="notice notice--warn">{data.notice}</p>}
      {data?.recovered && <p class="notice notice--warn">{t.storage.recovered}</p>}

      {!stats ? (
        <p class="meta">{d.loading}</p>
      ) : (
        <>
          <dl class="dash__stats">
            <div data-stat="due">
              <dt>{d.due}</dt>
              <dd>
                <strong>{d.cards(stats.due.total)}</strong>
                <span>{d.dueDetail(stats.due.reviews, stats.due.fresh)}</span>
              </dd>
            </div>
            <div data-stat="coverage">
              <dt>{d.coverage}</dt>
              <dd>
                <strong>{stats.coverage} %</strong>
                <span>{d.coverageDetail(stats.hasBonus)}</span>
              </dd>
            </div>
            <div data-stat="streak">
              <dt>{d.streak}</dt>
              <dd>
                <strong>{d.streakDays(stats.streak)}</strong>
                <span>{stats.streak > 0 ? d.streakActive : d.streakStart}</span>
              </dd>
            </div>
          </dl>

          <p class="button-row">
            <a class="button" href={withBase(routePath(lang, 'cards'))}>
              {stats.due.total > 0 ? d.practice : d.toCards}
            </a>
          </p>

          {state === 'empty' ? (
            <p>{d.empty}</p>
          ) : (
            <ol class="dash__topics" aria-label={d.perTopic}>
              {stats.topics.map((x) => (
                <li class="dash__topic" data-topic={x.id} data-bonus={x.bonus ? 'true' : undefined}>
                  <h3 class="dash__title">
                    <span class="key">{x.id}</span> <a href={withBase(routePath(lang, 'topics', `${x.id}/`))}>{x.title}</a>
                    {x.bonus && (
                      <>
                        {' '}
                        <span class={BONUS_CLASS}>{t.labels.bonus}</span>
                      </>
                    )}
                  </h3>
                  <dl class="dash__facts">
                    <div>
                      <dt>{d.cardsLearned}</dt>
                      <dd>
                        {x.cards.total === 0 ? (
                          d.noCards
                        ) : (
                          <>
                            <progress max={x.cards.total} value={x.cards.learned} aria-label={d.learnedLabel(x.title)}>
                              {x.cards.percent} %
                            </progress>
                            <span>{d.learnedOf(x.cards.learned, x.cards.total, x.cards.percent)}</span>
                          </>
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt>{d.quizRate}</dt>
                      <dd>{x.quiz.percent === null ? d.quizNone : d.quizResult(x.quiz.correct, x.quiz.seen, x.quiz.percent)}</dd>
                    </div>
                    <div>
                      <dt>{d.taskPoints}</dt>
                      <dd>
                        {x.tasks.total === 0
                          ? d.noTasks
                          : x.tasks.max === 0
                            ? d.tasksUnrated(x.tasks.total)
                            : d.tasksResult(x.tasks.score, x.tasks.max, x.tasks.percent ?? 0)}
                      </dd>
                    </div>
                    <div>
                      <dt>{d.due}</dt>
                      <dd>{d.cards(x.due)}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>
          )}

          <p
            class="meta"
            dangerouslySetInnerHTML={{
              __html: d.limitHtml(data.limit, Math.min(data.introducedToday, data.limit), open, withBase(routePath(lang, 'settings'))),
            }}
          />
        </>
      )}
    </div>
  );
}
