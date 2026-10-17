import { AlertTriangle, CheckCircle2, ClipboardList, Download, X } from 'lucide-react';
import { TRAININGS_BY_SLUG, type Training } from '../data/catalog';
import {
  assignmentCsv,
  assignmentFilename,
  assignmentProgress,
  type Assignment,
} from '../lib/assignment';
import { downloadText } from '../lib/exportProgress';
import { useLocale } from '../lib/i18n';
import type { LibraryState } from '../lib/library';

interface Props {
  assignment: Assignment;
  state: LibraryState;
  onOpen: (training: Training) => void;
  onClear: () => void;
}

/**
 * The instructor's link, rendered on the student's device.
 *
 * There is no backend, so this cannot be an enrolment or a verified record: the link carries the
 * list and the due date, the browser carries the progress, and the panel says both out loud. The
 * CSV export is the hand-in format; it is the student's own local record, not a proctored result.
 */
export function AssignmentPanel({ assignment, state, onOpen, onClear }: Props) {
  const { t, localeTag } = useLocale();
  const progress = assignmentProgress(assignment, state);
  const percent = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
  const overdue = assignment.dueAt !== null && assignment.dueAt < Date.now() && progress.done < progress.total;

  const exportCsv = () => {
    const titleFor = (slug: string) => TRAININGS_BY_SLUG.get(slug)?.title ?? slug;
    downloadText(
      assignmentFilename(assignment),
      assignmentCsv(assignment, state, titleFor),
      'text/csv;charset=utf-8'
    );
  };

  return (
    <section
      aria-labelledby="assignment-heading"
      className="mb-10 border-4 border-black rounded-2xl bg-[#7c3aed] text-white p-5 sm:p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
    >
      <div className="flex items-start gap-3">
        <ClipboardList className="w-7 h-7 shrink-0" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <h2 id="assignment-heading" className="font-heading text-2xl font-black uppercase leading-tight">
            {assignment.title || t('Assigned trainings')}
          </h2>
          <p className="text-sm font-bold text-white/80 mt-1">
            {t('{done}/{total} complete', { done: progress.done, total: progress.total })}
            {assignment.dueAt !== null && (
              <>
                {' · '}
                {t('Due {date}', {
                  date: new Date(assignment.dueAt).toLocaleDateString(localeTag, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  }),
                })}
              </>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border-2 border-black bg-[#ffdc58] text-black font-black text-[11px] uppercase tracking-widest"
          >
            <Download className="w-3.5 h-3.5" /> {t('Export CSV')}
          </button>
          <button
            type="button"
            onClick={onClear}
            aria-label={t('Clear assignment')}
            className="w-8 h-8 grid place-items-center rounded-full border-2 border-black bg-white text-black hover:bg-[#ff6b6b] hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {overdue && (
        <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest bg-[#ff6b6b] text-white border-2 border-black rounded-md px-2 py-1">
          <AlertTriangle className="w-3.5 h-3.5" /> {t('Overdue')}
        </p>
      )}

      <div
        className="mt-4 h-3 rounded-full border-2 border-black bg-white/20 overflow-hidden"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={progress.total}
        aria-valuenow={progress.done}
        aria-label={t('{done}/{total} complete', { done: progress.done, total: progress.total })}
      >
        <div
          className="h-full bg-[#2dd4bf] border-r-2 border-black transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
        {assignment.slugs.map((slug) => {
          const training = TRAININGS_BY_SLUG.get(slug);
          if (!training) return null;
          const complete = state.completed.includes(slug);
          return (
            <li key={slug}>
              <button
                type="button"
                onClick={() => onOpen(training)}
                className="w-full flex items-center gap-2 text-left rounded-lg border-2 border-black bg-white/10 hover:bg-white/20 px-3 py-2"
              >
                {complete ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <span className="w-4 h-4 shrink-0 rounded-full border-2 border-white/70" aria-hidden="true" />
                )}
                <span className={`text-sm font-bold leading-tight ${complete ? 'line-through text-white/80' : ''}`}>
                  {training.title}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 text-[11px] font-bold text-white/90 max-w-3xl">
        {t(
          'This list is shared as a link and tracked in this browser only. It is not an enrolment or a verified record.'
        )}
      </p>
    </section>
  );
}
