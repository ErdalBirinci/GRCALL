import { CalendarClock, CheckCheck, Play } from 'lucide-react';
import type { Training } from '../data/catalog';
import { useLocale } from '../lib/i18n';
import { useLibrary } from '../lib/library';
import { dueReviews, markReviewed, useReviews } from '../lib/reviews';

interface Props {
  onOpen: (training: Training) => void;
}

/**
 * What is due for a second look.
 *
 * Nothing here is a completion or a score: the queue is derived from the dates the record
 * already holds, and "Mark reviewed" only reschedules the next look. A reader who never opens
 * the hub is not behind on anything; the list waits.
 */
export function ReviewQueue({ onOpen }: Props) {
  const lib = useLibrary();
  const reviews = useReviews();
  const { t } = useLocale();

  if (lib.completed.length === 0) return null;

  const due = dueReviews(lib, reviews);

  return (
    <section
      aria-labelledby="review-heading"
      className="mt-5 bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-5"
    >
      <div className="flex items-center justify-between gap-3 mb-2">
        <h3 id="review-heading" className="font-heading text-lg font-black uppercase flex items-center gap-2">
          <CalendarClock className="w-5 h-5" /> {t('Review queue')}
        </h3>
        {due.length > 0 && (
          <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border-2 border-black bg-[#2dd4bf]">
            {t('{count} due', { count: due.length })}
          </span>
        )}
      </div>

      {due.length === 0 ? (
        <p className="text-sm font-bold text-black/60">
          {t(
            'No reviews due. Completed trainings come back here after a day, then after three, seven, twenty-one and forty-five.'
          )}
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {due.slice(0, 5).map(({ training, overdueDays, reviews: count }) => (
            <li
              key={training.slug}
              className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-xl border-2 border-black bg-[#fdfbf7] px-3 py-2"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-black uppercase leading-tight truncate">{training.title}</p>
                <p className="text-[11px] font-bold text-black/60">
                  {overdueDays > 0
                    ? t('Overdue by {days} day(s)', { days: overdueDays })
                    : t('Due today')}
                  {count > 0 ? ` · ${t('Reviewed {count} time(s)', { count })}` : ''}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpen(training)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest px-3 py-2 rounded-lg border-2 border-black bg-white hover:bg-[#ffdc58]"
                >
                  <Play className="w-3.5 h-3.5" /> {t('Open training')}
                </button>
                <button
                  type="button"
                  onClick={() => markReviewed(training.slug)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest px-3 py-2 rounded-lg border-2 border-black bg-[#2dd4bf]"
                >
                  <CheckCheck className="w-3.5 h-3.5" /> {t('Mark reviewed')}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="text-[11px] font-bold text-black/70 mt-3">
        {t('Reviews are a private reminder, not a score or a completion.')}
      </p>
    </section>
  );
}
