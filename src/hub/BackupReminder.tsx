import { useState } from 'react';
import { Download, HardDrive, X } from 'lucide-react';
import { exportProgressRecord } from '../lib/exportProgress';
import { backupAdvice, useGoal } from '../lib/goal';
import { useLocale } from '../lib/i18n';
import { useLibrary } from '../lib/library';

/**
 * A warning, not a gate.
 *
 * The record is one cleared browser away from gone; the panel already offers an export, but it
 * sits far down the page and only appears to a reader who scrolls. This reminder fires on what
 * actually happened — new completions since the last export, or a month without one — and can
 * be dismissed for the visit. It never blocks anything.
 */
export function BackupReminder() {
  const lib = useLibrary();
  const goal = useGoal();
  const { t } = useLocale();
  const [dismissed, setDismissed] = useState(false);
  const [message, setMessage] = useState('');

  const advice = backupAdvice(goal, lib.completed.length);
  if (dismissed || (!advice.due && message === '')) return null;

  const reason =
    advice.reason === 'never'
      ? t('You have completed trainings but never exported a backup.')
      : advice.reason === 'count'
        ? t('Your progress lives in this browser only. You have {count} completion(s) since the last backup.', {
            count: advice.completions,
          })
        : t('It has been {days} days since your last backup.', { days: advice.days ?? 0 });

  const runExport = () => {
    const summary = exportProgressRecord(lib);
    setMessage(t('Backup exported to {filename}.', { filename: summary.filename }));
  };

  return (
    <section
      aria-labelledby="backup-reminder-heading"
      className="mt-5 border-4 border-black rounded-2xl bg-[#ffdc58] p-4 sm:p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col sm:flex-row sm:items-center gap-4"
    >
      <HardDrive className="w-8 h-8 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <h3
          id="backup-reminder-heading"
          className="font-heading text-lg font-black uppercase leading-tight"
        >
          {t('Back up your record')}
        </h3>
        <p className="text-sm font-bold mt-1">
          {message || reason}
        </p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={runExport}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-black bg-white font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-none transition-all"
        >
          <Download className="w-4 h-4" /> {t('Export now')}
        </button>
        <button
          type="button"
          aria-label={t('Dismiss')}
          onClick={() => setDismissed(true)}
          className="w-9 h-9 grid place-items-center rounded-full border-2 border-black bg-white hover:bg-[#ff6b6b] hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
