import { CATALOG_SUMMARY, TRAININGS, TRAININGS_BY_SLUG, type Training } from '../data/catalog';
import { useLibrary, type LibraryState } from './library';

/**
 * What "progress" means in GRCALL, in one place.
 *
 * The landing page used to show invented progress — "Jane Doe, Lvl 1 Analyst, 450 / 1000 XP",
 * badges that were already earned before the reader arrived, a compliance score of 98.5%. None
 * of it came from anything. This module is the replacement: every number the interface shows
 * about a learner is computed here, from the store in `library.ts` and the real catalog.
 *
 * Two of those numbers deserve their own note, because they are easy to overstate:
 *
 *   - **Completion is not an assessment.** The shell knows three facts: "this training was
 *     launched" (`lastOpened`), "the reader clicked Mark complete", and — for the trainings in
 *     `completion-probes.json` whose own state records a finished run — "the simulation
 *     reported it finished" (`completedBy: 'simulation'`). The first two are the reader's
 *     activity, the third is the training's own verdict; none of them is a score, a pass mark
 *     or a qualification, and the interface must not present any of them as one.
 *   - **A tier is a local scale, not a qualification.** "Practitioner" below is a label for a
 *     count of completions in this browser, nothing more. It is not a certification and is not
 *     presented as one; the printable record says so on its face.
 */

const AVAILABLE = TRAININGS.filter((t) => t.available);

/** Local tiers: a readable name for a count of self-reported completions. */
const TIERS: { at: number; name: string }[] = [
  { at: 0, name: 'Not started' },
  { at: 1, name: 'Foundations' },
  { at: 3, name: 'Practitioner' },
  { at: 6, name: 'Senior practitioner' },
  { at: 10, name: 'Lead' },
  { at: 20, name: 'Curriculum complete' },
];

export interface Progress extends LibraryState {
  /** Trainings with a bundle, i.e. the denominator for every percentage here. */
  total: number;
  /** completed / total, rounded. */
  percent: number;
  visitedCount: number;
  completedCount: number;
  favouriteCount: number;
  /** How many categories contain at least one opened training. */
  categoriesTouched: number;
  categoryCount: number;
  completedTrainings: Training[];
  /** Opened but not yet marked complete. */
  inProgressTrainings: Training[];
  favouriteTrainings: Training[];
  /** The first available training in curated order that has never been opened. */
  nextUp: Training | null;
  /** Tier index into TIERS, and how many more completions the next tier needs. */
  tier: { index: number; name: string; nextName: string | null; remaining: number | null };
  /** True once there is anything at all worth reporting. */
  hasProgress: boolean;
}

/** Order trainings by when they were last opened, most recent first. */
function byRecency(slugs: string[], lastOpened: Record<string, number>): Training[] {
  return slugs
    .map((slug) => TRAININGS_BY_SLUG.get(slug))
    .filter((t): t is Training => Boolean(t) && (t as Training).available)
    .sort((a, b) => (lastOpened[b.slug] ?? 0) - (lastOpened[a.slug] ?? 0));
}

export function summarize(state: LibraryState): Progress {
  const total = AVAILABLE.length;
  const completedTrainings = byRecency(state.completed, state.lastOpened);
  const completedSlugs = new Set(completedTrainings.map((t) => t.slug));
  const inProgressTrainings = byRecency(
    state.visited.filter((slug) => !completedSlugs.has(slug)),
    state.lastOpened
  );
  const favouriteTrainings = byRecency(state.favorites, state.lastOpened);

  const visitedReal = state.visited.filter((slug) => TRAININGS_BY_SLUG.get(slug)?.available);
  const categoriesTouched = new Set(
    visitedReal.map((slug) => TRAININGS_BY_SLUG.get(slug)!.category)
  ).size;

  const completedCount = completedTrainings.length;
  const percent = total ? Math.round((completedCount / total) * 100) : 0;

  let index = 0;
  for (let i = 0; i < TIERS.length; i += 1) if (completedCount >= TIERS[i].at) index = i;
  const next = TIERS[index + 1] ?? null;

  const visitedAvailable = new Set(visitedReal);
  const nextUp = AVAILABLE.find((t) => !visitedAvailable.has(t.slug)) ?? null;

  return {
    ...state,
    total,
    percent,
    visitedCount: visitedReal.length,
    completedCount,
    favouriteCount: favouriteTrainings.length,
    categoriesTouched,
    categoryCount: CATALOG_SUMMARY.categoryCount,
    completedTrainings,
    inProgressTrainings,
    favouriteTrainings,
    nextUp,
    tier: {
      index,
      name: TIERS[index].name,
      nextName: next?.name ?? null,
      remaining: next ? next.at - completedCount : null,
    },
    hasProgress: visitedReal.length > 0 || completedCount > 0,
  };
}

/** The store and its summary, kept in step: both re-read on every library change. */
export function useProgress(): Progress {
  return summarize(useLibrary());
}
