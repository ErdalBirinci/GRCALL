import { ArrowLeft, Languages, ShieldCheck } from 'lucide-react';
import { CATALOG_SUMMARY } from '../data/catalog';
import { useLocale } from '../lib/i18n';
import { useLibrary } from '../lib/library';
import { Link } from '../lib/router';

interface Props {
  /** Extra content rendered in the middle (e.g. the training title on the runner route). */
  center?: React.ReactNode;
  showBack?: boolean;
}

export function ShellHeader({ center, showBack }: Props) {
  const lib = useLibrary();
  const { locale, setLocale, t } = useLocale();
  const next = locale === 'tr' ? 'en' : 'tr';

  return (
    <header className="grcall-no-print sticky top-0 z-40 bg-[#Fdfbf7] border-b-4 border-black">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="GRCALL home">
          <span className="w-10 h-10 rounded-lg bg-[#ffdc58] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <ShieldCheck className="w-6 h-6 text-black" />
          </span>
          <span className="font-heading text-2xl font-black tracking-tight text-black">
            GRC<span className="text-[#d92d20]">ALL</span>
          </span>
        </Link>

        <nav aria-label={t('Primary')} className="hidden md:flex items-center gap-3 ml-2">
          <Link
            to="/"
            className="px-3 py-2 rounded-lg border-2 border-black bg-white text-xs font-black uppercase tracking-wider hover:bg-[#ffdc58] transition-colors"
          >
            {t('Home')}
          </Link>
          <Link
            to="/trainings"
            className="px-3 py-2 rounded-lg border-2 border-black bg-white text-xs font-black uppercase tracking-wider hover:bg-[#ffdc58] transition-colors"
          >
            {t('All {count} trainings', { count: CATALOG_SUMMARY.trainingCount })}
          </Link>
        </nav>

        <div className="flex-1 min-w-0 flex items-center justify-center">{center}</div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <span className="hidden lg:inline text-[11px] font-black uppercase tracking-widest text-black/60">
            {t('{done}/{total} done', {
              done: lib.completed.length,
              total: CATALOG_SUMMARY.trainingCount,
            })}
          </span>
          <button
            type="button"
            onClick={() => setLocale(next)}
            /* The visible TR/EN code is part of the name, not hidden behind a different label. */
            aria-label={`${next === 'tr' ? 'TR' : 'EN'} — ${next === 'tr' ? t('Switch to Turkish') : t('Switch to English')}`}
            title={t('Interface language')}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border-2 border-black bg-white text-[11px] font-black uppercase tracking-widest hover:bg-[#ffdc58]"
          >
            <Languages className="w-3.5 h-3.5" />
            {next === 'tr' ? 'TR' : 'EN'}
          </button>
          {showBack && (
            <Link
              to="/trainings"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border-2 border-black bg-[#7c3aed] text-white text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-none transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> {t('Hub')}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
