import { useState } from 'react';
import { Download, Smartphone, Upload } from 'lucide-react';
import { TRAININGS } from '../data/catalog';
import { applyImport } from '../lib/applyImport';
import { exportProgressRecord } from '../lib/exportProgress';
import { useLocale } from '../lib/i18n';
import { useLibrary } from '../lib/library';
import { MAX_BACKUP_BYTES, parseBackup } from '../lib/progressBackup';
import { TransferDialog } from './TransferDialog';

/**
 * Export and restore the one record GRCALL keeps.
 *
 * The whole system is deliberately serverless, which means progress is one localStorage key in
 * one browser. This panel is the escape hatch: a JSON file the reader owns. It says plainly
 * that importing merges rather than replaces, because a "restore" that silently deleted what
 * was on the device would be the worst possible surprise in a feature meant to prevent loss.
 */

const KNOWN = new Set(TRAININGS.map((training) => training.slug));

export function ProgressBackup() {
  const lib = useLibrary();
  const { t } = useLocale();
  const [status, setStatus] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null);
  const [transfer, setTransfer] = useState(false);

  const exportProgress = () => {
    const summary = exportProgressRecord(lib);
    setStatus({
      tone: 'ok',
      text: t(
        'Saved {completed} completion(s), {opened} opened training(s) and your notes to {filename}. The file stays on your device.',
        {
          completed: summary.completed,
          opened: summary.opened,
          filename: summary.filename,
        }
      ),
    });
  };

  const importFile = async (file: File) => {
    // Checked before reading: a multi-gigabyte "backup" should never be loaded into memory.
    if (file.size > MAX_BACKUP_BYTES) {
      setStatus({ tone: 'error', text: t('That file is too large to be a GRCALL progress record.') });
      return;
    }

    let text: string;
    try {
      text = await file.text();
    } catch {
      setStatus({ tone: 'error', text: t('That file could not be read.') });
      return;
    }

    const parsed = parseBackup(text, (slug) => KNOWN.has(slug));
    if (!parsed.ok) {
      setStatus({ tone: 'error', text: parsed.error });
      return;
    }

    const applied = applyImport(parsed);

    // A refused write is the one outcome that must never be dressed up as a success: the
    // storage warning would contradict this message, and a reload would show nothing added.
    if (!applied.saved) {
      setStatus({
        tone: 'error',
        text: t(
          'The file was valid, but this browser refused to save the record. Storage may be full or blocked.'
        ),
      });
      return;
    }

    if (
      applied.completed + applied.opened + applied.notes + applied.sessions + applied.errors ===
      0
    ) {
      setStatus({
        tone: 'ok',
        text: t('That file had nothing this browser did not already have.'),
      });
      return;
    }

    setStatus({
      tone: 'ok',
      text: `${t(
        'Imported {completed} completion(s), {opened} opened training(s), {notes} note(s) and {sessions} saved session(s).',
        {
          completed: applied.completed,
          opened: applied.opened,
          notes: applied.notes,
          sessions: applied.sessions,
        }
      )} ${t('Nothing already on this device was removed.')}`,
    });
  };

  return (
    <>
      <section
        aria-labelledby="backup-heading"
        className="mt-16 border-4 border-black rounded-2xl bg-white p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
      >
        <h2 id="backup-heading" className="font-heading text-2xl font-black uppercase mb-3">
          {t('Keep your progress')}
        </h2>
        <p className="font-bold text-black/70 max-w-3xl mb-5">
          {t(
            'Your record lives in this browser and nowhere else, so clearing site data or moving to another computer loses it. Export writes it to a JSON file you keep — the catalog record, each training’s own saved session, your private notes, the weekly goal, and the local error log. Importing a file adds all of it to what is already here, keeps existing sessions and notes as they are, and never removes anything.'
          )}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={exportProgress}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-black bg-[#2dd4bf] font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            <Download className="w-4 h-4" /> {t('Export progress')}
          </button>

          <label
            htmlFor="progress-backup-file"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-black bg-white font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#ffdc58] cursor-pointer transition-colors focus-within:outline focus-within:outline-4 focus-within:outline-black"
          >
            <Upload className="w-4 h-4" /> {t('Import a backup')}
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

          <button
            type="button"
            onClick={() => setTransfer(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-black bg-white font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#ffdc58] transition-colors"
          >
            <Smartphone className="w-4 h-4" /> {t('Move to another device')}
          </button>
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

      {transfer && <TransferDialog onClose={() => setTransfer(false)} />}
    </>
  );
}
