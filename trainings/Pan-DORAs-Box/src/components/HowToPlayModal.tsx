import React from "react";
import { motion } from "motion/react";
import { X, BookOpen, Target, AlertTriangle, Briefcase, Activity, ShieldCheck, Zap } from "lucide-react";

interface Props {
  onClose: () => void;
}

export function HowToPlayModal({ onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm comic-dots-bg">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white border-4 border-black shadow-[10px_10px_0px_0px_#000] rounded-2xl w-full max-w-4xl flex flex-col max-h-[90vh] overflow-hidden"
      >
        <div className="flex items-center justify-between p-4 md:p-6 border-b-4 border-black bg-yellow-300 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_#000]">
              <BookOpen className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-black uppercase tracking-wider">
                FIELD GUIDE: PAN-DORA'S BOX
              </h2>
              <p className="text-xs font-extrabold text-black uppercase tracking-wider bg-white px-2 py-0.5 rounded border border-black inline-block">
                DORA REGULATORY SURVIVAL MANUAL
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-black bg-white hover:bg-red-500 hover:text-white border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_#000] transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 text-black leading-relaxed font-sans">
          {/* Panel 1 */}
          <section className="comic-panel-cyan p-5">
            <h3 className="text-xl font-heading font-extrabold text-black uppercase flex items-center gap-2 mb-2">
              <Target className="w-6 h-6 text-black" />
              PANEL 1: YOUR MISSION
            </h3>
            <p className="text-sm font-bold leading-relaxed">
              You are appointed as Implementation Lead! You have 24 months before the EU regulatory enforcement deadline. 
              Navigate budget constraints, political warfare, and unexpected vendor catastrophes to achieve 100% operational resilience!
            </p>
          </section>

          {/* Panel 2 */}
          <section className="comic-panel p-5">
            <h3 className="text-xl font-heading font-extrabold text-black uppercase flex items-center gap-2 mb-4">
              <Activity className="w-6 h-6 text-black" />
              PANEL 2: VITAL METRICS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-yellow-200 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_#000]">
                <h4 className="font-heading font-extrabold text-lg text-black uppercase mb-1">BUDGET (€)</h4>
                <p className="text-xs font-semibold text-black">Your war chest! Decisions consume funds. If your treasury hits €0, your project collapses instantly!</p>
              </div>
              <div className="p-4 bg-cyan-200 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_#000]">
                <h4 className="font-heading font-extrabold text-lg text-black uppercase mb-1">COMPLIANCE (%)</h4>
                <p className="text-xs font-semibold text-black">Your DORA readiness meter. Must be maxed out by Month 24 to pass the regulator's final audit!</p>
              </div>
              <div className="p-4 bg-orange-200 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_#000]">
                <h4 className="font-heading font-extrabold text-lg text-black uppercase mb-1">BOARD CONFIDENCE (%)</h4>
                <p className="text-xs font-semibold text-black">Executive faith. Drop to 0% and the Board fires you on the spot!</p>
              </div>
              <div className="p-4 bg-emerald-200 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_#000]">
                <h4 className="font-heading font-extrabold text-lg text-black uppercase mb-1">TEAM MORALE (%)</h4>
                <p className="text-xs font-semibold text-black">Staff motivation. Demoralized teams trigger productivity slumps and severe risk penalties.</p>
              </div>
            </div>
          </section>

          {/* Panel 3 */}
          <section className="comic-panel-yellow p-5">
            <h3 className="text-xl font-heading font-extrabold text-black uppercase flex items-center gap-2 mb-2">
              <Briefcase className="w-6 h-6 text-black" />
              PANEL 3: DECISION MAKING
            </h3>
            <p className="text-sm font-bold leading-relaxed">
              Each month brings a critical scenario panel. Hover choices to preview impact! Choose wisely—some options carry delayed ripple effects or hidden corporate trapdoors!
            </p>
          </section>

          {/* Panel 4 */}
          <section className="comic-panel-red p-5 text-black">
            <h3 className="text-xl font-heading font-extrabold text-black uppercase flex items-center gap-2 mb-2">
              <AlertTriangle className="w-6 h-6 text-black" />
              PANEL 4: FAILURE CONDITIONS
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm font-bold">
              <li><strong>Zero Board Confidence:</strong> Replaced by executive decree!</li>
              <li><strong>Treasury Exhaustion:</strong> Run out of budget before Month 24.</li>
              <li><strong>Regulatory Audit Failure:</strong> Low compliance at Month 24 causes massive fines!</li>
            </ul>
          </section>
        </div>

        <div className="p-4 md:p-6 border-t-4 border-black bg-yellow-300 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="comic-btn px-8 py-3 bg-white text-black font-heading text-xl"
          >
            UNDERSTOOD! LET'S PLAY!
          </button>
        </div>
      </motion.div>
    </div>
  );
}

