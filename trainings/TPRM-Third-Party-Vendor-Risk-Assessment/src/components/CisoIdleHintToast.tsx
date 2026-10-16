import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ModuleId, GameState } from '../types';
import { CISO_INFO, CISO_DIALOGUES } from '../data/cisoDialogue';
import { Lightbulb, X, ChevronRight, Zap, Sparkles } from 'lucide-react';
import { playComicSound } from '../utils/audio';

interface CisoIdleHintToastProps {
  currentModule: ModuleId;
  gameState: GameState;
  isOpen: boolean;
  onClose: () => void;
  onOpenFullIntercom: () => void;
}

export const CisoIdleHintToast: React.FC<CisoIdleHintToastProps> = ({
  currentModule,
  gameState,
  isOpen,
  onClose,
  onOpenFullIntercom,
}) => {
  const moduleData = CISO_DIALOGUES[currentModule] || CISO_DIALOGUES.module1;
  const hint = moduleData.hintAdvice;

  useEffect(() => {
    if (isOpen) {
      playComicSound('pop', gameState.audioEnabled);
    }
  }, [isOpen, gameState.audioEnabled]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.85, rotate: 2 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            rotate: 0,
            transition: {
              type: 'spring',
              stiffness: 400,
              damping: 22,
            },
          }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          className="fixed bottom-20 right-4 sm:right-6 z-40 max-w-sm w-full sm:w-96 bg-amber-400 border-4 border-black rounded-3xl p-4 shadow-[10px_10px_0_0_rgba(0,0,0,1)] text-black"
        >
          {/* Halftone Pattern Accent */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#000_2px,transparent_2px)] [background-size:10px_10px] rounded-3xl" />

          {/* Close / Dismiss Button */}
          <button
            onClick={() => {
              playComicSound('click', gameState.audioEnabled);
              onClose();
            }}
            className="absolute -top-3 -right-3 p-1.5 bg-white hover:bg-rose-100 text-black rounded-full border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] transition-transform hover:scale-110 cursor-pointer z-10"
            title="Dismiss Hint"
          >
            <X size={16} />
          </button>

          {/* Header Row */}
          <div className="flex items-center gap-3 mb-3 pb-2 border-b-2 border-black">
            <div className="w-12 h-12 bg-black text-yellow-300 rounded-xl border-2 border-black flex items-center justify-center text-2xl shrink-0 shadow-[2px_2px_0_0_rgba(255,255,255,1)]">
              <span>{CISO_INFO.avatarEmoji}</span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 bg-amber-600 text-white font-mono font-black text-[9px] uppercase rounded border border-black shadow-[1px_1px_0_0_rgba(0,0,0,1)] flex items-center gap-1">
                  <Lightbulb size={11} className="animate-pulse" />
                  <span>30s IDLE TUTORIAL HINT</span>
                </span>
              </div>
              <h4 className="font-black text-sm uppercase truncate text-black mt-0.5">
                CISO {CISO_INFO.name.split(' ')[0]} Advice
              </h4>
            </div>
          </div>

          {/* Speech Bubble Body */}
          <div className="relative bg-white p-3.5 rounded-2xl border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] space-y-2 mb-3">
            {/* Speech Bubble Arrow */}
            <div className="absolute -top-2 left-6 w-4 h-4 bg-white border-t-2 border-l-2 border-black transform rotate-45" />

            <p className="font-sans font-black text-xs text-black italic leading-snug">
              "{hint.quote}"
            </p>

            <div className="bg-yellow-100 p-2 rounded-xl border border-black text-[11px] font-bold text-black flex items-start gap-1.5">
              <Zap size={14} className="text-amber-700 shrink-0 mt-0.5" />
              <span>{hint.tip}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                playComicSound('pop', gameState.audioEnabled);
                onClose();
                onOpenFullIntercom();
              }}
              className="flex-1 px-3 py-2 bg-black text-yellow-300 hover:bg-zinc-800 rounded-xl border-2 border-black font-black text-[11px] uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)] active:translate-y-0.5 transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              <Sparkles size={13} />
              <span>Full CISO Briefing</span>
            </button>

            <button
              onClick={() => {
                playComicSound('click', gameState.audioEnabled);
                onClose();
              }}
              className="px-3 py-2 bg-white hover:bg-amber-100 text-black rounded-xl border-2 border-black font-black text-[11px] uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)] active:translate-y-0.5 transition-all cursor-pointer"
            >
              Got It!
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
