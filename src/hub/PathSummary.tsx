import { useEffect, useMemo, useRef } from 'react';
import { CheckCircle2, Circle, Printer, Route, X } from 'lucide-react';
import type { Training } from '../data/catalog';
import type { LearningPath } from '../data/paths';
import { useFocusTrap } from '../lib/focusTrap';
import { useLocale } from '../lib/i18n';
import { useLibrary } from '../lib/library';

interface Props {
  path: LearningPath;
  steps: Training[];
  onClose: () => void;
}

/**
 * One path, on paper.
 *
 * The per-training record answers "did I finish this?"; this answers "what did I do in this
 * order, and when?". It repeats the same limit as the other printable record: a suggested
 * route completed in a local browser is not a course, a certificate or a qualification.
 */
export function PathSummary({ path, steps, onClose }: Props) {
  const lib = useLibrary();
  const { t, localeTag } = useLocale();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useFocusTrap(dialogRef);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const dates = useMemo(
    () =>
      steps.map((training) => {
        const at = lib.completedAt?.[training.slug] ?? 0;
        return {
          training,
          complete: lib.completed.includes(training.slug),
          at: at > 0 ? new Date(at) : null,
        };
      }),
    [steps, lib.completed, lib.completedAt]
  );

  const completedDates = dates
    .map((entry) => entry.at)
    .filter((date): date is Date => date !== null)
    .sort((a, b) => a.getTime() - b.getTime());
  const first = completedDates[0] ?? null;
  const last = completedDates[completedDates.length - 1] ?? null;
  const spanDays =
    first && last ? Math.max(0, Math.round((last.getTime() - first.getTime()) / 86_400_000)) : null;
  const done = dates.filter((entry) => entry.complete).length;

  const format = (date: Date | null) =>
    date ? date.toLocaleDateString(localeTag, { year: 'numeric', month: 'long', day: 'numeric' }) : t('Not completed');

  return (
    <div className="fixed inset-0 z-[65] bg-black/50 p-4 sm:p-8 overflow-y-auto grcall-scroll">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="path-summary-title"
        className="mx-auto max-w-2xl bg-[#fdfbf7] border-4 border-black rounded-2xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] p-6 sm:p-10 my-8"
      >
        <div className="flex items-start justify-between gap-4 grcall-no-print">
          <h2 id="path-summary-title" className="font-heading text-2xl font-black uppercase flex items-center gap-2">
            <Route className="w-6 h-6" /> {t('Path summary')}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t('Close')}
            className="w-9 h-9 grid place-items-center rounded-full border-2 border-black bg-white hover:bg-[#ffdc58]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grcall-print-area mt-6">
          <p className="text-[11px] font-black uppercase tracking-widest text-black/70">GRCALL · GRCHub</p>
          <h3 className="font-heading text-3xl font-black uppercase leading-tight mt-1">{path.title}</h3>
          <p className="text-sm font-bold text-black/60 mt-2">
            {done}/{steps.length} · {t('Suggested order, not a course. Completing a path is not a qualification.')}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5 text-sm font-bold">
            <div className="border-2 border-black rounded-lg p-3 bg-white">
              <dt className="text-[10px] uppercase tracking-widest text-black/70">{t('First step completed')}</dt>
              <dd>{format(first)}</dd>
            </div>
            <div className="border-2 border-black rounded-lg p-3 bg-white">
              <dt className="text-[10px] uppercase tracking-widest text-black/70">{t('Last step completed')}</dt>
              <dd>{format(last)}</dd>
            </div>
            <div className="border-2 border-black rounded-lg p-3 bg-white">
              <dt className="text-[10px] uppercase tracking-widest text-black/70">{t('Days from first to last')}</dt>
              <dd>{spanDays === null ? '—' : spanDays}</dd>
            </div>
          </dl>

          <ol className="mt-5 flex flex-col gap-1.5">
            {dates.map(({ training, complete, at }, index) => (
              <li key={training.slug} className="flex items-start gap-2 border-b border-black/10 pb-1.5">
                <span className="w-5 h-5 shrink-0 grid place-items-center" aria-hidden="true">
                  {complete ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4 text-black/30" />}
                </span>
                <span className="min-w-0 flex-1 text-sm font-bold leading-snug">
                  <span className="text-black/60 mr-1">{index + 1}.</span>
                  {training.title}
                </span>
                <span className="text-xs font-bold text-black/70 shrink-0">
                  {complete ? format(at) : t('Not completed')}
                </span>
              </li>
            ))}
          </ol>

          <p className="text-xs font-bold text-black/60 mt-6 leading-relaxed">
            {t(
              'This is a local, self-reported training record. It is not a certificate, a qualification or an assessment, and GRCALL has no accredited certification body.'
            )}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 grcall-no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-black bg-[#ffdc58] font-black text-xs uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            <Printer className="w-4 h-4" /> {t('Print path summary')}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-3 rounded-xl border-2 border-black bg-white font-black text-xs uppercase tracking-widest"
          >
            {t('Close')}
          </button>
        </div>
      </div>
    </div>
  );
}
