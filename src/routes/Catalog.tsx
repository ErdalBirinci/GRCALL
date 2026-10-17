import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, RotateCcw, Star } from 'lucide-react';
import { CATALOG_SUMMARY, TRAININGS, TRAININGS_BY_SLUG, type Training } from '../data/catalog';
import { parseAssignment, type Assignment } from '../lib/assignment';
import { clearErrors } from '../lib/diagnostics';
import { useLocale } from '../lib/i18n';
import { library, useLibrary } from '../lib/library';
import { summarize } from '../lib/progress';
import { clearReviews } from '../lib/reviews';
import { navigate } from '../lib/router';
import { clearSessions } from '../lib/sessionStore';
import { AssignmentPanel } from '../hub/AssignmentPanel';
import { OfflineLibrary } from '../hub/OfflineLibrary';
import { ProgressBackup } from '../hub/ProgressBackup';
import { ProgressDashboard } from '../hub/ProgressDashboard';
import { ShellHeader } from '../hub/ShellHeader';
import { StorageWarning } from '../hub/StorageWarning';
import { TrainingDetail } from '../hub/TrainingDetail';
import { TrainingExplorer } from '../hub/TrainingExplorer';

const KNOWN_SLUGS = new Set(TRAININGS.map((training) => training.slug));

export function Catalog() {
  const lib = useLibrary();
  const { t } = useLocale();
  // The tiles count what the report counts: trainings that exist in this build. The raw
  // arrays can also hold a slug whose bundle was removed, which made the tiles disagree with
  // the percentage and the printable record.
  const progress = summarize(lib);
  const [assignment, setAssignment] = useState<Assignment | null>(() =>
    parseAssignment(window.location.search, KNOWN_SLUGS)
  );
  const [detail, setDetail] = useState<Training | null>(null);
  const open = (training: Training) => navigate(training.route);

  // An assignment lives in the link, and `?detail=` is how the palette opens a specific
  // training's dialog. Both are re-read on every client-side navigation, because the hub is
  // not remounted when only its query string changes.
  useEffect(() => {
    const sync = () => {
      setAssignment(parseAssignment(window.location.search, KNOWN_SLUGS));
      const slug = new URLSearchParams(window.location.search).get('detail');
      if (slug) {
        const training = TRAININGS_BY_SLUG.get(slug);
        if (training) setDetail(training);
      }
    };
    sync();
    window.addEventListener('grcall:navigate', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('grcall:navigate', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const closeDetail = () => {
    setDetail(null);
    const url = new URL(window.location.href);
    if (url.searchParams.has('detail')) {
      url.searchParams.delete('detail');
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    }
  };

  const clearAssignment = () => {
    const url = new URL(window.location.href);
    for (const key of ['assign', 'due', 'title']) url.searchParams.delete(key);
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    setAssignment(null);
  };

  const favorites = TRAININGS.filter((t2) => lib.favorites.includes(t2.slug));

  return (
    <div className="min-h-screen bg-[#Fdfbf7]">
      <ShellHeader />
      <StorageWarning />

      <main tabIndex={-1} className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {assignment && (
          <AssignmentPanel
            assignment={assignment}
            state={lib}
            onOpen={open}
            onClear={clearAssignment}
          />
        )}

        <div className="mb-10">
          <h1 className="font-heading text-4xl md:text-5xl font-black uppercase tracking-tight mb-4 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            {t('Training Hub')}
          </h1>
          <p className="font-bold text-lg bg-white border-4 border-black rounded-2xl p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] max-w-4xl">
            {t(
              'All {count} GRC simulations in {categories} categories, unified under the GRCHub landing page. Pick a framework, launch it in the platform and track your progress locally in this browser.',
              {
                count: CATALOG_SUMMARY.trainingCount,
                categories: CATALOG_SUMMARY.categoryCount,
              }
            )}{' '}
            {t('Press {shortcut} to search from anywhere.', { shortcut: '⌘K' })}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <Stat icon={<BookOpen className="w-5 h-5" />} label={t('Trainings')} value={CATALOG_SUMMARY.trainingCount} tone="bg-[#2dd4bf]" />
          <Stat icon={<CheckCircle2 className="w-5 h-5" />} label={t('Completed')} value={progress.completedCount} tone="bg-[#ffdc58]" />
          <Stat icon={<Star className="w-5 h-5" />} label={t('Favourites')} value={lib.favorites.length} tone="bg-[#ff6b6b]" />
          <Stat icon={<RotateCcw className="w-5 h-5" />} label={t('Started')} value={progress.visitedCount} tone="bg-[#7c3aed]" dark />
        </div>

        <ProgressDashboard onOpen={open} onDetails={setDetail} />

        {favorites.length > 0 && (
          <section className="mb-12">
            <h2 className="font-heading text-2xl font-black uppercase mb-4">{t('Your favourites')}</h2>
            <div className="flex flex-wrap gap-3">
              {favorites.map((training) => (
                <button
                  key={training.slug}
                  type="button"
                  onClick={() => open(training)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-black bg-white font-bold text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#ffdc58] transition-colors"
                >
                  <Star className="w-4 h-4 fill-black" /> {training.title}
                </button>
              ))}
            </div>
          </section>
        )}

        <TrainingExplorer onOpen={open} onDetails={setDetail} syncUrl />

        <OfflineLibrary />
        <ProgressBackup />

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t-4 border-black pt-6">
          <p className="text-xs font-bold text-black/60 max-w-2xl">
            {t(
              'Progress is stored in this browser only — no account, no server, no cookie. Every training was built from its own upstream repository in the GRCHUB-NATION organization.'
            )}
          </p>
          <button
            type="button"
            onClick={() => {
              if (window.confirm(t('Reset your local progress, favourites, history and the answers saved inside trainings?'))) {
                library.reset();
                clearSessions();
                clearErrors();
                clearReviews();
              }
            }}
            className="px-4 py-2 rounded-xl border-2 border-black bg-white font-black text-xs uppercase tracking-widest hover:bg-[#ff6b6b] hover:text-white transition-colors"
          >
            {t('Reset my progress')}
          </button>
        </div>
      </main>

      {detail && (
        <TrainingDetail
          training={detail}
          onClose={closeDetail}
          onOpen={(training) => {
            closeDetail();
            open(training);
          }}
        />
      )}
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  tone,
  dark,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  tone: string;
  dark?: boolean;
}) {
  return (
    <div className={`${tone} border-4 border-black rounded-2xl p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${dark ? 'text-white' : 'text-black'}`}>
      {/* No opacity here: dimmed text drops below 4.5:1 on the darker tones. */}
      <div className="flex items-center gap-2 mb-2">{icon}</div>
      <div className="text-3xl font-black font-heading">{value}</div>
      <div className="text-xs font-black uppercase tracking-widest">{label}</div>
    </div>
  );
}
