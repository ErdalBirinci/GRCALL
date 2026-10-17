import { mergeErrors } from './diagnostics';
import { setWeeklyGoal } from './goal';
import { library } from './library';
import { importNotes } from './notes';
import type { ParseBackup } from './progressBackup';
import { restoreSessions } from './sessionStore';

/**
 * Apply a validated backup, from a file or a transfer link.
 *
 * Both entry points promise the same thing — additive only, nothing removed, sessions and notes
 * filled only where absent — so they use one implementation. The caller still decides what to
 * say about the result, because a file import and a link import have different failure modes.
 */

export type ValidBackup = Extract<ParseBackup, { ok: true }>;

export interface AppliedImport {
  completed: number;
  opened: number;
  favourites: number;
  sessions: number;
  kept: number;
  refused: number;
  notes: number;
  errors: number;
  /** False when the browser refused the library write; the import must not be reported as done. */
  saved: boolean;
}

export function applyImport(parsed: ValidBackup): AppliedImport {
  // Sessions and notes first: they are the actual work, and both only fill what is absent.
  const restored = restoreSessions(parsed.sessions);
  const added = library.mergeBackup(parsed.library);
  const notes = importNotes(parsed.notes);
  const errors = mergeErrors(parsed.diagnostics);
  if (parsed.goalWeekly !== null) setWeeklyGoal(parsed.goalWeekly);

  return {
    completed: added.completed,
    opened: added.opened,
    favourites: added.favourites,
    sessions: restored.written,
    kept: restored.kept,
    refused: restored.refused + parsed.counts.sessionsSkipped,
    notes,
    errors,
    saved: added.saved,
  };
}
