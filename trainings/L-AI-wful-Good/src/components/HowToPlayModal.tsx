import React from 'react';
import { motion } from 'motion/react';
import { X, ShieldCheck, TrendingDown, BookOpen, Scale, Clock, Activity, HelpCircle } from 'lucide-react';

interface Props {
  onClose: () => void;
}

export const HowToPlayModal: React.FC<Props> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-white rounded-2xl border-4 border-black shadow-[10px_10px_0px_0px_#000] max-w-2xl w-full mx-auto overflow-hidden flex flex-col relative max-h-[85vh] text-left font-comic-body"
      >
        <div className="flex justify-between items-center p-5 border-b-4 border-black bg-[#FFD000]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white text-black border-2 border-black shadow-[2px_2px_0px_0px_#000] rounded-lg">
              <BookOpen className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-xs font-comic uppercase tracking-widest text-black bg-[#00E5FF] px-2 py-0.5 border border-black">
                FIELD GUIDE • VOL 1
              </span>
              <h2 className="text-2xl font-comic text-black tracking-wide uppercase">HERO'S COMPLIANCE HANDBOOK</h2>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="bg-white text-black border-2 border-black hover:bg-[#FF2E93] hover:text-white transition-colors p-2 font-bold shadow-[2px_2px_0px_0px_#000]"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>

        <div className="p-6 sm:p-8 flex-grow overflow-y-auto custom-scrollbar bg-[#FFFDF5]">
          <div className="space-y-6 text-black leading-relaxed">
            
            <section className="bg-white p-5 border-3 border-black shadow-[4px_4px_0px_0px_#000]">
              <h3 className="font-comic text-2xl text-[#FF2E93] mb-2 flex items-center gap-2 uppercase tracking-wide">
                <ShieldCheck className="w-6 h-6 stroke-[2.5] text-black" />
                1. YOUR HEROIC MISSION
              </h3>
              <p className="font-bold text-sm sm:text-base">
                You are a <span className="bg-[#FFD000] px-1 border border-black">Compliance Officer</span> superhero! Your startup is building an AI system to release in Europe. 
                Your mission: Navigate through classification, risk audits, committee meetings, and legal checks without getting shut down by EU regulators!
              </p>
            </section>

            <section className="bg-white p-5 border-3 border-black shadow-[4px_4px_0px_0px_#000]">
              <h3 className="font-comic text-2xl text-[#00E5FF] text-stroke-black mb-2 flex items-center gap-2 uppercase tracking-wide text-slate-900">
                <Activity className="w-6 h-6 stroke-[2.5] text-black" />
                2. THE THREE SURVIVAL METRICS
              </h3>
              <p className="mb-4 font-bold text-sm">Keep all 3 meters above ZERO! If any drops to 0, your project collapses instantly!</p>
              
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="bg-[#FFD000] p-3 border-3 border-black shadow-[3px_3px_0px_0px_#000]">
                  <div className="font-comic text-lg text-black mb-1 flex items-center gap-1 uppercase">
                    <Scale className="w-5 h-5 stroke-[2.5]" /> Compliance
                  </div>
                  <p className="text-xs font-bold text-black">Adherence to EU AI Act laws. Sanctions cut this fast!</p>
                </div>
                <div className="bg-[#00E5FF] p-3 border-3 border-black shadow-[3px_3px_0px_0px_#000]">
                  <div className="font-comic text-lg text-black mb-1 flex items-center gap-1 uppercase">
                    <TrendingDown className="w-5 h-5 stroke-[2.5]" /> Budget
                  </div>
                  <p className="text-xs font-bold text-black">Company funds. Audits, hiring, and legal fees cost money!</p>
                </div>
                <div className="bg-[#FF2E93] text-white p-3 border-3 border-black shadow-[3px_3px_0px_0px_#000]">
                  <div className="font-comic text-lg text-white mb-1 flex items-center gap-1 uppercase">
                    <ShieldCheck className="w-5 h-5 stroke-[2.5]" /> Reputation
                  </div>
                  <p className="text-xs font-bold text-white">Public trust. Scandals or illegal AI kill your reputation!</p>
                </div>
              </div>
            </section>

            <section className="bg-white p-5 border-3 border-black shadow-[4px_4px_0px_0px_#000]">
              <h3 className="font-comic text-2xl text-[#FF6600] mb-2 flex items-center gap-2 uppercase tracking-wide">
                <Scale className="w-6 h-6 stroke-[2.5] text-black" />
                3. STEP-BY-STEP GAMEPLAY
              </h3>
              <ul className="space-y-2.5 font-bold text-sm list-disc pl-5">
                <li><strong className="bg-[#FFD000] px-1 border border-black">Read the Drafts:</strong> Inspect top-secret documents & review committee debates in styled comic bubbles.</li>
                <li><strong className="bg-[#00E5FF] px-1 border border-black">Glossary Help:</strong> Click highlighted green legal terms to open the EU AI Act Glossary.</li>
                <li><strong className="bg-[#FF2E93] text-white px-1 border border-black">Action Decision:</strong> Choose the best action at the end of each phase. Trade off short-term savings vs long-term risk!</li>
              </ul>
            </section>

            <section className="bg-white p-5 border-3 border-black shadow-[4px_4px_0px_0px_#000]">
              <h3 className="font-comic text-2xl text-[#9D4EDD] mb-2 flex items-center gap-2 uppercase tracking-wide">
                <HelpCircle className="w-6 h-6 stroke-[2.5] text-black" />
                4. POP QUIZZES & TIMER
              </h3>
              <ul className="space-y-2.5 font-bold text-sm list-disc pl-5">
                <li><strong>Pop Quizzes:</strong> Surprise EU law quizzes appear! Correct answers boost your score & metrics!</li>
                <li><strong>Timed Challenge:</strong> Speed rewards bonus score points. Don't let the clock hit 0!</li>
              </ul>
            </section>
            
          </div>
        </div>

        <div className="p-4 border-t-4 border-black bg-[#FFD000] flex justify-end">
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-[#00E5FF] text-black font-comic text-2xl border-4 border-black shadow-[4px_4px_0px_0px_#000] hover:bg-white active:translate-x-1 active:translate-y-1 active:shadow-[1px_1px_0px_0px_#000] transition-all uppercase tracking-wider"
          >
            KAPOW! I'M READY!
          </button>
        </div>
      </motion.div>
    </div>
  );
};
