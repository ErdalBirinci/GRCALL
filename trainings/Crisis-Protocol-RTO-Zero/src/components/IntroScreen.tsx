import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Play, HelpCircle, Zap, Flame } from 'lucide-react';
import HowToPlayModal from './HowToPlayModal';

interface IntroScreenProps {
  onStart: () => void;
}

export default function IntroScreen({ onStart }: IntroScreenProps) {
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-amber-200 p-4 relative overflow-hidden font-sans">
      <div className="bg-halftone"></div>
      <div className="bg-grid"></div>
      <div className="scanline"></div>
      
      {/* Comic Book Frame Corner Accents */}
      <div className="absolute top-4 left-4 border-t-4 border-l-4 border-black w-8 h-8 pointer-events-none z-20"></div>
      <div className="absolute top-4 right-4 border-t-4 border-r-4 border-black w-8 h-8 pointer-events-none z-20"></div>
      <div className="absolute bottom-4 left-4 border-b-4 border-l-4 border-black w-8 h-8 pointer-events-none z-20"></div>
      <div className="absolute bottom-4 right-4 border-b-4 border-r-4 border-black w-8 h-8 pointer-events-none z-20"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9, rotate: -1 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-2xl w-full z-10 text-center relative bg-white border-4 border-black p-6 md:p-10 shadow-[10px_10px_0px_#000]"
      >
        {/* Comic Header Bar */}
        <div className="flex items-center justify-between border-b-4 border-black pb-3 mb-6 bg-yellow-300 -mx-6 md:-mx-10 -mt-6 md:-mt-10 p-4">
          <div className="flex items-center gap-2">
            <span className="font-comic text-xl font-extrabold tracking-wider bg-black text-yellow-300 px-2 py-0.5 transform -rotate-2">
              ISSUE #01
            </span>
            <span className="font-comic text-lg uppercase tracking-wide text-black hidden sm:inline-block">
              CYBER INCIDENT SIMULATION
            </span>
          </div>
          <span className="font-comic text-xl text-red-600 bg-white border-2 border-black px-2 py-0.5 font-bold shadow-[2px_2px_0px_#000] rotate-1">
            25¢ - SPECIAL EDITION
          </span>
        </div>

        {/* Action Icon Burst */}
        <div className="relative inline-block mb-4">
          <div className="w-24 h-24 rounded-none bg-red-500 border-4 border-black flex items-center justify-center text-yellow-300 shadow-[6px_6px_0px_#000] transform -rotate-3 hover:rotate-0 transition-transform">
            <ShieldAlert className="w-14 h-14" />
          </div>
          <div className="absolute -top-3 -right-6 bg-yellow-300 border-2 border-black px-2 py-0.5 font-comic text-sm uppercase font-bold tracking-wider transform rotate-6 shadow-[2px_2px_0px_#000]">
            ⚡ CODE RED!
          </div>
        </div>

        {/* Comic Title */}
        <h1 className="font-comic text-5xl md:text-7xl font-extrabold tracking-tight text-black uppercase mb-4 leading-none drop-shadow-[3px_3px_0px_#fde047]">
          CRISIS PROTOCOL: <br />
          <span className="text-red-600 bg-yellow-300 px-3 py-1 border-3 border-black inline-block mt-2 transform -rotate-1 shadow-[4px_4px_0px_#000]">
            RTO ZERO
          </span>
        </h1>

        {/* Comic Speech Box Description */}
        <div className="relative bg-cyan-100 border-3 border-black p-4 mb-8 shadow-[4px_4px_0px_#000] transform rotate-1 text-left">
          <div className="absolute -top-3 left-4 bg-black text-white px-2 py-0.5 font-comic text-xs uppercase tracking-widest">
            SITUATION BRIEFING
          </div>
          <p className="font-sans font-bold text-slate-900 text-base md:text-lg leading-snug">
            "A catastrophic ransomware attack has breached GlobalLogix Financials! Systems are locked, panic is spreading, and the RTO clock is ticking fast. Commander, humanity's data is in your hands!"
          </p>
        </div>

        {/* Comic Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onStart}
            className="comic-button flex items-center justify-center gap-2 w-full sm:w-auto text-xl font-bold uppercase tracking-wider text-black bg-yellow-400 hover:bg-yellow-300 px-8 py-4 rounded-none border-3 border-black shadow-[5px_5px_0px_#000]"
          >
            <Play className="w-6 h-6 fill-black" />
            START COMMAND!
          </button>
          
          <button 
            onClick={() => setIsHowToPlayOpen(true)}
            className="comic-button flex items-center justify-center gap-2 w-full sm:w-auto text-xl font-bold uppercase tracking-wider text-black bg-white hover:bg-slate-100 px-8 py-4 rounded-none border-3 border-black shadow-[5px_5px_0px_#000]"
          >
            <HelpCircle className="w-6 h-6 text-teal-600" />
            HOW TO PLAY
          </button>
        </div>
      </motion.div>
      
      <HowToPlayModal isOpen={isHowToPlayOpen} onClose={() => setIsHowToPlayOpen(false)} />
    </div>
  );
}

