import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GameEvent } from '../types';
import { Zap } from 'lucide-react';

interface GameEventModalProps {
  event: GameEvent;
  onChoice: (option: GameEvent['options'][0]) => void;
}

export const GameEventModal: React.FC<GameEventModalProps> = ({ event, onChoice }) => {
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f172a]/75 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.9, rotate: 2 }}
          className="bg-[#fffdf0] border-[4px] border-[#0f172a] shadow-[8px_8px_0px_#0f172a] rounded-2xl p-6 md:p-8 max-w-lg w-full relative overflow-hidden"
        >
          {/* Comic Alert Sticker Header */}
          <div className="absolute -top-3 left-6 bg-[#ef4444] text-white border-[2px] border-[#0f172a] px-3 py-1 font-heading text-xs font-bold uppercase tracking-widest shadow-[2px_2px_0px_#0f172a] rotate-[-2deg]">
            INCIDENT REPORT!
          </div>

          <div className="flex items-center gap-3 mt-2 mb-4">
            <div className="w-10 h-10 bg-[#facc15] border-[3px] border-[#0f172a] rounded-xl flex items-center justify-center shadow-[2px_2px_0px_#0f172a]">
              <Zap className="w-6 h-6 text-[#0f172a] fill-[#0f172a]" />
            </div>
            <h2 className="text-2xl font-bold text-[#0f172a] font-heading uppercase tracking-wide">{event.title}</h2>
          </div>

          {/* Speech Bubble Narrative Box */}
          <div className="bg-white border-[3px] border-[#0f172a] shadow-[4px_4px_0px_#0f172a] rounded-xl p-4 mb-6 relative">
            <p className="text-[#0f172a] text-sm md:text-base leading-relaxed font-semibold">
              "{event.description}"
            </p>
          </div>

          <div className="text-xs font-bold font-heading text-[#0f172a] uppercase mb-3 tracking-wider">
            CHOOSE YOUR ACTION:
          </div>

          <div className="space-y-3">
            {event.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => onChoice(option)}
                className="w-full text-left p-3.5 rounded-xl border-[3px] border-[#0f172a] bg-white hover:bg-[#fde047] hover:shadow-[4px_4px_0px_#0f172a] transition-all font-bold text-[#0f172a] shadow-[2px_2px_0px_#0f172a] group cursor-pointer active:translate-x-1 active:translate-y-1"
              >
                <span className="block text-sm font-heading tracking-wide uppercase">{option.label}</span>
                <div className="flex gap-3 mt-2 text-xs font-bold font-heading">
                  {option.xpEffect !== 0 && (
                    <span className={option.xpEffect > 0 ? "text-[#06b6d4] bg-[#06b6d4]/10 border border-[#0f172a] px-1.5 py-0.5 rounded" : "text-[#ef4444] bg-[#ef4444]/10 border border-[#0f172a] px-1.5 py-0.5 rounded"}>
                      {option.xpEffect > 0 ? '+' : ''}{option.xpEffect} XP
                    </span>
                  )}
                  {option.budgetEffect !== 0 && (
                    <span className={option.budgetEffect > 0 ? "text-[#16a34a] bg-[#16a34a]/10 border border-[#0f172a] px-1.5 py-0.5 rounded" : "text-[#ef4444] bg-[#ef4444]/10 border border-[#0f172a] px-1.5 py-0.5 rounded"}>
                      {option.budgetEffect > 0 ? '+' : ''}${Math.abs(option.budgetEffect).toLocaleString()}
                    </span>
                  )}
                  {option.moraleEffect !== 0 && (
                    <span className={option.moraleEffect > 0 ? "text-[#a855f7] bg-[#a855f7]/10 border border-[#0f172a] px-1.5 py-0.5 rounded" : "text-[#f97316] bg-[#f97316]/10 border border-[#0f172a] px-1.5 py-0.5 rounded"}>
                      {option.moraleEffect > 0 ? '+' : ''}{option.moraleEffect}% MORALE
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

