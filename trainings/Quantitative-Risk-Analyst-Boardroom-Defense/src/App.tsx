import React, { useState, useEffect } from 'react';
import { GameState } from './types';
import { ComicHeader } from './components/ComicHeader';
import { GlossaryModal } from './components/GlossaryModal';
import { AuditLogModal } from './components/AuditLogModal';
import { CyberAdvisorChat } from './components/CyberAdvisorChat';
import { KnowledgeQuizModal } from './components/KnowledgeQuizModal';
import { Module1Heatmaps } from './components/Module1Heatmaps';
import { Module2FairEngine } from './components/Module2FairEngine';
import { Module3Translation } from './components/Module3Translation';
import { Module4BoardroomPitch } from './components/Module4BoardroomPitch';
import { Module5Verification } from './components/Module5Verification';
import { Play, BookOpen, HelpCircle } from 'lucide-react';
import { soundManager } from './utils/sound';

export default function App() {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem('quant_risk_game_state_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return {
      currentModule: 1,
      credibility: 50,
      riskAccuracy: 50,
      budgetRemaining: 100000,
      spentBudget: 0,
      completedModules: [],
      inventory: {
        mitigationsPurchased: [],
        insuranceSelected: false
      },
      moduleScores: {},
      soundEnabled: true,
      theme: 'comic',
      auditLog: [],
      hintsRemaining: 3,
      gameStarted: false,
      gameCompleted: false,
      industry: 'fintech',
      boardTrust: { ceo: 50, cfo: 50, ciso: 60, legal: 50 },
      badges: [],
      activeCrisis: null,
      aiChat: [],
    };
  });

  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [isAuditLogOpen, setIsAuditLogOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('quant_risk_game_state_v2', JSON.stringify(gameState));
  }, [gameState]);

  const handleReset = () => {
    soundManager.playClick(gameState.soundEnabled);
    const fresh: GameState = {
      currentModule: 1,
      credibility: 50,
      riskAccuracy: 50,
      budgetRemaining: 100000,
      spentBudget: 0,
      completedModules: [],
      inventory: {
        mitigationsPurchased: [],
        insuranceSelected: false
      },
      moduleScores: {},
      soundEnabled: true,
      theme: 'comic',
      auditLog: [],
      hintsRemaining: 3,
      gameStarted: false,
      gameCompleted: false,
      industry: 'fintech',
      boardTrust: { ceo: 50, cfo: 50, ciso: 60, legal: 50 },
      badges: [],
      activeCrisis: null,
      aiChat: [],
    };
    setGameState(fresh);
    localStorage.removeItem('quant_risk_game_state_v2');
  };

  const isDark = gameState.theme === 'dark';

  if (!gameState.gameStarted) {
    return (
      <div className={`min-h-screen ${isDark ? 'bg-gray-950 text-white' : 'bg-yellow-300 text-black'} font-sans flex flex-col items-center justify-center p-4 selection:bg-black selection:text-yellow-300 transition-colors`}>
        <div className={`max-w-3xl w-full ${isDark ? 'bg-gray-900 border-yellow-400' : 'bg-white border-black'} border-6 p-8 shadow-[12px_12px_0_0_rgba(0,0,0,1)] relative overflow-hidden`}>
          <div className="absolute top-0 right-0 bg-red-600 text-white font-black px-6 py-2 border-l-4 border-b-4 border-black text-sm rotate-3">
            EDUTAINMENT SIMULATION
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-black text-yellow-300 p-3 border-3 border-black text-3xl shadow-[3px_3px_0_0_rgba(255,255,0,1)]">
                🎯
              </div>
              <div>
                <span className="bg-yellow-200 text-black px-2 py-0.5 text-xs font-black border border-black uppercase">
                  FAIR • NIST SP 800-30 • ISACA Risk IT
                </span>
                <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight mt-1">
                  Quantitative Risk Analysis & Boardroom Defense
                </h1>
              </div>
            </div>

            <p className={`text-base font-bold leading-relaxed ${isDark ? 'bg-gray-800 border-yellow-400 text-gray-200' : 'bg-yellow-50 border-black text-gray-800'} border-3 p-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)]`}>
              You are the Senior GRC Risk Strategist. Your mission: secure a <span className="bg-yellow-300 text-black px-1 border border-black">€100,000 budget</span> from the Board of Directors to overhaul aging legacy infrastructure by replacing subjective heatmaps with empirical FAIR probabilistic models.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className={`${isDark ? 'bg-gray-800 border-yellow-400 text-gray-200' : 'bg-blue-100 border-black text-black'} border-2 p-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)]`}>
                <div className="font-black text-sm">Module 1-3</div>
                <div className="text-xs font-semibold opacity-80 mt-1">Heatmaps to FAIR Monte Carlo & Financial Translation</div>
              </div>
              <div className={`${isDark ? 'bg-gray-800 border-yellow-400 text-gray-200' : 'bg-emerald-100 border-black text-black'} border-2 p-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)]`}>
                <div className="font-black text-sm">Module 4</div>
                <div className="text-xs font-semibold opacity-80 mt-1">Boardroom Pitch & CFO Grilling Dialogue Tree</div>
              </div>
              <div className={`${isDark ? 'bg-gray-800 border-yellow-400 text-gray-200' : 'bg-purple-100 border-black text-black'} border-2 p-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)]`}>
                <div className="font-black text-sm">Module 5</div>
                <div className="text-xs font-semibold opacity-80 mt-1">Risk Reduction Verification & Performance Report Card</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t-3 border-black">
              <button
                onClick={() => {
                  soundManager.playClick(gameState.soundEnabled);
                  setIsGlossaryOpen(true);
                }}
                className={`w-full sm:w-auto ${isDark ? 'bg-gray-800 text-white border-yellow-400 hover:bg-gray-700' : 'bg-white text-black border-black hover:bg-gray-100'} border-3 px-5 py-3 font-black text-xs uppercase shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-center justify-center gap-2 cursor-pointer`}
              >
                <BookOpen className="w-4 h-4" /> View Risk Glossary
              </button>
              <button
                onClick={() => {
                  soundManager.playClick(gameState.soundEnabled);
                  setGameState(s => ({ ...s, gameStarted: true }));
                }}
                className="w-full sm:w-auto bg-black text-yellow-300 hover:bg-gray-800 border-3 border-black px-8 py-3 font-black text-base uppercase shadow-[4px_4px_0_0_rgba(255,255,0,1)] flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-105"
              >
                <Play className="w-5 h-5 fill-current" /> Start Simulation
              </button>
            </div>
          </div>
        </div>
        <GlossaryModal isOpen={isGlossaryOpen} onClose={() => setIsGlossaryOpen(false)} />
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-950 text-white' : 'bg-yellow-50 text-black'} font-sans pb-12 selection:bg-black selection:text-yellow-300 transition-colors`}>
      <ComicHeader
        gameState={gameState}
        setGameState={setGameState}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
        onOpenAuditLog={() => setIsAuditLogOpen(true)}
        onReset={handleReset}
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {gameState.currentModule === 1 && <Module1Heatmaps gameState={gameState} setGameState={setGameState} />}
        {gameState.currentModule === 2 && <Module2FairEngine gameState={gameState} setGameState={setGameState} />}
        {gameState.currentModule === 3 && <Module3Translation gameState={gameState} setGameState={setGameState} />}
        {gameState.currentModule === 4 && <Module4BoardroomPitch gameState={gameState} setGameState={setGameState} />}
        {gameState.currentModule === 5 && <Module5Verification gameState={gameState} setGameState={setGameState} onReset={handleReset} />}
      </main>

      <GlossaryModal isOpen={isGlossaryOpen} onClose={() => setIsGlossaryOpen(false)} />
      <AuditLogModal isOpen={isAuditLogOpen} onClose={() => setIsAuditLogOpen(false)} auditLog={gameState.auditLog} />
      <KnowledgeQuizModal isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} gameState={gameState} setGameState={setGameState} />
      <CyberAdvisorChat gameState={gameState} setGameState={setGameState} />

      {/* Floating Quiz Button */}
      <button
        onClick={() => {
          soundManager.playClick(gameState.soundEnabled);
          setIsQuizOpen(true);
        }}
        className="fixed bottom-6 left-6 bg-yellow-300 text-black border-3 border-black p-3 font-black text-xs uppercase shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-yellow-400 cursor-pointer flex items-center gap-2 z-40 transition-transform hover:scale-105"
      >
        <HelpCircle className="w-5 h-5" /> GRC Knowledge Check
      </button>
    </div>
  );
}
