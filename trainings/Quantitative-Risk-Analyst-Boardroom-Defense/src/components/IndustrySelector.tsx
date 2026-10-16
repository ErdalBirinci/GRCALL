import React from 'react';
import { GameState, IndustryType } from '../types';
import { Building2 } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface IndustrySelectorProps {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

export const IndustrySelector: React.FC<IndustrySelectorProps> = ({ gameState, setGameState }) => {
  const industries: { id: IndustryType; name: string; icon: string; desc: string }[] = [
    { id: 'fintech', name: 'Fintech & Banking', icon: '💳', desc: 'High regulatory scrutiny (NIS2/GDPR), SWIFT fraud risks' },
    { id: 'energy', name: 'Critical Energy Grid', icon: '⚡', desc: 'SCADA operational downtime, geopolitical threat actors' },
    { id: 'healthcare', name: 'Hospital & Healthcare PII', icon: '🏥', desc: 'Ransomware locking patient records, HIPAA & EU fines' },
    { id: 'saas', name: 'Enterprise SaaS Cloud', icon: '☁️', desc: 'SLA breach penalties, multi-tenant data exfiltration' },
  ];

  const handleSelectIndustry = (ind: IndustryType) => {
    soundManager.playClick(gameState.soundEnabled);
    setGameState(prev => ({ ...prev, industry: ind }));
  };

  return (
    <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-4 p-5 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4`}>
      <div className="flex items-center justify-between border-b-2 border-black pb-2">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-blue-600" />
          <h3 className="font-black text-sm uppercase">Select Organization Industry Profile</h3>
        </div>
        <span className="bg-yellow-200 text-black px-2 py-0.5 text-[10px] font-black border border-black uppercase">
          Context
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {industries.map(ind => {
          const isSelected = gameState.industry === ind.id;
          return (
            <button
              key={ind.id}
              onClick={() => handleSelectIndustry(ind.id)}
              className={`border-3 border-black p-3 text-left cursor-pointer transition-all shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-start gap-3 ${
                isSelected ? 'bg-black text-yellow-300' : 'bg-yellow-50 text-black hover:bg-yellow-100'
              }`}
            >
              <span className="text-2xl">{ind.icon}</span>
              <div>
                <div className="font-black text-xs uppercase">{ind.name}</div>
                <div className="text-[11px] font-semibold opacity-85 mt-0.5">{ind.desc}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
