/**
 * A small, local record of what went wrong.
 *
 * GRCALL has no server and no telemetry — that is the point. The cost is that a broken
 * training, a failed storage write or a crash in the shell leaves no trace anywhere. This
 * module keeps the last few failures in localStorage so they can be inspected on the device
 * (and travel inside the progress backup), which is the only place they can go without
 * contradicting the privacy claim.
 *
 * It is deliberately tiny and defensive: recording an error must never throw, never recurse
 * into itself when storage is already failing, and never grow without bound.
 */

const STORAGE_KEY = 'grcall:errors:v1';
const MAX_RECORDS = 50;
const MAX_MESSAGE = 300;
const MAX_SOURCE = 120;

export interface DiagnosticRecord {
  /** ISO timestamp. */
  at: string;
  message: string;
  /** Where it came from: a route name, 'window', 'unhandledrejection', 'storage'… */
  source: string;
}

function clip(value: unknown, limit: number): string {
  const text = typeof value === 'string' ? value : String(value ?? '');
  return text.length > limit ? `${text.slice(0, limit - 1)}…` : text;
}

/** Append one record. Never throws; a failing recorder is silent by design. */
export function recordError(message: unknown, source = 'app'): void {
  try {
    const records = readErrors();
    records.push({
      at: new Date().toISOString(),
      message: clip(message, MAX_MESSAGE),
      source: clip(source, MAX_SOURCE),
    });
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records.slice(-MAX_RECORDS)));
  } catch {
    /* If storage is unavailable there is nowhere to keep the record; drop it. */
  }
}

function isRecord(entry: unknown): entry is DiagnosticRecord {
  return (
    typeof entry === 'object' &&
    entry !== null &&
    typeof (entry as DiagnosticRecord).at === 'string' &&
    typeof (entry as DiagnosticRecord).message === 'string' &&
    typeof (entry as DiagnosticRecord).source === 'string'
  );
}

export function readErrors(): DiagnosticRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isRecord).slice(-MAX_RECORDS);
  } catch {
    return [];
  }
}

/**
 * Add log entries from a backup to this device's log.
 *
 * The export has always carried the log, but the import used to drop it, so the panel's claim
 * that a file holds "the local error log" was only half true. Entries are validated and
 * deduplicated by their full identity, the same 50-record cap applies, and a storage failure
 * simply leaves the log untouched. Returns how many entries were new.
 */
export function mergeErrors(records: unknown[]): number {
  try {
    const merged = readErrors();
    const seen = new Set(merged.map((entry) => `${entry.at}\u0000${entry.source}\u0000${entry.message}`));
    let added = 0;
    for (const entry of records) {
      if (!isRecord(entry)) continue;
      const key = `${entry.at}\u0000${entry.source}\u0000${entry.message}`;
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push({
        at: clip(entry.at, 40),
        message: clip(entry.message, MAX_MESSAGE),
        source: clip(entry.source, MAX_SOURCE),
      });
      added += 1;
    }
    if (added > 0) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged.slice(-MAX_RECORDS)));
    }
    return added;
  } catch {
    return 0;
  }
}

export function clearErrors(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* Nothing to do. */
  }
}

let installed = false;

/**
 * Capture uncaught errors and rejected promises once per document.
 *
 * Cross-origin script errors arrive as "Script error." with no detail; that is still worth
 * recording next to the moment it happened, because the alternative is an empty console on a
 * reader's machine and no way to ask what broke.
 */
export function installErrorCapture(): void {
  if (installed || typeof window === 'undefined') return;
  installed = true;

  window.addEventListener('error', (event) => {
    const message = event.error instanceof Error ? event.error.message : event.message;
    recordError(message || 'Unknown error', event.filename ? `window:${event.filename}` : 'window');
  });

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason;
    recordError(reason instanceof Error ? reason.message : reason, 'unhandledrejection');
  });
}
