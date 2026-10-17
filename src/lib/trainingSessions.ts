import { TRAININGS_BY_SLUG } from '../data/catalog';

/**
 * The answers a training has saved for itself.
 *
 * `sessionStore.ts` collects these keys for a backup, but the hub could not attribute any key
 * to a training: opening a route only proves it was opened. The catalog now carries the literal
 * storage keys each simulation writes (scanned from its sources at build time), so the shell
 * can honestly say "this training has saved work" and can clear exactly that training.
 *
 * Nothing is inferred. A training with no reviewed keys simply reports no saved session.
 */

export function sessionKeysFor(slug: string): string[] {
  return TRAININGS_BY_SLUG.get(slug)?.sessionKeys ?? [];
}

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function savedSessionKeys(slug: string): string[] {
  return sessionKeysFor(slug).filter((key) => safeGet(key) !== null);
}

export function hasSavedSession(slug: string): boolean {
  return savedSessionKeys(slug).length > 0;
}

export function savedSessionCount(slug: string): number {
  return savedSessionKeys(slug).length;
}

/** Remove only this training's own keys; returns how many existed. */
export function clearSavedSession(slug: string): number {
  let removed = 0;
  for (const key of sessionKeysFor(slug)) {
    try {
      if (window.localStorage.getItem(key) === null) continue;
      window.localStorage.removeItem(key);
      removed += 1;
    } catch {
      /* Storage unavailable: nothing to clear. */
    }
  }
  return removed;
}
