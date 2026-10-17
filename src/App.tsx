import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ErrorBoundary } from './lib/ErrorBoundary';
import { Home } from './routes/Home';
import { NotFound } from './routes/NotFound';
import { CATALOG_SUMMARY, TRAININGS_BY_SLUG } from './data/catalog';
import { useLocale } from './lib/i18n';
import { useRoute } from './lib/router';

/**
 * The shell router.
 *
 * Two things were added here beyond the routes themselves.
 *
 * **Splitting.** The home page is the landing page, and it is the only route most visitors
 * will ever open: it was pulling in the catalog grid, the training cards and the runner's
 * chrome — several hundred kilobytes of code for routes the reader had not asked for. The
 * catalog and the runner are now separate chunks, fetched when their route is opened.
 *
 * **A boundary.** Every route delegates to code this shell does not own (93 independently
 * built training applications, a generated catalog). One thrown error used to leave a blank
 * document with no way out; now the shell reports it and keeps the hub reachable, and moving
 * to another route clears the error.
 */
const Catalog = lazy(() => import('./routes/Catalog').then((m) => ({ default: m.Catalog })));
const TrainingRunner = lazy(() =>
  import('./routes/TrainingRunner').then((m) => ({ default: m.TrainingRunner }))
);

// The palette is fetched on the first ⌘K: most readers never open it, and the landing page
// should not pay for the catalog search index plus the notes store.
const CommandPalette = lazy(() =>
  import('./hub/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
// Only fetched when the URL carries a transfer fragment — never on a normal visit.
const TransferImport = lazy(() =>
  import('./hub/TransferImport').then((m) => ({ default: m.TransferImport }))
);

/** Shown while a lazily loaded route arrives. Announced, because it replaces the page. */
function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen bg-[#Fdfbf7] grid place-items-center"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-black border-t-transparent grcall-spinner" />
        <p className="font-black uppercase tracking-widest text-sm">Loading…</p>
      </div>
    </div>
  );
}

export default function App() {
  const route = useRoute();
  const { t } = useLocale();
  const [announcement, setAnnouncement] = useState('');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [transferToken, setTransferToken] = useState<string | null>(() => {
    // Read straight from the fragment: importing the transfer module here would pull the
    // whole backup format into the first paint for a feature almost no visit uses.
    const hash = window.location.hash.replace(/^#/, '');
    return hash.startsWith('transfer=') ? hash.slice('transfer='.length) || null : null;
  });
  const hasRendered = useRef(false);

  /**
   * The palette hotkey lives here, not in the palette: the component is only mounted after the
   * first press, so it cannot be the thing listening for it. A lone `/` opens it too, except
   * while the reader is typing in the hub's search or a note.
   */
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable === true;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      } else if (event.key === '/' && !typing) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Keep the document title in step with the route so browser history stays readable.
  useEffect(() => {
    const base = 'GRCHub';
    if (route.name === 'home') {
      document.title = 'Welcome To The GRCHUB — All GRC Trainings In One System';
    } else if (route.name === 'catalog') {
      document.title = `Training Hub (${CATALOG_SUMMARY.trainingCount}) — ${base}`;
    } else if (route.name === 'training') {
      const training = TRAININGS_BY_SLUG.get(route.slug);
      document.title = training ? `${training.title} — ${base}` : `Unknown training — ${base}`;
    } else {
      document.title = `Not found — ${base}`;
    }
  }, [route]);

  // Reset scroll when moving between routes (but keep in-page anchors on the home page).
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0 });
  }, [route]);

  // Changes whenever the reader moves to a different view, so a crashed route recovers on
  // navigation instead of staying broken until a reload.
  const routeKey =
    route.name === 'training'
      ? `training:${route.slug}`
      : route.name === 'notFound'
        ? `not-found:${route.path}`
        : route.name;

  /**
   * Announce the new view and move focus to it.
   *
   * Client-side navigation replaces the page without a document load, so without this a
   * screen reader stays on the old page and keyboard focus is left on a link that may no longer
   * exist. The label goes into a polite live region, and the new page's heading (or its main
   * landmark) receives focus once the lazy route has rendered. The first render is skipped —
   * there is nothing to announce on arrival, and focusing the heading then would fight the
   * reader's own starting point.
   */
  useEffect(() => {
    const label =
      route.name === 'home'
        ? t('Home')
        : route.name === 'catalog'
          ? t('Training hub, {count} trainings', { count: CATALOG_SUMMARY.trainingCount })
          : route.name === 'training'
            ? (TRAININGS_BY_SLUG.get(route.slug)?.title ?? t('Unknown training'))
            : t('Page not found');
    setAnnouncement(label);

    const focusPage = (attempt = 0) => {
      const main = document.querySelector('main');
      // The skip link is global, so every route's landmark gets the same id once it exists.
      if (main && !main.id) main.id = 'main';
      // A lazy route can mount after the reader has already tabbed or used the skip link.
      // Focus is theirs once it is inside the new page; the delayed retry must not steal it.
      const active = document.activeElement;
      if (active instanceof HTMLElement && main?.contains(active)) return;
      const target = main?.querySelector('h1') ?? main;
      if (target instanceof HTMLElement) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        return;
      }
      // A lazy route can take longer than a few frames to mount (the runner chunk is fetched
      // on demand), so keep trying for about 1.5 s instead of dropping focus to <body>.
      if (attempt < 30) window.setTimeout(() => focusPage(attempt + 1), 50);
    };

    if (hasRendered.current) requestAnimationFrame(() => focusPage());
    hasRendered.current = true;
  }, [routeKey, t]);

  const view = (() => {
    switch (route.name) {
      case 'home':
        return <Home />;
      case 'catalog':
        return <Catalog />;
      case 'training':
        return <TrainingRunner slug={route.slug} />;
      default:
        return <NotFound path={route.path} />;
    }
  })();

  return (
    <ErrorBoundary resetKey={routeKey}>
      {/* First focusable element on the page: the header and filters are long to tab through. */}
      <a
        href="#main"
        className="grcall-skip-link"
        onClick={(event) => {
          event.preventDefault();
          // The route is lazy: the landmark may not exist yet when the link is activated.
          // Wait for it, bounded, instead of dropping the key press on the loading screen.
          const focusMain = (attempt = 0) => {
            const main = document.querySelector('main');
            if (!main) {
              if (attempt < 40) window.setTimeout(() => focusMain(attempt + 1), 50);
              return;
            }
            main.id = 'main';
            main.setAttribute('tabindex', '-1');
            // Next frame: the anchor's own activation can otherwise leave focus on the link.
            requestAnimationFrame(() => {
              main.focus({ preventScroll: true });
              main.scrollIntoView();
            });
          };
          focusMain();
        }}
      >
        {t('Skip to content')}
      </a>

      <Suspense fallback={<RouteFallback />}>{view}</Suspense>

      {paletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette onClose={() => setPaletteOpen(false)} />
        </Suspense>
      )}

      {transferToken && (
        <Suspense fallback={null}>
          <TransferImport token={transferToken} onDone={() => setTransferToken(null)} />
        </Suspense>
      )}

      {/* Announces route changes; the visible page supplies the heading that receives focus. */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>
    </ErrorBoundary>
  );
}
