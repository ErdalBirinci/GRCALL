/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Coins, LayoutTemplate, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Phase5Audit } from './components/Phase5Audit';
import { Phase1Scoping } from './components/Phase1Scoping';
import { Phase2Protecting } from './components/Phase2Protecting';
import { Phase3Patching } from './components/Phase3Patching';
import { Phase4AccessControl } from './components/Phase4AccessControl';
import { Phase4bAuditTrail } from './components/Phase4bAuditTrail';
import { Phase4cPenTest } from './components/Phase4cPenTest';
import { FinalReport } from './components/FinalReport';
import { CompanyProfileSelector } from './components/CompanyProfileSelector';
import { triggerSecureDataExplosion } from './lib/particles';
import { SAQType } from './lib/pciDb';

export interface GameState {
  currentPhase: number;
  complianceScore: number;
  budget: number;
  saqType: SAQType | null;
}

const DEFAULT_STATE: GameState = {
  currentPhase: 0,
  complianceScore: 0,
  budget: 250000,
  saqType: null
};

const SAVE_KEY = 'cardguard_save_state';

const GAME_PHASES = [
  { id: 1, name: 'Design', objective: 'Isolate the Cardholder Data Environment (CDE)' },
  { id: 2, name: 'Protect', objective: 'Secure stored and transmitted account data' },
  { id: 3, name: 'Maintain', objective: 'Implement vulnerability management' },
  { id: 4, name: 'Access', objective: 'Implement strong access control' },
  { id: 5, name: 'Monitor', objective: 'Logging and Monitoring events' },
  { id: 6, name: 'Pen-Test', objective: 'Incident Response & Pen-Testing' },
  { id: 7, name: 'Audit', objective: 'Test networks and maintain policy' }
];

function WelcomeModal({ onContinue, onNewGame }: { onContinue: () => void, onNewGame: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl p-8 max-w-md w-full border-4 border-black shadow-[8px_8px_0px_0px_#000] flex flex-col items-center text-center"
      >
        <div className="w-16 h-16 bg-yellow-400 border-4 border-black text-black rounded-xl flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#000]">
          <ShieldCheck size={32} />
        </div>
        <h2 className="text-3xl font-black text-black mb-2 uppercase">Welcome back, Agent!</h2>
        <p className="text-lg font-bold text-slate-600 mb-8">Ready to accept your next Mission: In-POS-sible?</p>
        
        <div className="flex flex-col gap-4 w-full">
          <button 
            onClick={onContinue}
            className="w-full py-3 bg-cyan-400 text-black border-4 border-black shadow-[4px_4px_0px_0px_#000] rounded-xl font-bold transition-all active:shadow-none active:translate-y-1 active:translate-x-1"
          >
            Continue Game
          </button>
          <button 
            onClick={onNewGame}
            className="w-full py-3 bg-rose-400 text-black border-4 border-black shadow-[4px_4px_0px_0px_#000] rounded-xl font-bold transition-all active:shadow-none active:translate-y-1 active:translate-x-1"
          >
            Start Fresh
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>(DEFAULT_STATE);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [savedStateData, setSavedStateData] = useState<GameState | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSavedStateData(parsed);
        setShowWelcomeModal(true);
      } catch (e) {
        console.error("Failed to parse save", e);
      }
    }
  }, []);

  const saveState = (newState: GameState) => {
    setGameState(newState);
    localStorage.setItem(SAVE_KEY, JSON.stringify(newState));
  };

  const advancePhase = () => {
    if (gameState.currentPhase < 7) {
      saveState({
        ...gameState,
        currentPhase: gameState.currentPhase + 1
      });
    } else {
      alert("Congratulations! You've reached the end of the Audit phase.");
    }
  };

  const handleContinue = () => {
    if (savedStateData) setGameState(savedStateData);
    setShowWelcomeModal(false);
  };

  const handleNewGame = () => {
    localStorage.removeItem(SAVE_KEY);
    setGameState(DEFAULT_STATE);
    setShowWelcomeModal(false);
  };

  const currentPhaseDetails = GAME_PHASES.find(p => p.id === gameState.currentPhase) || GAME_PHASES[0];

  return (
    <div className="h-full flex flex-col antialiased text-black">
      <AnimatePresence>
        {showWelcomeModal && <WelcomeModal onContinue={handleContinue} onNewGame={handleNewGame} />}
      </AnimatePresence>

      {/* Top Navigation Bar */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white border-b-4 border-black flex flex-wrap items-center justify-between px-4 md:px-8 py-3 z-30 no-print gap-y-3 relative shadow-[0px_4px_0px_0px_#000]"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-rose-500 border-4 border-black rounded-xl flex items-center justify-center text-white shadow-[2px_2px_0px_0px_#000]">
            <ShieldCheck size={28} strokeWidth={3} />
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl tracking-widest text-black leading-none uppercase">Mission:</h1>
            <span className="text-sm font-bold text-rose-500 uppercase tracking-widest">In-POS-sible</span>
          </div>
        </div>

        <div className="flex gap-4 md:gap-10 w-full lg:w-auto order-3 lg:order-2 justify-center border-t-4 lg:border-t-0 border-black pt-4 lg:pt-0">
          {/* Phase Indicator */}
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-black uppercase tracking-wider mb-2">Phase</span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((phase) => (
                <div 
                  key={phase}
                  className={`w-8 h-8 border-2 border-black rounded-full flex items-center justify-center text-sm font-black ${
                    gameState.currentPhase === phase 
                      ? 'bg-cyan-400 text-black shadow-[2px_2px_0px_0px_#000] -translate-y-1'
                      : gameState.currentPhase > phase 
                        ? 'bg-rose-400 text-black shadow-[2px_2px_0px_0px_#000]' 
                        : 'bg-white text-slate-400'
                  } transition-transform`}
                >
                  {phase}
                </div>
              ))}
            </div>
          </div>

          {/* Compliance Score */}
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-black uppercase tracking-wider mb-1 flex items-center gap-1">
              <Activity size={16} /> Score
            </span>
            <span className="text-2xl font-bold text-rose-500">
              {gameState.complianceScore.toString().padStart(3, '0')}%
            </span>
          </div>

          {/* Budget */}
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-black uppercase tracking-wider mb-1 flex items-center gap-1">
              <Coins size={16} /> Budget
            </span>
            <span className="text-2xl font-bold text-green-500">
              ${gameState.budget.toLocaleString()}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 hidden lg:flex order-2 lg:order-3">
          <button className="px-4 py-2 bg-white border-4 border-black shadow-[4px_4px_0px_0px_#000] text-black font-bold rounded-xl transition-all active:shadow-none active:translate-y-1 active:translate-x-1">AUDIT REPORT</button>
          <button onClick={advancePhase} className="px-4 py-2 bg-yellow-400 border-4 border-black shadow-[4px_4px_0px_0px_#000] text-black font-bold rounded-xl transition-all active:shadow-none active:translate-y-1 active:translate-x-1">NEXT TURN</button>
        </div>
      </motion.nav>

      <main className="flex-1 flex p-2 md:p-6 gap-6 overflow-hidden">
        <motion.section 
          initial={{ scale: 0.98, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex-1 flex flex-col bg-white border-4 border-black rounded-2xl md:rounded-[32px] shadow-[8px_8px_0px_0px_#000] relative overflow-hidden halftone-bg"
        >
          <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-10 bg-white border-b-4 border-black">
            <h2 className="text-3xl text-black tracking-widest flex items-center gap-3">
              <LayoutTemplate className="text-rose-500" size={32} /> ARCHITECTURE CANVAS
            </h2>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-cyan-400 border-2 border-black rounded-xl text-sm font-bold text-black shadow-[2px_2px_0px_0px_#000]">DEPLOYMENT MODE</span>
            </div>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center pt-16 pb-4 px-4 w-full h-full">
            {gameState.currentPhase === 0 ? (
              <CompanyProfileSelector onSelect={(saqType) => {
                saveState({ ...gameState, saqType, currentPhase: 1 });
              }} />
            ) : gameState.currentPhase === 1 ? (
              <Phase1Scoping saqType={gameState.saqType!} onComplete={(score) => {
                triggerSecureDataExplosion();
                saveState({ ...gameState, complianceScore: gameState.complianceScore + score, currentPhase: 2 });
              }} />
            ) : gameState.currentPhase === 2 ? (
              <Phase2Protecting saqType={gameState.saqType!} onComplete={(score) => {
                triggerSecureDataExplosion();
                saveState({ ...gameState, complianceScore: gameState.complianceScore + score, currentPhase: 3 });
              }} />
            ) : gameState.currentPhase === 3 ? (
              <Phase3Patching 
                saqType={gameState.saqType!}
                budget={gameState.budget}
                onSpend={(amount) => saveState({ ...gameState, budget: gameState.budget - amount })}
                onComplete={(score) => {
                  triggerSecureDataExplosion();
                  saveState({ ...gameState, complianceScore: gameState.complianceScore + score, currentPhase: 4 });
                }} 
              />
            ) : gameState.currentPhase === 4 ? (
              <Phase4AccessControl saqType={gameState.saqType!} onComplete={(score) => {
                triggerSecureDataExplosion();
                saveState({ ...gameState, complianceScore: gameState.complianceScore + score, currentPhase: 5 });
              }} />
            ) : gameState.currentPhase === 5 ? (
              <Phase4bAuditTrail onComplete={(score) => {
                triggerSecureDataExplosion();
                saveState({ ...gameState, complianceScore: gameState.complianceScore + score, currentPhase: 6 });
              }} />
            ) : gameState.currentPhase === 6 ? (
              <Phase4cPenTest onComplete={(score) => {
                triggerSecureDataExplosion();
                saveState({ ...gameState, complianceScore: gameState.complianceScore + score, currentPhase: 7 });
              }} />
            ) : gameState.currentPhase === 7 ? (
              <Phase5Audit gameState={gameState} onComplete={(score) => {
                triggerSecureDataExplosion();
                saveState({ ...gameState, complianceScore: gameState.complianceScore + score, currentPhase: 8 });
              }} />
            ) : gameState.currentPhase === 8 ? (
              <FinalReport score={gameState.complianceScore} onRestart={handleNewGame} />
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-12 gap-12 text-center">
                <div className="w-32 h-32 bg-white rounded-2xl shadow-[8px_8px_0px_0px_#000] border-4 border-black flex flex-col items-center justify-center gap-3 p-4 group cursor-pointer hover:translate-y-[-4px] transition-transform">
                  <div className="w-16 h-16 bg-yellow-400 border-4 border-black text-black rounded-xl flex items-center justify-center shadow-[4px_4px_0px_0px_#000]">
                    <ShieldCheck size={32} />
                  </div>
                </div>
                
                <div className="flex flex-col items-center">
                  <h3 className="text-3xl font-bold text-black mb-2 tracking-wide uppercase">Phase {gameState.currentPhase}: {currentPhaseDetails.name}</h3>
                  <p className="text-lg font-bold text-slate-600 max-w-md leading-relaxed">
                    {currentPhaseDetails.objective}
                  </p>
                </div>
                
                <button onClick={advancePhase} className="px-8 py-4 bg-rose-500 border-4 border-black text-white rounded-xl text-lg font-bold shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all uppercase tracking-widest">
                  {gameState.currentPhase < 7 ? "Advance Phase" : "Complete Audit"}
                </button>
              </div>
            )}
          </div>
        </motion.section>
      </main>
    </div>
  );
}
