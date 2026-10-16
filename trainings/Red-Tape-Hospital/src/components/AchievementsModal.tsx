import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { getUnlockedAchievements } from '../utils/storage';
import { useEffect, useState } from 'react';

interface AchievementsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AchievementsModal({ isOpen, onClose }: AchievementsModalProps) {
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen) {
      setUnlockedIds(getUnlockedAchievements());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const unlockedCount = unlockedIds.length;
  const totalCount = ACHIEVEMENTS.length;
  const progressPercent = Math.round((unlockedCount / totalCount) * 100);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 font-comic">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-2xl border-4 border-black comic-shadow-lg overflow-hidden flex flex-col max-h-[85vh] z-10"
        >
          {/* Header */}
          <div className="p-5 border-b-4 border-black bg-[#FFDE59] flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#FF007A] border-2 border-black flex items-center justify-center text-white comic-shadow-sm -rotate-3">
                <Trophy className="w-6 h-6 text-yellow-300" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-heading text-black uppercase leading-none drop-shadow-[1px_1px_0px_#FFF]">
                  HALL OF TROPHIES
                </h2>
                <div className="text-xs font-bold font-marker text-black tracking-wider uppercase mt-1">
                  UNLOCKED {unlockedCount} OF {totalCount} ({progressPercent}%)
                </div>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-1.5 bg-white text-black hover:bg-[#FF007A] hover:text-white border-2 border-black rounded-lg transition-all comic-shadow-sm"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          {/* Progress bar */}
          <div className="h-3 bg-slate-200 border-b-3 border-black w-full overflow-hidden">
            <div 
              className="h-full bg-[#00FF66] border-r-2 border-black transition-all duration-1000 ease-out" 
              style={{ width: `${progressPercent}%` }} 
            />
          </div>

          <div className="p-6 overflow-y-auto flex-1 bg-[#FFF9E6]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ACHIEVEMENTS.map((achievement) => {
                const isUnlocked = unlockedIds.includes(achievement.id);
                
                return (
                  <div 
                    key={achievement.id}
                    className={`p-4 rounded-xl border-3 border-black comic-shadow-sm transition-all ${
                      isUnlocked ? 'bg-white' : 'bg-slate-100 opacity-60 grayscale'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className={`w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center text-2xl shrink-0 comic-shadow-sm ${
                        isUnlocked ? 'bg-[#FFDE59]' : 'bg-slate-300'
                      }`}>
                        {isUnlocked ? achievement.icon : '🔒'}
                      </div>
                      <div>
                        <h3 className={`font-heading text-base uppercase leading-tight ${isUnlocked ? 'text-black' : 'text-slate-600'}`}>
                          {isUnlocked ? achievement.title : 'CLASSIFIED LCK'}
                        </h3>
                        <p className="text-xs font-bold text-slate-700 mt-1 leading-snug">
                          {isUnlocked ? achievement.description : 'Explore branching paths to uncover this trophy.'}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
