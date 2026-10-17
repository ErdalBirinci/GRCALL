import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Import } from 'lucide-react';
import { TRAININGS_BY_SLUG } from '../data/catalog';
import { applyImport } from '../lib/applyImport';
import { useFocusTrap } from '../lib/focusTrap';
import { useLocale } from '../lib/i18n';
import { navigate } from '../lib/router';
import { decodeTransfer, clearTransferHash } from '../lib/transfer';
import type { ParseBackup } from '../lib/progressBackup';

interface Props {
  token: string;
  /** Unmounts the dialog; the caller owns whether a transfer was pending. */
  onDone: () => void;
}

/**
 * The receiving end of a transfer link.
 *
 * A token is data from a URL, so it gets the file-import treatment: validate with `parseBackup`,
 * show what it would add, and merge only after the reader confirms. Nothing is applied on load.
 */
export function TransferImport({ token, onDone }: Props) {
  const { t } = useLocale();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [parsed, setParsed] = useState<ParseBackup | null>(null);
  const [message, setMessage] = useState('');
  useFocusTrap(dialogRef);

  useEffect(() => {
    let cancelled = false;
    decodeTransfer(token, (slug) => TRAININGS_BY_SLUG.has(slug))
      .then((result) => {
        if (!cancelled) setParsed(result);
      })
      .catch(() => {
        if (!cancelled) setParsed({ ok: false, error: t('The transfer link is not valid.') });
      });
    return () => {
      cancelled = true;
    };
  }, [token, t]);

  const close = () => {
    clearTransferHash();
    onDone();
  };

  const confirm = () => {
    if (!parsed?.ok) return;
    const applied = applyImport(parsed);
    if (!applied.saved) {
      setMessage(t('The record could not be saved; storage may be blocked.'));
      return;
    }
    setMessage(
      t('Imported {completed} completion(s), {notes} note(s) and {sessions} saved session(s).', {
        completed: applied.completed,
        notes: applied.notes,
        sessions: applied.sessions,
      })
    );
    clearTransferHash();
    navigate('/trainings');
    window.setTimeout(onDone, 1200);
  };

  return (
    <div className="fixed inset-0 z-[75] bg-black/60 p-4 grid place-items-center">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="transfer-import-title"
        className="w-full max-w-md bg-[#fdfbf7] border-4 border-black rounded-2xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] p-6"
      >
        <h2 id="transfer-import-title" className="font-heading text-2xl font-black uppercase flex items-center gap-2">
          <Import className="w-6 h-6" /> {t('Import progress from this link?')}
        </h2>

        {!parsed ? (
          <p role="status" className="mt-4 text-sm font-bold text-black/60">
            {t('Checking')}…
          </p>
        ) : !parsed.ok ? (
          <p role="alert" className="mt-4 flex items-start gap-2 rounded-lg border-2 border-black bg-[#ff6b6b] text-white p-3 text-sm font-bold">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" /> {parsed.error}
          </p>
        ) : (
          <>
            <p className="mt-4 text-sm font-bold text-black/70">
              {t('This link adds to what is already here and never removes anything.')}
            </p>
            <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                [t('Completed'), parsed.counts.completed],
                [t('Notes'), parsed.counts.notes],
                [t('Saved work'), parsed.counts.sessions],
              ].map(([label, value]) => (
                <div key={String(label)} className="border-2 border-black rounded-lg bg-white p-2">
                  <dt className="text-[9px] font-black uppercase tracking-widest text-black/70">{label}</dt>
                  <dd className="font-heading text-2xl font-black">{value}</dd>
                </div>
              ))}
            </dl>
          </>
        )}

        {message && (
          <p role="status" className="mt-4 text-sm font-bold">
            {message}
          </p>
        )}

        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={close}
            className="px-4 py-2.5 rounded-xl border-2 border-black bg-white font-black text-xs uppercase tracking-widest"
          >
            {t('Not now')}
          </button>
          {parsed?.ok && (
            <button
              type="button"
              onClick={confirm}
              className="px-4 py-2.5 rounded-xl border-2 border-black bg-[#2dd4bf] font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
            >
              {t('Import and merge')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
