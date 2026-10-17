import { useEffect, useState } from 'react';
import { TRAININGS_BY_SLUG, type Training } from '../data/catalog';
import type { LibraryState } from './library';

/**
 * Spaced review, kept honest.
 *
 * A completion is a fact about a day; it is not a claim that the material will be remembered.
 * This module asks the reader to revisit it on 1, 3, 7, 21 and 45 day intervals, derived from
 * the completion date the store already records and from reviews the reader says they did.
 *
 * Two rules keep it from becoming another invented metric:
 *
 *   - a review is not a completion: it never changes `completed`, never adds to the weekly
 *     goal, and is stored under its own key;
 *   - the queue is derived, never scheduled by a background job. If the browser is never
 *     opened, nothing is "missed" — the training is simply due when it is next seen.
 */

export const REVIEW_INTERVALS = [1, 3, 7, 21, 45] as const;
export const DAY_MS = 86_400_000;
const STORAGE_KEY = 'grcall:reviews:v1';
const CHANGE_EVENT = 'grcall:reviews';
const MAX_SLUG = 160;

export interface ReviewRecord {
  /** How many times the reader said they revisited it. */
  reviews: number;
  lastReviewedAt: number;
  /** Epoch ms; the next time it should appear in the queue. */
  nextDueAt: number;
}

export type ReviewMap = Record<string, ReviewRecord>;

const isTime = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value > 0;

export function readReviews(): ReviewMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return {};
    const out: ReviewMap = {};
    for (const [slug, value] of Object.entries(parsed)) {
      if (slug.length === 0 || slug.length > MAX_SLUG) continue;
      if (typeof value !== 'object' || value === null) continue;
      const { reviews, lastReviewedAt, nextDueAt } = value as Record<string, unknown>;
      if (!isTime(lastReviewedAt) || !isTime(nextDueAt)) continue;
      out[slug] = {
        reviews: typeof reviews === 'number' && Number.isFinite(reviews) && reviews >= 0
          ? Math.floor(reviews)
          : 1,
        lastReviewedAt,
        nextDueAt,
      };
    }
    return out;
  } catch {
    return {};
  }
}

function write(next: ReviewMap): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* A blocked store means the queue is recomputed next visit; nothing is lost. */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * When one completed training should come back.
 *
 * Without a review record the first review is the day after the completion. A completion with
 * no timestamp (written before `completedAt` existed) is due immediately rather than hidden.
 */
export function reviewDueAt(
  slug: string,
  state: LibraryState,
  reviews: ReviewMap = readReviews()
): number | null {
  if (!state.completed.includes(slug)) return null;
  const record = reviews[slug];
  if (record) return record.nextDueAt;
  const completedAt = state.completedAt?.[slug] ?? 0;
  return completedAt > 0 ? completedAt + DAY_MS : 0;
}

export interface DueReview {
  training: Training;
  dueAt: number;
  /** Whole days past due; 0 when due today or later. */
  overdueDays: number;
  reviews: number;
}

export function dueReviews(
  state: LibraryState,
  reviews: ReviewMap = readReviews(),
  now = Date.now()
): DueReview[] {
  const due: DueReview[] = [];
  for (const slug of state.completed) {
    const training = TRAININGS_BY_SLUG.get(slug);
    if (!training?.available) continue;
    const dueAt = reviewDueAt(slug, state, reviews);
    if (dueAt === null || dueAt > now) continue;
    due.push({
      training,
      dueAt,
      overdueDays: dueAt === 0 ? 0 : Math.floor((now - dueAt) / DAY_MS),
      reviews: reviews[slug]?.reviews ?? 0,
    });
  }
  return due.sort((a, b) => a.dueAt - b.dueAt);
}

export function markReviewed(slug: string, now = Date.now()): ReviewRecord {
  const reviews = readReviews();
  const previous = reviews[slug]?.reviews ?? 0;
  const count = previous + 1;
  const days = REVIEW_INTERVALS[Math.min(count, REVIEW_INTERVALS.length - 1)];
  const record: ReviewRecord = {
    reviews: count,
    lastReviewedAt: now,
    nextDueAt: now + days * DAY_MS,
  };
  reviews[slug] = record;
  write(reviews);
  return record;
}

export function clearReviews(): void {
  write({});
}

export function useReviews(): ReviewMap {
  const [reviews, setReviews] = useState<ReviewMap>(() =>
    typeof window === 'undefined' ? {} : readReviews()
  );

  useEffect(() => {
    const sync = () => setReviews(readReviews());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return reviews;
}
