import { BookOpen, CalendarCheck, Clock3, Flame, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import type { Training } from '../data/catalog';
import {
  DEFAULT_WEEKLY_GOAL,
  MAX_WEEKLY_GOAL,
  setWeeklyGoal,
  startOfWeek,
  useGoal,
} from '../lib/goal';
import { useLocale } from '../lib/i18n';
import { useLibrary } from '../lib/library';
import { summarize } from '../lib/progress';
import { BackupReminder } from './BackupReminder';
import { LearningPaths } from './LearningPaths';
import { NotesPanel } from './NotesPanel';
import { ReviewQueue } from './ReviewQueue';

interface Props {
  onOpen: (training: Training) => void;
  onDetails: (training: Training) => void;
}

/**
 * The hub's opening view: what to do next, this week's own target, what is due for review,
 * what is stored offline, and the notes.
 *
 * Every number is computed from this browser's record. The goal is a count of completions the
 * reader chose, not a score, and the copy says so where a reader could otherwise read it as
 * one. "Last exported" is here because the export panel sits far down the page and a record
 * with no backup is one cleared-storage away from gone.
 */
export function ProgressDashboard({ onOpen, onDetails }: Props) {
  const lib = useLibrary();
  const goal = useGoal();
  const { t, localeTag } = useLocale();
  const progress = summarize(lib);
  const [goalDraft, setGoalDraft] = useState(goal.weekly);

  const weekly = progress.completedThisWeek;
  const goalPercent = Math.min(100, Math.round((weekly / goal.weekly) * 100));
  const remaining = Math.max(0, goal.weekly - weekly);
  const continueList = progress.inProgressTrainings.slice(0, 3);
  const weekStart = startOfWeek();
  const completedThisWeek = progress.completedTrainings
    .filter((training) => (lib.completedAt[training.slug] ?? 0) >= weekStart)
    .slice(0, 4);

  const commitGoal = (value: number) => {
    const next = Math.max(1, Math.min(MAX_WEEKLY_GOAL, Math.round(value)));
    setGoalDraft(next);
    setWeeklyGoal(next);
  };

  const exportedLabel = goal.lastExportedAt
    ? t('Last backup {date}', {
        date: new Date(goal.lastExportedAt).toLocaleDateString(localeTag),
      })
    : t('Never backed up');

  return (
    <section aria-labelledby="dashboard-heading" className="mb-12">
      <h2
        id="dashboard-heading"
        className="font-heading text-2xl font-black uppercase mb-4 flex items-center gap-2"
      >
        <Flame className="w-6 h-6" /> {t('Your week')}
      </h2>

      <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_1fr] gap-5">
        <div className="bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-5">
          <h3 className="text-xs font-black uppercase tracking-widest text-black/60 mb-3">
            {t('Continue where you left off')}
          </h3>

          {continueList.length === 0 && !progress.nextUp ? (
            <p className="font-bold text-black/60">
              {t('Nothing started yet. Pick any training below and it will appear here.')}
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {continueList.map((training) => (
                <li key={training.slug}>
                  <button
                    type="button"
                    onClick={() => onOpen(training)}
                    className="w-full flex items-center gap-3 text-left rounded-xl border-2 border-black bg-[#fdfbf7] px-3 py-2.5 hover:bg-[#ffdc58] transition-colors"
                  >
                    <Clock3 className="w-4 h-4 shrink-0" />
                    <span className="min-w-0">
                      <span className="block text-sm font-black uppercase leading-tight truncate">
                        {training.title}
                      </span>
                      <span className="block text-[11px] font-bold text-black/70">
                        {training.category}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
              {continueList.length === 0 && progress.nextUp && (
                <li>
                  <button
                    type="button"
                    onClick={() => onOpen(progress.nextUp!)}
                    className="w-full flex items-center gap-3 text-left rounded-xl border-2 border-black bg-[#2dd4bf] px-3 py-2.5 hover:bg-[#ffdc58] transition-colors"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span className="min-w-0">
                      <span className="block text-[10px] font-black uppercase tracking-widest text-black/60">
                        {t('Next in the catalog')}
                      </span>
                      <span className="block text-sm font-black uppercase leading-tight truncate">
                        {progress.nextUp.title}
                      </span>
                    </span>
                  </button>
                </li>
              )}
            </ul>
          )}

          {completedThisWeek.length > 0 && (
            <div className="mt-4 pt-4 border-t-2 border-black/10">
              <h4 className="text-[11px] font-black uppercase tracking-widest text-black/60 mb-2">
                {t('Completed this week')}
              </h4>
              <ul className="flex flex-wrap gap-2">
                {completedThisWeek.map((training) => (
                  <li
                    key={training.slug}
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2 py-1 rounded-md border-2 border-black bg-[#fdfbf7]"
                  >
                    <CalendarCheck className="w-3 h-3" /> {training.title}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="bg-[#ffdc58] border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-5 flex flex-col">
          <h3 className="text-xs font-black uppercase tracking-widest text-black/60 mb-1">
            {t('Weekly goal')}
          </h3>
          <p className="font-bold text-sm text-black/70">
            {t('Trainings you mark complete this week. A personal target, not a score.')}
          </p>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="font-heading text-5xl font-black leading-none">{weekly}</span>
            <span className="font-black text-lg">/ {goal.weekly}</span>
          </div>

          <div
            className="mt-3 h-3 rounded-full border-2 border-black bg-white overflow-hidden"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={goal.weekly}
            aria-valuenow={Math.min(weekly, goal.weekly)}
            aria-label={t('Weekly goal: {done}/{total} completions', {
              done: weekly,
              total: goal.weekly,
            })}
          >
            <div
              className="h-full bg-[#2dd4bf] border-r-2 border-black transition-[width] duration-300"
              style={{ width: `${goalPercent}%` }}
            />
          </div>

          <p className="mt-2 text-sm font-bold">
            {remaining === 0
              ? t('Goal reached — keep going if you like.')
              : t('{remaining} to go.', { remaining })}
          </p>

          <div className="mt-4 flex items-center gap-2">
            <span className="text-[11px] font-black uppercase tracking-widest text-black/60">
              {t('Target')}
            </span>
            <div className="flex items-center gap-1 ml-auto">
              <button
                type="button"
                aria-label={t('Lower weekly goal')}
                onClick={() => commitGoal(goalDraft - 1)}
                disabled={goalDraft <= 1}
                className="w-8 h-8 grid place-items-center rounded-lg border-2 border-black bg-white disabled:opacity-40"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <input
                type="number"
                min={1}
                max={MAX_WEEKLY_GOAL}
                value={goalDraft}
                aria-label={t('Weekly goal in completions')}
                onChange={(event) => {
                  const value = Number(event.target.value);
                  if (Number.isFinite(value)) setGoalDraft(Math.min(MAX_WEEKLY_GOAL, Math.max(1, value)));
                }}
                onBlur={() => commitGoal(goalDraft)}
                className="w-14 h-8 rounded-lg border-2 border-black bg-white text-center font-black"
              />
              <button
                type="button"
                aria-label={t('Raise weekly goal')}
                onClick={() => commitGoal(goalDraft + 1)}
                disabled={goalDraft >= MAX_WEEKLY_GOAL}
                className="w-8 h-8 grid place-items-center rounded-lg border-2 border-black bg-white disabled:opacity-40"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => commitGoal(DEFAULT_WEEKLY_GOAL)}
            className="mt-3 self-start text-[11px] font-black uppercase tracking-widest underline decoration-2 underline-offset-2"
          >
            {t('Reset to {value}', { value: DEFAULT_WEEKLY_GOAL })}
          </button>

          <p className="mt-auto pt-4 text-[11px] font-bold text-black/60">{exportedLabel}</p>
        </div>
      </div>

      <BackupReminder />
      <ReviewQueue onOpen={onOpen} />
      <LearningPaths onOpen={onOpen} />
      <NotesPanel onDetails={onDetails} />
    </section>
  );
}
