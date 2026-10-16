import React from 'react';
import { Bell, Menu, Search, Calendar, Star, Coins, Heart, Flame } from 'lucide-react';
import { GameState } from '../../types';

export const Header = ({ gameState }: { gameState?: GameState }) => {
  return (
    <header className="bg-[#fffdf0] border-b-[3px] border-[#0f172a] h-16 flex items-center justify-between px-4 lg:px-8 shadow-[0_4px_0_#0f172a] relative z-10">
      
        {gameState && (
          <div className="hidden md:flex items-center gap-4 bg-white border-[2.5px] border-[#0f172a] shadow-[3px_3px_0px_#0f172a] px-4 py-1.5 rounded-xl">
            {/* Day Badge */}
            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-[#fef08a] border border-[#0f172a] rounded-lg" title="Current Day">
              <Calendar className="w-4 h-4 text-[#0f172a]" />
              <span className="text-xs font-bold font-heading text-[#0f172a] uppercase">DAY {gameState.day}</span>
            </div>

            {/* Level & XP */}
            <div className="flex items-center gap-2" title="Level & XP">
              <div className="w-7 h-7 bg-[#f97316] text-white font-heading font-bold text-sm border border-[#0f172a] rounded-lg flex items-center justify-center shadow-[1px_1px_0px_#0f172a]">
                L{gameState.level}
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold font-heading text-[#0f172a] leading-none uppercase">XP PROGRESS</span>
                <div className="w-20 h-2.5 bg-slate-200 border border-[#0f172a] rounded-full mt-0.5 overflow-hidden p-0.5">
                  <div className="h-full bg-[#f97316] rounded-full transition-all duration-300" style={{ width: `${(gameState.xp / (gameState.level * 100)) * 100}%` }} />
                </div>
              </div>
            </div>

            {/* Budget */}
            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-[#22c55e]/20 border border-[#0f172a] rounded-lg" title="Budget">
              <Coins className="w-4 h-4 text-[#15803d]" />
              <span className="text-xs font-bold font-heading text-[#0f172a]">${gameState.budget.toLocaleString()}</span>
            </div>

            {/* Morale */}
            <div className="flex items-center gap-2" title="Team Morale">
              <Heart className="w-4 h-4 text-[#ef4444] fill-[#ef4444]" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold font-heading text-[#0f172a] leading-none uppercase">MORALE {gameState.morale}%</span>
                <div className="w-16 h-2.5 bg-slate-200 border border-[#0f172a] rounded-full mt-0.5 overflow-hidden p-0.5">
                  <div className="h-full bg-[#ef4444] rounded-full transition-all duration-300" style={{ width: `${gameState.morale}%` }} />
                </div>
              </div>
            </div>
          </div>
        )}

      <div className="flex items-center gap-3">
        {/* Mobile menu button */}
        <button className="lg:hidden p-2 bg-white border-[2px] border-[#0f172a] shadow-[2px_2px_0px_#0f172a] rounded-xl hover:bg-[#facc15] transition-all">
          <Menu className="w-5 h-5 text-[#0f172a]" />
        </button>
        <div className="relative hidden sm:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#0f172a]" />
          <input 
            type="text" 
            placeholder="SEARCH FILES..." 
            className="pl-9 pr-4 py-1.5 bg-white border-[2px] border-[#0f172a] shadow-[2px_2px_0px_#0f172a] rounded-xl text-xs font-bold font-heading focus:outline-none focus:bg-[#fef08a] w-52 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative p-2 bg-[#facc15] hover:bg-[#fde047] rounded-xl border-[2px] border-[#0f172a] shadow-[2px_2px_0px_#0f172a] transition-all">
          <Bell className="w-4 h-4 text-[#0f172a]" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#ef4444] rounded-full border border-[#0f172a]"></span>
        </button>
        <button className="comic-btn-primary text-xs py-1.5 px-3">
          <Flame className="w-4 h-4 fill-[#0f172a]" />
          AUDIT REPORT!
        </button>
      </div>
    </header>
  );
};

