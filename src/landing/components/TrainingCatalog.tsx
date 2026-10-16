import { motion } from 'motion/react';
import { ArrowRight, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { CATALOG_SUMMARY, TRAININGS, type Training } from '../../data/catalog';
import { TrainingExplorer } from '../../hub/TrainingExplorer';
import { Link } from '../../lib/router';

/**
 * The section that turns the landing page into the front door of the whole platform:
 * every training in the organization is browsable and launchable from the home page
 * itself, not from a separate site.
 */
export function TrainingCatalog({ onOpen }: { onOpen: (training: Training) => void }) {
  const frameworks = [...new Set(TRAININGS.flatMap((t) => t.landingTerms))].length;

  const stats = [
    { label: 'Trainings', value: String(CATALOG_SUMMARY.trainingCount), color: 'bg-[#ffdc58]' },
    { label: 'Categories', value: String(CATALOG_SUMMARY.categoryCount), color: 'bg-[#2dd4bf]' },
    { label: 'Frameworks & laws', value: String(frameworks), color: 'bg-[#ff6b6b]' },
    { label: 'Platforms needed', value: '1', color: 'bg-[#7c3aed]' },
  ];

  return (
    <section id="trainings" className="flex flex-col gap-10 pt-16 scroll-mt-28">
      <div className="text-center max-w-4xl mx-auto px-4">
        <span className="inline-flex items-center gap-2 text-black font-black text-sm uppercase tracking-widest mb-5 px-3 py-1 bg-[#2dd4bf] border-2 border-black rounded-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] -rotate-1">
          <Layers className="w-4 h-4" /> The whole library, one platform
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          Every GRC Training <br className="hidden md:block" /> Under One Roof
        </h2>
        <p className="text-gray-800 font-bold text-xl bg-white border-4 border-black p-5 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          {CATALOG_SUMMARY.trainingCount} interactive simulations covering the standards named above —
          GDPR, CCPA, ISO 27001, PCI DSS and {frameworks - 4} more frameworks — now served from this site
          as a single system. No separate deployments, no dead links.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className={`${s.color} border-4 border-black rounded-2xl p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-center ${
              s.color === 'bg-[#7c3aed]' ? 'text-white' : 'text-black'
            }`}
          >
            <div className="text-4xl font-black font-heading">{s.value}</div>
            <div className="text-xs font-black uppercase tracking-widest mt-1 opacity-80">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <TrainingExplorer onOpen={onOpen} limit={9} />

      <div className="bg-[#ffdc58] border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="relative z-10">
          <h3 className="text-2xl md:text-3xl font-black uppercase font-heading mb-2 flex items-center gap-3">
            <ShieldCheck className="w-7 h-7" /> Explore the full catalog
          </h3>
          <p className="font-bold text-black/80">
            Filter by framework, seniority and category, and track what you have completed.
          </p>
        </div>
        <Link
          to="/trainings"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-4 border-black bg-[#7c3aed] text-white font-black uppercase shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all shrink-0"
        >
          <Sparkles className="w-5 h-5" /> Open training hub <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}
