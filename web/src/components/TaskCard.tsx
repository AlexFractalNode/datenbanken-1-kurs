import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { ui, type Lang } from '../lib/i18n';
import { progress, recordActivity, type TaskScore } from '../lib/progress';

/** A paper task; prompt, solution and criteria are HTML rendered and sanitised at build time. */
export interface TaskCardData {
  id: string;
  typeLabel: string;
  difficultyLabel: string;
  points: number;
  minutes: number;
  prompt: string;
  solution: string;
  rubric: { criterion: string; points: number }[];
}

interface Props {
  task: TaskCardData;
  /** Level of the (visually hidden) task heading; the solution heading is one below. */
  headingLevel?: 2 | 3;
  /** Slotted static content, e.g. the source note. */
  children?: ComponentChildren;
  lang?: Lang;
}

type UnitState = 'loading' | 'empty' | 'ready' | 'error';

export default function TaskCard({ task, headingLevel = 2, children, lang = 'de' }: Props) {
  const t = ui(lang);
  const c = t.taskCard;
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [ticks, setTicks] = useState<boolean[]>(() => task.rubric.map(() => false));
  const [saved, setSaved] = useState<TaskScore | null>(null);
  const [message, setMessage] = useState('');
  const solutionRef = useRef<HTMLDivElement>(null);
  const focusSolution = useRef(false);

  useEffect(() => {
    setSaved(progress.load().tasks[task.id] ?? null);
    setMounted(true);
  }, [task.id]);

  useEffect(() => {
    if (focusSolution.current) solutionRef.current?.focus();
    focusSolution.current = false;
  });

  const state: UnitState = !mounted ? 'loading' : task.rubric.length === 0 ? 'empty' : 'ready';
  const max = task.rubric.reduce((n, r) => n + r.points, 0);
  const score = task.rubric.reduce((n, r, i) => n + (ticks[i] ? r.points : 0), 0);
  const H = `h${headingLevel}` as 'h2' | 'h3';
  const Sub = `h${headingLevel + 1}` as 'h3' | 'h4';
  const solutionId = `${task.id}-solution`;

  const onToggle = () => {
    setOpen((o) => !o);
    focusSolution.current = !open;
  };

  const onSave = () => {
    const now = new Date();
    const { progress: next, persisted } = progress.update((p) => {
      p.tasks[task.id] = { score, max };
      recordActivity(p, now);
    });
    setSaved(next.tasks[task.id]);
    setMessage(persisted ? c.saved(score, max) : c.notSaved(score, max));
  };

  return (
    <article
      class="card task-card"
      id={task.id}
      aria-labelledby={`${task.id}-title`}
      data-verify-unit="task-card"
      data-verify-state={state}
      data-verify-count={state === 'ready' ? task.rubric.length : 0}
      data-task={task.id}
    >
      <div class="task__head">
        <span class="key">{task.id}</span>
        <H id={`${task.id}-title`} class="visually-hidden">
          {c.heading(task.id, task.typeLabel)}
        </H>
        <ul class="task__facts">
          <li>{task.typeLabel}</li>
          <li>{task.difficultyLabel}</li>
          <li>{t.labels.points(task.points)}</li>
          <li>{t.labels.minutes(task.minutes)}</li>
        </ul>
      </div>
      <div class="prose" dangerouslySetInnerHTML={{ __html: task.prompt }} />
      {saved && (
        <p class="meta">{c.last(saved.score, saved.max)}</p>
      )}

      <div class="button-row">
        <button
          type="button"
          class="button button--ghost"
          aria-expanded={open ? 'true' : 'false'}
          {...(open ? { 'aria-controls': solutionId } : {})}
          onClick={onToggle}
          disabled={!mounted}
        >
          {c.reveal}
        </button>
      </div>

      {open && (
        <div id={solutionId} class="task-card__solution" role="group" ref={solutionRef} tabIndex={-1} aria-labelledby={`${task.id}-solution-title`}>
          <Sub id={`${task.id}-solution-title`} class="task-card__label">
            {c.solution}
          </Sub>
          <div class="prose" dangerouslySetInnerHTML={{ __html: task.solution }} />
          {task.rubric.length > 0 && (
            <>
              <fieldset class="rubric-check">
                <legend>{c.rubric}</legend>
                {task.rubric.map((r, i) => (
                  <label class="rubric-check__item" key={i}>
                    <input
                      type="checkbox"
                      checked={ticks[i]}
                      onChange={() => setTicks((t) => t.map((v, j) => (j === i ? !v : v)))}
                    />
                    <span class="rubric-check__criterion" dangerouslySetInnerHTML={{ __html: r.criterion }} />
                    <span class="rubric-check__points">{t.labels.pointsShort(r.points)}</span>
                  </label>
                ))}
                <p class="rubric-check__sum">
                  {c.sum} <output aria-live="polite">{t.labels.scoreOf(score, max)}</output>
                </p>
              </fieldset>
              <div class="button-row">
                <button type="button" class="button" onClick={onSave}>
                  {c.save}
                </button>
              </div>
            </>
          )}
        </div>
      )}

      <p role="status" class="status-line">
        {message}
      </p>
      {children}
    </article>
  );
}
