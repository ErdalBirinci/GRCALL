import { BookOpen, CheckCircle2, RotateCcw, Star } from 'lucide-react';
import { CATALOG_SUMMARY, TRAININGS, type Training } from '../data/catalog';
import { ProgressBackup } from '../hub/ProgressBackup';
import { ShellHeader } from '../hub/ShellHeader';
import { StorageWarning } from '../hub/StorageWarning';
import { TrainingExplorer } from '../hub/TrainingExplorer';
import { library, useLibrary } from '../lib/library';
import { navigate } from '../lib/router';

export function Catalog() {
  const lib = useLibrary();
  const open = (training: Training) => navigate(training.route);

  const favorites = TRAININGS.filter((t) => lib.favorites.includes(t.slug));

  return (
    <div className="min-h-screen bg-[#Fdfbf7]">
      <ShellHeader />
      <StorageWarning />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-10">
          <h1 className="font-heading text-4xl md:text-5xl font-black uppercase tracking-tight mb-4 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            Training Hub
          </h1>
          <p className="font-bold text-lg bg-white border-4 border-black rounded-2xl p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] max-w-4xl">
            All {CATALOG_SUMMARY.trainingCount} GRC simulations in {CATALOG_SUMMARY.categoryCount} categories,
            unified under the GRCHub landing page. Pick a framework, launch it in the platform and track your
            progress locally in this browser.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <Stat icon={<BookOpen className="w-5 h-5" />} label="Trainings" value={CATALOG_SUMMARY.trainingCount} tone="bg-[#2dd4bf]" />
          <Stat icon={<CheckCircle2 className="w-5 h-5" />} label="Completed" value={lib.completed.length} tone="bg-[#ffdc58]" />
          <Stat icon={<Star className="w-5 h-5" />} label="Favourites" value={lib.favorites.length} tone="bg-[#ff6b6b]" />
          <Stat icon={<RotateCcw className="w-5 h-5" />} label="Started" value={lib.visited.length} tone="bg-[#7c3aed]" dark />
        </div>

        {favorites.length > 0 && (
          <section className="mb-12">
            <h2 className="font-heading text-2xl font-black uppercase mb-4">Your favourites</h2>
            <div className="flex flex-wrap gap-3">
              {favorites.map((t) => (
                <button
                  key={t.slug}
                  type="button"
                  onClick={() => open(t)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-black bg-white font-bold text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#ffdc58] transition-colors"
                >
                  <Star className="w-4 h-4 fill-black" /> {t.title}
                </button>
              ))}
            </div>
          </section>
        )}

        <TrainingExplorer onOpen={open} syncUrl />

        <ProgressBackup />

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t-4 border-black pt-6">
          <p className="text-xs font-bold text-black/60 max-w-2xl">
            Progress is stored in this browser only — no account, no server, no cookie.
            Every training was built from its own upstream repository in the GRCHUB-NATION organization.
          </p>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset your local progress, favourites and history?')) library.reset();
            }}
            className="px-4 py-2 rounded-xl border-2 border-black bg-white font-black text-xs uppercase tracking-widest hover:bg-[#ff6b6b] hover:text-white transition-colors"
          >
            Reset my progress
          </button>
        </div>
      </main>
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
      <div className="flex items-center gap-2 mb-2 opacity-80">{icon}</div>
      <div className="text-3xl font-black font-heading">{value}</div>
      <div className="text-xs font-black uppercase tracking-widest opacity-80">{label}</div>
    </div>
  );
}
