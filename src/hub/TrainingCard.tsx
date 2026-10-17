import { BadgeCheck, BookOpen, CheckCircle2, ExternalLink, Gauge, Info, Play, Star } from 'lucide-react';
import type { Training } from '../data/catalog';
import { useLocale } from '../lib/i18n';
import { library } from '../lib/library';

/** Theme names come from the curated upstream catalog (teal/yellow/violet/red/orange). */
const THEME = {
  teal: 'bg-[#2dd4bf] text-black',
  yellow: 'bg-[#ffdc58] text-black',
  red: 'bg-[#ff6b6b] text-black',
  violet: 'bg-[#7c3aed] text-white',
  orange: 'bg-[#ff9f43] text-black',
  blue: 'bg-blue-700 text-white',
} as const;

/**
 * Card surfaces that carry white text.
 *
 * Kept in one place because the title, description and chips all have to agree: a chip that
 * assumes a light card on a dark surface is exactly how the contrast regression happened.
 */
function isDarkSurface(theme: string): boolean {
  return theme === 'violet' || theme === 'blue';
}

const ROLE_STYLE: Record<string, string> = {
  Intern: 'bg-[#55E6A5] text-black',
  Junior: 'bg-[#55E6A5] text-black',
  Specialist: 'bg-[#FF9F43] text-black',
  Senior: 'bg-[#FF9F43] text-black',
  // #FF5252 only reaches 3.2:1 with white; this darker red clears 4.5:1 while staying red.
  Manager: 'bg-[#c81e1e] text-white',
  'Lead Auditor': 'bg-[#c81e1e] text-white',
};

export function themeClass(theme: string): string {
  return THEME[theme as keyof typeof THEME] ?? THEME.teal;
}

interface Props {
  training: Training;
  onOpen: (training: Training) => void;
  isFavorite?: boolean;
  isCompleted?: boolean;
  isVisited?: boolean;
  compact?: boolean;
  /** True when this simulation persists its own finish state, so the shell can mark it. */
  reportsCompletion?: boolean;
  /** ISO timestamp of the bundle build, shown as its date. */
  builtAt?: string;
  /** Opens the detail dialog instead of launching the training. */
  onDetails?: (training: Training) => void;
  /** True when the training itself has answers stored on this device. */
  hasSavedWork?: boolean;
}

export function TrainingCard({
  training,
  onOpen,
  isFavorite,
  isCompleted,
  isVisited,
  compact,
  reportsCompletion,
  builtAt,
  onDetails,
  hasSavedWork,
}: Props) {
  const { t } = useLocale();
  const darkSurface = isDarkSurface(training.theme);
  const unavailable = !training.available;
  const builtDate = (() => {
    if (!builtAt) return null;
    const date = new Date(builtAt);
    return Number.isNaN(date.getTime()) ? null : date.toISOString().slice(0, 10);
  })();

  return (
    <article
      className={`group relative flex flex-col rounded-2xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all overflow-hidden ${themeClass(
        training.theme
      )} ${
        unavailable
          ? 'opacity-60 saturate-50'
          : 'hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]'
      }`}
    >
      <div className="absolute -right-10 -top-10 opacity-10 pointer-events-none">
        <BookOpen className="w-48 h-48" strokeWidth={1} />
      </div>

      <div className="relative z-10 flex flex-col p-6 flex-1">
        <div className="flex justify-between items-start gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            {training.badge && (
              <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -rotate-2">
                {training.badge}
              </span>
            )}
            {isCompleted && (
              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border-2 border-black bg-black text-white">
                <CheckCircle2 className="w-3 h-3" /> {t('Done')}
              </span>
            )}
            {!isCompleted && isVisited && (
              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border-2 border-black bg-white text-black">
                <Gauge className="w-3 h-3" /> {t('Started')}
              </span>
            )}
            {!isCompleted && hasSavedWork && (
              <span
                title="This training has answers saved on this device."
                className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border-2 border-black bg-[#2dd4bf] text-black"
              >
                {t('Saved work')}
              </span>
            )}
            {unavailable && (
              <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border-2 border-black bg-white text-black">
                {t('Build failed')}
              </span>
            )}
            {reportsCompletion && !unavailable && (
              <span
                title="This simulation records its own finish, so GRCALL marks it complete when that state appears."
                className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border-2 border-black bg-white text-black"
              >
                <BadgeCheck className="w-3 h-3" /> {t('Finish reported')}
              </span>
            )}
            {builtDate && (
              <span
                title={t('Build date of the bundle. Not a content review date.')}
                className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border-2 border-black bg-white text-black opacity-80"
              >
                {t('Built')} {builtDate}
              </span>
            )}
          </div>

          <button
            type="button"
            aria-label={isFavorite ? t('Remove from favourites') : t('Add to favourites')}
            onClick={(e) => {
              e.stopPropagation();
              library.toggleFavorite(training.slug);
            }}
            className="shrink-0 w-9 h-9 grid place-items-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-black' : ''}`} />
          </button>
        </div>

        <h3 className="text-xl font-black uppercase tracking-tight leading-tight mb-2">
          {training.title}
        </h3>

        {!compact && (
          <p
            className={`text-sm font-medium leading-relaxed mb-4 flex-1 ${
              darkSurface ? 'text-white' : 'text-black/80'
            }`}
          >
            {training.description}
          </p>
        )}

        {training.roles.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {training.roles.map((role) => (
              <span
                key={role}
                className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border-2 border-black -rotate-1 ${
                  ROLE_STYLE[role] ?? 'bg-white text-black'
                }`}
              >
                {role}
              </span>
            ))}
          </div>
        )}

        {training.landingTerms.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {training.landingTerms.map((term) => (
              <span
                key={term}
                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-black/40 ${
                  darkSurface ? 'bg-black/30 text-white' : 'bg-white/60 text-black'
                }`}
              >
                {term}
              </span>
            ))}
          </div>
        )}

        {!compact && training.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {training.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  darkSurface ? 'bg-black/30 text-white' : 'bg-white/70 text-black'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex gap-2">
          <button
            type="button"
            disabled={unavailable}
            onClick={() => onOpen(training)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-black bg-white text-black font-black text-xs uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:translate-x-0 disabled:hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
          >
            <Play className="w-4 h-4" />
            {unavailable ? t('Unavailable') : t('Start training')}
          </button>
          {onDetails && (
            <button
              type="button"
              onClick={() => onDetails(training)}
              aria-label={t('Details and notes for {title}', { title: training.title })}
              title={t('Details, notes and offline copy')}
              className="grid place-items-center w-12 rounded-xl border-2 border-black bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              <Info className="w-4 h-4" />
            </button>
          )}
          {!unavailable && (
            <a
              href={training.href}
              target="_blank"
              rel="noopener noreferrer"
              title={t('Open full screen in a new tab')}
              className="grid place-items-center w-12 rounded-xl border-2 border-black bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
