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

export function readErrors(): DiagnosticRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (entry): entry is DiagnosticRecord =>
          typeof entry === 'object' &&
          entry !== null &&
          typeof (entry as DiagnosticRecord).at === 'string' &&
          typeof (entry as DiagnosticRecord).message === 'string' &&
          typeof (entry as DiagnosticRecord).source === 'string'
      )
      .slice(-MAX_RECORDS);
  } catch {
    return [];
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
