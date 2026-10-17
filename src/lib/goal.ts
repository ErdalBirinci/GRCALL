import { useEffect, useState } from 'react';

/**
 * A local weekly goal.
 *
 * Deliberately a number of completions, not a score: the shell only knows what the reader says
 * and what a simulation reported, and a goal is the reader's own target rather than a measure
 * the product invents. Stored beside the record, included in the backup, never sent anywhere.
 */

const STORAGE_KEY = 'grcall:goal:v1';
const CHANGE_EVENT = 'grcall:goal';

export const DEFAULT_WEEKLY_GOAL = 3;
export const MAX_WEEKLY_GOAL = 20;

export interface GoalState {
  weekly: number;
  /** Epoch ms of the last export, 0 when the record has never been exported. */
  lastExportedAt: number;
  /**
   * Completions already on the record at the last export. The reminder counts what happened
   * since then; comparing total completions to a fixed number would fire again and again.
   */
  lastExportedCompleted: number;
}

const EMPTY: GoalState = { weekly: DEFAULT_WEEKLY_GOAL, lastExportedAt: 0, lastExportedCompleted: 0 };

/** How many new completions or days make an unexported record worth warning about. */
export const BACKUP_COMPLETION_THRESHOLD = 10;
export const BACKUP_DAY_THRESHOLD = 30;
/** …and how many completions justify the very first reminder. */
export const BACKUP_FIRST_THRESHOLD = 3;

function clampGoal(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return DEFAULT_WEEKLY_GOAL;
  return Math.min(MAX_WEEKLY_GOAL, Math.max(1, Math.round(value)));
}

export function readGoal(): GoalState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return EMPTY;
    const { weekly, lastExportedAt, lastExportedCompleted } = parsed as Partial<GoalState>;
    return {
      weekly: clampGoal(weekly),
      lastExportedAt:
        typeof lastExportedAt === 'number' && Number.isFinite(lastExportedAt) ? lastExportedAt : 0,
      lastExportedCompleted:
        typeof lastExportedCompleted === 'number' &&
        Number.isFinite(lastExportedCompleted) &&
        lastExportedCompleted >= 0
          ? Math.floor(lastExportedCompleted)
          : 0,
    };
  } catch {
    return EMPTY;
  }
}

function write(next: GoalState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* The goal is a convenience; failing to store it must not break the page. */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function setWeeklyGoal(weekly: number): void {
  write({ ...readGoal(), weekly: clampGoal(weekly) });
}

export function markExported(at = Date.now(), completed = 0): void {
  write({
    ...readGoal(),
    lastExportedAt: at,
    lastExportedCompleted: Math.max(0, Math.floor(completed)),
  });
}

export type BackupReason = 'never' | 'count' | 'age' | null;

export interface BackupAdvice {
  due: boolean;
  reason: BackupReason;
  /** Completions since the last export (all completions when there never was one). */
  completions: number;
  /** Whole days since the last export, or null when there never was one. */
  days: number | null;
}

/**
 * Whether the reader should be reminded to export.
 *
 * A local-only record is one cleared-storage away from gone, but a notification on every visit
 * is noise. The thresholds are deliberately generous and the caller can dismiss the reminder
 * for the session: this is a warning, not a gate.
 */
export function backupAdvice(
  goal: GoalState,
  completedCount: number,
  now = Date.now()
): BackupAdvice {
  if (goal.lastExportedAt === 0) {
    return {
      due: completedCount >= BACKUP_FIRST_THRESHOLD,
      reason: 'never',
      completions: completedCount,
      days: null,
    };
  }

  const days = Math.max(0, Math.floor((now - goal.lastExportedAt) / 86_400_000));
  const completions = Math.max(0, completedCount - goal.lastExportedCompleted);
  if (completions >= BACKUP_COMPLETION_THRESHOLD) {
    return { due: true, reason: 'count', completions, days };
  }
  if (days >= BACKUP_DAY_THRESHOLD) {
    return { due: true, reason: 'age', completions, days };
  }
  return { due: false, reason: null, completions, days };
}

/** Local Monday, 00:00 — the week the dashboard counts. */
export function startOfWeek(now = new Date()): number {
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = (date.getDay() + 6) % 7;
  date.setDate(date.getDate() - day);
  return date.getTime();
}

export function useGoal(): GoalState {
  const [goal, setGoal] = useState<GoalState>(() =>
    typeof window === 'undefined' ? EMPTY : readGoal()
  );

  useEffect(() => {
    const sync = () => setGoal(readGoal());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return goal;
}
