import { Settings, Trophy, HelpCircle, Star, BookOpen, Info, Zap } from 'lucide-react';
import { getRankForXP, getNextRank } from '../data/achievements';

interface Props {
  riskScore: number;
  isScenarioActive: boolean;
  totalXP: number;
  onOpenSettings: () => void;
  onOpenLeaderboard: () => void;
  onStartTour: () => void;
  onOpenKnowledgeCenter: () => void;
  onOpenHowToPlay: () => void;
}

export default function Header({ riskScore, isScenarioActive, totalXP, onOpenSettings, onOpenLeaderboard, onStartTour, onOpenKnowledgeCenter, onOpenHowToPlay }: Props) {
  const level = Math.floor(totalXP / 100);
  const currentRank = getRankForXP(totalXP);
  const nextRank = getNextRank(totalXP);
  
  const progressPercent = nextRank 
    ? ((totalXP - currentRank.minXP) / (nextRank.minXP - currentRank.minXP)) * 100 
    : 100;

  return (
    <header className="h-[92px] border-b-4 border-black flex items-center justify-between px-6 bg-amber-300 shrink-0 z-20 font-comic shadow-[0_4px_0_0_#000]">
      
      {/* Simulation Stats Pill in Comic Style */}
      <div className="flex items-center gap-4 bg-white border-3 border-black rounded-2xl px-4 py-2 shadow-[4px_4px_0px_0px_#000]">
        <div className="w-10 h-10 rounded-xl bg-cyan-400 flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_#000]">
           <Zap className="w-6 h-6 text-black fill-yellow-300" />
        </div>
        <div className="flex items-center gap-5">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-black text-black tracking-widest font-bangers">LVL</span>
            <span className="text-xl font-black text-black font-bangers leading-none">{level}</span>
          </div>
          <div className="w-1 h-8 bg-black rounded-full"></div>
          
          {/* XP Progress Bar */}
          <div className="flex items-center gap-3 w-40">
             <div className="flex flex-col w-full">
               <div className="flex justify-between items-end mb-1">
                 <span className="text-[11px] font-black text-black uppercase font-bangers">{currentRank.title}</span>
                 {nextRank && <span className="text-[10px] font-bold text-black">{totalXP}/{nextRank.minXP} XP</span>}
               </div>
               <div className="w-full h-3 bg-slate-100 rounded-lg border-2 border-black overflow-hidden p-0.5">
                 <div 
                   className="h-full bg-yellow-400 border-r-2 border-black transition-all duration-700 ease-out"
                   style={{ width: `${progressPercent}%` }}
                 />
               </div>
             </div>
          </div>
          
          <div className="w-1 h-8 bg-black rounded-full"></div>
          <div className="flex items-center gap-3">
             <span className="text-[11px] font-black text-black uppercase font-bangers">RISK SCORE</span>
             <div className="flex items-center gap-2">
               <div className="w-16 h-3 bg-slate-100 rounded-lg border-2 border-black overflow-hidden p-0.5">
                 <div 
                   className={`h-full border-r-2 border-black transition-all duration-500 ${riskScore > 70 ? 'bg-red-500' : riskScore > 40 ? 'bg-orange-400' : 'bg-emerald-400'}`}
                   style={{ width: `${Math.min(100, Math.max(0, riskScore))}%` }}
                 />
               </div>
               <span className={`text-[12px] font-black px-2 py-0.5 rounded-lg border-2 border-black font-bangers ${riskScore > 70 ? 'bg-red-400 text-black' : riskScore > 40 ? 'bg-orange-300 text-black' : 'bg-emerald-300 text-black'}`}>
                  {riskScore}%
               </span>
             </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3 items-center">
        {isScenarioActive && (
           <div className="px-3 py-1.5 bg-red-500 text-white border-2 border-black rounded-xl text-xs font-black animate-bounce uppercase tracking-widest flex items-center gap-2 font-bangers shadow-[3px_3px_0px_0px_#000]">
             <span className="w-3 h-3 rounded-full bg-yellow-300 border border-black animate-ping"></span> 💥 INCIDENT ACTIVE!
           </div>
        )}
        
        <button 
          onClick={onOpenHowToPlay}
          className="px-3 py-2 flex items-center gap-1.5 rounded-xl bg-emerald-400 border-2 border-black hover:bg-emerald-300 text-black font-black text-xs uppercase tracking-wider transition-all comic-button"
        >
          <Info className="w-4 h-4" />
          <span className="font-bangers text-sm">How to Play</span>
        </button>

        <button 
          onClick={onOpenKnowledgeCenter}
          className="px-3 py-2 flex items-center gap-1.5 rounded-xl bg-cyan-300 border-2 border-black hover:bg-cyan-200 text-black font-black text-xs uppercase tracking-wider transition-all comic-button"
        >
          <BookOpen className="w-4 h-4" />
          <span className="font-bangers text-sm">Knowledge</span>
        </button>

        <button 
          onClick={onStartTour}
          className="px-3 py-2 flex items-center gap-1.5 rounded-xl bg-purple-300 border-2 border-black hover:bg-purple-200 text-black font-black text-xs uppercase tracking-wider transition-all comic-button"
        >
          <HelpCircle className="w-4 h-4" />
          <span className="font-bangers text-sm">Tour</span>
        </button>

        <button 
          onClick={onOpenLeaderboard}
          className="px-3 py-2 flex items-center gap-1.5 rounded-xl bg-orange-400 border-2 border-black hover:bg-orange-300 text-black font-black text-xs uppercase tracking-wider transition-all comic-button"
        >
          <Trophy className="w-4 h-4 text-black fill-yellow-300" />
          <span className="font-bangers text-sm">Ranks</span>
        </button>

        <button 
          onClick={onOpenSettings}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border-2 border-black text-black hover:bg-yellow-300 transition-all comic-button"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
