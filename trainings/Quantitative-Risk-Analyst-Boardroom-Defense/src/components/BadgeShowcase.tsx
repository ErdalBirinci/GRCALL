import React from 'react';
import { GameState } from '../types';
import { Award, Trophy, Lock } from 'lucide-react';

interface BadgeShowcaseProps {
  gameState: GameState;
}

export const BadgeShowcase: React.FC<BadgeShowcaseProps> = ({ gameState }) => {
  const badges = [
    { id: 'fair_grandmaster', name: 'FAIR Grandmaster', icon: '📊', desc: 'Mastered Monte Carlo Loss Probability calculations', unlocked: gameState.completedModules.length >= 2 },
    { id: 'boardroom_whisperer', name: 'CFO Whisperer', icon: '💼', desc: 'Successfully defended budget against CFO Marcus Sterling', unlocked: gameState.completedModules.length >= 4 },
    { id: 'nis2_shield', name: 'NIS2 Compliance Shield', icon: '🛡️', desc: 'Achieved verified risk reduction under European standards', unlocked: gameState.gameCompleted },
    { id: 'quantitative_elite', name: 'Quantitative Elite', icon: '🌟', desc: 'Maintained >80% accuracy and credibility throughout', unlocked: gameState.credibility >= 80 && gameState.riskAccuracy >= 80 },
  ];

  return (
    <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-4 p-5 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4`}>
      <div className="flex items-center justify-between border-b-2 border-black pb-2">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-600" />
          <h3 className="font-black text-sm uppercase">GRC Master Badges & Credentials</h3>
        </div>
        <span className="bg-yellow-200 text-black px-2 py-0.5 text-[10px] font-black border border-black uppercase">
          Achievements
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {badges.map(b => (
          <div
            key={b.id}
            className={`border-3 border-black p-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-center gap-3 ${
              b.unlocked ? 'bg-emerald-100 text-black' : 'bg-gray-200 text-gray-500'
            }`}
          >
            <div className={`w-10 h-10 border-2 border-black flex items-center justify-center text-xl shrink-0 ${b.unlocked ? 'bg-yellow-300' : 'bg-gray-300'}`}>
              {b.unlocked ? b.icon : <Lock className="w-4 h-4 text-gray-600" />}
            </div>
            <div>
              <div className="font-black text-xs uppercase text-black">{b.name}</div>
              <div className="text-[11px] font-semibold opacity-85 mt-0.5">{b.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
