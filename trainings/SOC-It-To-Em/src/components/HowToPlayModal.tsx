import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ShieldCheck, Activity, DollarSign, Target, Mail, History, X, Zap } from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HowToPlayModal({ isOpen, onClose }: HowToPlayModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white border-4 border-black shadow-[10px_10px_0_0_#000] max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden font-comic"
        >
          {/* Header */}
          <div className="bg-yellow-400 p-4 md:p-5 border-b-4 border-black flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white border-2 border-black shadow-[2px_2px_0_0_#000]">
                <HelpCircle className="w-6 h-6 text-black" />
              </div>
              <div>
                <span className="bg-black text-yellow-300 text-[10px] font-heading px-1.5 py-0.5 uppercase tracking-widest block">
                  OFFICIAL RULEBOOK & FIELD MANUAL
                </span>
                <h2 className="text-xl font-heading text-black tracking-wider uppercase">
                  HOW TO PLAY: SOC IT TO 'EM
                </h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 bg-white border-2 border-black text-black hover:bg-rose-400 shadow-[2px_2px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              <X size={20} className="stroke-[3]" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6 text-slate-900 text-sm bg-yellow-50">
            
            {/* Objective Panel */}
            <section className="bg-white border-3 border-black p-4 shadow-[4px_4px_0_0_#000]">
              <h3 className="text-base font-heading text-black uppercase tracking-wider mb-2 flex items-center gap-2 border-b-2 border-black pb-1">
                <Zap className="w-4 h-4 fill-yellow-400 text-black" />
                YOUR HERO MISSION
              </h3>
              <p className="leading-relaxed font-semibold text-slate-800">
                You are the newly appointed GRC Manager at CloudSync. Your primary objective is to steer the company to pass a grueling SOC 2 Type II Audit. However, security is not built in isolation—you must balance compliance against developer burnout, corporate budget, and executive sales pressure!
              </p>
            </section>

            {/* Metrics Breakdown Grid */}
            <section className="bg-white border-3 border-black p-4 shadow-[4px_4px_0_0_#000]">
              <h3 className="text-base font-heading text-black uppercase tracking-wider mb-3 border-b-2 border-black pb-1">
                RESOURCE METRICS GAUGES
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-start gap-2.5 p-3 bg-emerald-100 border-2 border-black shadow-[2px_2px_0_0_#000]">
                  <ShieldCheck className="w-5 h-5 text-black shrink-0 mt-0.5 stroke-[2.5]" />
                  <div>
                    <strong className="block text-black font-heading text-xs uppercase tracking-wider">COMPLIANCE READINESS</strong>
                    <p className="text-xs font-medium text-slate-800">Your primary audit score. Aim for 80%+ to earn an Unqualified Pass!</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 bg-cyan-100 border-2 border-black shadow-[2px_2px_0_0_#000]">
                  <Activity className="w-5 h-5 text-black shrink-0 mt-0.5 stroke-[2.5]" />
                  <div>
                    <strong className="block text-black font-heading text-xs uppercase tracking-wider">ENG BANDWIDTH</strong>
                    <p className="text-xs font-medium text-slate-800">Developer stamina. If bandwidth hits ≤20%, engineers mutiny!</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 bg-emerald-100 border-2 border-black shadow-[2px_2px_0_0_#000]">
                  <DollarSign className="w-5 h-5 text-black shrink-0 mt-0.5 stroke-[2.5]" />
                  <div>
                    <strong className="block text-black font-heading text-xs uppercase tracking-wider">REMAINING BUDGET</strong>
                    <p className="text-xs font-medium text-slate-800">Your war chest for tools and consultants. Spend wisely!</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 bg-rose-100 border-2 border-black shadow-[2px_2px_0_0_#000]">
                  <Target className="w-5 h-5 text-black shrink-0 mt-0.5 stroke-[2.5]" />
                  <div>
                    <strong className="block text-black font-heading text-xs uppercase tracking-wider">SALES PRESSURE</strong>
                    <p className="text-xs font-medium text-slate-800">Enterprise deal demands. High pressure forces risky compromises.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Gameplay Steps */}
            <section className="bg-white border-3 border-black p-4 shadow-[4px_4px_0_0_#000]">
              <h3 className="text-base font-heading text-black uppercase tracking-wider mb-3 border-b-2 border-black pb-1">
                GAMEPLAY PANEL MECHANICS
              </h3>
              <ul className="space-y-3 font-semibold">
                <li className="flex gap-3 items-start bg-yellow-100 p-2.5 border-2 border-black">
                  <div className="w-6 h-6 bg-black text-yellow-300 font-heading flex items-center justify-center shrink-0 text-sm">1</div>
                  <div>
                    <strong className="block text-black font-heading text-xs uppercase">READ THE SCENARIO BRIEFING</strong>
                    <p className="text-xs font-medium text-slate-800">Every panel presents a critical crossroad with executive stakeholder demands.</p>
                  </div>
                </li>

                <li className="flex gap-3 items-start bg-yellow-100 p-2.5 border-2 border-black">
                  <div className="w-6 h-6 bg-black text-yellow-300 font-heading flex items-center justify-center shrink-0 text-sm">2</div>
                  <div>
                    <strong className="block text-black font-heading text-xs uppercase flex items-center gap-1.5">
                      INSPECT THE EVIDENCE DOSSIER <Mail className="w-3.5 h-3.5 text-black" />
                    </strong>
                    <p className="text-xs font-medium text-slate-800">Check the right sidebar for internal emails, SLA alerts, and secret memo logs.</p>
                  </div>
                </li>

                <li className="flex gap-3 items-start bg-yellow-100 p-2.5 border-2 border-black">
                  <div className="w-6 h-6 bg-black text-yellow-300 font-heading flex items-center justify-center shrink-0 text-sm">3</div>
                  <div>
                    <strong className="block text-black font-heading text-xs uppercase">SELECT YOUR ACTION OPTION</strong>
                    <p className="text-xs font-medium text-slate-800">Weigh the metric trade-offs displayed under each option card before confirming.</p>
                  </div>
                </li>

                <li className="flex gap-3 items-start bg-yellow-100 p-2.5 border-2 border-black">
                  <div className="w-6 h-6 bg-black text-yellow-300 font-heading flex items-center justify-center shrink-0 text-sm">4</div>
                  <div>
                    <strong className="block text-black font-heading text-xs uppercase flex items-center gap-1.5">
                      RECAP PREVIOUS PANELS <History className="w-3.5 h-3.5 text-black" />
                    </strong>
                    <p className="text-xs font-medium text-slate-800">Use the History tab to review your past decision trail leading to your final verdict.</p>
                  </div>
                </li>
              </ul>
            </section>
          </div>

          {/* Footer Controls */}
          <div className="p-4 bg-yellow-400 border-t-4 border-black flex justify-end shrink-0">
            <button
              onClick={onClose}
              className="px-6 py-2 font-heading text-sm text-black bg-rose-400 border-3 border-black hover:bg-rose-500 shadow-[3px_3px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 tracking-wider uppercase transition-all"
            >
              GOT IT, HERO!
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
