/** Phases of the study plan page (`lernplan.astro`): mandatory topics by order, bonus topics apart (#8). */
import type { TopicOverview } from './content';
import { ui, type Lang } from './i18n';

export interface PlanPhase {
  title: string;
  from: number;
  to: number;
  goal: string;
}

/** Topic order ranges of the phases; titles and goals come from the dictionary (`pages.studyPlan.phases`). */
const RANGES: readonly { from: number; to: number }[] = [
  { from: 1, to: 3 },
  { from: 4, to: 6 },
  { from: 7, to: 8 },
  { from: 9, to: Infinity },
];

/** Suggested phases by topic order; mandatory topics outside the ranges land in the last phase. */
export function phasesOf(lang: Lang): readonly PlanPhase[] {
  const text = ui(lang).pages.studyPlan.phases;
  return RANGES.map((r, i) => ({ ...r, title: text[i].title, goal: text[i].goal }));
}

/** German phases. */
export const PHASES: readonly PlanPhase[] = phasesOf('de');

/**
 * Mandatory topics grouped into the non-empty phases; bonus topics are not part of any phase and are
 * returned separately, so the plan can offer them as optional extra after the dress rehearsal.
 */
export function planPhases(
  overview: readonly TopicOverview[],
  lang: Lang = 'de',
): {
  phases: (PlanPhase & { topics: TopicOverview[] })[];
  bonus: TopicOverview[];
} {
  const mandatory = overview.filter((o) => !o.topic.bonus);
  const phases = phasesOf(lang)
    .map((p) => ({
      ...p,
      topics: mandatory.filter((o) => o.topic.order >= p.from && o.topic.order <= p.to),
    }))
    .filter((p) => p.topics.length > 0);
  return { phases, bonus: overview.filter((o) => o.topic.bonus) };
}
