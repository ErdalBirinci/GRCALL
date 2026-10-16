import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, ShieldAlert, Zap } from 'lucide-react';
import { Modifiers } from '../types';

export interface CrisisChoice {
  id: string;
  text: string;
  modifiers: Modifiers;
}

interface CrisisModalProps {
  isOpen: boolean;
  title: string;
  description: string;
  choices: CrisisChoice[];
  onResolve: (choice: CrisisChoice) => void;
}

export default function CrisisModal({ isOpen, title, description, choices, onResolve }: CrisisModalProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm font-sans">
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.85, rotate: -2 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="bg-red-500 border-4 border-black shadow-[10px_10px_0px_#000] max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh] text-black"
          >
            {/* Header Bar */}
            <div className="bg-yellow-300 border-b-4 border-black p-4 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-black text-red-500 border-2 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#000]">
                  <AlertTriangle className="w-8 h-8 fill-yellow-300" />
                </div>
                <div>
                  <span className="font-comic text-sm font-black text-white bg-red-600 px-2 py-0.5 border border-black uppercase tracking-widest inline-block shadow-[2px_2px_0px_#000] transform -rotate-1">
                    ⚡ EMERGENCY INJECTION EVENT!
                  </span>
                  <h2 className="font-comic text-3xl font-black text-black uppercase tracking-tight leading-none mt-1">{title}</h2>
                </div>
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto custom-scrollbar flex-1 bg-white">
              <div className="bg-yellow-100 border-3 border-black p-4 mb-6 shadow-[4px_4px_0px_#000] relative">
                <div className="absolute -top-3 left-4 bg-black text-yellow-300 px-2 py-0.5 font-comic text-xs uppercase tracking-widest">
                  FLASH ALERT
                </div>
                <p className="font-sans font-bold text-slate-900 leading-relaxed text-sm md:text-base">
                  "{description}"
                </p>
              </div>
              
              <div className="space-y-3">
                <h3 className="font-comic text-xl font-bold text-black uppercase tracking-wider mb-2 border-b-2 border-black pb-1">
                  IMMEDIATE COMMAND DECISIONS:
                </h3>
                {choices.map((choice, idx) => (
                  <motion.button
                    key={choice.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 + 0.1 }}
                    onClick={() => onResolve(choice)}
                    className="w-full text-left p-4 bg-yellow-300 hover:bg-yellow-200 border-3 border-black shadow-[4px_4px_0px_#000] transition-all group active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0px_#000]"
                  >
                    <div className="font-comic text-xl font-extrabold text-black mb-2 leading-tight group-hover:text-red-700 transition-colors">
                      ► {choice.text}
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs font-bold font-comic">
                      {choice.modifiers.rto_hours && (
                        <span className="bg-red-500 text-white px-2 py-0.5 border border-black">RTO: {choice.modifiers.rto_hours > 0 ? '+' : ''}{choice.modifiers.rto_hours}h</span>
                      )}
                      {choice.modifiers.reputation_percent && (
                        <span className="bg-black text-yellow-300 px-2 py-0.5 border border-black">REP: {choice.modifiers.reputation_percent > 0 ? '+' : ''}{choice.modifiers.reputation_percent}%</span>
                      )}
                      {choice.modifiers.financial_loss_dollars && (
                        <span className="bg-red-600 text-yellow-300 px-2 py-0.5 border border-black">LOSS: +{formatCurrency(choice.modifiers.financial_loss_dollars)}</span>
                      )}
                      {choice.modifiers.data_loss_hours && (
                        <span className="bg-cyan-400 text-black px-2 py-0.5 border border-black">DATA: {choice.modifiers.data_loss_hours > 0 ? '+' : ''}{choice.modifiers.data_loss_hours}h</span>
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

