import { describe, expect, it } from 'vitest';
import type { TopicOverview } from '../src/lib/content';
import { planPhases } from '../src/lib/study-plan';

function overview(id: string, order: number, bonus = false): TopicOverview {
  return {
    topic: { id, slug: id, order, title: `Thema ${id}`, subtopics: [], bonus },
    status: null,
    hasSummary: false,
    counts: { cards: 0, quiz: 0, tasks: 0, sqlTasks: 0 },
    taskMinutes: 0,
    pending: false,
  };
}

const ids = (list: TopicOverview[]) => list.map((o) => o.topic.id);

describe('planPhases', () => {
  const all = [
    ...Array.from({ length: 13 }, (_, i) => overview(`t${String(i + 1).padStart(2, '0')}`, i + 1)),
    overview('t14', 14, true),
  ];

  it('spreads the mandatory topics over four phases by order', () => {
    const { phases } = planPhases(all);
    expect(phases.map((p) => p.title)).toEqual(['Begriffe und Modelle', 'Modellieren', 'Theorie der Relationen', 'SQL und Anwendung']);
    expect(ids(phases[0].topics)).toEqual(['t01', 't02', 't03']);
    expect(ids(phases[3].topics)).toEqual(['t09', 't10', 't11', 't12', 't13']);
  });

  it('keeps bonus topics out of the phases and lists them separately (#8)', () => {
    const { phases, bonus } = planPhases(all);
    expect(phases.flatMap((p) => ids(p.topics))).not.toContain('t14');
    expect(ids(bonus)).toEqual(['t14']);
  });

  it('drops empty phases and has no bonus list without bonus topics', () => {
    const { phases, bonus } = planPhases([overview('t04', 4)]);
    expect(phases.map((p) => p.title)).toEqual(['Modellieren']);
    expect(bonus).toEqual([]);
  });
});

describe('planPhases in English (#6)', () => {
  it('names the phases in English, with the same topics', () => {
    const list = [overview('t01', 1), overview('t04', 4), overview('t07', 7), overview('t10', 10)];
    const en = planPhases(list, 'en');
    expect(en.phases.map((p) => p.title)).toEqual(['Concepts and models', 'Modeling', 'Theory of relations', 'SQL and applications']);
    expect(en.phases.map((p) => ids(p.topics))).toEqual(planPhases(list).phases.map((p) => ids(p.topics)));
    expect(planPhases(list).phases[0].title).toBe('Begriffe und Modelle');
  });
});
