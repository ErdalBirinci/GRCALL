import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ErrorBoundary } from './lib/ErrorBoundary';
import { Home } from './routes/Home';
import { NotFound } from './routes/NotFound';
import { CATALOG_SUMMARY, TRAININGS_BY_SLUG } from './data/catalog';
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
  const [announcement, setAnnouncement] = useState('');
  const hasRendered = useRef(false);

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
        ? 'Home'
        : route.name === 'catalog'
          ? `Training hub, ${CATALOG_SUMMARY.trainingCount} trainings`
          : route.name === 'training'
            ? (TRAININGS_BY_SLUG.get(route.slug)?.title ?? 'Unknown training')
            : 'Page not found';
    setAnnouncement(label);

    const focusPage = (attempt = 0) => {
      const main = document.querySelector('main');
      const target = main?.querySelector('h1') ?? main;
      if (target instanceof HTMLElement) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        return;
      }
      if (attempt < 6) requestAnimationFrame(() => focusPage(attempt + 1));
    };

    if (hasRendered.current) requestAnimationFrame(() => focusPage());
    hasRendered.current = true;
  }, [routeKey]);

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
      <Suspense fallback={<RouteFallback />}>{view}</Suspense>
      {/* Announces route changes; the visible page supplies the heading that receives focus. */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>
    </ErrorBoundary>
  );
}
