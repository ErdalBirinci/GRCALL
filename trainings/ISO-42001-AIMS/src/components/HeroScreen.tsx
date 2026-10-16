import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap } from 'lucide-react';
import { playSound } from '../utils/audio';

interface ScreenProps {
  title?: string;
  description?: string;
  isConclusion?: boolean;
  onComplete: () => void;
}

export const HeroScreen: React.FC<ScreenProps> = ({ title, description, isConclusion, onComplete }) => {
  const handleStart = () => {
    playSound('alert');
    onComplete();
  };

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', bounce: 0.5 }}
      className="w-full bg-white border-4 border-black p-12 text-center relative shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] my-auto"
    >
      <div className="bg-red-600 text-white text-[12px] font-bold uppercase px-3 py-1 inline-block absolute -top-4 -left-4 border-4 border-black transform -rotate-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        {isConclusion ? 'MISSION ACCOMPLISHED' : 'NEW MISSION'}
      </div>

      {/* Background decoration */}
      <div className="absolute top-4 right-4 text-black opacity-10 pointer-events-none">
        <Zap size={120} strokeWidth={1} />
      </div>
      
      {isConclusion && (
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 border-4 border-black bg-green-400 flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <ShieldCheck size={64} className="text-black" />
          </div>
        </div>
      )}

      <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-6 relative z-10 leading-tight">
        {title}
      </h1>
      
      {description && (
        <p className="text-xl md:text-3xl font-bold italic text-gray-800 mb-12 relative z-10">
          "{description}"
        </p>
      )}

      <button
        onClick={handleStart}
        className="relative z-10 bg-yellow-400 text-black font-black uppercase text-xl px-12 py-4 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer"
      >
        {isConclusion ? 'PLAY AGAIN!' : 'START!'}
      </button>
    </motion.div>
  );
};
