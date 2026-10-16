import React from 'react';
import { Trophy, ShieldAlert, BadgeDollarSign, ShieldCheck, Award } from 'lucide-react';

export const ACHIEVEMENT_DATA: Record<string, { title: string; description: string; icon: React.ReactNode; color: string }> = {
  zeroTrust: {
    title: 'ZERO TRUST CHAMPION!',
    description: 'Maintained Security Posture > 90% for 10 consecutive turns.',
    icon: <ShieldCheck className="w-6 h-6 text-black" />,
    color: 'bg-emerald-300 text-black border-black'
  },
  shadowIt: {
    title: 'SHADOW IT ENABLER!',
    description: 'Kept Productivity at 100% while Posture dropped below 40%.',
    icon: <ShieldAlert className="w-6 h-6 text-black" />,
    color: 'bg-red-300 text-black border-black'
  },
  budgetOp: {
    title: 'BUDGET OPTIMIZER!',
    description: 'Resolved 15 scenarios without spending any budget.',
    icon: <BadgeDollarSign className="w-6 h-6 text-black" />,
    color: 'bg-amber-300 text-black border-black'
  }
};

interface AchievementsPanelProps {
  unlocked: string[];
}

export default function AchievementsPanel({ unlocked }: AchievementsPanelProps) {
  if (unlocked.length === 0) return null;

  return (
    <div className="bg-[#FFDE59] border-t-4 border-black p-3 flex gap-3 overflow-x-auto items-center shrink-0">
      <div className="flex items-center gap-1.5 font-comic text-sm text-black uppercase tracking-wider shrink-0 mr-2 bg-white px-2.5 py-1 rounded-lg border-2 border-black shadow-comic-sm">
        <Trophy className="w-4 h-4 text-amber-500" />
        MEDALS:
      </div>
      {unlocked.map(id => {
        const data = ACHIEVEMENT_DATA[id];
        if (!data) return null;
        return (
          <div 
            key={id} 
            className={`flex items-center gap-2.5 px-3 py-1.5 rounded-xl border-2 shrink-0 shadow-comic-sm ${data.color}`}
            title={data.description}
          >
            {data.icon}
            <div className="flex flex-col">
              <span className="font-comic text-sm text-black leading-none">{data.title}</span>
              <span className="font-comic-body font-bold text-[10px] text-slate-800 opacity-90 mt-0.5">{data.description}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
