import { lazy, Suspense, useEffect } from 'react';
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
    </ErrorBoundary>
  );
}
