import { CATALOG_SUMMARY } from '../data/catalog';
import { ShellHeader } from '../hub/ShellHeader';
import { Link } from '../lib/router';

export function NotFound({ path }: { path: string }) {
  return (
    <div className="min-h-screen bg-[#Fdfbf7]">
      <ShellHeader />
      <main tabIndex={-1} className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="font-heading text-7xl font-black mb-4">404</p>
        <h1 className="font-heading text-3xl font-black uppercase mb-4">Page not found</h1>
        <p className="font-bold text-black/70 mb-2">
          <code className="bg-black/10 px-2 py-0.5 rounded">{path}</code> is not part of GRCALL.
        </p>
        <p className="font-bold text-black/70 mb-10">
          The shell serves the landing page at <code className="bg-black/10 px-2 py-0.5 rounded">/</code>, the
          training hub at <code className="bg-black/10 px-2 py-0.5 rounded">/trainings</code> and all{' '}
          {CATALOG_SUMMARY.trainingCount} simulations under{' '}
          <code className="bg-black/10 px-2 py-0.5 rounded">/trainings/&lt;slug&gt;</code>.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/"
            className="px-6 py-3 rounded-xl border-2 border-black bg-[#ffdc58] font-black uppercase text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            Back to home page
          </Link>
          <Link
            to="/trainings"
            className="px-6 py-3 rounded-xl border-2 border-black bg-[#7c3aed] text-white font-black uppercase text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            Training hub
          </Link>
        </div>
      </main>
    </div>
  );
}
