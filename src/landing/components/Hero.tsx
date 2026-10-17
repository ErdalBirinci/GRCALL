import { motion } from 'motion/react';
import { GameMockup } from './GameMockup';
import { ArrowRight, ShieldCheck, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { CATALOG_SUMMARY, TRAININGS } from '../../data/catalog';

export function Hero() {
  /** Frameworks the catalog's trainings actually cover — counted here, never claimed. */
  const frameworkCount = new Set(
    TRAININGS.filter((t) => t.available).flatMap((t) => t.landingTerms)
  ).size;
  return (
    <section className="relative pt-10 pb-16 lg:pt-20 lg:pb-24 flex flex-col items-center text-center">
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-4xl mx-auto flex flex-col items-center"
      >
        <a href="#trainings" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ffdc58] border-2 border-black text-black font-bold mb-8 hover:translate-y-[2px] hover:translate-x-[2px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
          <Star className="w-4 h-4 fill-black" aria-hidden="true" />
          {CATALOG_SUMMARY.trainingCount} trainings in one library
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </a>
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-8 text-black tracking-tight font-heading uppercase">
          Corporate Governance & Risk <br className="hidden md:block" />
          <span className="inline-block bg-[#ff6b6b] text-black px-4 py-1 mt-2 border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] -rotate-2">
            The New Standard.
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-800 font-medium max-w-2xl leading-relaxed mb-10 border-2 border-black bg-white p-6 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          Work through Governance, Risk and Compliance scenarios from one library. Every training
          runs in your browser, and what you complete stays in it.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
          <a
            href="#features"
            className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl bg-[#2dd4bf] text-black text-lg font-black border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
          >
            Explore Platform
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#why-grchub"
            className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl bg-white text-black text-lg font-black border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
          >
            Why GRCHub?
          </a>
        </div>
      </motion.div>

      {/* Dashboard Preview Image */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative mt-24 w-full max-w-5xl mx-auto z-10"
      >
        <div className="relative rounded-3xl bg-[#7c3aed] border-4 border-black p-4 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
          
          <div className="rounded-2xl overflow-hidden border-4 border-black bg-white relative z-20">
            {/* Mock browser header */}
            <div className="h-10 bg-white border-b-4 border-black flex items-center px-4 gap-3 relative z-30">
              <div className="w-4 h-4 rounded-full bg-[#ff6b6b] border-2 border-black"></div>
              <div className="w-4 h-4 rounded-full bg-[#ffdc58] border-2 border-black"></div>
              <div className="w-4 h-4 rounded-full bg-[#2dd4bf] border-2 border-black"></div>
            </div>
            <GameMockup />
          </div>
          
          {/* Floating Stats */}
          <motion.div 
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-8 -left-8 bg-white border-4 border-black p-4 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex items-center gap-4 rotate-3 z-40"
          >
            <div className="p-3 bg-[#2dd4bf] rounded-xl border-2 border-black">
              <CheckCircle2 className="w-8 h-8 text-black" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm text-black font-bold uppercase">Trainings in the library</div>
              <div className="text-2xl font-black text-black">{CATALOG_SUMMARY.trainingCount}</div>
            </div>
          </motion.div>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -top-8 -right-8 bg-white border-4 border-black p-4 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex items-center gap-4 -rotate-3 z-40"
          >
            <div className="p-3 bg-[#ff6b6b] rounded-xl border-2 border-black">
              <ShieldCheck className="w-8 h-8 text-white" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm text-black font-bold uppercase">Frameworks covered</div>
              <div className="text-2xl font-black text-black">{frameworkCount}</div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
