import { useEffect, useState } from 'react';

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

export interface LibraryState {
  /** Slugs of trainings the learner has opened at least once. */
  visited: string[];
  /** Slugs the learner explicitly marked as finished. */
  completed: string[];
  /** Slugs pinned to the top of the catalog. */
  favorites: string[];
  /** Slug -> epoch ms of the most recent launch. */
  lastOpened: Record<string, number>;
}

const EMPTY: LibraryState = { visited: [], completed: [], favorites: [], lastOpened: {} };

function read(): LibraryState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<LibraryState>;
    return {
      visited: Array.isArray(parsed.visited) ? parsed.visited : [],
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      lastOpened: parsed.lastOpened && typeof parsed.lastOpened === 'object' ? parsed.lastOpened : {},
    };
  } catch {
    return EMPTY;
  }
}

function write(next: LibraryState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* Private mode or a full quota: learner state is best-effort, never fatal. */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

const toggle = (list: string[], slug: string) =>
  list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];

export const library = {
  get: read,
  markOpened(slug: string) {
    const state = read();
    write({
      ...state,
      visited: state.visited.includes(slug) ? state.visited : [...state.visited, slug],
      lastOpened: { ...state.lastOpened, [slug]: Date.now() },
    });
  },
  toggleFavorite(slug: string) {
    const state = read();
    write({ ...state, favorites: toggle(state.favorites, slug) });
  },
  toggleCompleted(slug: string) {
    const state = read();
    write({ ...state, completed: toggle(state.completed, slug) });
  },
  reset() {
    write(EMPTY);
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
