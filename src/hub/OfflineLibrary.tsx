import { useEffect, useState } from 'react';
import { DownloadCloud, Trash2 } from 'lucide-react';
import { TRAININGS, type Training } from '../data/catalog';
import { useLocale } from '../lib/i18n';
import {
  canSaveOffline,
  isTrainingOffline,
  removeTrainingOffline,
} from '../lib/offline';

/**
 * What is actually stored for offline use.
 *
 * "Save for offline" was previously a one-way door: the reader could add copies but never see
 * or remove them, and the worker's cache was invisible state. This lists the trainings whose
 * document is in the runtime cache and removes one on request, leaving the shared shell files
 * and every other training untouched.
 */
export function OfflineLibrary() {
  const { t } = useLocale();
  const [entries, setEntries] = useState<Training[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const supported = canSaveOffline();

  useEffect(() => {
    if (!supported) {
      setEntries([]);
      return;
    }
    let cancelled = false;
    (async () => {
      const checks = await Promise.all(
        TRAININGS.filter((training) => training.available).map(async (training) => ({
          training,
          offline: await isTrainingOffline(training.href),
        }))
      );
      if (!cancelled) setEntries(checks.filter((entry) => entry.offline).map((entry) => entry.training));
    })();
    return () => {
      cancelled = true;
    };
  }, [supported]);

  const remove = async (training: Training) => {
    setBusy(training.slug);
    const removed = await removeTrainingOffline(training.href);
    setBusy(null);
    if (removed > 0) {
      setEntries((current) => current?.filter((entry) => entry.slug !== training.slug) ?? null);
      setMessage(t('Removed the offline copy.'));
    }
  };

  return (
    <section
      aria-labelledby="offline-heading"
      className="mt-16 border-4 border-black rounded-2xl bg-white p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
    >
      <div className="flex flex-wrap items-baseline gap-3">
        <h2 id="offline-heading" className="font-heading text-2xl font-black uppercase flex items-center gap-2">
          <DownloadCloud className="w-6 h-6" /> {t('Offline library')}
        </h2>
        {entries !== null && (
          <span className="text-xs font-black uppercase tracking-widest text-black/60">
            {t('{count} training(s) stored on this device', { count: entries.length })}
          </span>
        )}
      </div>

      {!supported ? (
        <p className="mt-3 text-sm font-bold text-black/60">
          {t('Save for offline is unavailable in this browser.')}
        </p>
      ) : entries === null ? (
        <p role="status" className="mt-3 text-sm font-bold text-black/60">
          {t('Checking')}…
        </p>
      ) : entries.length === 0 ? (
        <p className="mt-3 text-sm font-bold text-black/60">
          {t(
            'No training is stored for offline use yet. Use “Save for offline” in a training’s details.'
          )}
        </p>
      ) : (
        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {entries.map((training) => (
            <li
              key={training.slug}
              className="flex items-center gap-3 rounded-xl border-2 border-black bg-[#fdfbf7] px-3 py-2"
            >
              <span className="min-w-0 flex-1 text-sm font-black uppercase leading-tight truncate">
                {training.title}
              </span>
              <button
                type="button"
                onClick={() => void remove(training)}
                disabled={busy === training.slug}
                aria-label={t('Remove the offline copy of {title}', { title: training.title })}
                className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-2.5 py-1.5 rounded-lg border-2 border-black bg-white hover:bg-[#ff6b6b] hover:text-white disabled:opacity-50"
              >
                <Trash2 className="w-3 h-3" />
                {busy === training.slug ? t('Removing') : t('Remove')}
              </button>
            </li>
          ))}
        </ul>
      )}

      {message && (
        <p role="status" className="mt-3 text-xs font-black uppercase tracking-widest">
          {message}
        </p>
      )}
    </section>
  );
}
