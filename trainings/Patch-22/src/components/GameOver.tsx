import { Metrics, GameStats } from '../types';
import { ShieldAlert, Activity, RefreshCw, CheckCircle, AlertTriangle, DollarSign, Skull, Trophy } from 'lucide-react';

interface GameOverProps {
  reason: 'breach' | 'halted' | 'victory';
  metrics: Metrics;
  stats: GameStats;
  onRestart: () => void;
}

export default function GameOver({ reason, metrics, stats, onRestart }: GameOverProps) {
  const isBreach = reason === 'breach';
  const isVictory = reason === 'victory';
  
  return (
    <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
      <div className={`max-w-2xl w-full p-8 border-4 border-black rounded-3xl shadow-comic-xl relative overflow-hidden bg-white`}>
        
        {/* Comic Panel Header Banner */}
        <div className={`w-full border-3 border-black p-4 rounded-2xl mb-6 text-center shadow-comic-sm ${
          isBreach ? 'bg-red-500 text-white' : isVictory ? 'bg-emerald-400 text-black' : 'bg-sky-400 text-black'
        }`}>
          <div className="flex justify-center mb-2">
            {isBreach ? (
              <Skull className="w-16 h-16 text-yellow-300 animate-bounce" />
            ) : isVictory ? (
              <Trophy className="w-16 h-16 text-black animate-bounce" />
            ) : (
              <AlertTriangle className="w-16 h-16 text-black animate-bounce" />
            )}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-comic tracking-wider uppercase text-black drop-shadow-[2px_2px_0px_#FFF]">
            {isBreach ? 'BOOM! SYSTEM BREACHED!' : isVictory ? 'KAPOW! TENANT SECURED!' : 'HALT! BUSINESS FROZEN!'}
          </h1>
        </div>

        {/* Narrative Box */}
        <div className="bg-yellow-100 border-3 border-black p-4 rounded-2xl mb-6 shadow-comic-sm text-center">
          <p className="font-comic-body text-slate-900 font-bold text-base leading-relaxed">
            {isBreach 
              ? 'Security posture dropped to 0%! Ransomware encrypted corporate assets and exfiltrated sensitive data to the dark web!'
              : isVictory
              ? 'Heroic defense! You contained all zero-day threats while keeping business operations running smoothly!'
              : 'Productivity dropped to 0%! Overly strict security controls blocked everyday work and brought operations to a screeching halt!'}
          </p>
        </div>

        {/* CISO Board Debrief speech bubble */}
        <div className="bg-white border-3 border-black p-4 rounded-xl mb-6 shadow-comic-sm relative">
          <span className="font-comic text-xs uppercase bg-black text-yellow-300 px-2 py-0.5 rounded border border-black shadow-comic-sm inline-block mb-2">
            CISO BOARD DEBRIEF
          </span>
          <p className="font-comic-body font-bold text-sm text-slate-800 italic">
            "{isBreach 
              ? "Failure to address critical zero-days allowed lateral movement. Budget was saved at the cost of the kingdom!" 
              : isVictory 
              ? "Outstanding performance! You contained incidents early while preserving business agility. A textbook SOC operation!" 
              : "Security measures were too draconian. Users could not execute daily work, resulting in catastrophic business standstill."}"
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full mb-6">
          <div className="bg-emerald-100 p-3 border-2 border-black rounded-xl shadow-comic-sm flex flex-col items-center">
            <CheckCircle className="w-6 h-6 text-emerald-700 mb-1" />
            <div className="font-comic text-xs text-black uppercase text-center">RESOLVED</div>
            <div className="font-comic text-2xl text-black">{stats.incidentsResolved}</div>
          </div>
          <div className="bg-sky-100 p-3 border-2 border-black rounded-xl shadow-comic-sm flex flex-col items-center">
            <DollarSign className="w-6 h-6 text-sky-700 mb-1" />
            <div className="font-comic text-xs text-black uppercase text-center">SPENT</div>
            <div className="font-comic text-xl text-black">${stats.budgetSpent.toLocaleString()}</div>
          </div>
          <div className="bg-amber-100 p-3 border-2 border-black rounded-xl shadow-comic-sm flex flex-col items-center">
            <AlertTriangle className="w-6 h-6 text-amber-700 mb-1" />
            <div className="font-comic text-xs text-black uppercase text-center">CRISES</div>
            <div className="font-comic text-2xl text-black">{stats.crisesAverted}</div>
          </div>
          <div className="bg-red-100 p-3 border-2 border-black rounded-xl shadow-comic-sm flex flex-col items-center">
            <ShieldAlert className="w-6 h-6 text-red-700 mb-1" />
            <div className="font-comic text-xs text-black uppercase text-center">0-DAYS</div>
            <div className="font-comic text-2xl text-black">{stats.zeroDaysMitigated || 0}</div>
          </div>
        </div>

        {/* Final Metrics Bar */}
        <div className="grid grid-cols-3 gap-3 w-full mb-8 bg-slate-100 p-3 border-2 border-black rounded-xl text-center font-comic shadow-comic-sm">
          <div>
            <div className="text-xs text-slate-600 uppercase">FINAL POSTURE</div>
            <div className={`text-xl ${metrics.posture <= 0 ? 'text-red-600' : 'text-emerald-600'}`}>{metrics.posture}%</div>
          </div>
          <div>
            <div className="text-xs text-slate-600 uppercase">FINAL PROD</div>
            <div className={`text-xl ${metrics.productivity <= 0 ? 'text-red-600' : 'text-sky-600'}`}>{metrics.productivity}%</div>
          </div>
          <div>
            <div className="text-xs text-slate-600 uppercase">REMAINING CASH</div>
            <div className="text-xl text-black">${metrics.budget.toLocaleString()}</div>
          </div>
        </div>

        {/* Restart Button */}
        <button 
          onClick={onRestart}
          className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 text-white font-comic text-2xl py-4 rounded-2xl border-3 border-black shadow-comic active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer uppercase tracking-wider"
        >
          <RefreshCw className="w-7 h-7" />
          RESTART SIMULATION [PLAY AGAIN]
        </button>
      </div>
    </div>
  );
}
