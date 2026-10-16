import { useMemo, useState } from 'react';
import { Filter, Search, X } from 'lucide-react';
import { CATEGORIES, CATALOG_SUMMARY, TRAININGS, type Training } from '../data/catalog';
import { useLibrary } from '../lib/library';
import { TrainingCard } from './TrainingCard';

interface Props {
  onOpen: (training: Training) => void;
  /** Landing-page embeds show a shorter list; the hub route shows everything. */
  limit?: number;
  initialCategory?: string | null;
}

type Sort = 'curated' | 'title' | 'recent';

export function TrainingExplorer({ onOpen, limit, initialCategory = null }: Props) {
  const lib = useLibrary();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(initialCategory);
  const [term, setTerm] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>('curated');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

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
  }, [query, category, term, sort, favoritesOnly, limit, lib.favorites, lib.lastOpened]);

  const filtersActive = Boolean(query || category || term || favoritesOnly);

  return (
    <div className="flex flex-col gap-8">
      <div className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex flex-col lg:flex-row gap-4">
          <label className="relative flex-1">
            <span className="sr-only">Search trainings</span>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/50" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${CATALOG_SUMMARY.trainingCount} trainings — try "GDPR", "ISO 27001", "risk", "AI Act"…`}
              className="w-full pl-12 pr-4 py-4 bg-[#Fdfbf7] border-4 border-black rounded-xl font-bold placeholder:font-bold placeholder:text-black/40 focus:outline-none focus:bg-white"
            />
          </label>

          <div className="flex gap-3">
            <label className="relative">
              <span className="sr-only">Sort trainings</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="appearance-none h-full pl-4 pr-10 py-4 bg-[#Fdfbf7] border-4 border-black rounded-xl font-black text-sm uppercase tracking-wider focus:outline-none focus:bg-white"
              >
                <option value="curated">Curated order</option>
                <option value="title">A → Z</option>
                <option value="recent">Recently opened</option>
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
              Favourites {lib.favorites.length > 0 && `(${lib.favorites.length})`}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Chip active={!category} onClick={() => setCategory(null)}>
            All categories ({CATALOG_SUMMARY.trainingCount})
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
            Landing page terms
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
                setFavoritesOnly(false);
              }}
              className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-widest text-black/70 hover:text-black ml-auto"
            >
              <X className="w-3.5 h-3.5" /> Clear filters
            </button>
          )}
        </div>
      </div>

      <p className="font-black uppercase tracking-widest text-sm text-black/70">
        {results.length} training{results.length === 1 ? '' : 's'}
        {limit && results.length === limit ? ' shown' : ''}
        {category ? ` in ${category}` : ''}
        {term ? ` · ${term}` : ''}
      </p>

      {results.length === 0 ? (
        <div className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-12 text-center">
          <p className="font-black uppercase tracking-widest text-lg">No training matches those filters</p>
          <p className="font-bold text-black/60 mt-2">Try a different framework name or clear the filters.</p>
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
