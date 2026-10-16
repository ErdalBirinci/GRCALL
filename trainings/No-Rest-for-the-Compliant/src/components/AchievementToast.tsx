import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, X, Zap } from 'lucide-react';

interface AchievementToastProps {
  achievements: string[];
  achievementData: any[];
  onDismiss: (id: string) => void;
}

export const AchievementToast: React.FC<AchievementToastProps> = ({ achievements, achievementData, onDismiss }) => {
  return (
    <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-3 pointer-events-none font-comic">
      <AnimatePresence>
        {achievements.map(id => {
          const ach = achievementData.find(a => a.id === id);
          if (!ach) return null;
          
          return (
            <motion.div
              key={id}
              initial={{ opacity: 0, x: 80, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 30 }}
              className="pointer-events-auto bg-yellow-300 border-4 border-black text-black p-4 rounded-2xl shadow-[6px_6px_0px_0px_#000] flex items-center gap-4 w-80 relative overflow-hidden group"
            >
              <div className="w-12 h-12 rounded-xl bg-black text-yellow-300 flex items-center justify-center shrink-0 border-2 border-black shadow-[2px_2px_0px_0px_#fff]">
                <ach.icon className="w-7 h-7 stroke-[2.5]" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-1 text-red-600 font-bangers text-xs tracking-widest uppercase">
                  <Zap className="w-3.5 h-3.5 fill-red-600" /> BAM! ACHIEVEMENT UNLOCKED!
                </div>
                <h4 className="text-base font-bangers tracking-wider text-black leading-tight mt-0.5">{ach.title}</h4>
              </div>
              
              <button 
                onClick={() => onDismiss(id)}
                className="w-7 h-7 bg-black text-white hover:bg-stone-800 rounded-lg border-2 border-black flex items-center justify-center transition-all"
              >
                <X className="w-4 h-4 stroke-[3]" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

