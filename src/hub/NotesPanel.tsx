import { useMemo, useState } from 'react';
import { Download, FileText, Search } from 'lucide-react';
import { TRAININGS_BY_SLUG, type Training } from '../data/catalog';
import { downloadText } from '../lib/exportProgress';
import { useLocale } from '../lib/i18n';
import { MAX_NOTE_LENGTH, notesToMarkdown, readNotes, searchNotes, useNotes } from '../lib/notes';

interface Props {
  onDetails: (training: Training) => void;
}

/**
 * Every note in one place, searchable.
 *
 * The notes themselves live beside the library; this is the view that makes them findable and
 * portable. Export is plain Markdown — the reader's own words, not a reformatted summary — and
 * nothing here ever leaves the device except through that file.
 */
export function NotesPanel({ onDetails }: Props) {
  const notes = useNotes();
  const { t, localeTag } = useLocale();
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');

  const titleFor = (slug: string) => TRAININGS_BY_SLUG.get(slug)?.title ?? slug;
  const results = useMemo(() => searchNotes(notes, query, titleFor), [notes, query]);
  const total = Object.keys(notes).length;

  const exportNotes = () => {
    const text = notesToMarkdown(readNotes(), titleFor);
    const filename = `grcall-notes-${new Date().toISOString().slice(0, 10)}.md`;
    downloadText(filename, text, 'text/markdown;charset=utf-8');
    setMessage(t('Notes exported to {filename}.', { filename }));
  };

  return (
    <section
      aria-labelledby="notes-panel-heading"
      className="mt-5 bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-5"
    >
      <div className="flex flex-wrap items-center gap-3">
        <h3
          id="notes-panel-heading"
          className="font-heading text-lg font-black uppercase flex items-center gap-2"
        >
          <FileText className="w-5 h-5" /> {t('Your notes')}
          <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border-2 border-black bg-[#fdfbf7]">
            {t('{count} note(s)', { count: total })}
          </span>
        </h3>
        <button
          type="button"
          onClick={exportNotes}
          disabled={total === 0}
          className="ml-auto inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border-2 border-black bg-[#ffdc58] font-black text-[11px] uppercase tracking-widest disabled:opacity-40"
        >
          <Download className="w-3.5 h-3.5" /> {t('Export notes (.md)')}
        </button>
      </div>

      {total > 0 ? (
        <>
          <label className="relative block mt-3">
            <span className="sr-only">{t('Search notes')}</span>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/60" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('Search notes')}
              className="w-full pl-9 pr-3 py-2 rounded-lg border-2 border-black bg-[#fdfbf7] text-sm font-bold focus:outline-none focus:bg-white"
            />
          </label>

          {results.length === 0 ? (
            <p className="mt-3 text-sm font-bold text-black/60">
              {t('No training matches “{query}”.', { query })}
            </p>
          ) : (
            <ul className="mt-3 max-h-72 overflow-y-auto grcall-scroll flex flex-col gap-2 pr-1">
              {results.map((entry) => {
                const training = TRAININGS_BY_SLUG.get(entry.slug);
                if (!training) return null;
                return (
                  <li key={entry.slug}>
                    <button
                      type="button"
                      onClick={() => onDetails(training)}
                      className="w-full text-left rounded-xl border-2 border-black bg-[#fdfbf7] px-3 py-2 hover:bg-[#ffdc58] transition-colors"
                    >
                      <span className="flex flex-wrap items-baseline gap-2">
                        <span className="text-sm font-black uppercase leading-tight">
                          {training.title}
                        </span>
                        {entry.updatedAt > 0 && (
                          <span className="text-[10px] font-bold text-black/70">
                            {new Date(entry.updatedAt).toLocaleDateString(localeTag)}
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-xs font-medium text-black/70 line-clamp-2">
                        {entry.text.slice(0, MAX_NOTE_LENGTH)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      ) : (
        <p className="mt-2 text-sm font-bold text-black/60">
          {t('No notes yet. Open a training and write what to revisit.')}
        </p>
      )}

      {message && (
        <p role="status" className="mt-3 text-xs font-black uppercase tracking-widest">
          {message}
        </p>
      )}
    </section>
  );
}
