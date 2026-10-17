import { useEffect, useRef } from 'react';
import { Printer, X } from 'lucide-react';
import type { Training } from '../data/catalog';
import { useFocusTrap } from '../lib/focusTrap';
import { useLocale } from '../lib/i18n';

interface Props {
  training: Training;
  completedAt: number;
  completedBy: 'self' | 'simulation';
  onClose: () => void;
}

/**
 * A printable record of one completion.
 *
 * It repeats the same limits as the hub's printable report: this is a local, self-reported
 * record, not a certificate and not an assessment. Printing uses the `.grcall-print-area`
 * rule in `index.css`; everything else on the page is hidden on paper.
 */
export function CompletionRecord({ training, completedAt, completedBy, onClose }: Props) {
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

  const date =
    completedAt > 0
      ? new Date(completedAt).toLocaleDateString(localeTag, {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : t('Not recorded.');

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 p-4 sm:p-8 overflow-y-auto grcall-scroll">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="record-title"
        className="mx-auto max-w-2xl bg-[#fdfbf7] border-4 border-black rounded-2xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] p-6 sm:p-10 my-8"
      >
        <div className="flex items-start justify-between gap-4 grcall-no-print">
          <h2 id="record-title" className="font-heading text-2xl font-black uppercase">
            {t('Completion record')}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t('Close completion record')}
            className="w-9 h-9 grid place-items-center rounded-full border-2 border-black bg-white hover:bg-[#ffdc58]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grcall-print-area mt-6">
          <p className="text-[11px] font-black uppercase tracking-widest text-black/70">GRCALL · GRCHub</p>
          <h3 className="font-heading text-3xl font-black uppercase leading-tight mt-1 mb-4">
            {training.title}
          </h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-bold">
            <div className="border-2 border-black rounded-lg p-3 bg-white">
              <dt className="text-[10px] uppercase tracking-widest text-black/70">{t('Category')}</dt>
              <dd>{training.category}</dd>
            </div>
            <div className="border-2 border-black rounded-lg p-3 bg-white">
              <dt className="text-[10px] uppercase tracking-widest text-black/70">{t('Completed')}</dt>
              <dd>{date}</dd>
            </div>
            <div className="border-2 border-black rounded-lg p-3 bg-white">
              <dt className="text-[10px] uppercase tracking-widest text-black/70">{t('Recorded by')}</dt>
              <dd>
                {completedBy === 'simulation'
                  ? t('Reported finished by the simulation')
                  : t('Marked complete by the reader')}
              </dd>
            </div>
            <div className="border-2 border-black rounded-lg p-3 bg-white">
              <dt className="text-[10px] uppercase tracking-widest text-black/70">{t('Stored')}</dt>
              <dd>{t('In this browser only')}</dd>
            </div>
          </dl>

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
            <Printer className="w-4 h-4" /> {t('Print record')}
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
