import { Zap, Star, Crosshair, ShieldCheck, Lock } from 'lucide-react';
import * as motion from 'motion/react-client';

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  icon: typeof Zap;
  color: string;
  bg: string;
}

export const BADGES: BadgeDef[] = [
  { id: 'first_blood', title: 'First Blood', description: 'Completed your first intelligence module.', icon: Crosshair, color: 'text-black', bg: 'bg-orange-300' },
  { id: 'perfect_score', title: 'Perfect Score', description: 'Completed a scenario with a 100% success rate.', icon: Star, color: 'text-black', bg: 'bg-yellow-300' },
  { id: 'quick_responder', title: 'Quick Responder', description: 'Finished a scenario in under 5 minutes.', icon: Zap, color: 'text-black', bg: 'bg-cyan-300' },
  { id: 'flawless_policy', title: 'Flawless Policy', description: 'Deployed a Conditional Access policy with zero disruption.', icon: ShieldCheck, color: 'text-black', bg: 'bg-purple-300' }
];

interface Props {
  earnedBadges: string[];
}

export default function Achievements({ earnedBadges }: Props) {
  return (
    <div className="bg-orange-100 border-4 border-black rounded-2xl p-5 flex flex-col h-full shadow-[4px_4px_0px_0px_#000] relative overflow-hidden font-comic">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-black text-black uppercase font-bangers tracking-wider flex items-center gap-2">
            <Star className="w-5 h-5 text-black fill-yellow-400" />
            HERO BADGES & TROPHIES
          </h3>
          <span className="text-[10px] font-black uppercase font-bangers text-black bg-yellow-300 px-2 py-1 rounded border-2 border-black shadow-[2px_2px_0_0_#000]">
            {earnedBadges.length} / {BADGES.length} UNLOCKED
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {BADGES.map((badge, i) => {
            const isUnlocked = earnedBadges.includes(badge.id);
            const Icon = badge.icon;
            
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className={`relative flex flex-col p-3 rounded-xl border-2 border-black transition-all ${
                  isUnlocked ? `${badge.bg} shadow-[3px_3px_0px_0px_#000]` : 'bg-slate-200 border-slate-400 opacity-60 grayscale shadow-[2px_2px_0px_0px_#000]'
                }`}
              >
                {!isUnlocked && (
                  <div className="absolute top-2 right-2 text-black">
                    <Lock className="w-3.5 h-3.5" />
                  </div>
                )}
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2 bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000]`}>
                  <Icon className="w-5 h-5 text-black" />
                </div>
                <div className="text-[11px] font-black uppercase font-bangers tracking-wide text-black">
                  {badge.title}
                </div>
                <div className="text-[10px] text-slate-900 font-bold mt-0.5 leading-snug">
                  {badge.description}
                </div>
              </motion.div>
            );
          })}
        </div>
    </div>
  );
}
