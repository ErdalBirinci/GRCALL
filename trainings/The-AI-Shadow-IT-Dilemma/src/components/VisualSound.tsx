import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SoundEffectType } from '../types';

interface VisualSoundProps {
  type: SoundEffectType;
  onComplete: () => void;
}

export function VisualSound({ type, onComplete }: VisualSoundProps) {
  React.useEffect(() => {
    const timer = setTimeout(onComplete, 1200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  let colors = 'bg-yellow-400 text-red-600';
  let rotation = 'rotate-[-10deg]';
  
  if (type === 'POW') { colors = 'bg-blue-400 text-yellow-300'; rotation = 'rotate-[5deg]'; }
  if (type === 'ZAP') { colors = 'bg-green-400 text-white'; rotation = 'rotate-[15deg]'; }
  if (type === 'CRASH') { colors = 'bg-red-500 text-yellow-200'; rotation = 'rotate-[-15deg]'; }
  if (type === 'WHOOSH') { colors = 'bg-purple-400 text-white'; rotation = 'rotate-[0deg]'; }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 flex items-center justify-center z-[100] pointer-events-none">
        <motion.div
          initial={{ scale: 0, opacity: 1, rotate: -45 }}
          animate={{ scale: [0, 1.5, 1], rotate: rotation }}
          exit={{ scale: 2, opacity: 0 }}
          transition={{ type: 'spring', damping: 10, stiffness: 100 }}
          className={`font-bangers text-7xl md:text-9xl p-8 border-8 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] ${colors}`}
          style={{
            clipPath: type === 'BAM' || type === 'POW' ? 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' : 
                      type === 'ZAP' ? 'polygon(40% 0%, 100% 0%, 60% 40%, 100% 40%, 0% 100%, 30% 60%, 0% 60%)' :
                      'polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)'
          }}
        >
          <span className="block mt-4 drop-shadow-[4px_4px_0_rgba(0,0,0,1)]">
            {type}!
          </span>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
