import { Trophy, Medal, Target } from 'lucide-react';
import { useMemo } from 'react';

interface Props {
  userXP: number;
}

const NPCS = [
  { name: 'Sarah J.', role: 'CISO / Board Member', baseXP: 24500, avatar: 'bg-purple-300' },
  { name: 'David L.', role: 'Security Architect', baseXP: 14200, avatar: 'bg-cyan-300' },
  { name: 'Elena R.', role: 'Senior Analyst', baseXP: 6800, avatar: 'bg-orange-300' },
  { name: 'Marcus T.', role: 'SOC Lead', baseXP: 4500, avatar: 'bg-yellow-300' },
  { name: 'Sam K.', role: 'Junior Analyst', baseXP: 800, avatar: 'bg-slate-200' },
];

export default function Leaderboard({ userXP }: Props) {
  const sortedLeaderboard = useMemo(() => {
    const all = [
      ...NPCS.map(n => ({ ...n, isUser: false })), 
      { name: 'You (Lord of the Pings)', role: 'Zero Trust Defender', baseXP: userXP, avatar: 'bg-emerald-300', isUser: true }
    ];
    return all.sort((a, b) => b.baseXP - a.baseXP);
  }, [userXP]);

  return (
     <div className="bg-yellow-200 border-4 border-black rounded-2xl p-5 sm:p-6 flex flex-col h-full shadow-[5px_5px_0px_0px_#000] relative overflow-hidden font-comic">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-base font-black font-bangers text-black uppercase tracking-wider flex items-center gap-2">
            <Target className="w-6 h-6 text-black fill-cyan-400" />
            HERO LEADERBOARD
          </h3>
          <span className="text-xs font-black font-bangers uppercase tracking-widest text-black bg-white px-2.5 py-1 rounded-xl border-2 border-black shadow-[2px_2px_0_0_#000]">LIVE BATTLE</span>
        </div>

        <div className="flex flex-col gap-3">
          {sortedLeaderboard.map((player, index) => {
             return (
               <div 
                 key={player.name} 
                 className={`flex items-center gap-4 p-3 rounded-2xl border-3 border-black transition-all ${player.isUser ? 'bg-cyan-300 shadow-[4px_4px_0px_0px_#000]' : 'bg-white shadow-[3px_3px_0px_0px_#000]'}`}
               >
                 <div className="w-8 text-center font-black font-bangers text-xl text-black shrink-0">
                   #{index + 1}
                 </div>
                 
                 <div className={`w-10 h-10 rounded-xl border-2 border-black flex items-center justify-center shrink-0 ${player.avatar} shadow-[2px_2px_0px_0px_#000]`}>
                   <span className="font-black font-bangers text-lg text-black">{player.name.charAt(0)}</span>
                 </div>
                 
                 <div className="flex-1 min-w-0">
                   <div className="flex items-center gap-2">
                     <span className="font-black font-bangers text-lg text-black truncate uppercase">
                       {player.name}
                     </span>
                     {player.isUser && (
                       <span className="text-[10px] font-black uppercase font-bangers text-black bg-yellow-300 border border-black px-1.5 py-0.5 rounded shadow-[1px_1px_0_0_#000]">HERO</span>
                     )}
                   </div>
                   <div className="text-xs font-bold text-slate-800 truncate">{player.role}</div>
                 </div>

                 <div className="text-right">
                   <div className="font-black font-bangers text-xl text-black">{player.baseXP.toLocaleString()}</div>
                   <div className="text-[10px] font-black uppercase font-bangers text-black">XP</div>
                 </div>
               </div>
             );
          })}
        </div>
     </div>
  );
}
