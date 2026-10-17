import { useState } from 'react';
import { Download, Upload } from 'lucide-react';
import { TRAININGS } from '../data/catalog';
import { library, useLibrary } from '../lib/library';
import { readErrors } from '../lib/diagnostics';
import { BACKUP_FILENAME, MAX_BACKUP_BYTES, parseBackup, serializeBackup } from '../lib/progressBackup';
import { collectSessions, restoreSessions } from '../lib/sessionStore';

/**
 * Export and restore the one record GRCALL keeps.
 *
 * The whole system is deliberately serverless, which means progress is one localStorage key in
 * one browser. This panel is the escape hatch: a JSON file the reader owns. It says plainly
 * that importing merges rather than replaces, because a "restore" that silently deleted what
 * was on the device would be the worst possible surprise in a feature meant to prevent loss.
 */

const KNOWN = new Set(TRAININGS.map((training) => training.slug));

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function ProgressBackup() {
  const lib = useLibrary();
  const [status, setStatus] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null);

  const exportProgress = () => {
    // The file carries three things: the catalog record, the trainings' own saved sessions, and
    // the local error log. All three are on this device; none of them is sent anywhere.
    const sessions = collectSessions();
    const text = serializeBackup(lib, { sessions: sessions.keys, diagnostics: readErrors() });
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = BACKUP_FILENAME;
    document.body.appendChild(link);
    link.click();
    link.remove();
    // The browser has taken the blob by the time the click returns; revoking later is enough
    // and avoids a race in browsers that read it asynchronously.
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    const sessionCount = Object.keys(sessions.keys).length;
    setStatus({
      tone: 'ok',
      text: `Saved ${plural(lib.completed.length, 'completion')}, ${plural(
        lib.visited.length,
        'opened training'
      )}${
        sessionCount ? ` and ${plural(sessionCount, 'saved session')}` : ''
      } to ${BACKUP_FILENAME}. The file stays on your device.`,
    });
  };

  const importFile = async (file: File) => {
    // Checked before reading: a multi-gigabyte "backup" should never be loaded into memory.
    if (file.size > MAX_BACKUP_BYTES) {
      setStatus({ tone: 'error', text: 'That file is too large to be a GRCALL progress record.' });
      return;
    }

    let text: string;
    try {
      text = await file.text();
    } catch {
      setStatus({ tone: 'error', text: 'That file could not be read.' });
      return;
    }

    const parsed = parseBackup(text, (slug) => KNOWN.has(slug));
    if (!parsed.ok) {
      setStatus({ tone: 'error', text: parsed.error });
      return;
    }

    // Sessions first: they are the actual work, and they only fill keys that are absent.
    const restored = restoreSessions(parsed.sessions);
    const added = library.mergeBackup(parsed.library);
    const parts = [
      added.completed ? plural(added.completed, 'completion') : '',
      added.opened ? plural(added.opened, 'opened training') : '',
      added.favourites ? plural(added.favourites, 'favourite') : '',
      restored.written ? plural(restored.written, 'saved session') : '',
    ].filter(Boolean);

    const notes: string[] = [];
    if (restored.kept) notes.push(`${plural(restored.kept, 'session')} already here, left untouched`);
    if (restored.refused || parsed.counts.sessionsSkipped) {
      notes.push(
        `${plural(
          restored.refused + parsed.counts.sessionsSkipped,
          'session entry'
        )} could not be restored`
      );
    }

    setStatus({
      tone: 'ok',
      text: parts.length
        ? `Added ${parts.join(', ')}. Nothing already on this device was removed${
            notes.length ? `; ${notes.join('; ')}.` : '.'
          }`
        : `That file had nothing this browser did not already have — ${plural(
            parsed.counts.completed,
            'completion'
          )} in the file, nothing changed${notes.length ? ` (${notes.join('; ')})` : ''}.`,
    });
  };

  return (
    <section
      aria-labelledby="backup-heading"
      className="mt-16 border-4 border-black rounded-2xl bg-white p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
    >
      <h2 id="backup-heading" className="font-heading text-2xl font-black uppercase mb-3">
        Keep your progress
      </h2>
      <p className="font-bold text-black/70 max-w-3xl mb-5">
        Your record lives in this browser and nowhere else, so clearing site data or moving to
        another computer loses it. Export writes it to a JSON file you keep — the catalog record,
        each training&rsquo;s own saved session, and the local error log. Importing a file
        <strong> adds</strong> all of it to what is already here, keeps existing sessions as they
        are, and never removes anything.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={exportProgress}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-black bg-[#2dd4bf] font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-none transition-all"
        >
          <Download className="w-4 h-4" /> Export progress
        </button>

        <label
          htmlFor="progress-backup-file"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-black bg-white font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#ffdc58] cursor-pointer transition-colors focus-within:outline focus-within:outline-4 focus-within:outline-black"
        >
          <Upload className="w-4 h-4" /> Import a backup
        </label>
        <input
          id="progress-backup-file"
          type="file"
          accept="application/json,.json"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void importFile(file);
            // Allow choosing the same file again after an error.
            event.target.value = '';
          }}
        />
      </div>

      {status && (
        <p
          role="status"
          aria-live="polite"
          className={`mt-4 font-bold text-sm border-4 border-black rounded-xl p-3 ${
            status.tone === 'error' ? 'bg-[#ff6b6b] text-white' : 'bg-[#ffdc58]'
          }`}
        >
          {status.text}
        </p>
      )}
    </section>
  );
}
