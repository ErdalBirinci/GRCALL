import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, RotateCw, Star } from 'lucide-react';
import { CATALOG_SUMMARY, TRAININGS, TRAININGS_BY_SLUG } from '../data/catalog';
import { library, useLibrary } from '../lib/library';
import { Link, navigate } from '../lib/router';
import { ShellHeader } from '../hub/ShellHeader';

/**
 * Training runner.
 *
 * Each simulation is served at /t/<slug>/ as a fully independent bundle. Mounting it in
 * an iframe keeps that isolation — 93 applications built from different upstream
 * generations share one origin without leaking CSS, globals or router state into each
 * other or into the shell. Because it is same-origin the frame is also scriptable, so the
 * shell can keep its own chrome, progress and navigation around it.
 */
export function TrainingRunner({ slug }: { slug: string }) {
  const lib = useLibrary();
  const training = TRAININGS_BY_SLUG.get(slug);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [frameKey, setFrameKey] = useState(0);
  const [loaded, setLoaded] = useState(false);
  /**
   * Whether this visit produced saved answers inside the training.
   *
   * The frame is same-origin, so its localStorage is this document's storage too — but the
   * shell cannot attribute the keys already there to a particular training, because every
   * training ever opened on this origin wrote into the same store. What it can see is which
   * keys appear while this training is open, which is a fact about this visit and nothing
   * more. That is the closest thing to "continue where you left off" that can be said here.
   */
  const [hasSavedState, setHasSavedState] = useState(false);

  useEffect(() => {
    if (training?.available) library.markOpened(slug);
  }, [slug, training?.available]);

  useEffect(() => {
    setLoaded(false);
    setHasSavedState(false);
    setFrameKey((k) => k + 1);
  }, [slug]);

  /**
   * "Continue where you left off", as far as it can be told.
   *
   * Snapshot the non-shell storage keys when the frame finishes loading, then diff that list
   * while the reader works: keys this training added are keys that did not exist before it
   * started. Polled rather than event-driven because a training writes to localStorage at
   * moments the shell can neither see nor hook from outside, and `storage` events do not fire
   * in the document that made the change.
   */
  useEffect(() => {
    if (!loaded) return;

    const keysNow = () => {
      const keys = new Set<string>();
      try {
        for (let i = 0; i < window.localStorage.length; i += 1) {
          const key = window.localStorage.key(i);
          if (key && !key.startsWith('grcall:')) keys.add(key);
        }
      } catch {
        /* Storage is unavailable (private mode, blocked cookies): nothing to report. */
      }
      return keys;
    };

    const before = keysNow();
    const check = () => {
      let added = false;
      for (const key of keysNow()) {
        if (!before.has(key)) {
          added = true;
          break;
        }
      }
      setHasSavedState((current) => (current === added ? current : added));
    };

    check();
    const timer = window.setInterval(check, 4000);
    return () => window.clearInterval(timer);
  }, [loaded, slug]);

  // Left/right arrows jump between trainings in the same category, like a course list;
  // Escape leaves for the hub. This handler covers the shell's own chrome, i.e. whenever
  // focus is on the header, the toolbar or the footer nav rather than inside the training.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'Escape') navigate('/trainings');
      if (e.key === 'ArrowRight' && next) navigate(next.route);
      if (e.key === 'ArrowLeft' && previous) navigate(previous.route);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  /**
   * The same shortcuts, inside the training — one layer for all 93 of them.
   *
   * A key pressed while a simulation has focus never reaches this window: the training is a
   * separate document and owns the keyboard, so the handler above is deaf to it. Because the
   * frame is same-origin, the shell can attach its own listener to that document instead.
   * Every training therefore answers Escape and the arrow keys exactly as the shell's chrome
   * does, without injecting a line of code into 93 separately built bundles.
   *
   * Two guards, because a training's own interface may use the same keys: a key that another
   * handler has already claimed (`defaultPrevented`) is left alone, and Escape is ignored
   * while the training has a dialog open, so the dialog closes first.
   */
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || !loaded) return;
    const doc = frame.contentDocument;
    if (!doc) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;

      const target = e.target as HTMLElement | null;
      const typing =
        !!target && (target.isContentEditable || /^(input|textarea|select)$/i.test(target.tagName));
      if (typing && e.key !== 'Escape') return;

      if (doc.querySelector('dialog[open], [role="dialog"], [aria-modal="true"]')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        navigate('/trainings');
      } else if (e.key === 'ArrowRight' && next) {
        e.preventDefault();
        navigate(next.route);
      } else if (e.key === 'ArrowLeft' && previous) {
        e.preventDefault();
        navigate(previous.route);
      }
    };

    doc.addEventListener('keydown', onKey);
    return () => doc.removeEventListener('keydown', onKey);
  });

  if (!training) {
    return (
      <div className="min-h-screen bg-[#Fdfbf7]">
        <ShellHeader showBack />
        <main className="max-w-3xl mx-auto px-6 py-24 text-center">
          <h1 className="font-heading text-4xl font-black uppercase mb-4">Training not found</h1>
          <p className="font-bold text-black/70 mb-8">
            There is no training called <code className="bg-black/10 px-2 py-0.5 rounded">{slug}</code> in the
            GRCALL catalog.
          </p>
          <Link
            to="/trainings"
            className="inline-block px-6 py-3 rounded-xl border-2 border-black bg-[#ffdc58] font-black uppercase text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            Browse all {CATALOG_SUMMARY.trainingCount} trainings
          </Link>
        </main>
      </div>
    );
  }

  const inCategory = TRAININGS.filter((t) => t.category === training.category && t.available);
  const index = inCategory.findIndex((t) => t.slug === training.slug);
  const previous = index > 0 ? inCategory[index - 1] : null;
  const next = index >= 0 && index < inCategory.length - 1 ? inCategory[index + 1] : null;
  const isFavorite = lib.favorites.includes(training.slug);
  const isCompleted = lib.completed.includes(training.slug);

  return (
    <div className="h-screen flex flex-col bg-[#Fdfbf7]">
      <ShellHeader
        showBack
        center={
          <div className="min-w-0 text-center hidden sm:block">
            <p className="font-black uppercase tracking-wider text-sm truncate">{training.title}</p>
            <p className="text-[11px] font-bold uppercase tracking-widest text-black/50 truncate">
              {training.category}
            </p>
          </div>
        }
      />

      <div className="grcall-no-print flex items-center gap-2 px-4 py-2 border-b-2 border-black bg-white overflow-x-auto">
        <span className="text-[11px] font-black uppercase tracking-widest text-black/50 shrink-0">
          {training.landingTerms.length ? `Landing terms: ${training.landingTerms.join(' · ')}` : 'Training'}
        </span>

        {/* Set when this visit has written saved answers into the training's own storage. */}
        {hasSavedState && (
          <span
            role="status"
            className="shrink-0 text-[11px] font-black uppercase tracking-widest text-black bg-[#2dd4bf] border-2 border-black rounded-lg px-2 py-0.5"
          >
            Saved on this device — reopening this training continues where you left off
          </span>
        )}

        <div className="ml-auto flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => library.toggleFavorite(training.slug)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-black text-[11px] font-black uppercase tracking-wider transition-colors ${
              isFavorite ? 'bg-[#ffdc58]' : 'bg-white hover:bg-[#ffdc58]'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-black' : ''}`} /> Favourite
          </button>

          <button
            type="button"
            onClick={() => library.toggleCompleted(training.slug)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-black text-[11px] font-black uppercase tracking-wider transition-colors ${
              isCompleted ? 'bg-[#2dd4bf]' : 'bg-white hover:bg-[#2dd4bf]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" /> {isCompleted ? 'Completed' : 'Mark complete'}
          </button>

          <button
            type="button"
            onClick={() => setFrameKey((k) => k + 1)}
            title="Reload the simulation"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-black bg-white text-[11px] font-black uppercase tracking-wider hover:bg-[#ffdc58] transition-colors"
          >
            <RotateCw className="w-3.5 h-3.5" /> Reload
          </button>

          <a
            href={training.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-black bg-[#7c3aed] text-white text-[11px] font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Full screen
          </a>
        </div>
      </div>

      <div className="flex-1 relative bg-white">
        {!loaded && (
          <div className="absolute inset-0 grid place-items-center bg-[#Fdfbf7] z-10">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 rounded-full border-4 border-black border-t-transparent grcall-spinner" />
              <p className="font-black uppercase tracking-widest text-sm">Loading {training.title}…</p>
            </div>
          </div>
        )}

        {training.available ? (
          <iframe
            key={frameKey}
            ref={frameRef}
            src={training.href}
            title={training.title}
            className="grcall-frame"
            onLoad={() => setLoaded(true)}
            allow="clipboard-write; fullscreen; autoplay"
          />
        ) : (
          <div className="h-full grid place-items-center p-8 text-center">
            <div className="max-w-lg">
              <h2 className="font-heading text-3xl font-black uppercase mb-3">Bundle unavailable</h2>
              <p className="font-bold text-black/70">
                This training is in the catalog but its bundle was not produced by the last build. Run{' '}
                <code className="bg-black/10 px-1.5 py-0.5 rounded">npm run build:trainings</code> and check{' '}
                <code className="bg-black/10 px-1.5 py-0.5 rounded">data/build-report.json</code>.
              </p>
            </div>
          </div>
        )}
      </div>

      <nav className="grcall-no-print flex items-stretch border-t-4 border-black bg-[#Fdfbf7]">
        <button
          type="button"
          disabled={!previous}
          onClick={() => previous && navigate(previous.route)}
          className="flex-1 flex items-center gap-3 px-4 py-3 text-left disabled:opacity-40 hover:bg-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5 shrink-0" />
          <span className="min-w-0">
            <span className="block text-[10px] font-black uppercase tracking-widest text-black/50">Previous</span>
            <span className="block font-bold text-sm truncate">{previous?.title ?? '—'}</span>
          </span>
        </button>

        <span className="w-px bg-black/20" />

        <button
          type="button"
          disabled={!next}
          onClick={() => next && navigate(next.route)}
          className="flex-1 flex items-center justify-end gap-3 px-4 py-3 text-right disabled:opacity-40 hover:bg-white transition-colors"
        >
          <span className="min-w-0">
            <span className="block text-[10px] font-black uppercase tracking-widest text-black/50">Next</span>
            <span className="block font-bold text-sm truncate">{next?.title ?? '—'}</span>
          </span>
          <ChevronRight className="w-5 h-5 shrink-0" />
        </button>
      </nav>
    </div>
  );
}
