import { useState } from 'react';
import { CheckCircle2, Download, Printer, Route } from 'lucide-react';
import { TRAININGS_BY_SLUG, type Training } from '../data/catalog';
import { PATHS, type LearningPath } from '../data/paths';
import { useLocale } from '../lib/i18n';
import { useLibrary, type LibraryState } from '../lib/library';
import { saveTrainingOffline } from '../lib/offline';
import { PathSummary } from './PathSummary';

interface Props {
  onOpen: (training: Training) => void;
  /** Hub only: a compact strip for the landing page can hide the step lists. */
  detailed?: boolean;
}

/**
 * Learning paths: a suggested order, not a course.
 *
 * Progress in a path is the count of its trainings the reader has marked complete (or a
 * simulation reported). Nothing here claims the order is required or that finishing a path is
 * a qualification; the description says what the path is for.
 */
export function LearningPaths({ onOpen, detailed = true }: Props) {
  const lib = useLibrary();
  const { t } = useLocale();
  const [summary, setSummary] = useState<{ path: LearningPath; steps: Training[] } | null>(null);

  return (
    <section aria-labelledby="paths-heading" className={detailed ? 'mt-12' : 'mt-8'}>
      <div className="flex items-end justify-between gap-4 mb-4">
        <div>
          <h2 id="paths-heading" className="font-heading text-2xl font-black uppercase flex items-center gap-2">
            <Route className="w-6 h-6" /> {t('Learning paths')}
          </h2>
          <p className="font-bold text-sm text-black/60 mt-1">
            {t('Suggested routes through the catalog. Follow one in order, or pick the steps you need.')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {PATHS.map((path) => (
          <PathCard
            key={path.id}
            path={path}
            lib={lib}
            onOpen={onOpen}
            detailed={detailed}
            onSummary={(steps) => setSummary({ path, steps })}
          />
        ))}
      </div>

      {summary && (
        <PathSummary path={summary.path} steps={summary.steps} onClose={() => setSummary(null)} />
      )}
    </section>
  );
}

function PathCard({
  path,
  lib,
  onOpen,
  detailed,
  onSummary,
}: {
  path: LearningPath;
  lib: LibraryState;
  onOpen: (training: Training) => void;
  detailed: boolean;
  onSummary: (steps: Training[]) => void;
}) {
  const { t } = useLocale();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const steps = path.slugs
    .map((slug) => TRAININGS_BY_SLUG.get(slug))
    .filter((training): training is Training => Boolean(training) && training!.available);
  const done = steps.filter((training) => lib.completed.includes(training.slug)).length;
  const percent = steps.length ? Math.round((done / steps.length) * 100) : 0;
  const next = steps.find((training) => !lib.completed.includes(training.slug)) ?? null;

  const savePath = async () => {
    setSaving(true);
    setMessage('');
    let saved = 0;
    for (const training of steps) {
      const result = await saveTrainingOffline(training.href);
      if (result.ok) saved += 1;
    }
    setSaving(false);
    setMessage(
      saved === steps.length
        ? t('Saved {count} training(s) for offline use.', { count: saved })
        : t('Could not save the whole path offline.')
    );
  };

  return (
    <article className="bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-5 flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-heading text-lg font-black uppercase leading-tight">{path.title}</h3>
          <p className="text-sm font-bold text-black/60 mt-1">{path.description}</p>
        </div>
        <span className="shrink-0 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border-2 border-black bg-[#fdfbf7]">
          {done}/{steps.length}
        </span>
      </div>

      <div
        className="mt-4 h-3 rounded-full border-2 border-black bg-[#fdfbf7] overflow-hidden"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={steps.length}
        aria-valuenow={done}
        aria-label={`${path.title}: ${done}/${steps.length}`}
      >
        <div
          className="h-full bg-[#2dd4bf] border-r-2 border-black transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      {detailed && (
        <ol className="mt-4 flex flex-col gap-1.5">
          {steps.map((training, index) => {
            const complete = lib.completed.includes(training.slug);
            return (
              <li key={training.slug}>
                <button
                  type="button"
                  onClick={() => onOpen(training)}
                  className="w-full flex items-center gap-2 text-left rounded-lg px-2 py-1.5 hover:bg-[#ffdc58] transition-colors"
                >
                  <span
                    className={`shrink-0 w-5 h-5 grid place-items-center rounded-full border-2 border-black text-[10px] font-black ${
                      complete ? 'bg-black text-white' : 'bg-[#fdfbf7]'
                    }`}
                    aria-hidden="true"
                  >
                    {complete ? <CheckCircle2 className="w-3 h-3" /> : index + 1}
                  </span>
                  <span className={`text-sm font-bold leading-tight ${complete ? 'text-black/70 line-through' : ''}`}>
                    {training.title}
                  </span>
                  <span className="sr-only">{complete ? ` — ${t('Done')}` : ''}</span>
                </button>
              </li>
            );
          })}
        </ol>
      )}

      <div className="mt-4 pt-3 border-t-2 border-black/10 flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={!next}
          onClick={() => next && onOpen(next)}
          className="flex-1 min-w-[10rem] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border-2 border-black bg-[#ffdc58] font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-none disabled:opacity-50 disabled:hover:translate-y-0 transition-all"
        >
          {next ? (done === 0 ? t('Start path') : t('Continue path')) : t('Path complete')}
        </button>
        <button
          type="button"
          onClick={() => onSummary(steps)}
          aria-label={t('Print path summary')}
          title={t('Print path summary')}
          className="w-10 h-10 grid place-items-center rounded-xl border-2 border-black bg-white hover:bg-[#2dd4bf]"
        >
          <Printer className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={savePath}
          disabled={saving || !detailed}
          aria-label={t('Save path offline')}
          title={t('Save path offline')}
          className="w-10 h-10 grid place-items-center rounded-xl border-2 border-black bg-white hover:bg-[#2dd4bf] disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
        </button>
      </div>

      {saving && (
        <p role="status" className="mt-2 text-[11px] font-bold text-black/60">
          {t('Saving {count} training(s)…', { count: steps.length })}
        </p>
      )}
      {message && (
        <p role="status" className="mt-2 text-[11px] font-bold text-black/60">
          {message}
        </p>
      )}
    </article>
  );
}
