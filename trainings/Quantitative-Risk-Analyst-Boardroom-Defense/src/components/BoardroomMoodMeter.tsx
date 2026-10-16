import React from 'react';
import { GameState } from '../types';
import { Users, ShieldAlert } from 'lucide-react';

interface BoardroomMoodMeterProps {
  gameState: GameState;
}

export const BoardroomMoodMeter: React.FC<BoardroomMoodMeterProps> = ({ gameState }) => {
  const trust = gameState.boardTrust || { ceo: 50, cfo: 50, ciso: 60, legal: 50 };

  const members = [
    { id: 'ceo', name: 'Elena Vance (CEO)', avatar: '👑', trust: trust.ceo },
    { id: 'cfo', name: 'Marcus Sterling (CFO)', avatar: '💰', trust: trust.cfo },
    { id: 'ciso', name: 'David Chen (CISO)', avatar: '🛡️', trust: trust.ciso },
    { id: 'legal', name: 'Sarah Lin (Legal)', avatar: '⚖️', trust: trust.legal },
  ];

  return (
    <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-4 p-5 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4`}>
      <div className="flex items-center justify-between border-b-2 border-black pb-2">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-purple-600" />
          <h3 className="font-black text-sm uppercase">Boardroom Stakeholder Trust & Sentiment</h3>
        </div>
        <span className="bg-purple-200 text-black px-2 py-0.5 text-[10px] font-black border border-black uppercase">
          Live Alignment
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {members.map((m) => (
          <div key={m.id} className="bg-yellow-100 text-black border-2 border-black p-3 shadow-[2px_2px_0_0_rgba(0,0,0,1)] flex flex-col items-center text-center">
            <div className="text-2xl mb-1">{m.avatar}</div>
            <div className="text-[11px] font-black truncate w-full">{m.name}</div>
            <div className="text-xs font-black mt-1 text-blue-900">{m.trust}% Trust</div>
            <div className="w-full bg-gray-300 h-2 border border-black mt-2 overflow-hidden">
              <div
                className={`h-full ${m.trust > 70 ? 'bg-emerald-500' : m.trust > 40 ? 'bg-amber-400' : 'bg-red-500'}`}
                style={{ width: `${Math.max(0, Math.min(100, m.trust))}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
