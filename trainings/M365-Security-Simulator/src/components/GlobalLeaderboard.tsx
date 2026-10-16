import React from 'react';
import { Trophy, Medal, User } from 'lucide-react';

const MOCK_LEADERBOARD = [
  { id: 1, name: 'Agent X', score: 9850, rank: 1, badge: 'M365 Certified' },
  { id: 2, name: 'CyberSamurai', score: 9200, rank: 2, badge: 'Flawless Execution' },
  { id: 3, name: 'PhishHunter99', score: 8900, rank: 3, badge: 'Phishing Slayer' },
  { id: 4, name: 'ZeroTrustZoe', score: 8150, rank: 4, badge: 'Data Guardian' },
  { id: 5, name: 'Rookie_101', score: 4200, rank: 5, badge: 'Identity Defender' },
];

export const GlobalLeaderboard: React.FC<{ userScore: number }> = ({ userScore }) => {
  return (
    <section className="mt-2 bg-white border-[4px] border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex justify-between items-center border-b-2 border-black pb-2 mb-4">
        <h2 className="font-black uppercase italic flex items-center gap-2">
          <Trophy size={20} className="text-[#FFB900]" /> Global Ranks - Top Agents
        </h2>
      </div>
      
      <div className="flex flex-col gap-2">
        {MOCK_LEADERBOARD.map((agent, index) => (
          <div key={agent.id} className="flex items-center justify-between border-[2px] border-black p-3 bg-gray-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-100 transition-colors">
            <div className="flex items-center gap-4">
              <div className={`w-8 h-8 flex items-center justify-center font-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${index === 0 ? 'bg-[#FFB900] text-black' : index === 1 ? 'bg-gray-300 text-black' : index === 2 ? 'bg-[#D83B01] text-white' : 'bg-white text-black'}`}>
                {agent.rank}
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm md:text-base uppercase">{agent.name}</span>
                <span className="text-[10px] uppercase text-gray-500 font-bold flex items-center gap-1">
                  <Medal size={10} /> {agent.badge}
                </span>
              </div>
            </div>
            <div className="font-mono font-black text-lg">
              {agent.score.toLocaleString()}
            </div>
          </div>
        ))}
        
        {/* Current User */}
        <div className="flex items-center justify-between border-[3px] border-[#00A4EF] p-3 bg-blue-50 shadow-[2px_2px_0px_0px_rgba(0,164,239,1)] mt-2">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 flex items-center justify-center font-black border-2 border-black bg-[#00A4EF] text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              -
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm md:text-base uppercase flex items-center gap-1">
                <User size={14} /> You (Rookie)
              </span>
              <span className="text-[10px] uppercase text-gray-500 font-bold">
                Current Operation
              </span>
            </div>
          </div>
          <div className="font-mono font-black text-lg text-[#00A4EF]">
            {userScore.toLocaleString()}
          </div>
        </div>
      </div>
    </section>
  );
};
