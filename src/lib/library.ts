import { useEffect, useState } from 'react';
import { recordError } from './diagnostics';
import { mergeLibrary } from './progressBackup';

/**
 * Per-user training library.
 *
 * GRCALL has no backend: the shell is a static bundle, so learner state lives in
 * localStorage under a single namespaced key. All reads go through one store so every
 * consumer (catalog grid, cards, runner chrome) stays in sync through a subscribe/notify
 * pair instead of polling.
 */

const STORAGE_KEY = 'grcall:library:v1';
const CHANGE_EVENT = 'grcall:library';
const HEALTH_EVENT = 'grcall:storage-health';

/**
 * Whether this browser is accepting the record.
 *
 * Every write used to be wrapped in a comment that said learner state is "best-effort, never
 * fatal" — true for the code, false for the reader, who was told nothing when a full quota or
 * a private window silently discarded a completion. The store now reports its health so the
 * interface can say it, once, instead of pretending the save worked.
 */
export interface StorageHealth {
  ok: boolean;
  /** Epoch ms of the last write attempt, 0 before the first one. */
  at: number;
}

let health: StorageHealth = { ok: true, at: 0 };

function publishHealth(ok: boolean) {
  const changed = health.ok !== ok;
  health = { ok, at: Date.now() };
  if (changed) window.dispatchEvent(new Event(HEALTH_EVENT));
}

export function storageHealth(): StorageHealth {
  return health;
}

export function useStorageHealth(): StorageHealth {
  const [state, setState] = useState<StorageHealth>(() => health);

  useEffect(() => {
    const sync = () => setState(health);
    window.addEventListener(HEALTH_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(HEALTH_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return state;
}

/**
 * Where a completion came from: the reader clicked "Mark complete", or a simulation reported
 * finishing on its own. The distinction is shown in the runner and the printable record, so
 * the interface never presents the shell's observation as the learner's assertion or vice versa.
 */
export type CompletionSource = 'self' | 'simulation';

export interface LibraryState {
  /** Slugs of trainings the learner has opened at least once. */
  visited: string[];
  /** Slugs the learner marked as finished, or a simulation reported as finished. */
  completed: string[];
  /** Slug -> how that completion was recorded. Older states default to `self`. */
  completedBy: Record<string, CompletionSource>;
  /** Slug -> epoch ms of the completion; 0 for records written before this field existed. */
  completedAt: Record<string, number>;
  /** Slugs pinned to the top of the catalog. */
  favorites: string[];
  /** Slug -> epoch ms of the most recent launch. */
  lastOpened: Record<string, number>;
}

const EMPTY: LibraryState = {
  visited: [],
  completed: [],
  completedBy: {},
  completedAt: {},
  favorites: [],
  lastOpened: {},
};

let corruptRecordReported = false;

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    publishHealth(false);
    return null;
  }
}

function parse(raw: string | null): LibraryState {
  if (!raw) return EMPTY;

  try {
    const parsed = JSON.parse(raw) as Partial<LibraryState>;
    const completed = Array.isArray(parsed.completed) ? parsed.completed : [];
    const stored = parsed.completedBy && typeof parsed.completedBy === 'object' ? parsed.completedBy : {};
    // A completion with no recorded source predates this field: the reader marked it.
    const completedBy: Record<string, CompletionSource> = {};
    const completedAt: Record<string, number> = {};
    const storedAt =
      parsed.completedAt && typeof parsed.completedAt === 'object' ? parsed.completedAt : {};
    for (const slug of completed) {
      completedBy[slug] = stored[slug] === 'simulation' ? 'simulation' : 'self';
      const at = (storedAt as Record<string, unknown>)[slug];
      completedAt[slug] = typeof at === 'number' && Number.isFinite(at) ? at : 0;
    }
    return {
      visited: Array.isArray(parsed.visited) ? parsed.visited : [],
      completed,
      completedBy,
      completedAt,
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      lastOpened: parsed.lastOpened && typeof parsed.lastOpened === 'object' ? parsed.lastOpened : {},
    };
  } catch {
    // A corrupt record is a real loss, and silence was the old behaviour. Report it once so the
    // shell can show the storage warning instead of quietly starting from zero every visit.
    if (!corruptRecordReported) {
      corruptRecordReported = true;
      publishHealth(false);
      recordError('The saved progress record could not be parsed.', 'storage');
    }
    return EMPTY;
  }
}

function read(): LibraryState {
  return parse(readRaw());
}

/** Write and say whether the browser accepted it. */
function write(next: LibraryState): boolean {
  let saved = false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    publishHealth(true);
    saved = true;
  } catch {
    publishHealth(false);
    recordError('Progress could not be saved to this browser (storage full or blocked).', 'storage');
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
  return saved;
}

/**
 * Read-modify-write with a compare-and-swap guard.
 *
 * Every mutation used to write a whole snapshot built from an earlier read, so two tabs acting
 * together could silently drop one change (last write wins). Here the raw record is re-read
 * immediately before writing; if another tab changed it in between, the mutation is recomputed
 * from the newer state instead of overwriting it. Three attempts is far more than a real pair
 * of tabs needs, and gives up rather than fighting.
 */
function mutate(apply: (state: LibraryState) => LibraryState): boolean {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const before = readRaw();
    const next = apply(parse(before));
    if (readRaw() !== before) continue;
    return write(next);
  }
  return false;
}

const toggle = (list: string[], slug: string) =>
  list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];

export const library = {
  get: read,
  markOpened(slug: string) {
    return mutate((state) => ({
      ...state,
      visited: state.visited.includes(slug) ? state.visited : [...state.visited, slug],
      lastOpened: { ...state.lastOpened, [slug]: Date.now() },
    }));
  },
  toggleFavorite(slug: string) {
    return mutate((state) => ({ ...state, favorites: toggle(state.favorites, slug) }));
  },
  toggleCompleted(slug: string) {
    return mutate((state) => {
      const completed = toggle(state.completed, slug);
      const completedBy = { ...state.completedBy };
      const completedAt = { ...state.completedAt };
      if (completed.includes(slug)) {
        if (completedBy[slug] === undefined) completedAt[slug] = Date.now();
        completedBy[slug] = 'self';
      } else {
        delete completedBy[slug];
        delete completedAt[slug];
      }
      return { ...state, completed, completedBy, completedAt };
    });
  },
  /**
   * Record a completion the training itself reported. Returns true when the store changed, so
   * a polling caller can stop writing once the fact is on record.
   */
  completeFromSimulation(slug: string) {
    const state = read();
    if (state.completed.includes(slug) && state.completedBy[slug] === 'simulation') return false;
    return mutate((current) => ({
      ...current,
      completed: current.completed.includes(slug) ? current.completed : [...current.completed, slug],
      completedBy: { ...current.completedBy, [slug]: 'simulation' },
      completedAt: { ...current.completedAt, [slug]: current.completedAt[slug] || Date.now() },
    }));
  },
  /**
   * Merge a validated backup into this device's record. Additive only: the store keeps every
   * training it already had, and the return value says what the file added so the interface
   * can report the change instead of silently rewriting progress.
   */
  mergeBackup(incoming: LibraryState): {
    opened: number;
    completed: number;
    favourites: number;
    /** False when the browser refused the write, so the caller must not report success. */
    saved: boolean;
  } {
    const { state, added } = mergeLibrary(read(), incoming);
    const saved = write(state);
    return { ...added, saved };
  },
  reset() {
    return write(EMPTY);
  },
};

export function useLibrary(): LibraryState {
  const [state, setState] = useState<LibraryState>(() =>
    typeof window === 'undefined' ? EMPTY : read()
  );

  useEffect(() => {
    const sync = () => setState(read());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return state;
}
