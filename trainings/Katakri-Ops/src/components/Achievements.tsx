import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Lock, Wifi, Timer, Star } from 'lucide-react';
import { clsx } from 'clsx';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'flawless',
    title: 'Flawless Execution',
    description: 'Complete the entire audit without a single mistake.',
    icon: Star,
    color: 'bg-[#ffde03]'
  },
  {
    id: 'speed-demon',
    title: 'Speed Demon',
    description: 'Finish the audit with more than 30 minutes remaining.',
    icon: Timer,
    color: 'bg-[#00a8ff]'
  },
  {
    id: 'management-guru',
    title: 'Management Guru',
    description: 'Pass all Subdivision T (Management) scenarios on the first try.',
    icon: ShieldCheck,
    color: 'bg-[#7bed9f]'
  },
  {
    id: 'physical-fortress',
    title: 'Physical Fortress',
    description: 'Pass all Subdivision F (Physical) scenarios on the first try.',
    icon: Lock,
    color: 'bg-[#ff4757]'
  },
  {
    id: 'cyber-ninja',
    title: 'Cyber Ninja',
    description: 'Pass all Subdivision I (Information) scenarios on the first try.',
    icon: Wifi,
    color: 'bg-[#ffa502]'
  }
];

interface AchievementsProps {
  unlockedIds: string[];
}

export function Achievements({ unlockedIds }: AchievementsProps) {
  if (unlockedIds.length === 0) return null;

  return (
    <div className="mt-8 mb-4 border-t-4 border-[#1a1a1a] border-dashed pt-6">
      <h3 className="text-xl font-black uppercase text-[#1a1a1a] mb-4">Badges Earned</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ACHIEVEMENTS.map((achievement, i) => {
          const isUnlocked = unlockedIds.includes(achievement.id);
          if (!isUnlocked) return null;
          
          const Icon = achievement.icon;
          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: i * 0.1, type: 'spring' }}
              className="flex items-center gap-3 bg-white border-4 border-[#1a1a1a] p-3 shadow-[4px_4px_0px_#1a1a1a] text-left"
            >
              <div className={clsx(
                "w-12 h-12 shrink-0 border-4 border-[#1a1a1a] flex items-center justify-center",
                achievement.color
              )}>
                <Icon className="w-6 h-6 text-[#1a1a1a]" strokeWidth={3} />
              </div>
              <div>
                <h4 className="font-black uppercase text-sm leading-tight">{achievement.title}</h4>
                <p className="text-xs font-bold text-gray-600 leading-tight mt-1">{achievement.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
