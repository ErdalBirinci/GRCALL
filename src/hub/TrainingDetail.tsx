import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type { Training } from '../data/catalog';
import { pathsForSlug } from '../data/paths';
import { useFocusTrap } from '../lib/focusTrap';
import { useLocale } from '../lib/i18n';
import { library, useLibrary } from '../lib/library';
import { clearNote, MAX_NOTE_LENGTH, noteFor, saveNote } from '../lib/notes';
import {
  canSaveOffline,
  isTrainingOffline,
  saveTrainingOffline,
} from '../lib/offline';
import { clearSavedSession, savedSessionCount } from '../lib/trainingSessions';
import { CompletionRecord } from './CompletionRecord';

interface Props {
  training: Training;
  onOpen: (training: Training) => void;
  onClose: () => void;
}

const YEAR_MS = 365 * 86_400_000;

/**
 * One training's dossier: what it is, whether there is saved work, what the completion rests
 * on, the reader's notes, and the actions that only make sense per training (clear its answers,
 * save it for offline, print its record). Kept as a dialog so the hub behind it keeps its
 * filters and scroll position.
 */
export function TrainingDetail({ training, onOpen, onClose }: Props) {
  const lib = useLibrary();
  const { t, localeTag } = useLocale();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [note, setNote] = useState(() => noteFor(training.slug)?.text ?? '');
  const [noteState, setNoteState] = useState<'idle' | 'saved'>('idle');
  const [savedKeys, setSavedKeys] = useState(() => savedSessionCount(training.slug));
  const [offline, setOffline] = useState<'unknown' | 'yes' | 'no'>('unknown');
  const [offlineMessage, setOfflineMessage] = useState('');
  const [savingOffline, setSavingOffline] = useState(false);
  const [record, setRecord] = useState(false);
  const [notice, setNotice] = useState('');

  const isCompleted = lib.completed.includes(training.slug);
  const completedBy = lib.completedBy[training.slug] ?? 'self';
  const completedAt = lib.completedAt?.[training.slug] ?? 0;
  const isFavorite = lib.favorites.includes(training.slug);
  const paths = useMemo(() => pathsForSlug(training.slug), [training.slug]);

  // The printable record is layered above this dialog; while it is open, this one must not
  // steal Tab or Escape from it.
  useFocusTrap(dialogRef, !record);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    if (record) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, record]);

  useEffect(() => {
    let cancelled = false;
    if (!canSaveOffline()) return;
    isTrainingOffline(training.href).then((value) => {
      if (!cancelled) setOffline(value ? 'yes' : 'no');
    });
    return () => {
      cancelled = true;
    };
  }, [training.href]);

  // Autosave the note; the store has no timer of its own, so the debounce lives here.
  useEffect(() => {
    if (note === (noteFor(training.slug)?.text ?? '')) return;
    const timer = window.setTimeout(() => {
      saveNote(training.slug, note);
      setNoteState('saved');
    }, 500);
    return () => window.clearTimeout(timer);
  }, [note, training.slug]);

  const saveForOffline = async () => {
    setSavingOffline(true);
    setOfflineMessage('');
    const result = await saveTrainingOffline(training.href);
    setSavingOffline(false);
    if (result.ok) {
      setOffline('yes');
      setOfflineMessage(t('Saved {count} file(s) for offline use.', { count: result.saved }));
    } else {
      setOfflineMessage(t('Could not save this training offline.'));
    }
  };

  const clearAnswers = () => {
    if (!window.confirm(t('Clear saved answers') + '?')) return;
    const removed = clearSavedSession(training.slug);
    setSavedKeys(0);
    setNotice(
      removed > 0
        ? t('Removed {count} saved value(s).', { count: removed })
        : t('Nothing was saved.')
    );
  };

  const clearNotes = () => {
    clearNote(training.slug);
    setNote('');
    setNoteState('idle');
    setNotice(t('Note deleted.'));
  };

  const date = (at: number) =>
    at > 0
      ? new Date(at).toLocaleDateString(localeTag, {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : null;

  const reviewedRaw = training.contentReviewedAt;
  const reviewed = reviewedRaw ? new Date(`${reviewedRaw}T00:00:00`) : null;
  const reviewStale = reviewed !== null && Date.now() - reviewed.getTime() > YEAR_MS;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 p-3 sm:p-8 overflow-y-auto grcall-scroll">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="training-detail-title"
        className="mx-auto max-w-3xl bg-[#fdfbf7] border-4 border-black rounded-2xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] my-6"
      >
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b-4 border-black bg-white">
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-widest text-black/70">
              {training.category}
            </p>
            <h2 id="training-detail-title" className="font-heading text-2xl font-black uppercase leading-tight">
              {training.title}
            </h2>
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {isCompleted && (
                <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border-2 border-black bg-black text-white">
                  <CheckCircle2 className="w-3 h-3" /> {t('Done')}
                </span>
              )}
              {savedKeys > 0 && !isCompleted && (
                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border-2 border-black bg-[#2dd4bf]">
                  {t('Saved work')}
                </span>
              )}
              {training.reportsCompletion && (
                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border-2 border-black bg-white">
                  {t('Finish reported')}
                </span>
              )}
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t('Close training details')}
            className="shrink-0 w-9 h-9 grid place-items-center rounded-full border-2 border-black bg-white hover:bg-[#ffdc58]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 grid gap-6">
          <p className="font-bold leading-relaxed">{training.description}</p>

          <div className="flex flex-wrap gap-2">
            {training.roles.map((role) => (
              <span key={role} className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border-2 border-black bg-white">
                {role}
              </span>
            ))}
            {training.tags.slice(0, 6).map((tag) => (
              <span key={tag} className="text-[10px] font-bold px-2 py-1 rounded bg-black/10">
                {tag}
              </span>
            ))}
          </div>

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="border-2 border-black rounded-xl p-4 bg-white">
              <h3 className="text-[11px] font-black uppercase tracking-widest text-black/60 mb-1">
                {t('Content review')}
              </h3>
              <p className={`text-sm font-bold ${reviewStale ? 'text-[#b91c1c]' : ''}`}>
                {reviewed === null
                  ? t('Not recorded.')
                  : t('Last reviewed {date}', {
                      date: reviewed.toLocaleDateString(localeTag, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      }),
                    })}
              </p>
              {reviewStale && (
                <p className="text-xs font-bold mt-1">
                  {t('Reviewed {date} — older than a year, the regulation may have changed.', {
                    date: reviewed.toLocaleDateString(localeTag),
                  })}
                </p>
              )}
            </div>
            <div className="border-2 border-black rounded-xl p-4 bg-white">
              <h3 className="text-[11px] font-black uppercase tracking-widest text-black/60 mb-1">
                {t('Estimated time')}
              </h3>
              <p className="text-sm font-bold">
                {training.estimatedMinutes
                  ? t('About {minutes} min (editorial estimate, not measured).', {
                      minutes: training.estimatedMinutes,
                    })
                  : t('Not recorded.')}
              </p>
            </div>
          </section>

          {paths.length > 0 && (
            <section>
              <h3 className="text-[11px] font-black uppercase tracking-widest text-black/60 mb-2">
                {t('Part of')}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {paths.map((path) => (
                  <li key={path.id} className="text-xs font-bold px-2 py-1 rounded-md border-2 border-black bg-white">
                    {path.title}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="border-2 border-black rounded-xl p-4 bg-white">
            <h3 className="text-[11px] font-black uppercase tracking-widest text-black/60 mb-2">
              {t('Saved work')}
            </h3>
            <p className="text-sm font-bold">
              {savedKeys > 0
                ? t('{count} saved value(s) from this training on this device.', { count: savedKeys })
                : t('This training has not saved any answers on this device.')}
            </p>
            {savedKeys > 0 && (
              <button
                type="button"
                onClick={clearAnswers}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest px-3 py-2 rounded-lg border-2 border-black bg-white hover:bg-[#ff6b6b] hover:text-white"
              >
                <Trash2 className="w-3.5 h-3.5" /> {t('Clear saved answers')}
              </button>
            )}
          </section>

          <section className="border-2 border-black rounded-xl p-4 bg-white">
            <h3 className="text-[11px] font-black uppercase tracking-widest text-black/60 mb-2">
              {t('Completion')}
            </h3>
            <p className="text-sm font-bold">
              {isCompleted
                ? completedBy === 'simulation'
                  ? t('The simulation reported a finished run.')
                  : t('You marked this training complete.')
                : t('Not marked complete yet.')}
            </p>
            {isCompleted && date(completedAt) && (
              <p className="text-xs font-bold text-black/60 mt-1">
                {t('Recorded {date}', { date: date(completedAt)! })}
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => library.toggleCompleted(training.slug)}
                className="text-xs font-black uppercase tracking-widest px-3 py-2 rounded-lg border-2 border-black bg-white hover:bg-[#ffdc58]"
              >
                {isCompleted ? t('Remove completion') : t('Mark complete')}
              </button>
              {isCompleted && (
                <button
                  type="button"
                  onClick={() => setRecord(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest px-3 py-2 rounded-lg border-2 border-black bg-[#ffdc58]"
                >
                  <FileText className="w-3.5 h-3.5" /> {t('Print record')}
                </button>
              )}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between gap-3 mb-2">
              <h3 className="text-[11px] font-black uppercase tracking-widest text-black/60">
                {t('Notes')}
              </h3>
              <span className="text-[10px] font-bold uppercase tracking-widest text-black/70">
                {noteState === 'saved' ? t('Saved locally') : `${note.length}/${MAX_NOTE_LENGTH}`}
              </span>
            </div>
            <label htmlFor="training-note" className="sr-only">
              {t('Notes for {title}', { title: training.title })}
            </label>
            <textarea
              id="training-note"
              value={note}
              maxLength={MAX_NOTE_LENGTH}
              onChange={(event) => {
                setNote(event.target.value);
                setNoteState('idle');
              }}
              rows={5}
              placeholder={t('Private notes: what to revisit, questions for the team…')}
              className="w-full rounded-xl border-2 border-black bg-white p-3 text-sm font-medium"
            />
            {note.trim() !== '' && (
              <button
                type="button"
                onClick={clearNotes}
                className="mt-2 inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-widest text-black/60 hover:text-black"
              >
                <Trash2 className="w-3 h-3" /> {t('Delete note')}
              </button>
            )}
          </section>

          <section className="border-2 border-black rounded-xl p-4 bg-white">
            <h3 className="text-[11px] font-black uppercase tracking-widest text-black/60 mb-2">
              {t('Offline')}
            </h3>
            <p className="text-sm font-bold">
              {offline === 'yes'
                ? t('This training is stored on this device.')
                : offline === 'no'
                  ? t('Not saved for offline use yet.')
                  : t('Checking') + '…'}
            </p>
            {canSaveOffline() && (
              <button
                type="button"
                onClick={saveForOffline}
                disabled={savingOffline || !training.available}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest px-3 py-2 rounded-lg border-2 border-black bg-white hover:bg-[#2dd4bf] disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                {savingOffline ? t('Saving…') : t('Save for offline')}
              </button>
            )}
            {offlineMessage && <p className="text-xs font-bold text-black/60 mt-2">{offlineMessage}</p>}
          </section>

          {notice && (
            <p role="status" className="text-xs font-black uppercase tracking-widest">
              {notice}
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!training.available}
              onClick={() => onOpen(training)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-black bg-[#7c3aed] text-white font-black text-xs uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] disabled:opacity-50"
            >
              {savedKeys > 0 ? t('Continue training') : t('Start training')}
            </button>
            <button
              type="button"
              onClick={() => library.toggleFavorite(training.slug)}
              className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border-2 border-black font-black text-xs uppercase tracking-widest ${
                isFavorite ? 'bg-[#ffdc58]' : 'bg-white'
              }`}
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-black' : ''}`} />
              {isFavorite ? t('Favourited') : t('Favourite')}
            </button>
            <a
              href={training.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border-2 border-black bg-white font-black text-xs uppercase tracking-widest"
            >
              <ExternalLink className="w-4 h-4" /> {t('Full screen')}
            </a>
          </div>
        </div>
      </div>

      {record && (
        <CompletionRecord
          training={training}
          completedAt={completedAt}
          completedBy={completedBy}
          onClose={() => setRecord(false)}
        />
      )}
    </div>
  );
}
