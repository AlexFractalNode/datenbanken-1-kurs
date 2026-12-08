/** Phases of the study plan page (`lernplan.astro`): mandatory topics by order, bonus topics apart (#8). */
import type { TopicOverview } from './content';

export interface PlanPhase {
  title: string;
  from: number;
  to: number;
  goal: string;
}

/** Suggested phases by topic order; mandatory topics outside the ranges land in the last phase. */
export const PHASES: readonly PlanPhase[] = [
  { title: 'Begriffe und Modelle', from: 1, to: 3, goal: 'Grundbegriffe sicher erklären und Architekturen einordnen.' },
  { title: 'Modellieren', from: 4, to: 6, goal: 'ER-Modelle aus Texten erstellen und in Relationen überführen.' },
  { title: 'Theorie der Relationen', from: 7, to: 8, goal: 'Normalformen prüfen und Ausdrücke der relationalen Algebra auswerten.' },
  { title: 'SQL und Anwendung', from: 9, to: Infinity, goal: 'Tabellen anlegen, Daten ändern und Abfragen schreiben – auch ohne Rechner.' },
];

/**
 * Mandatory topics grouped into the non-empty phases; bonus topics are not part of any phase and are
 * returned separately, so the plan can offer them as optional extra after the dress rehearsal.
 */
export function planPhases(overview: readonly TopicOverview[]): {
  phases: (PlanPhase & { topics: TopicOverview[] })[];
  bonus: TopicOverview[];
} {
  const mandatory = overview.filter((o) => !o.topic.bonus);
  const phases = PHASES.map((p) => ({
    ...p,
    topics: mandatory.filter((o) => o.topic.order >= p.from && o.topic.order <= p.to),
  })).filter((p) => p.topics.length > 0);
  return { phases, bonus: overview.filter((o) => o.topic.bonus) };
}
