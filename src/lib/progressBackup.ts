import type { DiagnosticRecord } from './diagnostics';
import type { CompletionSource, LibraryState } from './library';
import { MAX_NOTE_LENGTH, MAX_NOTES, type NoteMap } from './notes';
import { MAX_SESSION_KEYS, MAX_SESSION_TOTAL, MAX_SESSION_VALUE, SESSION_KEY_PATTERN } from './sessionStore';

/**
 * Backup and restore for the only record GRCALL keeps.
 *
 * Progress lives in one localStorage key in one browser. Clearing site data, switching
 * machines or using a private window therefore loses it, and the FAQ says so. This module is
 * the way out that does not require a backend: the record is a small JSON document the reader
 * can save and load again.
 *
 * Three rules shape it, all in the direction of not destroying anything:
 *
 *   - **Import merges, never replaces.** A restore can only add trainings to the record. There
 *     is no "wipe and continue" path here; the reset button on the hub is the explicit way to
 *     start over, and that is a different intent from loading a backup.
 *   - **Nothing outside the catalog is accepted.** A file may contain any strings it likes;
 *     slugs this build does not know are dropped rather than written into the store, so a
 *     stale backup cannot inflate the counts or collide with a future slug.
 *   - **Anything doubtful rejects the whole file.** A wrong format tag, a newer schema, a field
 *     of the wrong shape: the import fails with a message instead of half-applying, because a
 *     partial write is the one outcome the reader cannot see.
 *
 * The module is deliberately free of DOM access — the component owns the file input and the
 * download; this owns the format, so it can be tested without a browser.
 */

export const BACKUP_FORMAT = 'grcall-progress';
/**
 * Version 2 adds the trainings' own saved sessions and the local error log. Version 1 files are
 * still read: they simply carry no sessions, so a reader who exported before this change loses
 * nothing they had put in the file.
 */
export const BACKUP_VERSION = 2;
export const BACKUP_FILENAME = 'grcall-progress.json';
export const SUPPORTED_VERSIONS = [1, 2] as const;

/** A file larger than this is not a progress record; refusing it avoids reading it at all. */
export const MAX_BACKUP_BYTES = 4 * 1024 * 1024;

export interface BackupCounts {
  opened: number;
  completed: number;
  favourites: number;
  /** Session keys carried by (or restored from) the file. */
  sessions: number;
  /** Session entries the format refused because they were malformed or oversized. */
  sessionsSkipped: number;
  /** Notes carried by (or restored from) the file. */
  notes: number;
}

export interface MergeCounts {
  opened: number;
  completed: number;
  favourites: number;
}

export interface BackupExtras {
  /** The trainings' own localStorage values, keyed by their storage keys. */
  sessions?: Record<string, string>;
  /** The local error log, included so a backup can be sent to whoever maintains the build. */
  diagnostics?: unknown[];
  /** Private notes, one per training. */
  notes?: NoteMap;
  /** The reader's weekly goal; the export timestamp is device state and is not carried. */
  goal?: { weekly: number };
}

export interface BackupEnvelope {
  format: typeof BACKUP_FORMAT;
  version: typeof BACKUP_VERSION;
  /** ISO timestamp of the export, for a reader, never used for merging. */
  exportedAt: string;
  library: LibraryState;
  sessions?: Record<string, string>;
  diagnostics?: unknown[];
  notes?: NoteMap;
  goal?: { weekly: number };
}

export type ParseBackup =
  | {
      ok: true;
      library: LibraryState;
      sessions: Record<string, string>;
      /** The file's error log, validated and ready to merge into this device's log. */
      diagnostics: DiagnosticRecord[];
      /** The file's notes, validated; the caller merges them without overwriting local text. */
      notes: NoteMap;
      /** The weekly goal the file carried, or null when it had none. */
      goalWeekly: number | null;
      counts: BackupCounts;
    }
  | { ok: false; error: string };

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * Keys a document may carry but a map here must never adopt.
 *
 * A JSON object can name `__proto__` as an own property, and copying it into a plain object a
 * different way (assignment rather than a spread) would replace that object's prototype. None
 * of these are real training slugs or session keys, so they are dropped with everything else
 * the format does not recognise.
 */
const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const isSafeKey = (key: string) => !UNSAFE_KEYS.has(key);

/** Strings only, empty entries removed, duplicates collapsed, order preserved. */
function stringList(value: unknown): string[] | null {
  if (!Array.isArray(value) || value.some((entry) => typeof entry !== 'string')) return null;
  return [...new Set((value as string[]).filter((entry) => entry.trim() !== ''))];
}

function timestamps(value: unknown): Record<string, number> | null {
  if (value === undefined) return {};
  if (!isObject(value)) return null;
  const out: Record<string, number> = {};
  for (const [slug, at] of Object.entries(value)) {
    if (!isSafeKey(slug)) continue;
    if (typeof at === 'number' && Number.isFinite(at) && at > 0) out[slug] = at;
  }
  return out;
}

/** The document written by the export button. */
export function toBackup(
  state: LibraryState,
  extras: BackupExtras = {},
  exportedAt = new Date().toISOString()
): BackupEnvelope {
  const envelope: BackupEnvelope = {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt,
    library: {
      visited: [...new Set(state.visited)],
      completed: [...new Set(state.completed)],
      completedBy: { ...state.completedBy },
      completedAt: { ...(state.completedAt ?? {}) },
      favorites: [...new Set(state.favorites)],
      lastOpened: { ...state.lastOpened },
    },
  };

  if (extras.sessions && Object.keys(extras.sessions).length > 0) envelope.sessions = extras.sessions;
  if (extras.diagnostics && extras.diagnostics.length > 0) envelope.diagnostics = extras.diagnostics;
  if (extras.notes && Object.keys(extras.notes).length > 0) envelope.notes = extras.notes;
  if (extras.goal && extras.goal.weekly > 0) envelope.goal = { weekly: extras.goal.weekly };

  return envelope;
}

export function serializeBackup(
  state: LibraryState,
  extras: BackupExtras = {},
  exportedAt?: string
): string {
  return `${JSON.stringify(toBackup(state, extras, exportedAt), null, 2)}\n`;
}

/**
 * Parse a backup that may have come from anywhere.
 *
 * `known` decides which slugs are real for this build. It is a function rather than the catalog
 * itself so the format stays testable on its own and this module does not pull 93 trainings
 * into every chunk that touches it.
 */
export function parseBackup(text: string, known: (slug: string) => boolean): ParseBackup {
  if (typeof text !== 'string' || text.trim() === '') {
    return { ok: false, error: 'The file is empty.' };
  }
  if (text.length > MAX_BACKUP_BYTES) {
    return { ok: false, error: 'The file is too large to be a GRCALL progress record.' };
  }

  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, error: 'The file is not valid JSON.' };
  }

  if (!isObject(raw)) return { ok: false, error: 'The file is not a GRCALL progress record.' };
  if (raw.format !== BACKUP_FORMAT) {
    return { ok: false, error: 'The file is not a GRCALL progress record.' };
  }
  if (!SUPPORTED_VERSIONS.includes(raw.version as (typeof SUPPORTED_VERSIONS)[number])) {
    return {
      ok: false,
      error: `The file was written by a different version of GRCALL (format ${String(raw.version)}).`,
    };
  }

  const library = raw.library;
  if (!isObject(library)) return { ok: false, error: 'The file has no progress record in it.' };

  const visited = stringList(library.visited);
  const completed = stringList(library.completed);
  const favourites = stringList(library.favorites);
  const lastOpened = timestamps(library.lastOpened);
  if (!visited || !completed || !favourites || !lastOpened) {
    return { ok: false, error: 'The progress record in this file has an unexpected shape.' };
  }

  const completedByRaw = isObject(library.completedBy) ? library.completedBy : {};
  const keep = (slug: string) => known(slug);
  const keptVisited = visited.filter(keep);
  const keptCompleted = completed.filter(keep);
  const keptFavourites = favourites.filter(keep);

  if (visited.length + completed.length + favourites.length > 0 && keptVisited.length + keptCompleted.length + keptFavourites.length === 0) {
    return { ok: false, error: 'None of the trainings in this file are in this catalog.' };
  }

  const completedBy: Record<string, CompletionSource> = {};
  const completedAtRaw = isObject(library.completedAt) ? library.completedAt : {};
  const completedAt: Record<string, number> = {};
  for (const slug of keptCompleted) {
    completedBy[slug] = completedByRaw[slug] === 'simulation' ? 'simulation' : 'self';
    const at = completedAtRaw[slug];
    completedAt[slug] = typeof at === 'number' && Number.isFinite(at) && at >= 0 ? at : 0;
  }

  const keptLastOpened: Record<string, number> = {};
  for (const [slug, at] of Object.entries(lastOpened)) if (keep(slug)) keptLastOpened[slug] = at;

  const { sessions, refused: sessionsSkipped } = readSessions(raw.sessions);
  const diagnostics = readDiagnostics(raw.diagnostics);
  const notes = readNotesPayload(raw.notes, keep);
  const goalWeekly = readGoalWeekly(raw.goal);

  return {
    ok: true,
    library: {
      visited: keptVisited,
      completed: keptCompleted,
      completedBy,
      completedAt,
      favorites: keptFavourites,
      lastOpened: keptLastOpened,
    },
    sessions,
    diagnostics,
    notes,
    goalWeekly,
    counts: {
      opened: keptVisited.length,
      completed: keptCompleted.length,
      favourites: keptFavourites.length,
      sessions: Object.keys(sessions).length,
      sessionsSkipped,
      notes: Object.keys(notes).length,
    },
  };
}

/**
 * Validate the error log carried by a file.
 *
 * Only the three record fields are kept, each clipped to the limits the recorder itself uses,
 * so an import cannot smuggle oversized strings into the local log. A malformed file simply
 * contributes no entries.
 */
function readDiagnostics(value: unknown): DiagnosticRecord[] {
  if (!Array.isArray(value)) return [];
  const out: DiagnosticRecord[] = [];
  for (const entry of value) {
    if (!isObject(entry)) continue;
    if (
      typeof entry.at !== 'string' ||
      typeof entry.message !== 'string' ||
      typeof entry.source !== 'string'
    ) {
      continue;
    }
    out.push({
      at: entry.at.slice(0, 40),
      message: entry.message.slice(0, 300),
      source: entry.source.slice(0, 120),
    });
    if (out.length === 50) break;
  }
  return out;
}

/**
 * Notes carried by a file.
 *
 * Same rules as the notes store: known slugs only, string text, a length ceiling and a count
 * ceiling. A note for a training this build does not know is dropped rather than written.
 */
function readNotesPayload(value: unknown, known: (slug: string) => boolean): NoteMap {
  if (!isObject(value)) return {};
  const notes: NoteMap = {};
  for (const [slug, entry] of Object.entries(value)) {
    if (Object.keys(notes).length >= MAX_NOTES) break;
    if (!isSafeKey(slug) || !known(slug) || !isObject(entry)) continue;
    if (typeof entry.text !== 'string' || entry.text.trim() === '') continue;
    notes[slug] = {
      text: entry.text.slice(0, MAX_NOTE_LENGTH),
      updatedAt:
        typeof entry.updatedAt === 'number' && Number.isFinite(entry.updatedAt) ? entry.updatedAt : 0,
    };
  }
  return notes;
}

function readGoalWeekly(value: unknown): number | null {
  if (!isObject(value)) return null;
  const weekly = value.weekly;
  if (typeof weekly !== 'number' || !Number.isFinite(weekly)) return null;
  return Math.min(20, Math.max(1, Math.round(weekly)));
}

/**
 * Validate the session map carried by a file.
 *
 * This is the one part of the backup that writes values the shell does not own, so it uses the
 * same key shape and size limits as the collector: no shell keys, no oversized values, no
 * non-strings. Entries that fail are counted and dropped; the rest of the file is still usable.
 */
function readSessions(value: unknown): { sessions: Record<string, string>; refused: number } {
  if (value === undefined) return { sessions: {}, refused: 0 };
  if (!isObject(value)) return { sessions: {}, refused: 0 };

  const sessions: Record<string, string> = {};
  let refused = 0;
  let total = 0;

  for (const [key, raw] of Object.entries(value)) {
    if (
      typeof raw !== 'string' ||
      !isSafeKey(key) ||
      !SESSION_KEY_PATTERN.test(key) ||
      key.startsWith('grcall:')
    ) {
      refused += 1;
      continue;
    }
    if (Object.keys(sessions).length >= MAX_SESSION_KEYS) {
      refused += 1;
      continue;
    }
    if (raw.length > MAX_SESSION_VALUE || total + raw.length > MAX_SESSION_TOTAL) {
      refused += 1;
      continue;
    }
    sessions[key] = raw;
    total += raw.length;
  }

  return { sessions, refused };
}

/**
 * Add an imported record to the one already on this device.
 *
 * Additive by construction: every list is a union, and a completion that either side says a
 * simulation reported stays reported (the stronger of the two facts). `added` counts what the
 * file brought that was not here before, so the interface can say what actually changed.
 */
export function mergeLibrary(
  current: LibraryState,
  incoming: LibraryState
): { state: LibraryState; added: MergeCounts } {
  const union = (a: string[], b: string[]) => [...a, ...b.filter((slug) => !a.includes(slug))];

  const completed = union(current.completed, incoming.completed);
  const completedBy: Record<string, CompletionSource> = {};
  for (const slug of completed) {
    const source = incoming.completedBy[slug] ?? current.completedBy[slug] ?? 'self';
    completedBy[slug] =
      current.completedBy[slug] === 'simulation' || source === 'simulation' ? 'simulation' : 'self';
  }

  const lastOpened = { ...current.lastOpened };
  for (const [slug, at] of Object.entries(incoming.lastOpened)) {
    lastOpened[slug] = Math.max(lastOpened[slug] ?? 0, at);
  }

  // A completion keeps the earliest believable time either side knows: a file exported
  // before the field existed carries 0, which must not erase a real date on this device.
  const completedAt: Record<string, number> = {};
  for (const slug of completed) {
    const mine = current.completedAt?.[slug] ?? 0;
    const theirs = incoming.completedAt?.[slug] ?? 0;
    const times = [mine, theirs].filter((at) => at > 0);
    completedAt[slug] = times.length ? Math.min(...times) : 0;
  }

  return {
    state: {
      visited: union(current.visited, incoming.visited),
      completed,
      completedBy,
      completedAt,
      favorites: union(current.favorites, incoming.favorites),
      lastOpened,
    },
    added: {
      opened: incoming.visited.filter((slug) => !current.visited.includes(slug)).length,
      completed: incoming.completed.filter((slug) => !current.completed.includes(slug)).length,
      favourites: incoming.favorites.filter((slug) => !current.favorites.includes(slug)).length,
    },
  };
}
