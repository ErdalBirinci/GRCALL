import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, BookOpen, Zap, AlertTriangle, Sparkles } from 'lucide-react';
import { HowToPlayModal } from './HowToPlayModal';

interface Props {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: Props) {
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md comic-dots-bg">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: -1 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        exit={{ opacity: 0, scale: 0.9, rotate: 1 }}
        className="bg-white border-4 border-black rounded-2xl w-full max-w-2xl shadow-[12px_12px_0px_0px_#000] overflow-hidden flex flex-col items-center text-center relative"
      >
        {/* Comic Header Barcode & Issue Info */}
        <div className="w-full bg-yellow-300 border-b-4 border-black p-3 flex justify-between items-center text-xs font-bold uppercase tracking-wider text-black">
          <div className="flex items-center gap-2 font-mono border-2 border-black bg-white px-2 py-0.5 rounded shadow-[2px_2px_0px_0px_#000]">
            <span>ISSUE #1</span>
            <span>•</span>
            <span>VOL. 2026</span>
          </div>
          <div className="flex items-center gap-1 bg-red-500 text-white font-extrabold px-3 py-1 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_#000] animate-pulse">
            <Zap className="w-3.5 h-3.5 fill-yellow-300" /> DORA COMPLIANCE SIMULATION
          </div>
          <div className="border-2 border-black bg-white px-2 py-0.5 font-extrabold uppercase rounded shadow-[2px_2px_0px_0px_#000]">
            APPROVED CODE
          </div>
        </div>

        <div className="p-8 md:p-10 flex flex-col items-center w-full relative">
          {/* Action Badge */}
          <div className="absolute top-4 right-6 bg-cyan-400 border-3 border-black text-black font-heading font-extrabold text-lg px-3 py-1 rounded-lg transform rotate-6 shadow-[3px_3px_0px_0px_#000]">
            EPIC RISK THRILLER!
          </div>

          {/* Central Shield Icon Badge */}
          <div className="w-24 h-24 bg-yellow-400 border-4 border-black rounded-2xl flex items-center justify-center mb-4 transform -rotate-3 shadow-[6px_6px_0px_0px_#000] relative">
            <ShieldCheck className="w-14 h-14 text-black" />
            <div className="absolute -bottom-2 -right-2 bg-red-500 text-white p-1 rounded-full border-2 border-black">
              <Sparkles className="w-5 h-5 fill-yellow-300" />
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-6xl font-heading font-extrabold text-black mb-3 tracking-wider uppercase leading-none drop-shadow-[3px_3px_0px_#fde047]">
            PAN-DORA'S BOX
          </h1>

          {/* Narrative Caption Box */}
          <div className="comic-caption-box max-w-lg mb-6 text-sm text-black border-3 border-black shadow-[4px_4px_0px_0px_#000] transform rotate-1">
            <p className="flex items-center justify-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
              <span>CAN YOU GUIDING YOUR ORGANISATION THROUGH 24 MONTHS OF REGULATORY CHAOS?!</span>
            </p>
          </div>

          {/* Speech Bubble Quote */}
          <div className="comic-bubble p-4 max-w-lg mb-8 text-black text-sm font-semibold leading-relaxed shadow-[5px_5px_0px_0px_#000] border-3 border-black">
            <p className="italic">
              "The Board is watching, the European Supervisory Authorities are auditing, and vendors are collapsing... Every decision counts!"
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md">
            <button
              onClick={() => setShowHowToPlay(true)}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-cyan-300 border-3 border-black text-black font-heading font-extrabold text-xl rounded-xl shadow-[4px_4px_0px_0px_#000] hover:bg-cyan-200 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] transition-all"
            >
              <BookOpen className="w-6 h-6" />
              HOW TO PLAY
            </button>
            
            <button
              onClick={onStart}
              className="flex-1 flex items-center justify-center gap-2 px-8 py-3 bg-yellow-400 border-3 border-black text-black font-heading font-extrabold text-xl rounded-xl shadow-[4px_4px_0px_0px_#000] hover:bg-yellow-300 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] transition-all"
            >
              <Zap className="w-6 h-6 fill-current" />
              START ISSUE #1
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
      </AnimatePresence>
    </div>
  );
}

