import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Target, Activity, Zap } from 'lucide-react';
import { audio } from '../audio';

export function HowToPlayModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-slate-900 w-full max-w-3xl rounded-2xl border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-slate-100"
        >
          <div className="flex justify-between items-center p-6 border-b border-slate-800 bg-slate-950/60">
            <h2 className="text-xl font-bold text-white flex items-center gap-2.5 font-mono">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              How to Play: Master of Risk
            </h2>
            <button
              onClick={() => {
                audio.playClick();
                onClose();
              }}
              className="p-2 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="p-6 overflow-y-auto custom-scrollbar flex flex-col gap-8">
            
            <section>
              <h3 className="text-lg font-bold text-white mb-2.5 flex items-center gap-2">
                <Target className="w-5 h-5 text-cyan-400" />
                Objective
              </h3>
              <p className="text-base text-slate-300 leading-relaxed">
                As a Governance, Risk, and Compliance Professional (GRCP), your mission is to lead your organization to full compliance maturity before the final audit. You must manage resources, mitigate risks, and implement controls across multiple turns (months).
              </p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                Core Mechanics
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                  <h4 className="font-mono text-cyan-400 text-sm font-bold mb-1 uppercase tracking-wider">Turns & Time</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">Each action consumes time (turns). You have a limited number of months before the final audit takes place. Plan your strategy wisely!</p>
                </div>
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                  <h4 className="font-mono text-cyan-400 text-sm font-bold mb-1 uppercase tracking-wider">Budget & Resources</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">Every initiative requires a budget. If you run out of funds, you won't be able to implement critical security controls.</p>
                </div>
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                  <h4 className="font-mono text-cyan-400 text-sm font-bold mb-1 uppercase tracking-wider">Maturity Score</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">Your main progress indicator. It increases as you complete tasks successfully. A high maturity score means you are ready for the audit.</p>
                </div>
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                  <h4 className="font-mono text-cyan-400 text-sm font-bold mb-1 uppercase tracking-wider">Risk Level</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">Reflects your organization's vulnerability. High risk leads to incidents, which can damage your budget and maturity. Keep it low!</p>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-lg font-bold text-white mb-2.5 flex items-center gap-2">
                <Zap className="w-5 h-5 text-cyan-400" />
                Events & Decisions
              </h3>
              <p className="text-base text-slate-300 leading-relaxed mb-4">
                During each turn, you will face random events and executive decisions. These can be positive opportunities or sudden security incidents. Your choices will impact your risk, budget, and maturity.
              </p>
              <ul className="list-disc list-inside text-sm text-slate-300 space-y-2 ml-2">
                <li><strong className="text-white">Proactive tasks:</strong> Selecting the right frameworks and controls.</li>
                <li><strong className="text-white">Reactive handling:</strong> Responding to incidents effectively without draining all resources.</li>
                <li><strong className="text-white">AI Evaluation:</strong> Every major decision is evaluated by the AI engine based on real GRCP principles.</li>
              </ul>
            </section>

          </div>
          
          <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex justify-end">
            <button
              onClick={() => {
                audio.playClick();
                onClose();
              }}
              className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl text-sm transition-all duration-200 font-mono shadow-lg shadow-cyan-500/20 cursor-pointer"
            >
              Got it
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
