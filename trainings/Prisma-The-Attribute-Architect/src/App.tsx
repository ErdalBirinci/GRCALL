/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Target, Zap, Activity, Award } from 'lucide-react';
import Phase1 from './components/Phase1';
import Phase2 from './components/Phase2';
import Phase3 from './components/Phase3';
import Phase4 from './components/Phase4';
import Phase5 from './components/Phase5';
import Certificate from './components/Certificate';
import ProfileModal from './components/ProfileModal';
import { triggerPrismExplosion, subscribeToasts, ToastMessage } from './lib/delight';

// Game state architecture based on ISO/IEC 27028 concepts
interface GameState {
  currentPhase: number;
  score: number;
  focus: number;
}

const INITIAL_STATE: GameState = {
  currentPhase: 1,
  score: 0,
  focus: 100,
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [loadedState, setLoadedState] = useState<GameState | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Load System
  useEffect(() => {
    const saved = localStorage.getItem('prismaGameState');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setLoadedState(parsed);
        setShowWelcomeModal(true);
      } catch (e) {
        console.error("Failed to parse save game", e);
      }
    }
  }, []);

  // Toast System
  useEffect(() => {
    return subscribeToasts((t) => {
      setToasts(prev => [...prev, t]);
      setTimeout(() => {
        setToasts(prev => prev.filter(toast => toast.id !== t.id));
      }, 4000);
    });
  }, []);

  // Auto-Save
  useEffect(() => {
    if (!showWelcomeModal && !showIntro) {
      localStorage.setItem('prismaGameState', JSON.stringify(gameState));
    }
  }, [gameState, showWelcomeModal, showIntro]);

  const handleLoadSave = (load: boolean) => {
    if (load && loadedState) {
      setGameState(loadedState);
      setShowIntro(false);
    } else {
      setGameState(INITIAL_STATE);
      setShowIntro(true);
      localStorage.removeItem('prismaGameState');
    }
    setShowWelcomeModal(false);
  };

  const advanceWorkshop = () => {
    triggerPrismExplosion();
    setGameState(prev => ({ 
      ...prev, 
      currentPhase: Math.min(prev.currentPhase + 1, 6), 
      score: prev.score + 250 
    }));
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col font-sans bg-comic-yellow">
      {/* Background colorful comic shapes */}
      <div className="absolute top-[-50px] left-[-50px] w-[300px] h-[300px] rounded-full bg-comic-cyan border-8 border-black -z-10 opacity-80"></div>
      <div className="absolute bottom-[-100px] right-[-50px] w-[200px] h-[200px] bg-comic-pink border-8 border-black rotate-12 -z-10 opacity-80"></div>

      {/* Top Navigation Bar */}
      <header className="w-full px-4 md:px-10 py-4 flex flex-col md:flex-row md:h-[90px] items-center justify-between bg-white z-10 border-b-8 border-black shadow-[0_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="w-full mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 rounded-lg bg-comic-cyan border-4 border-black flex items-center justify-center text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <Zap size={28} fill="currentColor" />
            </div>
            <h1 className="text-4xl font-display tracking-wide text-black">
              PRISMA
            </h1>
            <span className="text-lg font-bold font-sans text-black hidden md:inline ml-2 border-l-4 border-black pl-2">
              The Attribute Architect
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-8 font-display text-xl">
            {/* Phase Indicator */}
            <div className="flex flex-col items-center">
              <span className="text-[12px] uppercase tracking-wider text-black font-sans font-bold">Phase</span>
              <div className="flex items-center gap-2">
                <span className="text-2xl text-black">0{gameState.currentPhase} / 05</span>
              </div>
            </div>

            {/* Score Indicator */}
            <div className="flex flex-col items-center">
              <span className="text-[12px] uppercase tracking-wider text-black font-sans font-bold">Score</span>
              <div className="flex items-center gap-2">
                <span className="text-2xl text-black">{gameState.score.toLocaleString()}</span>
              </div>
            </div>

            {/* Focus Indicator */}
            <div className="flex flex-col items-center">
              <span className="text-[12px] uppercase tracking-wider text-black font-sans font-bold">Focus</span>
              <div className="flex items-center gap-2">
                <span className="text-2xl text-comic-red">{gameState.focus}%</span>
              </div>
            </div>

            <button 
              onClick={() => setShowProfile(true)}
              className="flex items-center gap-2 bg-comic-pink border-4 border-black px-4 py-2 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all ml-2 md:ml-4"
            >
              <Award size={24} />
              <span className="uppercase tracking-wider">Profile</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full p-4 md:p-10 flex flex-col z-10 h-full relative">
        {showWelcomeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-white border-8 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] rounded-2xl p-8 max-w-md w-full text-center transform -rotate-2">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-comic-yellow border-4 border-black p-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                   <Zap className="text-comic-red w-12 h-12" />
                </div>
              </div>
              <h2 className="text-3xl font-display text-black mb-2">Welcome back, Architect!</h2>
              <p className="text-black mb-8 font-bold font-sans text-lg">Ready to look through the prism and continue your attribute alignment?</p>
              <div className="flex flex-col gap-4">
                <button 
                  onClick={() => handleLoadSave(true)}
                  className="w-full py-3 bg-comic-blue text-white font-display text-xl rounded-xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all"
                >
                  Continue Workshop (Phase {loadedState?.currentPhase})
                </button>
                <button 
                  onClick={() => handleLoadSave(false)}
                  className="w-full py-3 bg-white text-black font-display text-xl rounded-xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all"
                >
                  Start New Architecture
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Prism Canvas */}
        <div className="flex-1 bg-white border-8 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] rounded-2xl p-4 md:p-8 flex flex-col relative overflow-hidden">
          
          <div className="absolute top-0 left-0 w-full h-4 bg-comic-red border-b-4 border-black"></div>
          
          {showIntro ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center max-w-2xl mx-auto space-y-6 pt-8">
              <div className="w-32 h-32 mb-4 rounded-xl bg-comic-yellow shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] border-4 border-black flex items-center justify-center rotate-6 hover:-rotate-6 transition-all duration-300">
                 <Zap className="text-black w-16 h-16" fill="currentColor" />
              </div>
              <h2 className="text-5xl md:text-6xl font-display text-black tracking-wider uppercase">
                Welcome to the <br />
                <span className="text-comic-blue">
                  Prism Canvas
                </span>
              </h2>
              <p className="text-xl text-black font-bold font-sans">
                You are ready to architect robust attributes based on ISO/IEC 27028. 
                Keep your focus high and align your choices to advance through the 5 phases of the framework!
              </p>
              
              <button 
                className="mt-8 px-10 py-4 bg-comic-green text-black uppercase font-display text-2xl rounded-xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:translate-x-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all duration-300"
                onClick={() => setShowIntro(false)}
              >
                Begin Architecture!
              </button>
            </div>
          ) : (
            <div className="flex-1 w-full h-full flex flex-col">
              {gameState.currentPhase === 1 && <Phase1 onComplete={advanceWorkshop} setGameState={setGameState} />}
              {gameState.currentPhase === 2 && <Phase2 onComplete={advanceWorkshop} setGameState={setGameState} />}
              {gameState.currentPhase === 3 && <Phase3 onComplete={advanceWorkshop} setGameState={setGameState} />}
              {gameState.currentPhase === 4 && <Phase4 onComplete={advanceWorkshop} setGameState={setGameState} />}
              {gameState.currentPhase === 5 && <Phase5 onComplete={advanceWorkshop} setGameState={setGameState} />}
              {gameState.currentPhase > 5 && (
                <Certificate 
                  score={gameState.score} 
                  focus={gameState.focus} 
                  onRestart={() => {
                    setGameState({ currentPhase: 1, score: 0, focus: 100 });
                    setShowIntro(true);
                    localStorage.removeItem('prismaGameState');
                  }} 
                />
              )}
            </div>
          )}
          
        </div>
      </main>
      {/* Toast Notification Container */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none no-print">
        {toasts.map(t => (
          <div key={t.id} className="animate-toast-slide-in bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rounded-xl p-4 flex items-center gap-4 w-80 pointer-events-auto">
            <div className={`w-12 h-12 rounded-full border-2 border-black flex items-center justify-center flex-shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${t.type === 'success' ? 'bg-comic-green text-black' : 'bg-comic-cyan text-black'}`}>
              {t.type === 'success' ? <Target size={24} /> : <Zap size={24} />}
            </div>
            <div>
              <h4 className="font-display tracking-wide text-black text-xl">{t.title}</h4>
              {t.message && <p className="text-sm font-bold text-black font-sans leading-tight mt-0.5">{t.message}</p>}
            </div>
          </div>
        ))}
      </div>
      <ProfileModal 
        isOpen={showProfile} 
        onClose={() => setShowProfile(false)} 
        currentPhase={gameState.currentPhase}
        score={gameState.score}
        focus={gameState.focus}
      />
    </div>
  );
}
