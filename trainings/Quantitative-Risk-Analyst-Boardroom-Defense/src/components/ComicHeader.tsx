import React from 'react';
import { ShieldAlert, Award, Euro, BookOpen, RotateCcw, Volume2, VolumeX, FileText, Moon, Sun } from 'lucide-react';
import { GameState } from '../types';
import { MODULE_TITLES } from '../data/gameData';
import { soundManager } from '../utils/sound';

interface ComicHeaderProps {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
  onOpenGlossary: () => void;
  onOpenAuditLog: () => void;
  onReset: () => void;
}

export const ComicHeader: React.FC<ComicHeaderProps> = ({
  gameState,
  setGameState,
  onOpenGlossary,
  onOpenAuditLog,
  onReset,
}) => {
  const isDark = gameState.theme === 'dark';

  return (
    <header className={`${isDark ? 'bg-gray-900 text-white border-yellow-400' : 'bg-yellow-300 text-black border-black'} border-b-4 p-4 shadow-[0_4px_0_0_rgba(0,0,0,1)] sticky top-0 z-50 transition-colors`}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Title & Badge */}
        <div className="flex items-center gap-3">
          <div className="bg-red-600 text-white font-black px-3 py-1.5 border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] -rotate-2 text-lg">
            GRC COMICS #1
          </div>
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tight drop-shadow-[1px_1px_0_rgba(0,0,0,0.5)]">
              Quantitative Risk Analyst: Boardroom Defense
            </h1>
            <p className="text-xs font-bold opacity-90 uppercase tracking-widest">
              FAIR Framework • NIST SP 800-30 • ISACA Risk IT
            </p>
          </div>
        </div>

        {/* Meters */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Credibility Meter */}
          <div className={`${isDark ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-2 px-3 py-1.5 shadow-[2px_2px_0_0_rgba(0,0,0,1)] flex items-center gap-2`}>
            <Award className="w-5 h-5 text-amber-500" />
            <div>
              <div className="text-[10px] font-black uppercase opacity-75">Credibility</div>
              <div className="text-sm font-black">{gameState.credibility}%</div>
            </div>
            <div className="w-16 bg-gray-600 h-3 border border-black overflow-hidden ml-1">
              <div 
                className={`h-full ${gameState.credibility > 70 ? 'bg-green-500' : gameState.credibility > 40 ? 'bg-amber-400' : 'bg-red-500'}`}
                style={{ width: `${Math.max(0, Math.min(100, gameState.credibility))}%` }}
              />
            </div>
          </div>

          {/* Accuracy Meter */}
          <div className={`${isDark ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-2 px-3 py-1.5 shadow-[2px_2px_0_0_rgba(0,0,0,1)] flex items-center gap-2`}>
            <ShieldAlert className="w-5 h-5 text-blue-400" />
            <div>
              <div className="text-[10px] font-black uppercase opacity-75">Accuracy</div>
              <div className="text-sm font-black">{gameState.riskAccuracy}%</div>
            </div>
            <div className="w-16 bg-gray-600 h-3 border border-black overflow-hidden ml-1">
              <div 
                className={`h-full ${gameState.riskAccuracy > 70 ? 'bg-green-500' : gameState.riskAccuracy > 40 ? 'bg-amber-400' : 'bg-red-500'}`}
                style={{ width: `${Math.max(0, Math.min(100, gameState.riskAccuracy))}%` }}
              />
            </div>
          </div>

          {/* Budget Meter */}
          <div className="bg-emerald-400 text-black border-2 border-black px-3 py-1.5 shadow-[2px_2px_0_0_rgba(0,0,0,1)] flex items-center gap-2">
            <Euro className="w-5 h-5 text-black" />
            <div>
              <div className="text-[10px] font-black uppercase text-gray-900">Budget</div>
              <div className="text-sm font-black text-black">€{gameState.budgetRemaining.toLocaleString()}</div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                soundManager.playClick(gameState.soundEnabled);
                onOpenGlossary();
              }}
              className={`${isDark ? 'bg-gray-800 text-white border-yellow-400 hover:bg-gray-700' : 'bg-white text-black border-black hover:bg-gray-100'} border-2 p-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)] font-bold text-xs flex items-center gap-1 cursor-pointer`}
              title="Risk Glossary & Frameworks"
            >
              <BookOpen className="w-4 h-4" /> Glossary
            </button>
            <button
              onClick={() => {
                soundManager.playClick(gameState.soundEnabled);
                onOpenAuditLog();
              }}
              className={`${isDark ? 'bg-gray-800 text-white border-yellow-400 hover:bg-gray-700' : 'bg-white text-black border-black hover:bg-gray-100'} border-2 p-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)] font-bold text-xs flex items-center gap-1 cursor-pointer`}
              title="Decision Audit Trail"
            >
              <FileText className="w-4 h-4" /> Audit Log ({gameState.auditLog.length})
            </button>
            <button
              onClick={() => {
                soundManager.playClick(gameState.soundEnabled);
                setGameState(s => ({ ...s, soundEnabled: !s.soundEnabled }));
              }}
              className={`${isDark ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-2 p-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer`}
              title="Toggle Sound Effects"
            >
              {gameState.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              onClick={() => {
                soundManager.playClick(gameState.soundEnabled);
                setGameState(s => ({ ...s, theme: s.theme === 'comic' ? 'dark' : 'comic' }));
              }}
              className={`${isDark ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-2 p-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer`}
              title="Toggle Theme"
            >
              {isDark ? <Sun className="w-4 h-4 text-yellow-300" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => {
                soundManager.playClick(gameState.soundEnabled);
                onReset();
              }}
              className="bg-red-300 text-black border-2 border-black p-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-red-400 cursor-pointer"
              title="Reset Simulation"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Module Navigation Progress Bar */}
      <div className="max-w-7xl mx-auto mt-4 pt-2 border-t-2 border-black/20 flex items-center justify-between overflow-x-auto pb-1">
        {MODULE_TITLES.map((mod) => {
          const isCurrent = gameState.currentModule === mod.id;
          const isCompleted = gameState.completedModules.includes(mod.id);
          return (
            <button
              key={mod.id}
              onClick={() => {
                soundManager.playClick(gameState.soundEnabled);
                if (isCompleted || mod.id <= Math.max(...gameState.completedModules, gameState.currentModule)) {
                  setGameState(s => ({ ...s, currentModule: mod.id }));
                }
              }}
              className={`flex items-center gap-2 px-3 py-1 border-2 border-black text-xs font-black uppercase transition-all ${
                isCurrent 
                  ? 'bg-black text-yellow-300 shadow-[2px_2px_0_0_rgba(255,255,0,1)] scale-105' 
                  : isCompleted 
                    ? 'bg-emerald-400 text-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]' 
                    : isDark ? 'bg-gray-800 text-gray-400' : 'bg-white text-gray-500 opacity-70'
              }`}
            >
              <span className="w-5 h-5 rounded-full border border-black flex items-center justify-center bg-yellow-200 text-black text-[10px]">
                {mod.id}
              </span>
              <span className="whitespace-nowrap">Mod {mod.id}: {mod.title.split(' ')[0]}...</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
