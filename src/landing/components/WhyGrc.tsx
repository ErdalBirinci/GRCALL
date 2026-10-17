import { motion } from 'motion/react';
import { Target, Zap, Lock } from 'lucide-react';
import { CATALOG_SUMMARY, TRAININGS } from '../../data/catalog';

/**
 * The "why" block.
 *
 * It used to promise that the reader could "automate your processes with our AI-powered
 * infrastructure" — there is no AI in this repository and nothing here automates anybody's
 * process — and its vision card ended with a stack of three stock portrait photos and a
 * "+2k" chip, a user base that does not exist. The organizational claims are now claims
 * about the library itself, and the picture of a crowd is replaced by the counts that can be
 * checked against the catalog.
 */
export function WhyGrc() {
  const frameworks = new Set(TRAININGS.flatMap((t) => t.landingTerms)).size;

  return (
    <section id="why-grchub" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Left Main Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="col-span-1 lg:col-span-7 bg-[#ffdc58] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-xl p-8 lg:p-12 relative group transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
      >
        <div className="relative z-10 flex flex-col h-full justify-center">
          <span className="text-black font-bold text-sm uppercase tracking-widest mb-4 block border-2 border-black inline-block px-3 py-1 bg-white w-max">
            Why GRCHUB?
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-black mb-6 font-heading leading-tight uppercase tracking-tight">
            Manage Complex Processes <br />
            From a Single Hub
          </h2>
          <p className="text-black/80 font-medium leading-relaxed max-w-lg mb-8 text-lg">
            The trainings in this library used to be scattered across {CATALOG_SUMMARY.trainingCount}
            separate deployments. They are one system now: one catalog, one search box, one place
            where your progress is kept — and no account, backend or installation involved.
          </p>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-14 h-14 bg-[#2dd4bf] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center flex-shrink-0 rotate-[-3deg]">
                <Target className="w-8 h-8 text-black" />
              </div>
              <div>
                <h3 className="font-bold text-black mb-1 text-xl uppercase">Complex Regulations, Simple Solutions</h3>
                <p className="text-black/70 font-medium leading-snug">
                  Each training takes one regulation or standard and walks you through it decision by
                  decision, in the situations where it actually applies.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-14 h-14 bg-[#ff6b6b] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center flex-shrink-0 rotate-[3deg]">
                <Zap className="w-8 h-8 text-black" />
              </div>
              <div>
                <h3 className="font-bold text-black mb-1 text-xl uppercase">Silo-Breaking Approach</h3>
                <p className="text-black/70 font-medium leading-snug">
                  The library spans {CATALOG_SUMMARY.categoryCount} categories and {frameworks} named
                  frameworks, so a privacy scenario, an audit and a risk exercise can be run side by side.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right Side Cards */}
      <div className="col-span-1 lg:col-span-5 flex flex-col gap-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex-1 bg-[#7c3aed] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-xl p-8 relative group transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <div className="w-14 h-14 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center mb-6 rotate-[-2deg]">
                <Lock className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-3xl font-black text-white mb-3 uppercase tracking-tight">Practice Before It Happens</h3>
              <p className="text-white/90 font-medium leading-relaxed text-lg">
                Incident, breach-notification and audit scenarios let you make the call in a simulation
                instead of for the first time in the real thing.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex-1 bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-xl p-8 relative transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
        >
          <h3 className="text-2xl font-black text-black mb-3 uppercase tracking-tight">What Is In The Library</h3>
          <p className="text-black/80 font-medium leading-relaxed mb-6">
            No two trainings are the same build. Each one is its own application with its own
            interface, kept working by this site rather than merged into a single compromise.
          </p>
          <dl className="mt-auto grid grid-cols-3 gap-3 text-center">
            {[
              { label: 'Trainings', value: CATALOG_SUMMARY.trainingCount },
              { label: 'Categories', value: CATALOG_SUMMARY.categoryCount },
              { label: 'Frameworks', value: frameworks },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-[#ffdc58] border-2 border-black rounded-xl py-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                <dt className="text-[10px] font-black uppercase tracking-widest text-black/60">
                  {stat.label}
                </dt>
                <dd className="text-2xl font-black text-black">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

      </div>
    </section>
  );
}
