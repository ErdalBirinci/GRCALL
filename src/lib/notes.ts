import { useEffect, useState } from 'react';

/**
 * Private notes, one per training.
 *
 * The trainings have their own note fields, but those live inside each simulation's state:
 * they are hard to find again and disappear from the hub. These notes belong to the shell,
 * survive a training being rebuilt, travel in the backup file, and are never sent anywhere.
 *
 * A note is stored as `{ text, updatedAt }` under one namespaced key. Reads are defensive:
 * a corrupt record behaves like "no notes" rather than breaking the hub, and the backup
 * importer is the only other writer, through `importNotes`.
 */

const STORAGE_KEY = 'grcall:notes:v1';
const CHANGE_EVENT = 'grcall:notes';
const MAX_SLUG = 160;

/** A note is a study aid, not a document store. */
export const MAX_NOTE_LENGTH = 20_000;
export const MAX_NOTES = 400;

export interface StoredNote {
  text: string;
  /** Epoch ms; 0 is possible for a note imported from a file without one. */
  updatedAt: number;
}

export type NoteMap = Record<string, StoredNote>;

const clip = (text: string) =>
  text.length > MAX_NOTE_LENGTH ? text.slice(0, MAX_NOTE_LENGTH) : text;

/**
 * Slugs a note map may not hold under.
 *
 * Notes are read from storage and from imported files, so the key is attacker-controlled in
 * both cases. Assigning one of these to a plain object writes its prototype rather than an
 * entry; no training has such a slug, so they are ignored like any other unknown slug.
 */
const UNSAFE_SLUGS = new Set(['__proto__', 'constructor', 'prototype']);
const isSafeSlug = (slug: string) => !UNSAFE_SLUGS.has(slug);

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(notes: NoteMap): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    /* Storage full or blocked: the editor still keeps the text in memory for this visit. */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function readNotes(): NoteMap {
  const raw = safeGet(STORAGE_KEY);
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return {};
    const out: NoteMap = {};
    for (const [slug, value] of Object.entries(parsed)) {
      if (slug.length === 0 || slug.length > MAX_SLUG || !isSafeSlug(slug)) continue;
      if (typeof value !== 'object' || value === null) continue;
      const { text, updatedAt } = value as { text?: unknown; updatedAt?: unknown };
      if (typeof text !== 'string' || text.trim() === '') continue;
      out[slug] = {
        text: clip(text),
        updatedAt: typeof updatedAt === 'number' && Number.isFinite(updatedAt) ? updatedAt : 0,
      };
    }
    return out;
  } catch {
    return {};
  }
}

export function noteFor(slug: string): StoredNote | null {
  return readNotes()[slug] ?? null;
}

export function saveNote(slug: string, text: string): void {
  const notes = readNotes();
  const trimmed = clip(text);
  if (trimmed.trim() === '') {
    if (!(slug in notes)) return;
    delete notes[slug];
  } else {
    if (!(slug in notes) && Object.keys(notes).length >= MAX_NOTES) return;
    notes[slug] = { text: trimmed, updatedAt: Date.now() };
  }
  write(notes);
}

export function clearNote(slug: string): void {
  const notes = readNotes();
  if (!(slug in notes)) return;
  delete notes[slug];
  write(notes);
}

/**
 * Merge notes from a backup.
 *
 * Additive like the rest of the importer: an existing note on this device wins, because the
 * reader may have written it after exporting. Only slugs with no local text are filled.
 */
export function importNotes(incoming: NoteMap): number {
  const notes = readNotes();
  let added = 0;
  for (const [slug, note] of Object.entries(incoming)) {
    if (slug.length === 0 || slug.length > MAX_SLUG || !isSafeSlug(slug)) continue;
    if (typeof note?.text !== 'string' || note.text.trim() === '') continue;
    if ((notes[slug]?.text ?? '').trim() !== '') continue;
    if (Object.keys(notes).length >= MAX_NOTES) break;
    notes[slug] = { text: clip(note.text), updatedAt: Number.isFinite(note.updatedAt) ? note.updatedAt : 0 };
    added += 1;
  }
  if (added > 0) write(notes);
  return added;
}

export interface NoteEntry {
  slug: string;
  text: string;
  updatedAt: number;
}

/** Newest first, so a notes panel opens on what was last touched. */
export function noteEntries(notes: NoteMap = readNotes()): NoteEntry[] {
  return Object.entries(notes)
    .map(([slug, note]) => ({ slug, text: note.text, updatedAt: note.updatedAt }))
    .sort((a, b) => b.updatedAt - a.updatedAt);
}

/** Search note text and the training's title; returns the same shape, newest first. */
export function searchNotes(
  notes: NoteMap,
  query: string,
  titleFor: (slug: string) => string
): NoteEntry[] {
  const needle = query.trim().toLowerCase();
  const entries = noteEntries(notes);
  if (needle === '') return entries;
  return entries.filter(
    (entry) =>
      entry.text.toLowerCase().includes(needle) ||
      titleFor(entry.slug).toLowerCase().includes(needle)
  );
}

/**
 * The whole notes file as Markdown.
 *
 * One heading per training, the date it was last edited, then the text unchanged. Nothing is
 * reflowed or summarised: a note is the reader's own words.
 */
export function notesToMarkdown(
  notes: NoteMap,
  titleFor: (slug: string) => string,
  exportedAt = new Date()
): string {
  const entries = noteEntries(notes);
  const lines = [
    '# GRCALL notes',
    '',
    `Exported ${exportedAt.toISOString().slice(0, 10)}. Private notes, stored on the device that wrote them.`,
    '',
  ];
  for (const entry of entries) {
    lines.push(`## ${titleFor(entry.slug)}`);
    if (entry.updatedAt > 0) {
      lines.push('', `_Last edited ${new Date(entry.updatedAt).toISOString().slice(0, 10)}_`);
    }
    lines.push('', entry.text, '');
  }
  return `${lines.join('\n').trimEnd()}\n`;
}

export function useNotes(): NoteMap {
  const [notes, setNotes] = useState<NoteMap>(() =>
    typeof window === 'undefined' ? {} : readNotes()
  );

  useEffect(() => {
    const sync = () => setNotes(readNotes());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return notes;
}
