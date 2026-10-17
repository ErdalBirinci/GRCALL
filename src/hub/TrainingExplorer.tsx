import { useEffect, useMemo, useState } from 'react';
import { Filter, Search, X } from 'lucide-react';
import { CATEGORIES, CATALOG_SUMMARY, TRAININGS, type Training } from '../data/catalog';
import { useLocale } from '../lib/i18n';
import { useLibrary } from '../lib/library';
import { hasSavedSession } from '../lib/trainingSessions';
import { TrainingCard } from './TrainingCard';

interface Props {
  onOpen: (training: Training) => void;
  /** Landing-page embeds show a shorter list; the hub route shows everything. */
  limit?: number;
  initialCategory?: string | null;
  /** Keep the filters in the query string, so a hub view can be linked and reloaded. */
  syncUrl?: boolean;
  /** Opens the details dialog; the hub owns it so dashboard cards can open it too. */
  onDetails?: (training: Training) => void;
}

type Sort = 'curated' | 'title' | 'recent';
type Status = 'all' | 'started' | 'completed' | 'not-started';

const SORTS: readonly Sort[] = ['curated', 'title', 'recent'];
const STATUSES: readonly Status[] = ['all', 'started', 'completed', 'not-started'];

interface FilterState {
  query: string;
  category: string | null;
  term: string | null;
  sort: Sort;
  status: Status;
  favoritesOnly: boolean;
}

/**
 * Read the hub's filters from the query string.
 *
 * Unknown values are dropped rather than trusted: a hand-edited `?category=Everything`
 * should show the whole catalog, not an empty result list that looks like a broken page.
 */
function readUrlState(fallbackCategory: string | null): FilterState {
  const params = new URLSearchParams(window.location.search);
  const rawSort = params.get('sort');
  const rawStatus = params.get('status');
  const rawCategory = params.get('category');
  const rawTerm = params.get('term');

  return {
    query: params.get('q') ?? '',
    category:
      rawCategory && (CATEGORIES as readonly string[]).includes(rawCategory)
        ? rawCategory
        : fallbackCategory,
    term:
      rawTerm && TRAININGS.some((training) => training.landingTerms.includes(rawTerm))
        ? rawTerm
        : null,
    sort: SORTS.includes(rawSort as Sort) ? (rawSort as Sort) : 'curated',
    status: STATUSES.includes(rawStatus as Status) ? (rawStatus as Status) : 'all',
    favoritesOnly: params.get('favourites') === '1',
  };
}

export function TrainingExplorer({ onOpen, limit, initialCategory = null, syncUrl = false, onDetails }: Props) {
  const lib = useLibrary();
  const { t } = useLocale();
  // One lazy read for the five inputs: parsing the query string five times would let them
  // disagree if the URL changed between renders.
  const [start] = useState<FilterState>(() =>
    syncUrl
      ? readUrlState(initialCategory)
      : {
          query: '',
          category: initialCategory,
          term: null,
          sort: 'curated',
          status: 'all',
          favoritesOnly: false,
        }
  );
  const [query, setQuery] = useState(start.query);
  const [category, setCategory] = useState<string | null>(start.category);
  const [term, setTerm] = useState<string | null>(start.term);
  const [sort, setSort] = useState<Sort>(start.sort);
  const [status, setStatus] = useState<Status>(start.status);
  const [favoritesOnly, setFavoritesOnly] = useState(start.favoritesOnly);

  useEffect(() => {
    if (!syncUrl) return;
    const url = new URL(window.location.href);
    const params = url.searchParams;
    const put = (key: string, value: string | null) => {
      if (value) params.set(key, value);
      else params.delete(key);
    };

    put('q', query.trim() === '' ? null : query);
    put('category', category);
    put('term', term);
    put('sort', sort === 'curated' ? null : sort);
    put('status', status === 'all' ? null : status);
    put('favourites', favoritesOnly ? '1' : null);

    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    // replaceState, not push: typing a search should not put a history entry per keystroke,
    // while Back still has to leave the hub rather than undo filters one character at a time.
    if (next !== current) window.history.replaceState({}, '', next);
  }, [syncUrl, query, category, term, sort, status, favoritesOnly]);

  useEffect(() => {
    if (!syncUrl) return;
    const syncFromUrl = () => {
      const next = readUrlState(initialCategory);
      setQuery(next.query);
      setCategory(next.category);
      setTerm(next.term);
      setSort(next.sort);
      setStatus(next.status);
      setFavoritesOnly(next.favoritesOnly);
    };
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, [syncUrl, initialCategory]);

  const allTerms = useMemo(
    () => [...new Set(TRAININGS.flatMap((t) => t.landingTerms))].sort(),
    []
  );

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    let list = TRAININGS.filter((t) => {
      if (category && t.category !== category) return false;
      if (term && !t.landingTerms.includes(term)) return false;
      if (favoritesOnly && !lib.favorites.includes(t.slug)) return false;
      if (status === 'completed' && !lib.completed.includes(t.slug)) return false;
      if (status === 'not-started' && lib.visited.includes(t.slug)) return false;
      if (status === 'started' && !(lib.visited.includes(t.slug) && !lib.completed.includes(t.slug)))
        return false;
      if (!needle) return true;
      return [t.title, t.description, t.slug, t.category, t.tags.join(' '), t.landingTerms.join(' ')]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });

    if (sort === 'title') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === 'recent')
      list = [...list].sort((a, b) => (lib.lastOpened[b.slug] ?? 0) - (lib.lastOpened[a.slug] ?? 0));

    return limit ? list.slice(0, limit) : list;
  }, [query, category, term, sort, status, favoritesOnly, limit, lib.favorites, lib.completed, lib.visited, lib.lastOpened]);

  const filtersActive = Boolean(query || category || term || favoritesOnly || status !== 'all');

  return (
    <div className="flex flex-col gap-8">
      <div className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex flex-col lg:flex-row gap-4">
          <label className="relative flex-1">
            <span className="sr-only">{t('Search trainings')}</span>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/70" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={t('Search trainings')}
              placeholder={t('Search {count} trainings — try “GDPR”, “ISO 27001”, “risk”, “AI Act”…', {
                count: CATALOG_SUMMARY.trainingCount,
              })}
              className="w-full pl-12 pr-4 py-4 bg-[#Fdfbf7] border-4 border-black rounded-xl font-bold placeholder:font-bold placeholder:text-black/60 focus:outline-none focus:bg-white"
            />
          </label>

          <div className="flex flex-col sm:flex-row gap-3">
            <label className="relative">
              <span className="sr-only">{t('Sort trainings')}</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="appearance-none h-full pl-4 pr-10 py-4 bg-[#Fdfbf7] border-4 border-black rounded-xl font-black text-sm uppercase tracking-wider focus:outline-none focus:bg-white"
              >
                <option value="curated">{t('Curated order')}</option>
                <option value="title">{t('A → Z')}</option>
                <option value="recent">{t('Recently opened')}</option>
              </select>
              <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
            </label>

            <button
              type="button"
              onClick={() => setFavoritesOnly((v) => !v)}
              className={`px-4 py-4 rounded-xl border-4 border-black font-black text-sm uppercase tracking-wider transition-all ${
                favoritesOnly
                  ? 'bg-[#ffdc58] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                  : 'bg-[#Fdfbf7] hover:bg-white'
              }`}
            >
              {t('Favourites')} {lib.favorites.length > 0 && `(${lib.favorites.length})`}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Chip active={!category} onClick={() => setCategory(null)}>
            {t('All categories ({count})', { count: CATALOG_SUMMARY.trainingCount })}
          </Chip>
          {CATEGORIES.map((c) => {
            const count = TRAININGS.filter((t) => t.category === c).length;
            return (
              <Chip key={c} active={category === c} onClick={() => setCategory(category === c ? null : c)}>
                {c} ({count})
              </Chip>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t-4 border-black/10 pt-4">
          <span className="text-xs font-black uppercase tracking-widest text-black/60 mr-1">
            {t('Status')}
          </span>
          {(
            [
              ['all', 'Any'],
              ['started', 'In progress'],
              ['completed', 'Completed'],
              ['not-started', 'Not opened'],
            ] as const
          ).map(([value, label]) => (
            <Chip
              key={value}
              active={status === value}
              onClick={() => setStatus(value)}
              small
            >
              {t(label)}
            </Chip>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t-4 border-black/10 pt-4">
          <span className="text-xs font-black uppercase tracking-widest text-black/60 mr-1">
            {t('Landing page terms')}
          </span>
          {allTerms.map((t) => (
            <Chip key={t} active={term === t} onClick={() => setTerm(term === t ? null : t)} small>
              {t}
            </Chip>
          ))}
          {filtersActive && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory(null);
                setTerm(null);
                setStatus('all');
                setFavoritesOnly(false);
              }}
              className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-widest text-black/70 hover:text-black ml-auto"
            >
              <X className="w-3.5 h-3.5" /> {t('Clear filters')}
            </button>
          )}
        </div>
      </div>

      <p
        role="status"
        aria-live="polite"
        className="font-black uppercase tracking-widest text-sm text-black/70"
      >
        {results.length === 1 ? t('1 training') : t('{count} trainings', { count: results.length })}
        {limit && results.length === limit ? ` · ${t('{count} shown', { count: results.length })}` : ''}
        {category ? ` ${t('in {category}', { category })}` : ''}
        {term ? ` · ${term}` : ''}
      </p>

      {results.length === 0 ? (
        <div className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-12 text-center">
          <p className="font-black uppercase tracking-widest text-lg">{t('No training matches those filters')}</p>
          <p className="font-bold text-black/60 mt-2">
            {t('Try a different framework name or clear the filters.')}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {results.map((training) => (
            <TrainingCard
              key={training.slug}
              training={training}
              onOpen={onOpen}
              isFavorite={lib.favorites.includes(training.slug)}
              isCompleted={lib.completed.includes(training.slug)}
              isVisited={lib.visited.includes(training.slug)}
              builtAt={training.builtAt ?? undefined}
              reportsCompletion={training.reportsCompletion}
              hasSavedWork={hasSavedSession(training.slug)}
              onDetails={onDetails}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
  small,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  small?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border-2 border-black font-bold transition-all ${
        small ? 'text-[11px] px-2.5 py-1' : 'text-xs px-3 py-1.5'
      } ${
        active
          ? 'bg-[#7c3aed] text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
          : 'bg-white text-black hover:bg-[#ffdc58]'
      }`}
    >
      {children}
    </button>
  );
}
