import { Activity, ShieldCheck, DollarSign, ShoppingCart, Trophy, Zap } from 'lucide-react';
import { Metrics } from '../types';

interface NavbarProps {
  metrics: Metrics;
  streak: number;
  onOpenStore: () => void;
  onOpenLeaderboard: () => void;
}

export default function Navbar({ metrics, streak, onOpenStore, onOpenLeaderboard }: NavbarProps) {
  return (
    <nav className="h-18 flex items-center justify-between px-6 bg-[#FFDE59] border-b-4 border-black shrink-0 relative z-20 shadow-comic-sm">
      {/* Brand logo & Issue Number */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-black text-yellow-300 flex flex-col items-center justify-center border-2 border-black rounded-lg shadow-comic-sm transform -rotate-3 font-comic font-bold text-sm tracking-wider">
          <span>P-22</span>
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-comic tracking-wider text-black uppercase drop-shadow-[1px_1px_0px_#FFF]">
              PATCH-22
            </h1>
            <span className="bg-black text-yellow-300 font-comic text-xs px-2 py-0.5 rounded border border-black shadow-comic-sm uppercase">
              ISSUE #1
            </span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-800 -mt-1 font-comic-body">
            SECOPS DEFENSE COMIC
          </span>
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="flex items-center space-x-6">
        <ComicMetricBadge 
          label="POSTURE" 
          value={`${metrics.posture}%`} 
          barColorClass="bg-emerald-400"
          percentage={metrics.posture}
          badgeBg="bg-emerald-100"
        />
        <ComicMetricBadge 
          label="PRODUCTIVITY" 
          value={`${metrics.productivity}%`} 
          barColorClass="bg-sky-400"
          percentage={metrics.productivity}
          badgeBg="bg-sky-100"
        />

        {/* Budget */}
        <div className="flex flex-col items-end bg-white border-2 border-black px-3 py-1 rounded-md shadow-comic-sm">
          <span className="text-[10px] font-comic uppercase text-slate-700 tracking-wider">BUDGET</span>
          <div className="flex items-center gap-1.5">
            {streak >= 3 && <span className="text-amber-600 text-xs font-comic animate-bounce">🔥 COMBO x{streak}!</span>}
            <span className="text-lg font-comic text-black">${metrics.budget.toLocaleString()}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <button 
          onClick={onOpenStore}
          className="flex items-center gap-1.5 bg-indigo-500 text-white border-2 border-black px-3.5 py-1.5 rounded-md font-comic text-sm shadow-comic-sm hover:bg-indigo-600 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all uppercase tracking-wider"
        >
          <ShoppingCart className="w-4 h-4" />
          SEC-STORE!
        </button>
        <button 
          onClick={onOpenLeaderboard}
          className="flex items-center gap-1.5 bg-white text-black border-2 border-black px-3.5 py-1.5 rounded-md font-comic text-sm shadow-comic-sm hover:bg-yellow-100 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all uppercase tracking-wider"
        >
          <Trophy className="w-4 h-4 text-amber-500" />
          HALL OF FAME
        </button>
      </div>
    </nav>
  );
}

function ComicMetricBadge({ label, value, barColorClass, percentage, badgeBg }: { label: string, value: string, barColorClass: string, percentage: number, badgeBg: string }) {
  const isWarning = percentage <= 25;
  const finalBarColor = isWarning ? 'bg-red-500' : barColorClass;

  return (
    <div className={`flex flex-col items-end ${badgeBg} border-2 border-black px-3 py-1 rounded-md shadow-comic-sm`}>
      <span className={`text-[10px] font-comic uppercase ${isWarning ? 'text-red-700 font-bold animate-pulse' : 'text-slate-800'}`}>
        {isWarning ? `⚠️ CRITICAL ${label}` : label}
      </span>
      <div className="flex items-center space-x-2">
        <span className={`text-base font-comic ${isWarning ? 'text-red-600 animate-bounce' : 'text-black'}`}>{value}</span>
        <div className="w-20 h-3 bg-white border border-black rounded-full overflow-hidden">
          <div className={`h-full transition-all duration-500 ${finalBarColor}`} style={{ width: `${percentage}%` }}></div>
        </div>
      </div>
    </div>
  );
}
