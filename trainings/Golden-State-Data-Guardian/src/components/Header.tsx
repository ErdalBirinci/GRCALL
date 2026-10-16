import React from 'react';
import { GameState } from '../types';
import { Shield, ShieldAlert, DollarSign, Calendar, HelpCircle } from 'lucide-react';

interface HeaderProps {
  gameState: GameState;
  onOpenHowToPlay?: () => void;
}

export function Header({ gameState, onOpenHowToPlay }: HeaderProps) {
  return (
    <header className="h-20 bg-[#FFDE59] border-b-4 border-black flex items-center justify-between px-6 shrink-0 z-20 shadow-[0_4px_0_0_#000]">
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl md:text-3xl font-comic tracking-wider text-black uppercase drop-shadow-[2px_2px_0_#FFF]">
            Golden State Data Guardian 💥
          </h1>
          {onOpenHowToPlay && (
            <button
              onClick={onOpenHowToPlay}
              className="flex items-center gap-1.5 px-3 py-1 bg-[#FF5757] hover:bg-[#ff4242] text-white border-2 border-black font-comic text-sm tracking-wide shadow-[3px_3px_0_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_0_#000] transition-all cursor-pointer -rotate-1"
            >
              <HelpCircle className="w-4 h-4 stroke-[2.5]" />
              HOW TO PLAY!
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-[11px] uppercase font-comic font-black text-black tracking-widest bg-white px-1.5 border border-black shadow-[1px_1px_0_0_#000]">
            CHAPTER / PHASE
          </span>
          <span className="px-2 py-0.5 bg-[#38BDF8] text-black border-2 border-black font-comic text-sm tracking-wider shadow-[2px_2px_0_0_#000] rotate-1">
            DAY {gameState.day} / 30
          </span>
        </div>
      </div>

      <div id="tour-metrics" className="flex gap-6 items-center">
        <div className="w-36 md:w-44 bg-white border-2 border-black p-1.5 shadow-[3px_3px_0_0_#000]">
          <div className="flex justify-between text-[11px] uppercase font-comic font-bold text-black mb-0.5">
            <span>COMPLIANCE</span>
            <span className="text-black font-black">{gameState.complianceScore}%</span>
          </div>
          <div className="h-3.5 w-full bg-slate-100 border border-black overflow-hidden relative">
            <div 
              className="h-full bg-[#FF9900] border-r-2 border-black transition-all duration-500" 
              style={{ width: `${Math.max(0, Math.min(100, gameState.complianceScore))}%` }}
            ></div>
          </div>
        </div>

        <div className="w-36 md:w-44 bg-white border-2 border-black p-1.5 shadow-[3px_3px_0_0_#000]">
          <div className="flex justify-between text-[11px] uppercase font-comic font-bold text-black mb-0.5">
            <span>TRUST SCORE</span>
            <span className="text-black font-black">{gameState.consumerTrust}%</span>
          </div>
          <div className="h-3.5 w-full bg-slate-100 border border-black overflow-hidden relative">
            <div 
              className="h-full bg-[#38BDF8] border-r-2 border-black transition-all duration-500" 
              style={{ width: `${Math.max(0, Math.min(100, gameState.consumerTrust))}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-[#00E676] border-2 border-black px-4 py-1.5 text-right shadow-[3px_3px_0_0_#000] -rotate-1">
          <div className="text-[10px] uppercase text-black font-comic font-black tracking-wider">BUDGET</div>
          <div className="text-black font-mono font-black text-base leading-none">${gameState.budget.toLocaleString()}</div>
        </div>
      </div>
    </header>
  );
}
