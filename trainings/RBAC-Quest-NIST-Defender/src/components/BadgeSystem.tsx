import { motion, AnimatePresence } from 'motion/react';
import { Award, ShieldCheck, Zap, Star, ShieldAlert } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSound } from '../hooks/useSound';

const BADGES = [
  { id: 'rookie', name: 'RBAC Rookie', threshold: 0, icon: <Star size={14} />, color: 'text-gray-400' },
  { id: 'hierarchy', name: 'Hierarchy Hacker', threshold: 100, icon: <ShieldCheck size={14} />, color: 'text-blue-400' },
  { id: 'sod', name: 'Separation of Duties Expert', threshold: 300, icon: <Zap size={14} />, color: 'text-yellow-400' },
  { id: 'defender', name: 'NIST Defender', threshold: 1000, icon: <ShieldAlert size={14} />, color: 'text-[#4ECDC4]' },
  { id: 'master', name: 'IAM Master', threshold: 1500, icon: <Award size={14} />, color: 'text-purple-400' },
];

export function BadgeSystem({ xp }: { xp: number }) {
  const earnedBadges = BADGES.filter(b => xp >= b.threshold);
  const currentBadge = earnedBadges[earnedBadges.length - 1] || BADGES[0];
  const { playSuccess } = useSound();
  
  const [prevBadgeId, setPrevBadgeId] = useState(currentBadge.id);

  useEffect(() => {
    if (currentBadge.id !== prevBadgeId) {
       // New badge earned!
       playSuccess();
       setPrevBadgeId(currentBadge.id);
    }
  }, [currentBadge.id, prevBadgeId, playSuccess]);

  return (
    <div className="hidden lg:flex items-center gap-3 bg-white border-2 border-black px-3 py-1.5 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
      <div className="flex flex-col">
        <span className="text-[10px] font-black uppercase leading-tight">Rank</span>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBadge.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="font-bangers text-lg leading-tight"
          >
            {currentBadge.name}
          </motion.div>
        </AnimatePresence>
      </div>
      
      <div className="flex gap-1 border-l-2 border-gray-300 pl-3">
        {BADGES.map(badge => {
          const isEarned = xp >= badge.threshold;
          return (
            <div 
              key={badge.id}
              title={badge.name + ` (${badge.threshold} XP)`}
              className={`w-6 h-6 rounded-full border border-black flex items-center justify-center transition-colors
                ${isEarned ? 'bg-black ' + badge.color : 'bg-gray-200 text-gray-400 opacity-50'}`}
            >
              {badge.icon}
            </div>
          );
        })}
      </div>
    </div>
  );
}
