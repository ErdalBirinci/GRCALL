import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Zap, AlertTriangle, Skull } from 'lucide-react';
import { Difficulty } from '../types';

interface DifficultySelectorProps {
  onSelect: (difficulty: Difficulty) => void;
}

export default function DifficultySelector({ onSelect }: DifficultySelectorProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <div className="flex flex-col h-screen w-full bg-amber-200 text-black font-sans overflow-y-auto items-center justify-center p-6 relative">
      <div className="bg-halftone"></div>
      <div className="bg-grid"></div>
      <div className="scanline"></div>
      
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-4xl w-full z-10"
      >
        <motion.div variants={item} className="text-center mb-8 relative">
          <div className="inline-block bg-yellow-300 border-3 border-black px-4 py-1 font-comic text-lg uppercase font-bold shadow-[3px_3px_0px_#000] mb-3 transform -rotate-1">
            PANEL 1: INCIDENT SEVERITY LEVEL
          </div>
          <h1 className="font-comic text-4xl md:text-6xl font-extrabold text-black uppercase mb-2 drop-shadow-[2px_2px_0px_#fde047]">
            SELECT THREAT LEVEL!
          </h1>
          <p className="font-sans font-bold text-slate-800 max-w-xl mx-auto bg-white border-2 border-black p-3 shadow-[3px_3px_0px_#000]">
            The severity level dictates initial time margins, reputation buffers, and consequence multipliers. Choose wisely, Incident Commander!
          </p>
        </motion.div>

        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* EASY / STANDARD PANEL */}
          <button
            onClick={() => onSelect('easy')}
            className="comic-box bg-cyan-200 p-6 text-left hover:bg-cyan-100 transition-all group relative border-4 border-black shadow-[6px_6px_0px_#000] hover:-translate-y-1 hover:shadow-[8px_8px_0px_#000] active:translate-y-1 active:shadow-[2px_2px_0px_#000]"
          >
            <div className="absolute -top-3 left-4 bg-black text-cyan-300 px-2 py-0.5 font-comic text-xs uppercase tracking-widest border border-black">
              LEVEL 01
            </div>
            <div className="flex items-center gap-3 mb-3 mt-1">
              <div className="w-10 h-10 bg-black text-cyan-300 flex items-center justify-center border-2 border-black font-comic text-xl">
                <Zap className="w-6 h-6 text-cyan-300 fill-cyan-300" />
              </div>
              <h2 className="font-comic text-2xl font-bold uppercase tracking-tight text-black">STANDARD</h2>
            </div>
            <p className="font-sans text-sm font-bold text-slate-900 mb-4 bg-white border-2 border-black p-2">
              Minor security incident. Generous RTO margins and forgiving public scrutiny.
            </p>
            <ul className="font-comic text-base text-slate-900 space-y-1 uppercase font-bold bg-yellow-300 border-2 border-black p-3 shadow-[2px_2px_0px_#000]">
              <li className="flex items-center justify-between">
                <span>RTO CLOCK:</span>
                <span className="text-black bg-white px-1 border border-black">36 HOURS</span>
              </li>
              <li className="flex items-center justify-between">
                <span>IMPACT SCALE:</span>
                <span className="text-black bg-white px-1 border border-black">0.5x MULTI</span>
              </li>
            </ul>
          </button>

          {/* NORMAL / ELEVATED PANEL */}
          <button
            onClick={() => onSelect('normal')}
            className="comic-box bg-yellow-300 p-6 text-left hover:bg-yellow-200 transition-all group relative border-4 border-black shadow-[6px_6px_0px_#000] hover:-translate-y-1 hover:shadow-[8px_8px_0px_#000] active:translate-y-1 active:shadow-[2px_2px_0px_#000] transform -rotate-1"
          >
            <div className="absolute -top-3 left-4 bg-red-600 text-white px-2 py-0.5 font-comic text-xs uppercase tracking-widest border border-black">
              LEVEL 02 • RECOMMENDED
            </div>
            <div className="flex items-center gap-3 mb-3 mt-1">
              <div className="w-10 h-10 bg-black text-yellow-300 flex items-center justify-center border-2 border-black font-comic text-xl">
                <AlertTriangle className="w-6 h-6 text-yellow-300 fill-yellow-300" />
              </div>
              <h2 className="font-comic text-2xl font-bold uppercase tracking-tight text-black">ELEVATED</h2>
            </div>
            <p className="font-sans text-sm font-bold text-slate-900 mb-4 bg-white border-2 border-black p-2">
              Major ransomware event. Strict compliance deadlines and active public media coverage.
            </p>
            <ul className="font-comic text-base text-slate-900 space-y-1 uppercase font-bold bg-white border-2 border-black p-3 shadow-[2px_2px_0px_#000]">
              <li className="flex items-center justify-between">
                <span>RTO CLOCK:</span>
                <span className="text-black bg-yellow-300 px-1 border border-black">24 HOURS</span>
              </li>
              <li className="flex items-center justify-between">
                <span>IMPACT SCALE:</span>
                <span className="text-black bg-yellow-300 px-1 border border-black">1.0x MULTI</span>
              </li>
            </ul>
          </button>

          {/* HARD / CRITICAL PANEL */}
          <button
            onClick={() => onSelect('hard')}
            className="comic-box bg-red-400 p-6 text-left hover:bg-red-300 transition-all group relative border-4 border-black shadow-[6px_6px_0px_#000] hover:-translate-y-1 hover:shadow-[8px_8px_0px_#000] active:translate-y-1 active:shadow-[2px_2px_0px_#000]"
          >
            <div className="absolute -top-3 left-4 bg-black text-red-400 px-2 py-0.5 font-comic text-xs uppercase tracking-widest border border-black">
              LEVEL 03 • EXTREME
            </div>
            <div className="flex items-center gap-3 mb-3 mt-1">
              <div className="w-10 h-10 bg-black text-red-400 flex items-center justify-center border-2 border-black font-comic text-xl">
                <Skull className="w-6 h-6 text-red-400 fill-red-400" />
              </div>
              <h2 className="font-comic text-2xl font-bold uppercase tracking-tight text-black">CRITICAL</h2>
            </div>
            <p className="font-sans text-sm font-bold text-slate-900 mb-4 bg-white border-2 border-black p-2">
              Nation-state APT compromise. Severe regulatory crisis & high initial financial damage.
            </p>
            <ul className="font-comic text-base text-slate-900 space-y-1 uppercase font-bold bg-yellow-300 border-2 border-black p-3 shadow-[2px_2px_0px_#000]">
              <li className="flex items-center justify-between">
                <span>RTO CLOCK:</span>
                <span className="text-red-700 bg-white px-1 border border-black">19 HOURS (-5)</span>
              </li>
              <li className="flex items-center justify-between">
                <span>INITIAL REP:</span>
                <span className="text-red-700 bg-white px-1 border border-black">80% (-20)</span>
              </li>
              <li className="flex items-center justify-between">
                <span>INITIAL LOSS:</span>
                <span className="text-red-700 bg-white px-1 border border-black">$500,000</span>
              </li>
            </ul>
          </button>

        </motion.div>
      </motion.div>
    </div>
  );
}

