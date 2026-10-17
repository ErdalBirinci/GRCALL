import table from '../data/completion-probes.json';

/**
 * Completion signals a simulation reports about itself.
 *
 * The shell used to know two things about a learner: a training was launched, and the reader
 * clicked "Mark complete". That made every completion self-reported, and the interface said so.
 * This module adds the third fact the shell can actually observe: some simulations persist the
 * moment they consider the run finished — an exam passed, a certificate screen reached, a
 * victory state. Those are the training's own decisions, not the shell's guess, so a completion
 * they trigger can be labelled honestly.
 *
 * The table is deliberately a reviewed list, not a heuristic. Every entry names the storage key
 * the training writes and the exact value it writes at the finish, plus the source line that
 * writes it, so a wrong entry is visible in review rather than silently inflating progress.
 * Trainings that are not listed keep the manual "Mark complete" flow and are not marked by the
 * shell at all — an absent entry means "this simulation exposes no signal", never "assume it
 * finished".
 *
 * Nothing here reads or writes storage itself: the caller passes a reader, which keeps the
 * evaluator pure and testable without a browser.
 */

/** The value a training writes when it is finished, or `{ present: true }` for a non-empty string. */
export type DoneSignal = { equals: string | number | boolean } | { present: true };

export interface TrainingProbe {
  slug: string;
  /** localStorage key the training writes. */
  key: string;
  /** Path into the parsed JSON value; empty when the stored value is the signal itself. */
  path: string[];
  done: DoneSignal;
  /** Where the training writes it, for review. */
  evidence: string;
}

export const PROBES = table as unknown as TrainingProbe[];

export const PROBE_BY_SLUG = new Map(PROBES.map((probe) => [probe.slug, probe]));

/** Whether a probe currently reads as finished, still waiting, or as data we cannot trust. */
export type SignalState = 'met' | 'waiting' | 'unreadable';

/** Walk a parsed value down `path`, returning undefined at the first missing step. */
function atPath(value: unknown, path: string[]): unknown {
  let cursor = value;
  for (const step of path) {
    if (cursor === null || typeof cursor !== 'object') return undefined;
    cursor = (cursor as Record<string, unknown>)[step];
  }
  return cursor;
}

/**
 * Evaluate one probe against a reader.
 *
 * A missing or empty key is `waiting` (the training has not reached its finish). Malformed JSON
 * is `unreadable` — a training may be mid-write or store something unexpected — and the caller
 * must never treat that as completion. Values are compared strictly, so `"true"` does not match
 * the boolean `true` by accident; the stored text is parsed first and, when it is not JSON
 * (some trainings write the bare string `true`), compared as text.
 */
export function evaluateProbe(
  probe: TrainingProbe,
  read: (key: string) => string | null
): SignalState {
  let raw: string | null;
  try {
    raw = read(probe.key);
  } catch {
    return 'unreadable';
  }
  if (raw === null || raw === '') return 'waiting';

  let parsed: unknown = raw;
  let isJson = true;
  try {
    parsed = JSON.parse(raw);
  } catch {
    isJson = false;
  }

  const actual = atPath(parsed, probe.path);
  if (actual === undefined) {
    // A missing path inside a well-formed object is the normal "not finished yet" answer.
    return isJson ? 'waiting' : 'unreadable';
  }

  if ('present' in probe.done) {
    return typeof actual === 'string' && actual.trim() !== '' ? 'met' : 'waiting';
  }

  if (actual === probe.done.equals) return 'met';
  // `true`/`false` and numbers are sometimes stored as bare text rather than JSON.
  if (!isJson && probe.path.length === 0 && raw === String(probe.done.equals)) return 'met';
  return 'waiting';
}

/** The probe for a training, if one was reviewed. */
export function probeFor(slug: string): TrainingProbe | undefined {
  return PROBE_BY_SLUG.get(slug);
}

/** True when this training reports finishing on its own. */
export function reportsCompletion(slug: string): boolean {
  return PROBE_BY_SLUG.has(slug);
}

/** Read `slug`'s signal once; returns the probe when it is currently satisfied. */
export function finishedProbe(
  slug: string,
  read: (key: string) => string | null
): TrainingProbe | null {
  const probe = PROBE_BY_SLUG.get(slug);
  if (!probe) return null;
  return evaluateProbe(probe, read) === 'met' ? probe : null;
}
