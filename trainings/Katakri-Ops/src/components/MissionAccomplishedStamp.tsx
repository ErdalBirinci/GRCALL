import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { AmbientSoundscape } from '../lib/audio';

interface MissionAccomplishedStampProps {
  audioEngine: AmbientSoundscape;
}

export function MissionAccomplishedStamp({ audioEngine }: MissionAccomplishedStampProps) {
  useEffect(() => {
    // Slight delay to sync with the stamp hitting the screen
    const timeout = setTimeout(() => {
      audioEngine.playCelebration();
    }, 400);

    return () => clearTimeout(timeout);
  }, [audioEngine]);

  return (
    <div className="absolute inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden">
      <motion.div
        initial={{ scale: 5, opacity: 0, rotate: -30 }}
        animate={{ scale: 1, opacity: 1, rotate: -5 }}
        transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.3 }}
        className="relative"
      >
        {/* Outer border */}
        <div className="border-[8px] border-[#ff4757] px-8 py-4 bg-transparent shadow-[4px_4px_0px_rgba(255,71,87,0.3)]">
          <div className="border-4 border-[#ff4757] px-8 py-2 border-dashed relative">
             <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="absolute inset-0 bg-[#ff4757]/10"
             />
             <h2 className="text-6xl md:text-8xl font-black uppercase text-[#ff4757] drop-shadow-[4px_4px_0px_#1a1a1a] tracking-tighter mix-blend-multiply opacity-90">
                Mission
             </h2>
             <h2 className="text-6xl md:text-8xl font-black uppercase text-[#ff4757] drop-shadow-[4px_4px_0px_#1a1a1a] tracking-tighter mix-blend-multiply opacity-90 leading-none">
                Accomplished
             </h2>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
