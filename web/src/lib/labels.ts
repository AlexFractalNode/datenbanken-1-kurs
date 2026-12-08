/** UI labels for content enums. The German exports are kept for existing callers; pages use `ui(lang).labels`. */
import type { Status } from './content';
import { de } from './i18n/de';

export const STATUS_LABEL: Record<Status, string> = de.labels.status;

export const STATUS_CLASS: Record<Status, string> = {
  draft: 'badge badge--warn',
  reviewed: 'badge badge--ok',
  verified: 'badge badge--ok',
};

/** Marker for bonus topics (#8): outlook beyond the mandatory material, not covered by the mock exams. */
export const BONUS_LABEL = de.labels.bonus;
export const BONUS_CLASS = 'badge badge--bonus';
export const BONUS_NOTE = de.labels.bonusNote;

export const TASK_TYPE_LABEL = de.labels.taskType;

export const DIFFICULTY_LABEL: Record<1 | 2 | 3, string> = de.labels.difficulty;

export function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}
