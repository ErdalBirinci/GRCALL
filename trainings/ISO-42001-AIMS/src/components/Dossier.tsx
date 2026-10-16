import React, { useState, useEffect } from 'react';
import { Dossier as DossierType } from '../types';
import { FileText, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface DossierProps {
  dossier: DossierType;
  onComplete: () => void;
}

import { playSound } from '../utils/audio';

// Simulating a reading time requirement (Set to 15 seconds for simulation. Scale up for full 45min training)
const READING_TIME_MS = 15000;

export const Dossier: React.FC<DossierProps> = ({ dossier, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(READING_TIME_MS / 1000);
  const [canProceed, setCanProceed] = useState(false);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanProceed(true);
      playSound('alert'); // Play alert when reading time is over
    }
  }, [timeLeft]);

  const handleComplete = () => {
    playSound('click');
    onComplete();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full bg-yellow-400 border-4 border-black p-8 relative shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] my-auto"
    >
      {/* Top Secret Stamp */}
      <div className="absolute -top-4 -right-4 bg-white border-4 border-black px-4 py-2 transform rotate-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h2 className="font-black text-xl italic uppercase">TOP SECRET</h2>
      </div>

      <div className="flex items-center gap-3 mb-6 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <FileText size={32} className="text-black" />
        <h2 className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter">{dossier.title}</h2>
      </div>

      <div className="flex flex-col gap-4 mb-8">
        {dossier.content.map((paragraph, idx) => (
          <div key={idx} className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <p className="text-base md:text-lg font-bold italic leading-relaxed">
              "{paragraph}"
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between mt-8 gap-4">
        <div className="flex items-center gap-2 bg-black text-white p-2 text-xs font-bold uppercase border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-full md:w-auto">
          {!canProceed ? (
            <>
              <Clock size={16} className="animate-pulse" />
              <span>Analyzing: {timeLeft}s</span>
            </>
          ) : (
            <span>Analysis Complete</span>
          )}
        </div>
        <button
          onClick={handleComplete}
          disabled={!canProceed}
          className={`px-8 py-3 text-lg font-black uppercase transition-all border-4 border-black w-full md:w-auto ${
            canProceed 
              ? 'bg-cyan-400 text-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none translate-x-[6px] translate-y-[6px]'
          }`}
        >
          {canProceed ? 'ACKNOWLEDGE' : 'READING...'}
        </button>
      </div>
    </motion.div>
  );
};
