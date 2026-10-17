/**
 * The trainings' own saved sessions, as data the backup can carry.
 *
 * Each of the 93 simulations writes its state under its own localStorage keys, and the file's
 * comment in the runner already says what that means: reopening a training on the same origin
 * continues where the reader left off. Without these keys a backup moves the catalog record but
 * not the actual work, so "continue" silently starts over on the new device.
 *
 * Two rules keep this from becoming a way to inject arbitrary data:
 *
 *   - only plain, namespaced keys are copied (`grcall:` is excluded; it is the shell's own
 *     record and has its own merge rules), with a length cap per value and in total;
 *   - a restore never overwrites a key that already exists. A backup is additive here for the
 *     same reason it is additive for completions: the reader can lose work by importing an old
 *     file, and that is not a surprise anyone should meet.
 */

const SHELL_PREFIX = 'grcall:';

/** Shared with the backup format so a file and a device agree on what a session key is. */
export const SESSION_KEY_PATTERN = /^[A-Za-z0-9_.:-]{1,160}$/;
export const MAX_SESSION_VALUE = 256 * 1024;
export const MAX_SESSION_TOTAL = 2 * 1024 * 1024;
export const MAX_SESSION_KEYS = 400;

/**
 * Names a plain object would adopt as its prototype instead of as an entry.
 *
 * The pattern above allows underscores, so `__proto__` passes it; a session map keyed that way
 * would either lose the entry or, with a non-string value, rewrite the map's prototype. No
 * training stores state there, so the key is refused like a malformed one everywhere a session
 * map is built or restored.
 */
const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/** A key that may be copied between a device and a backup file. */
export function isSessionKey(key: string): boolean {
  return SESSION_KEY_PATTERN.test(key) && !key.startsWith(SHELL_PREFIX) && !UNSAFE_KEYS.has(key);
}

export interface SessionSnapshot {
  keys: Record<string, string>;
  /** Bytes-ish size of the values, for the export message. */
  chars: number;
  /** Keys that looked like training state but were too large or malformed. */
  skipped: number;
}

/**
 * Snapshot the trainings' keys currently in storage.
 *
 * Reading `localStorage` can throw in private mode; a snapshot then legitimately comes back
 * empty rather than failing the export, because the record itself may still be exportable.
 */
export function collectSessions(): SessionSnapshot {
  const keys: Record<string, string> = {};
  let chars = 0;
  let skipped = 0;

  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (!key) continue;
      if (key.startsWith(SHELL_PREFIX)) continue;
      if (!isSessionKey(key)) {
        skipped += 1;
        continue;
      }
      const value = window.localStorage.getItem(key);
      if (value === null) continue;
      if (
        value.length > MAX_SESSION_VALUE ||
        chars + value.length > MAX_SESSION_TOTAL ||
        Object.keys(keys).length >= MAX_SESSION_KEYS
      ) {
        skipped += 1;
        continue;
      }
      keys[key] = value;
      chars += value.length;
    }
  } catch {
    return { keys: {}, chars: 0, skipped: 0 };
  }

  return { keys, chars, skipped };
}

/**
 * Remove every saved training session from this origin.
 *
 * "Reset my progress" used to clear only the catalog record, so reopening a training resumed
 * the old run and the reader could not tell why. Only keys that look like training state are
 * touched; the shell's own `grcall:` record has its own reset and is never removed here.
 */
export function clearSessions(): number {
  let removed = 0;
  try {
    const keys: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && isSessionKey(key)) keys.push(key);
    }
    for (const key of keys) {
      window.localStorage.removeItem(key);
      removed += 1;
    }
  } catch {
    /* Storage unavailable: there is nothing to clear. */
  }
  return removed;
}

export interface RestoreResult {
  written: number;
  kept: number;
  refused: number;
}

/**
 * Write the sessions from a backup, leaving existing keys alone.
 *
 * `kept` counts keys the device already had, `refused` counts keys/values that failed the
 * same checks used on export (or the quota). Both are reported so the interface can tell the
 * reader precisely what happened instead of claiming a full restore.
 */
export function restoreSessions(sessions: Record<string, string> | undefined): RestoreResult {
  const result: RestoreResult = { written: 0, kept: 0, refused: 0 };
  if (!sessions) return result;

  let total = 0;
  for (const [key, value] of Object.entries(sessions)) {
    if (!isSessionKey(key) || typeof value !== 'string') {
      result.refused += 1;
      continue;
    }
    // The export caps the number of keys; a hand-made file must meet the same limit, or a
    // 2 MB map of tiny values could become hundreds of thousands of writes and fill the quota.
    if (result.written + result.kept >= MAX_SESSION_KEYS) {
      result.refused += 1;
      continue;
    }
    if (value.length > MAX_SESSION_VALUE || total + value.length > MAX_SESSION_TOTAL) {
      result.refused += 1;
      continue;
    }
    try {
      if (window.localStorage.getItem(key) !== null) {
        result.kept += 1;
        continue;
      }
      window.localStorage.setItem(key, value);
      result.written += 1;
      total += value.length;
    } catch {
      result.refused += 1;
    }
  }

  return result;
}
