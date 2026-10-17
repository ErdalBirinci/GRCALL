import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, CornerDownLeft, FileText } from 'lucide-react';
import { TRAININGS, TRAININGS_BY_SLUG, type Training } from '../data/catalog';
import { useFocusTrap } from '../lib/focusTrap';
import { useLocale } from '../lib/i18n';
import { searchNotes, useNotes } from '../lib/notes';
import { navigate } from '../lib/router';

/**
 * A keyboard-first way to reach any training.
 *
 * Mounted on first ⌘K from `App` (the chunk is fetched only then), so the landing page does not
 * pay for a dialog most readers never open. The hub's own search box remains the filtered view;
 * this is jump-to-one, and it searches notes as well as titles.
 */

const MAX_TRAININGS = 8;
const MAX_NOTES = 4;

type Item =
  | { kind: 'training'; training: Training }
  | { kind: 'note'; training: Training; text: string };

interface Props {
  onClose: () => void;
}

export function CommandPalette({ onClose }: Props) {
  const { t } = useLocale();
  const notes = useNotes();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef);

  useEffect(() => {
    requestAnimationFrame(() => inputRef.current?.focus());
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const items = useMemo<Item[]>(() => {
    const needle = query.trim().toLowerCase();
    const titleFor = (slug: string) => TRAININGS_BY_SLUG.get(slug)?.title ?? slug;

    const trainingMatches = (
      needle === ''
        ? TRAININGS.slice(0, MAX_TRAININGS)
        : TRAININGS.map((training) => {
            const haystack = [
              training.title,
              training.category,
              training.slug,
              training.tags.join(' '),
              training.landingTerms.join(' '),
            ]
              .join(' ')
              .toLowerCase();
            if (!haystack.includes(needle)) return null;
            const score =
              (training.title.toLowerCase().includes(needle) ? 2 : 0) +
              (training.category.toLowerCase().includes(needle) ? 1 : 0);
            return { training, score };
          })
            .filter((entry): entry is { training: Training; score: number } => entry !== null)
            .sort((a, b) => b.score - a.score)
            .slice(0, MAX_TRAININGS)
            .map((entry) => entry.training)
    ).map<Item>((training) => ({ kind: 'training', training }));

    if (needle === '') return trainingMatches;

    const noteMatches = searchNotes(notes, needle, titleFor)
      .map((entry) => {
        const training = TRAININGS_BY_SLUG.get(entry.slug);
        return training ? { kind: 'note' as const, training, text: entry.text } : null;
      })
      .filter((entry): entry is Item & { kind: 'note' } => entry !== null)
      .slice(0, MAX_NOTES);

    return [...trainingMatches, ...noteMatches];
  }, [query, notes]);

  useEffect(() => {
    setIndex(0);
  }, [query]);

  const choose = (item: Item) => {
    onClose();
    if (item.kind === 'note') {
      navigate(`/trainings?detail=${encodeURIComponent(item.training.slug)}`);
    } else {
      navigate(item.training.route);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/50 p-4 pt-[12vh] grcall-no-print"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={t('Search trainings palette')}
        className="mx-auto w-full max-w-xl bg-[#fdfbf7] border-4 border-black rounded-2xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b-4 border-black bg-white">
          <Search className="w-5 h-5 shrink-0 text-black/70" />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded="true"
            aria-controls="command-results"
            aria-activedescendant={items[index] ? `command-option-${index}` : undefined}
            aria-autocomplete="list"
            type="text"
            value={query}
            placeholder={t('Search all trainings…')}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                setIndex((value) => (items.length === 0 ? 0 : (value + 1) % items.length));
              } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                setIndex((value) =>
                  items.length === 0 ? 0 : (value - 1 + items.length) % items.length
                );
              } else if (event.key === 'Enter') {
                event.preventDefault();
                const chosen = items[index];
                if (chosen) choose(chosen);
              }
            }}
            className="flex-1 bg-transparent font-bold text-base focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded border-2 border-black bg-[#fdfbf7]">
            Esc
          </kbd>
        </div>

        {items.length === 0 ? (
          <p className="p-6 font-bold text-black/60 text-sm">
            {t('No training matches “{query}”.', { query: query.trim() })}
          </p>
        ) : (
          <ul
            id="command-results"
            role="listbox"
            aria-label={t('Search trainings')}
            className="max-h-[52vh] overflow-y-auto grcall-scroll py-2"
          >
            {items.map((item, position) => (
              /* An option must not contain a button: the combobox owns the interaction and
               * announces the option through aria-activedescendant. A nested control made the
               * option itself unfocusable for assistive tech. */
              <li
                key={`${item.kind}:${item.training.slug}`}
                id={`command-option-${position}`}
                role="option"
                aria-selected={position === index}
                onMouseEnter={() => setIndex(position)}
                onClick={() => choose(item)}
                className={`w-full text-left px-4 py-2.5 flex items-center gap-3 cursor-pointer ${
                  position === index ? 'bg-[#ffdc58]' : 'bg-transparent'
                }`}
              >
                {item.kind === 'note' && <FileText className="w-4 h-4 shrink-0" />}
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-black uppercase leading-tight truncate">
                    {item.kind === 'note'
                      ? t('Note · {title}', { title: item.training.title })
                      : item.training.title}
                  </span>
                  <span className="block text-[11px] font-bold text-black/70 truncate">
                    {item.kind === 'note'
                      ? item.text
                      : `${item.training.category}${
                          item.training.available ? '' : ` · ${t('Build failed')}`
                        }`}
                  </span>
                </span>
                {position === index && <CornerDownLeft className="w-4 h-4 shrink-0" />}
              </li>
            ))}
          </ul>
        )}

        <div className="px-4 py-2 border-t-4 border-black bg-white flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-black/70">
          <span>{t('Notes are searched too')}</span>
          <span className="ml-auto">{t('↑↓ move · ↵ open')}</span>
        </div>
      </div>
    </div>
  );
}
