import { motion, AnimatePresence } from 'motion/react';
import { Achievement } from '../types';

interface AchievementToastProps {
  achievement: Achievement | null;
  onDismiss: () => void;
}

export function AchievementToast({ achievement, onDismiss }: AchievementToastProps) {
  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="fixed bottom-6 right-6 z-50 bg-[#FFDE59] text-black p-4 rounded-2xl border-4 border-black comic-shadow-lg flex items-center gap-3.5 max-w-sm cursor-pointer font-comic"
          onClick={onDismiss}
        >
          <div className="w-12 h-12 rounded-xl bg-[#FF007A] text-white border-2 border-black flex items-center justify-center text-2xl shrink-0 comic-shadow-sm -rotate-6">
            {achievement.icon}
          </div>
          <div>
            <div className="text-xs font-heading tracking-widest text-[#FF007A] uppercase bg-white px-2 py-0.5 border border-black rounded inline-block mb-0.5">
              TROPHY UNLOCKED!
            </div>
            <div className="font-heading text-lg text-black uppercase leading-tight">
              {achievement.title}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
