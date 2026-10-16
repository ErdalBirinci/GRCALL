import { useEffect } from 'react';
import { Catalog } from './routes/Catalog';
import { Home } from './routes/Home';
import { NotFound } from './routes/NotFound';
import { TrainingRunner } from './routes/TrainingRunner';
import { CATALOG_SUMMARY, TRAININGS_BY_SLUG } from './data/catalog';
import { useRoute } from './lib/router';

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
}
