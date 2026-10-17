import { motion } from 'motion/react';
import { PlayCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { CATALOG_SUMMARY } from '../../data/catalog';
import { navigate } from '../../lib/router';
import { useProgress } from '../../lib/progress';

/**
 * The "training modules" band.
 *
 * Two things in here used to be untrue. The checklist opened with "Case studies based on
 * real corporate scenarios" — the trainings are interactive fictional scenarios, written to
 * teach a framework, not accounts of real incidents. And the main call to action was
 * "Watch a Sample Lesson", a button with no handler and no video anywhere in the
 * repository; there is no lesson video to watch. The closing row also invited the reader to
 * "Join the grchub.eu community", which does not exist.
 *
 * What replaces them is checkable: the four checklist lines describe what each simulation
 * actually does, the button opens the library, and the panel on the right shows the
 * reader's own progress from this browser (or says plainly that there is none yet) instead
 * of a 45% bar that was painted in.
 */
export function Learn() {
  const p = useProgress();

  return (
    <section id="learn" className="flex flex-col gap-6 pt-12">
      <div className="bg-[#2dd4bf] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-xl overflow-hidden relative transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        <div className="grid lg:grid-cols-2 relative z-10">
          <div className="p-8 lg:p-16 flex flex-col justify-center">
            <span className="text-black font-bold text-sm uppercase tracking-widest mb-4 border-2 border-black inline-block px-3 py-1 bg-white w-max">
              Training modules
            </span>
            <h3 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase leading-tight">
              Learn GRC in Detail <br /> Through Practice
            </h3>
            <ul className="space-y-5 mb-8">
              {[
                'Scenario simulations you play through, not slide decks you read',
                `Every training is its own application — ${CATALOG_SUMMARY.trainingCount} of them in one shell, instead of ${CATALOG_SUMMARY.trainingCount} separate sites to find`,
                `Frameworks from GDPR and ISO 27001 to PCI DSS, across ${CATALOG_SUMMARY.categoryCount} categories`,
                'No account needed: every training is a self-contained application served by this site',
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-black shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-lg font-medium text-black/80">{item}</span>
                </motion.li>
              ))}
            </ul>
            <div>
              <button
                type="button"
                onClick={() => navigate('/trainings')}
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#ff6b6b] text-black border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-black text-lg uppercase transition-transform hover:translate-y-1 hover:shadow-none active:translate-y-2 active:shadow-none"
              >
                <PlayCircle className="w-6 h-6" aria-hidden="true" />
                Open the training library
              </button>
              <p className="mt-3 text-sm font-bold text-black/70">
                {CATALOG_SUMMARY.trainingCount} trainings, each one launches in place.
              </p>
            </div>
          </div>

          <div className="relative bg-[#ffdc58] lg:border-l-4 border-black min-h-[400px] border-t-4 lg:border-t-0 p-8 flex items-center justify-center">
            {/*
             * Was a 302 KB photograph of an open-plan office, greyscaled and blended behind a
             * white card at 40% — a decorative texture bought with the largest download on the
             * page. This draws a halftone of the same weight in CSS, so the panel looks the same
             * and costs nothing. The file it replaced, public/images/learn-bg.jpg, was deleted
             * once nothing referenced it any more (its provenance is still recorded in
             * THIRD-PARTY.md).
             */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-40 mix-blend-multiply bg-[radial-gradient(circle_at_1px_1px,#000_1px,transparent_0)] bg-[size:12px_12px]"
            ></div>

            <div className="w-full max-w-sm relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white border-4 border-black p-6 rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rotate-3"
              >
                {p.hasProgress ? (
                  <>
                    <div className="text-sm text-black font-black mb-2 uppercase tracking-wider border-b-2 border-black pb-2 inline-block">
                      Your progress, stored in this browser
                    </div>
                    <div className="text-2xl font-black text-black mb-6 uppercase leading-tight mt-2">
                      {p.nextUp ? p.nextUp.title : 'Every training opened'}
                    </div>
                    <div className="w-full bg-black/10 border-2 border-black rounded-full h-4 mb-2 overflow-hidden">
                      <div className="bg-[#7c3aed] border-r-2 border-black h-full" style={{ width: `${p.percent}%` }}></div>
                    </div>
                    <div className="flex justify-between items-center text-sm text-black font-black">
                      <span className="uppercase">
                        {p.completedCount} of {p.total} complete
                      </span>
                      <span>%{p.percent}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-sm text-black font-black mb-2 uppercase tracking-wider border-b-2 border-black pb-2 inline-block">
                      What you get as you go
                    </div>
                    <div className="text-2xl font-black text-black mb-4 uppercase leading-tight mt-2">
                      Nothing recorded yet
                    </div>
                    <p className="font-bold text-black/70 mb-6">
                      Open any training and this panel starts reporting your own numbers — opened,
                      marked complete, and the percentage of the {CATALOG_SUMMARY.trainingCount} in
                      the library.
                    </p>
                    <div className="w-full bg-black/10 border-2 border-black rounded-full h-4 mb-2 overflow-hidden">
                      <div className="bg-[#7c3aed] border-r-2 border-black h-full" style={{ width: '0%' }}></div>
                    </div>
                    <div className="flex justify-between items-center text-sm text-black font-black">
                      <span className="uppercase">Progress</span>
                      <span>%0</span>
                    </div>
                  </>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Footer Row */}
      <section className="bg-[#7c3aed] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-xl p-10 flex flex-col md:flex-row items-center justify-between text-white mt-6 transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        <div className="mb-6 md:mb-0 max-w-lg text-center md:text-left relative z-10">
          <h4 className="text-4xl md:text-5xl font-black tracking-tight mb-4 font-heading uppercase text-white">
            Start with one training
          </h4>
          <p className="text-lg font-medium text-white/90">
            The whole library is open. Pick a framework you already work with and work through the
            scenario at your own pace.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/trainings')}
          className="px-10 py-5 bg-[#ffdc58] text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] font-black text-xl uppercase transition-transform hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-2 active:shadow-none shrink-0 relative z-10 inline-flex items-center gap-3"
        >
          Browse all {CATALOG_SUMMARY.trainingCount}
          <ArrowRight className="w-6 h-6" aria-hidden="true" />
        </button>
      </section>
    </section>
  );
}
