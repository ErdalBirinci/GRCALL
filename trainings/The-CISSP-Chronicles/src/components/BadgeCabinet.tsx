import React from 'react';
import { Shield, Lock, Server, Wifi, Users, Search, AlertTriangle, Code, Trophy, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { cisspDomains } from '../data/cisspData';

const ICONS = [Shield, Lock, Server, Wifi, Users, Search, AlertTriangle, Code];

interface BadgeCabinetProps {
  completedDomains: string[];
  achievements: string[];
}

export function BadgeCabinet({ completedDomains, achievements }: BadgeCabinetProps) {
  return (
    <div className="mt-12 bg-slate-800 border-8 border-black rounded-2xl p-6 comic-shadow">
      <h3 className="text-3xl font-bangers text-yellow-400 text-center mb-6 action-text tracking-wider">
        BADGE CABINET
      </h3>
      
      <div className="mb-8">
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
          {cisspDomains.map((domain, index) => {
            const Icon = ICONS[index];
            const isUnlocked = completedDomains.includes(domain.id);

            return (
              <div key={domain.id} className="flex flex-col items-center">
                <div className={`relative w-16 h-16 rounded-full border-4 flex items-center justify-center transition-all duration-500
                  ${isUnlocked 
                    ? 'bg-yellow-400 border-black comic-shadow-sm scale-110' 
                    : 'bg-slate-700 border-slate-900 opacity-50 grayscale'
                  }`}
                >
                  {isUnlocked ? (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                    >
                      <Icon className="w-8 h-8 text-black fill-yellow-200 stroke-[2px]" />
                    </motion.div>
                  ) : (
                    <Icon className="w-8 h-8 text-slate-500 stroke-[2px]" />
                  )}
                </div>
                <div className={`mt-2 font-bangers text-sm text-center ${isUnlocked ? 'text-white' : 'text-slate-500'}`}>
                  D{index + 1}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <h3 className="text-2xl font-bangers text-cyan-400 text-center mb-6 action-text tracking-wider pt-6 border-t-4 border-slate-700">
        SPECIAL ACHIEVEMENTS
      </h3>
      
      {achievements.length === 0 ? (
        <div className="text-center text-slate-500 font-bangers text-xl">
          NO ACHIEVEMENTS YET. KEEP TRAINING!
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((ach) => {
            const isPerfect = ach.startsWith('perfect_');
            const isSpeedster = ach.startsWith('speedster_');
            const domainId = ach.split('_')[1];
            const domain = cisspDomains.find(d => d.id === domainId);
            
            return (
              <motion.div
                key={ach}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`flex flex-col items-center p-3 border-4 border-black rounded-xl ${isPerfect ? 'bg-fuchsia-300' : 'bg-cyan-300'}`}
              >
                {isPerfect ? (
                  <Trophy className="w-10 h-10 text-yellow-500 fill-yellow-300 stroke-[2px] mb-2" />
                ) : (
                  <Zap className="w-10 h-10 text-orange-500 fill-yellow-300 stroke-[2px] mb-2" />
                )}
                <div className="font-bangers text-center leading-tight">
                  <div className="text-lg">{isPerfect ? 'Perfect Session' : 'Speedster'}</div>
                  <div className="text-xs font-sans font-bold text-slate-800 mt-1">{domain?.title}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
