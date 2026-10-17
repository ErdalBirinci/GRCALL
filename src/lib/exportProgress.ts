import { readErrors } from './diagnostics';
import { markExported, readGoal } from './goal';
import { readNotes } from './notes';
import type { LibraryState } from './library';
import { BACKUP_FILENAME, serializeBackup } from './progressBackup';
import { collectSessions } from './sessionStore';

/**
 * Write the whole local record to a JSON file.
 *
 * The export used to live inside `ProgressBackup`, which meant the dashboard's reminder would
 * have had to copy it. One function now owns the file and the "last exported" timestamp, so
 * every entry point produces the same artifact and cannot forget to update the reminder.
 */

export interface ExportSummary {
  filename: string;
  completed: number;
  opened: number;
  sessions: number;
  notes: number;
}

export function downloadText(filename: string, text: string, type: string): void {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // The browser has taken the blob by the time the click returns; revoking later is enough
  // and avoids a race in browsers that read it asynchronously.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportProgressRecord(state: LibraryState): ExportSummary {
  const sessions = collectSessions();
  const notes = readNotes();
  const goal = readGoal();
  const text = serializeBackup(state, {
    sessions: sessions.keys,
    diagnostics: readErrors(),
    notes,
    goal: { weekly: goal.weekly },
  });

  downloadText(BACKUP_FILENAME, text, 'application/json');
  markExported(Date.now(), state.completed.length);

  return {
    filename: BACKUP_FILENAME,
    completed: state.completed.length,
    opened: state.visited.length,
    sessions: Object.keys(sessions.keys).length,
    notes: Object.keys(notes).length,
  };
}
