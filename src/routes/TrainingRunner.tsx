import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  RotateCw,
  Star,
} from 'lucide-react';
import { CATALOG_SUMMARY, TRAININGS, TRAININGS_BY_SLUG } from '../data/catalog';
import { library, useLibrary } from '../lib/library';
import { finishedProbe, reportsCompletion } from '../lib/trainingSignal';
import { Link, navigate } from '../lib/router';
import { ShellHeader } from '../hub/ShellHeader';
import { StorageWarning } from '../hub/StorageWarning';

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
   * Whether the bundle answers before the frame is mounted.
   *
   * Catalog `available` only says the last build produced a bundle; it cannot know that this
   * server is serving it (a broken deploy, a missing public/t copy). A HEAD request is cheap
   * and turns a blank frame into an explanation.
   */
  const [preflight, setPreflight] = useState<'checking' | 'ready' | 'missing'>('checking');
  /** A frame that never fires `load` is otherwise indistinguishable from a slow one. */
  const [timedOut, setTimedOut] = useState(false);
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
  /**
   * Set when this simulation reported a finished run during this visit, so the chrome can say
   * where the completion came from. The evidence line is kept for the tooltip.
   */
  const [reported, setReported] = useState<string | null>(null);
  /**
   * Once the reader undoes a reported completion, the shell stops reporting for this visit.
   * Otherwise the two-second poll would immediately mark it again and the undo button would be
   * a lie.
   */
  const declined = useRef(false);

  useEffect(() => {
    // Only once the document has answered. A slug whose bundle is missing must not be recorded
    // as "Started" just because the catalog still lists it.
    if (preflight === 'ready') library.markOpened(slug);
  }, [slug, preflight]);

  useEffect(() => {
    setLoaded(false);
    setTimedOut(false);
    setPreflight('checking');
    setHasSavedState(false);
    setReported(null);
    declined.current = false;
    setFrameKey((k) => k + 1);
  }, [slug]);

  // Ask the server for the training document before mounting it.
  useEffect(() => {
    if (!training?.available) {
      setPreflight('missing');
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    setPreflight('checking');

    fetch(training.href, { method: 'HEAD', cache: 'no-store', signal: controller.signal })
      .then((response) => {
        if (!cancelled) setPreflight(response.ok ? 'ready' : 'missing');
      })
      .catch(() => {
        if (cancelled) return;
        // Offline is not "missing": the service worker may hold this document and the frame
        // can serve it. A failure while the browser reports a connection is a broken deploy,
        // and the panel explains that instead.
        setPreflight(navigator.onLine ? 'missing' : 'ready');
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [slug, frameKey, training?.available, training?.href]);

  // A training that never finishes loading gets an explanation, not an endless spinner.
  useEffect(() => {
    if (loaded) return;
    const timer = window.setTimeout(() => setTimedOut(true), 15000);
    return () => window.clearTimeout(timer);
  }, [loaded, frameKey]);

  const retry = () => {
    setTimedOut(false);
    setLoaded(false);
    setFrameKey((k) => k + 1);
  };

  /**
   * Read the training's own completion signal, if it has one.
   *
   * `trainingSignal.ts` holds the reviewed table of "this simulation writes this value when it
   * is finished". The frame is same-origin, so its storage is this document's storage; polling
   * is still the only way to see a write, because `storage` events do not fire in the document
   * that made the change and the shell cannot hook the training's own setter. A training with
   * no reviewed signal is left completely alone — the banner and the automatic mark never fire.
   */
  useEffect(() => {
    if (!loaded || !training?.available || declined.current) return;

    const read = (key: string) => {
      try {
        return window.localStorage.getItem(key);
      } catch {
        return null;
      }
    };

    const check = () => {
      // The undo handler flips this after the interval already exists, so the guard has to be
      // inside the tick as well as at setup.
      if (declined.current) return;
      const probe = finishedProbe(slug, read);
      if (!probe) return;
      library.completeFromSimulation(slug);
      setReported((current) => current ?? probe.evidence);
    };

    check();
    const timer = window.setInterval(check, 2000);
    return () => window.clearInterval(timer);
  }, [loaded, slug, training?.available]);

  const undoReported = () => {
    declined.current = true;
    setReported(null);
    library.toggleCompleted(slug);
  };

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
        <main tabIndex={-1} className="max-w-3xl mx-auto px-6 py-24 text-center">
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
  const completedBy = lib.completedBy[training.slug];
  const showReported = reported !== null && completedBy === 'simulation';

  return (
    <main tabIndex={-1} className="h-screen flex flex-col bg-[#Fdfbf7]">
      <ShellHeader
        showBack
        center={
          <div className="min-w-0 text-center hidden sm:block">
            <h1 className="font-black uppercase tracking-wider text-sm truncate">{training.title}</h1>
            <p className="text-[11px] font-bold uppercase tracking-widest text-black/70 truncate">
              {training.category}
            </p>
          </div>
        }
      />

      <StorageWarning />

      {/*
        The toolbar wraps instead of scrolling sideways: on a phone the old single row forced a
        horizontal scrollbar and pushed the primary actions off-screen. Long, secondary text
        (landing terms, the saved-state note) is hidden at small widths; every button keeps its
        accessible name and hides only its label.
      */}
      <div className="grcall-no-print flex flex-wrap items-center gap-x-3 gap-y-2 px-3 sm:px-4 py-2 border-b-2 border-black bg-white">
        <span className="hidden xl:inline text-[11px] font-black uppercase tracking-widest text-black/70">
          {training.landingTerms.length ? `Landing terms: ${training.landingTerms.join(' · ')}` : 'Training'}
        </span>

        {/* Set when this visit has written saved answers into the training's own storage. */}
        {hasSavedState && (
          <span
            role="status"
            className="hidden md:inline-block text-[11px] font-black uppercase tracking-widest text-black bg-[#2dd4bf] border-2 border-black rounded-lg px-2 py-0.5"
          >
            Saved on this device — reopening this training continues where you left off
          </span>
        )}

        {reportsCompletion(slug) && !isCompleted && (
          <span className="hidden xl:inline-block text-[11px] font-black uppercase tracking-widest text-black/60">
            This simulation reports its own finish
          </span>
        )}

        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => library.toggleFavorite(training.slug)}
            aria-pressed={Boolean(isFavorite)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-black text-[11px] font-black uppercase tracking-wider transition-colors ${
              isFavorite ? 'bg-[#ffdc58]' : 'bg-white hover:bg-[#ffdc58]'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-black' : ''}`} />
            <span className="hidden sm:inline">Favourite</span>
          </button>

          <button
            type="button"
            onClick={() =>
              isCompleted && completedBy === 'simulation'
                ? undoReported()
                : library.toggleCompleted(training.slug)
            }
            title={
              isCompleted && completedBy === 'simulation'
                ? 'Marked complete because the simulation reported a finished run. Click to undo.'
                : undefined
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-black text-[11px] font-black uppercase tracking-wider transition-colors ${
              isCompleted ? 'bg-[#2dd4bf]' : 'bg-white hover:bg-[#2dd4bf]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />{' '}
            <span className="hidden sm:inline">
              {isCompleted
                ? completedBy === 'simulation'
                  ? 'Completed · reported'
                  : 'Completed'
                : 'Mark complete'}
            </span>
            <span className="sr-only sm:hidden">
              {isCompleted ? 'Completed' : 'Mark complete'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setFrameKey((k) => k + 1)}
            title="Reload the simulation"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-black bg-white text-[11px] font-black uppercase tracking-wider hover:bg-[#ffdc58] transition-colors"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reload</span>
            <span className="sr-only sm:hidden">Reload the simulation</span>
          </button>

          <a
            href={training.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-black bg-[#7c3aed] text-white text-[11px] font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Full screen</span>
            <span className="sr-only sm:hidden">Open the simulation full screen</span>
          </a>
        </div>
      </div>

      {/* Where the completion came from, stated in the chrome rather than left to the tooltip. */}
      {showReported && (
        <div
          role="status"
          className="grcall-no-print flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2 border-b-2 border-black bg-[#2dd4bf]/35"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span className="text-[11px] font-black uppercase tracking-widest">
            The simulation reported a finished run — marked complete here
          </span>
          <button
            type="button"
            onClick={undoReported}
            className="ml-auto text-[11px] font-black uppercase tracking-widest underline decoration-2 underline-offset-2 hover:bg-white px-2 py-0.5 rounded"
          >
            Undo
          </button>
        </div>
      )}

      <div className="flex-1 relative bg-white">
        {!loaded && !timedOut && preflight !== 'missing' && (
          <div className="absolute inset-0 grid place-items-center bg-[#Fdfbf7] z-10">
            <div className="flex flex-col items-center gap-4 text-center px-6">
              <div className="w-12 h-12 rounded-full border-4 border-black border-t-transparent grcall-spinner" />
              <p className="font-black uppercase tracking-widest text-sm">Loading {training.title}…</p>
            </div>
          </div>
        )}

        {preflight === 'missing' ? (
          <div className="h-full grid place-items-center p-6 sm:p-8 text-center">
            <div className="max-w-lg">
              <AlertTriangle className="w-10 h-10 mx-auto mb-4" />
              <h2 className="font-heading text-2xl sm:text-3xl font-black uppercase mb-3">
                {training.available ? 'The simulation did not load' : 'Bundle unavailable'}
              </h2>
              <p className="font-bold text-black/70 mb-6">
                {training.available ? (
                  <>
                    The catalog lists this training, but this server did not return its document.
                    The deploy may be missing part of <code className="bg-black/10 px-1.5 py-0.5 rounded">public/t/</code>,
                    or the request was blocked.
                  </>
                ) : (
                  <>
                    This training is in the catalog but its bundle was not produced by the last build.
                    Run <code className="bg-black/10 px-1.5 py-0.5 rounded">npm run build:trainings</code> and check{' '}
                    <code className="bg-black/10 px-1.5 py-0.5 rounded">data/build-report.json</code>.
                  </>
                )}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={retry}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-black bg-[#ffdc58] font-black uppercase text-xs shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                >
                  <RotateCw className="w-4 h-4" /> Try again
                </button>
                {training.available && (
                  <a
                    href={training.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-black bg-white font-black uppercase text-xs shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                  >
                    <ExternalLink className="w-4 h-4" /> Open directly
                  </a>
                )}
                <Link
                  to="/trainings"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-black bg-[#7c3aed] text-white font-black uppercase text-xs shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                >
                  Back to the hub
                </Link>
              </div>
            </div>
          </div>
        ) : timedOut && !loaded ? (
          <div className="h-full grid place-items-center p-6 sm:p-8 text-center">
            <div className="max-w-lg">
              <AlertTriangle className="w-10 h-10 mx-auto mb-4" />
              <h2 className="font-heading text-2xl sm:text-3xl font-black uppercase mb-3">
                Still loading after 15 seconds
              </h2>
              <p className="font-bold text-black/70 mb-6">
                The simulation has not answered. This is usually a slow first load or a blocked
                script; opening it directly shows the same document without the shell around it.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={retry}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-black bg-[#ffdc58] font-black uppercase text-xs shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                >
                  <RotateCw className="w-4 h-4" /> Reload
                </button>
                <a
                  href={training.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-black bg-white font-black uppercase text-xs shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                >
                  <ExternalLink className="w-4 h-4" /> Open directly
                </a>
              </div>
            </div>
          </div>
        ) : (
          <iframe
            key={frameKey}
            ref={frameRef}
            src={training.href}
            title={training.title}
            className="grcall-frame"
            onLoad={() => setLoaded(true)}
            allow="clipboard-write; fullscreen; autoplay"
          />
        )}
      </div>

      <nav
        aria-label="Training navigation"
        className="grcall-no-print flex items-stretch border-t-4 border-black bg-[#Fdfbf7]"
      >
        <button
          type="button"
          disabled={!previous}
          onClick={() => previous && navigate(previous.route)}
          className="flex-1 min-w-0 flex items-center gap-3 px-3 sm:px-4 py-3 text-left disabled:opacity-40 hover:bg-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5 shrink-0" />
          <span className="min-w-0 overflow-hidden">
            <span className="block text-[10px] font-black uppercase tracking-widest text-black/70">Previous</span>
            <span className="block font-bold text-sm truncate">{previous?.title ?? '—'}</span>
          </span>
        </button>

        <span className="w-px bg-black/20" />

        <button
          type="button"
          disabled={!next}
          onClick={() => next && navigate(next.route)}
          className="flex-1 min-w-0 flex items-center justify-end gap-3 px-3 sm:px-4 py-3 text-right disabled:opacity-40 hover:bg-white transition-colors"
        >
          <span className="min-w-0 overflow-hidden">
            <span className="block text-[10px] font-black uppercase tracking-widest text-black/70">Next</span>
            <span className="block font-bold text-sm truncate">{next?.title ?? '—'}</span>
          </span>
          <ChevronRight className="w-5 h-5 shrink-0" />
        </button>
      </nav>
    </main>
  );
}
