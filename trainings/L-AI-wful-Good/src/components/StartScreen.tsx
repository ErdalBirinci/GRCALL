import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, BookOpen, ShieldCheck, User as UserIcon } from 'lucide-react';
import { User } from '../types';
import { HowToPlayModal } from './HowToPlayModal';

interface Props {
  onStart: (user: User) => void;
}

export const StartScreen: React.FC<Props> = ({ onStart }) => {
  const [role, setRole] = useState('Compliance Officer');
  const [difficulty, setDifficulty] = useState<'easy' | 'moderate' | 'hard'>('moderate');
  const [isTimedMode, setIsTimedMode] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  const handleStart = () => {
    onStart({
      firstName: 'Player',
      lastName: 'One',
      role,
      difficulty,
      isTimedMode,
      dailyBonusXP: 0
    });
  };

  return (
    <div className="min-h-screen halftone-bg text-black font-comic-body flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Decorative Comic Background Bursts */}
      <div className="absolute top-8 left-8 bg-[#FFD000] border-4 border-black shadow-[5px_5px_0px_0px_#000] px-4 py-1.5 transform -rotate-6 font-comic text-lg uppercase tracking-wider hidden sm:block">
        ⚡ ISSUE #1 SPECIAL!
      </div>
      <div className="absolute top-12 right-12 bg-[#FF2E93] text-white border-4 border-black shadow-[5px_5px_0px_0px_#000] px-4 py-1.5 transform rotate-3 font-comic text-lg uppercase tracking-wider hidden sm:block">
        KAPOW! COMPLIANCE!
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="max-w-xl w-full bg-white border-4 border-black shadow-[10px_10px_0px_0px_#000] p-6 sm:p-10 relative z-10 rounded-2xl"
      >
        {/* Comic Top Bar Badge */}
        <div className="flex justify-between items-center mb-6 border-b-4 border-black pb-4">
          <span className="bg-[#FFD000] text-black font-comic text-sm px-3 py-1 border-2 border-black shadow-[2px_2px_0px_0px_#000] uppercase">
            APPROVED BY THE EU AI ACT
          </span>
          <span className="font-comic text-sm text-black uppercase tracking-widest bg-[#00E5FF] px-3 py-1 border-2 border-black shadow-[2px_2px_0px_0px_#000]">
            VOL. 1 • 2026
          </span>
        </div>

        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 bg-[#FFD000] text-black border-4 border-black rounded-2xl flex items-center justify-center shadow-[6px_6px_0px_0px_#000] transform -rotate-3 hover:rotate-0 transition-transform">
            <ShieldCheck className="w-12 h-12 stroke-[2.5]" />
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="font-comic text-5xl sm:text-6xl font-black text-[#FF2E93] tracking-wide mb-2 uppercase drop-shadow-[4px_4px_0px_#000]">
            L-AI-wful Good
          </h1>
          <div className="inline-block bg-[#00E5FF] border-2 border-black px-4 py-1.5 shadow-[3px_3px_0px_0px_#000] transform rotate-1 mb-4">
            <p className="font-comic text-lg text-black uppercase tracking-wider">THE LEGAL COMPLIANCE SIMULATOR</p>
          </div>
          <p className="text-slate-800 font-bold text-sm sm:text-base leading-snug">
            Guide your tech startup through strict EU regulations! Manage <span className="bg-[#FFD000] px-1 border border-black">Compliance</span>, <span className="bg-[#00E5FF] px-1 border border-black">Budget</span>, and <span className="bg-[#FF2E93] text-white px-1 border border-black">Reputation</span> without getting shut down!
          </p>
        </div>

        <div className="space-y-6 mb-8">
          <div className="bg-[#FFFDF5] p-4 border-3 border-black shadow-[4px_4px_0px_0px_#000]">
            <label className="block font-comic text-lg text-black uppercase tracking-wider mb-2">Select Difficulty Level</label>
            <div className="grid grid-cols-3 gap-3">
              {(['easy', 'moderate', 'hard'] as const).map(d => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`py-2 px-3 rounded-lg font-comic text-lg uppercase tracking-wider transition-all border-3 border-black ${
                    difficulty === d 
                      ? 'bg-[#FFD000] text-black shadow-[4px_4px_0px_0px_#000] translate-x-[-2px] translate-y-[-2px]' 
                      : 'bg-white text-slate-700 hover:bg-slate-100 shadow-[2px_2px_0px_0px_#000]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#FFFDF5] p-4 border-3 border-black shadow-[4px_4px_0px_0px_#000]">
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={isTimedMode} 
                onChange={e => setIsTimedMode(e.target.checked)} 
                className="w-6 h-6 text-[#FF2E93] focus:ring-0 rounded-none border-3 border-black accent-[#FF2E93]" 
              />
              <div>
                <span className="block font-comic text-lg text-black uppercase tracking-wider">⚡ Timed Mode (30s Per Phase)</span>
                <span className="block text-xs font-bold text-slate-700">Decisions are timed under pressure! Extra score for speed!</span>
              </div>
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <button 
            onClick={() => setShowHowToPlay(true)}
            className="w-full py-3.5 rounded-xl flex items-center justify-center gap-2 font-comic text-xl text-black bg-[#00E5FF] border-4 border-black shadow-[5px_5px_0px_0px_#000] hover:bg-[#80F4FF] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0px_0px_#000] transition-all uppercase tracking-wider"
          >
            <BookOpen className="w-6 h-6 stroke-[2.5]" />
            How to Play (Read First)
          </button>
          
          <button 
            onClick={handleStart}
            className="w-full py-4 rounded-xl flex items-center justify-center gap-2 font-comic text-2xl text-black bg-[#FFD000] border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:bg-[#FFE033] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0px_0px_#000] transition-all uppercase tracking-wider"
          >
            <Play className="w-7 h-7 fill-current stroke-[2]" />
            Start Comic Journey!
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
      </AnimatePresence>
    </div>
  );
};
