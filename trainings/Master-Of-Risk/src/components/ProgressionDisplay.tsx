import React from 'react';
import { motion } from 'motion/react';
import { Shield } from 'lucide-react';

export const ProgressionDisplay = ({ level, readiness, maturity }: { level: number; readiness: number; maturity: number }) => {
  return (
    <div className="hidden lg:flex items-center gap-5 px-5 py-2.5 bg-white comic-border rounded-xl comic-shadow">
      <div className="flex items-center gap-2.5 border-r-2 border-black pr-4">
        <div className="bg-cyan-300 text-black p-2 rounded-lg border-2 border-black comic-shadow">
          <Shield className="w-4 h-4" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-black font-mono uppercase tracking-widest leading-none">LEVEL</span>
          <span className="text-base font-bold text-black font-mono drop-shadow-sm">{level}</span>
        </div>
      </div>
      
      <div className="flex flex-col w-32 gap-1.5">
        <div className="flex justify-between text-xs font-mono tracking-wide text-black font-bold">
           <span>Audit Readiness</span>
           <span className="text-emerald-400 font-bold drop-shadow-sm">{Math.round(readiness)}%</span>
        </div>
        <div className="w-full bg-white rounded-full h-2 overflow-hidden border-2 border-black p-0.5">
            <motion.div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)] relative" initial={{width: 0}} animate={{width: `${readiness}%`}}>
                <div className="absolute top-0 right-0 bottom-0 w-3 bg-white/40 blur-[1px] rounded-full" />
            </motion.div>
        </div>
      </div>

      <div className="flex flex-col w-32 gap-1.5">
        <div className="flex justify-between text-xs font-mono tracking-wide text-black font-bold">
           <span>Maturity Score</span>
           <span className="text-cyan-400 font-bold drop-shadow-sm">{Math.round(maturity)}%</span>
        </div>
        <div className="w-full bg-white rounded-full h-2 overflow-hidden border-2 border-black p-0.5">
            <motion.div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)] relative" initial={{width: 0}} animate={{width: `${maturity}%`}}>
                 <div className="absolute top-0 right-0 bottom-0 w-3 bg-white/40 blur-[1px] rounded-full" />
            </motion.div>
        </div>
      </div>
    </div>
  );
};
