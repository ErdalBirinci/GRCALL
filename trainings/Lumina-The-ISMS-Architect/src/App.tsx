/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Shield, Zap, Smile, Meh, Frown, ArrowRight, CheckCircle2, Sparkles, BookOpen, Eye, Award, Flame, Skull, Trophy, Compass } from 'lucide-react';
import { Phase1 } from './components/Phase1';
import { Phase2 } from './components/Phase2';
import { Phase3 } from './components/Phase3';
import { Phase4 } from './components/Phase4';
import { Phase5 } from './components/Phase5';
import { Certificate } from './components/Certificate';
import { Wiki } from './components/Wiki';
import { MissionLog, MissionLogEntry, GameSnapshot } from './components/MissionLog';
import { NarratorBubble } from './components/NarratorBubble';
import { CharacterSidebar } from './components/CharacterSidebar';
import { DetectivesHandbook } from './components/DetectivesHandbook';
import { triggerConfetti } from './utils/confetti';
import { ACHIEVEMENTS, playDing, Achievement } from './utils/achievements';
import { AudioEngine } from './utils/audio';
import { motion, AnimatePresence } from 'motion/react';

interface GameState {
  currentPhase: number;
  score: number;
  morale: number;
}

const INITIAL_STATE: GameState = {
  currentPhase: 1,
  score: 0,
  morale: 100
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [savedStateData, setSavedStateData] = useState<GameState | null>(null);

  // Phase completions
  const [phase1Complete, setPhase1Complete] = useState(false);
  const [phase2Complete, setPhase2Complete] = useState(false);
  const [phase3Complete, setPhase3Complete] = useState(false);
  const [phase4Complete, setPhase4Complete] = useState(false);
  const [phase5Complete, setPhase5Complete] = useState(false);

  // Achievements State
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [recentAchievement, setRecentAchievement] = useState<Achievement | null>(null);

  const [phase1Errors, setPhase1Errors] = useState(0);
  const [phase2Errors, setPhase2Errors] = useState(0);
  const [phase3StartTime, setPhase3StartTime] = useState(Date.now());
  const [phase4Errors, setPhase4Errors] = useState(0);
  const [phase5Errors, setPhase5Errors] = useState(0);

  // Mission Log State
  const [missionLog, setMissionLog] = useState<MissionLogEntry[]>([]);
  const [snapshots, setSnapshots] = useState<GameSnapshot[]>([]);
  const [isHandbookOpen, setIsHandbookOpen] = useState(false);

  const handleLogAction = (action: string, feedback: string, type: 'success' | 'error' | 'warning' | 'info') => {
    const phaseTitles: Record<number, string> = {
      1: 'Term Training',
      2: 'Stakeholder Battle',
      3: 'Threat Attack',
      4: 'Policy Patrol',
      5: 'Auditor Boss'
    };
    const newEntry: MissionLogEntry = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      phase: gameState.currentPhase,
      phaseTitle: phaseTitles[gameState.currentPhase] || `Act ${gameState.currentPhase}`,
      type,
      action,
      feedback
    };
    setMissionLog(prev => [newEntry, ...prev]);
  };

  const handleTakeSnapshot = () => {
    const phaseTitles: Record<number, string> = {
      1: 'Term Training',
      2: 'Stakeholder Battle',
      3: 'Threat Attack',
      4: 'Policy Patrol',
      5: 'Auditor Boss'
    };
    const snapshot: GameSnapshot = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      phase: gameState.currentPhase,
      phaseTitle: phaseTitles[gameState.currentPhase] || `Act ${gameState.currentPhase}`,
      score: gameState.score,
      morale: gameState.morale,
      logCount: missionLog.length
    };
    setSnapshots(prev => [snapshot, ...prev]);
    handleLogAction('Bookmark Saved', `Created audit snapshot for Act ${gameState.currentPhase} (Score: ${gameState.score}, Morale: ${gameState.morale}%)`, 'info');
  };

  const handleRestoreSnapshot = (snapshot: GameSnapshot) => {
    setGameState(prev => ({
      ...prev,
      currentPhase: snapshot.phase,
      score: snapshot.score,
      morale: snapshot.morale
    }));
    handleLogAction('Snapshot Restored', `Restored game path to Act ${snapshot.phase} snapshot (Score: ${snapshot.score}, Morale: ${snapshot.morale}%)`, 'info');
  };

  const handleDeleteSnapshot = (id: string) => {
    setSnapshots(prev => prev.filter(s => s.id !== id));
  };

  const unlockAchievement = (id: string) => {
    if (!unlockedAchievements.includes(id)) {
      setUnlockedAchievements(prev => [...prev, id]);
      const achievement = ACHIEVEMENTS.find(a => a.id === id);
      if (achievement) {
        setRecentAchievement(achievement);
        playDing();
        setTimeout(() => setRecentAchievement(null), 4000);
      }
    }
  };

  useEffect(() => {
    setPhase3StartTime(Date.now());
  }, [gameState.currentPhase]);

  useEffect(() => {
    const savedState = localStorage.getItem('lumina_save');
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        if (parsed.currentPhase > 1 || parsed.score > 0) {
          setSavedStateData(parsed);
          setShowResumeModal(true);
        } else {
          setHasLoaded(true);
        }
      } catch (e) {
        setHasLoaded(true);
      }
    } else {
      setHasLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem('lumina_save', JSON.stringify(gameState));
    }
  }, [gameState, hasLoaded]);

  const resumeGame = () => {
    if (savedStateData) {
      setGameState(savedStateData);
    }
    setShowResumeModal(false);
    setHasLoaded(true);
  };

  const startNewGame = () => {
    localStorage.removeItem('lumina_save');
    setGameState(INITIAL_STATE);
    setShowResumeModal(false);
    setHasLoaded(true);
  };

  const nextPhase = () => {
    if (gameState.currentPhase < 6) {
      setGameState(prev => ({
        ...prev,
        currentPhase: prev.currentPhase + 1
      }));
    }
  };

  const PHASES_LIST = [
    { id: 1, title: 'Term Training', desc: 'ISO 27000 Basics' },
    { id: 2, title: 'Stakeholder Battle', desc: 'Jargon Defense' },
    { id: 3, title: 'Threat Attack', desc: 'Risk Treatment' },
    { id: 4, title: 'Policy Patrol', desc: 'Staff Action Audit' },
    { id: 5, title: 'Auditor Boss', desc: 'External Trial' },
  ];

  return (
    <div className="min-h-screen bg-yellow-300 text-black flex flex-col font-sans antialiased selection:bg-pink-400 selection:text-black relative p-2 md:p-4">
      
      {/* Resume Save Modal */}
      {showResumeModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-yellow-400 comic-panel max-w-md w-full p-6 md:p-8 animate-in zoom-in-95 duration-200 text-center">
            <div className="w-16 h-16 bg-cyan-300 border-4 border-black shadow-[4px_4px_0px_0px_#000] rounded-2xl flex items-center justify-center mb-4 mx-auto rotate-3">
              <Zap size={36} className="text-black fill-yellow-300" />
            </div>
            <h2 className="font-bangers text-3xl text-black tracking-wide mb-2 uppercase">RESUME YOUR MISSION, HERO!</h2>
            <p className="text-sm font-bold text-black mb-6">
              You left off at <span className="underline decoration-wavy decoration-rose-500 font-extrabold">CHAPTER {savedStateData?.currentPhase}</span>. Ready to defeat cyber threats?
            </p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={resumeGame}
                className="w-full bg-cyan-300 hover:bg-cyan-400 text-black font-bangers text-xl px-5 py-3 rounded-xl comic-button flex items-center justify-center gap-2"
              >
                <span>CONTINUE MISSION</span>
                <ArrowRight size={20} />
              </button>
              <button 
                onClick={startNewGame}
                className="w-full bg-rose-400 hover:bg-rose-500 text-black font-bangers text-lg px-5 py-2.5 rounded-xl comic-button"
              >
                RESTART FROM ISSUE #1
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header Banner - Graphic Novel Title Style */}
      <header className="bg-white comic-panel p-3 md:p-4 mb-4 shrink-0">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Logo Title */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="w-12 h-12 bg-rose-500 border-4 border-black shadow-[4px_4px_0px_0px_#000] rounded-xl flex items-center justify-center shrink-0 -rotate-3">
              <Shield size={28} className="text-yellow-300 fill-yellow-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bangers text-2xl md:text-3xl tracking-wider text-black">ISO 27000: HEROES OF ISMS</h1>
                <span className="bg-yellow-300 border-2 border-black font-bangers text-xs px-2 py-0.5 rounded shadow-[2px_2px_0px_0px_#000] uppercase">
                  ISSUE #01
                </span>
              </div>
              <p className="text-xs font-extrabold text-black uppercase tracking-wider">ISO/IEC 27001:2022 Interactive Graphic Adventure</p>
            </div>
          </div>

          {/* Stats Badges */}
          <div className="flex flex-wrap items-center gap-2 md:gap-3 font-extrabold text-xs w-full md:w-auto justify-end">
            
            {/* Detective's Handbook Quick Launch Button */}
            <button
              onClick={() => setIsHandbookOpen(true)}
              className="bg-yellow-300 hover:bg-yellow-400 text-black comic-panel-sm px-3 py-1.5 flex items-center gap-1.5 transition-all active:translate-y-0.5"
              title="Open Detective's Handbook"
            >
              <Compass size={18} className="text-rose-600 animate-pulse" />
              <span className="font-bangers text-sm uppercase">HANDBOOK</span>
            </button>

            {/* Chapter Chip */}
            <div className="bg-cyan-300 comic-panel-sm px-3 py-1.5 flex items-center gap-1.5">
              <span className="font-bangers text-sm uppercase">CHAPTER:</span>
              <span className="font-bangers text-lg text-rose-600">{gameState.currentPhase} / 5</span>
            </div>

            {/* Governance Power */}
            <div className="bg-yellow-300 comic-panel-sm px-3 py-1.5 flex items-center gap-1.5">
              <Zap size={16} className="fill-black text-black" />
              <span className="font-bangers text-sm uppercase">HERO POWER:</span>
              <span className="font-bangers text-lg text-black">{gameState.score.toLocaleString()} PTS</span>
            </div>

            {/* Morale Health */}
            <div className={`px-3 py-1.5 comic-panel-sm flex items-center gap-1.5 ${
              gameState.morale > 70 ? 'bg-emerald-300' :
              gameState.morale > 30 ? 'bg-amber-300' :
              'bg-rose-400'
            }`}>
              <span className="font-bangers text-sm uppercase flex items-center gap-1">
                TEAM MORALE:
                {gameState.morale > 70 ? <Smile size={16} /> : gameState.morale > 30 ? <Meh size={16} /> : <Frown size={16} />}
              </span>
              <span className="font-bangers text-lg">{gameState.morale}%</span>
            </div>

          </div>

        </div>
      </header>

      {/* Main Comic Page Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto flex flex-col gap-4 print-fullscreen">
        
        {/* Phase Stepper Comic Panels */}
        {gameState.currentPhase <= 5 && (
          <div className="bg-white comic-panel p-3 shadow-sm print-hidden">
            <div className="grid grid-cols-5 gap-2">
              {PHASES_LIST.map((phase) => {
                const isActive = gameState.currentPhase === phase.id;
                const isPassed = gameState.currentPhase > phase.id;
                return (
                  <div 
                    key={phase.id}
                    className={`flex flex-col gap-0.5 p-2 rounded-xl border-2 border-black transition-all ${
                      isActive 
                        ? 'bg-yellow-300 shadow-[4px_4px_0px_0px_#000] -translate-y-1' 
                        : isPassed 
                        ? 'bg-emerald-200' 
                        : 'bg-slate-100 opacity-60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bangers text-xs uppercase tracking-wider text-black">
                        ACT {phase.id}
                      </span>
                      {isPassed && <CheckCircle2 size={14} className="text-black fill-emerald-400" />}
                    </div>
                    <span className="font-extrabold text-xs md:text-sm truncate leading-tight">{phase.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Primary Comic Panel Workspace */}
        <div className="flex-1 bg-white comic-panel flex flex-col overflow-hidden">
          
          {/* Action Burst Banner Header */}
          <div className="p-4 md:p-6 bg-rose-500 border-b-4 border-black text-black flex flex-col md:flex-row justify-between items-start md:items-center gap-3 shrink-0 print-hidden">
            <div>
              <div className="inline-block bg-yellow-300 border-2 border-black px-3 py-0.5 font-bangers text-sm rounded shadow-[2px_2px_0px_0px_#000] mb-1">
                {gameState.currentPhase < 6 ? `EPISODE ${gameState.currentPhase}: MISSION GOAL` : 'MISSION ACCOMPLISHED!'}
              </div>
              <h2 className="font-bangers text-2xl md:text-4xl tracking-wide text-white drop-shadow-[2px_2px_0px_#000]">
                {
                  gameState.currentPhase === 1 ? 'ACT 1: TERMINOLOGY BOOTCAMP!' : 
                  gameState.currentPhase === 2 ? 'ACT 2: EXECUTIVE JARGON SHOWDOWN!' : 
                  gameState.currentPhase === 3 ? 'ACT 3: CYBER THREAT ASSAULT!' : 
                  gameState.currentPhase === 4 ? 'ACT 4: POLICY INCIDENT PATROL!' : 
                  gameState.currentPhase === 5 ? 'ACT 5: THE FINAL AUDITOR TRIAL!' : 
                  'VICTORY: CERTIFIED ISMS HERO!'
                }
              </h2>
              <p className="font-bold text-xs md:text-sm text-yellow-100 max-w-2xl leading-tight">
                {gameState.currentPhase === 1 
                  ? 'Drag and drop the ISO 27000 terminology cards into their proper governance definitions on the comic canvas!'
                  : gameState.currentPhase === 2
                  ? 'Defend your security vision against corporate executives without confusing technical jargon!'
                  : gameState.currentPhase === 3
                  ? 'Identify threatened assets, analyze attack vectors, and execute ISO 27005 risk treatment powers!'
                  : gameState.currentPhase === 4
                  ? 'Audit employee communications, flag security policy violations, and restore order!'
                  : gameState.currentPhase === 5
                  ? 'Answer the External ISO Auditor using precise compliance terminology to pass the audit!'
                  : 'You have defeated all compliance threats and established a certified ISMS!'}
              </p>
            </div>
            
            {((gameState.currentPhase === 1 && phase1Complete) || (gameState.currentPhase === 2 && phase2Complete) || (gameState.currentPhase === 3 && phase3Complete) || (gameState.currentPhase === 4 && phase4Complete) || (gameState.currentPhase === 5 && phase5Complete)) && (
              <button 
                onClick={nextPhase}
                className="w-full md:w-auto bg-yellow-300 hover:bg-yellow-400 text-black font-bangers text-lg md:text-xl px-6 py-2.5 rounded-xl comic-button flex items-center justify-center gap-2 shrink-0"
              >
                <span>NEXT EPISODE</span>
                <ArrowRight size={20} />
              </button>
            )}
          </div>

          {/* Phase View Outlet */}
          <div className="flex-1 p-4 md:p-6 flex flex-col overflow-y-auto bg-yellow-50/50 relative overflow-x-hidden" style={{ perspective: 1200 }}>
            <NarratorBubble currentPhase={gameState.currentPhase} />

            <div className="flex-1 flex flex-col lg:flex-row gap-4 items-start">
              <CharacterSidebar currentPhase={gameState.currentPhase} />

              <div className="flex-1 w-full min-w-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={gameState.currentPhase}
                    initial={{ rotateY: -65, opacity: 0, scale: 0.96, x: 30 }}
                    animate={{ rotateY: 0, opacity: 1, scale: 1, x: 0 }}
                    exit={{ rotateY: 65, opacity: 0, scale: 0.96, x: -30 }}
                    transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                    style={{ transformStyle: 'preserve-3d', transformOrigin: 'left center' }}
                    className="w-full flex-1 flex flex-col"
                  >
                {gameState.currentPhase === 1 ? (
                  <Phase1 
                     onComplete={() => {
                       setPhase1Complete(true);
                       triggerConfetti();
                       if (phase1Errors === 0) unlockAchievement('strategist');
                     }}
                     onCorrect={() => { AudioEngine.init(); AudioEngine.play('success'); setGameState(prev => ({ ...prev, score: prev.score + 50 })); }}
                     onIncorrect={() => { AudioEngine.init(); AudioEngine.play('error');
                       setPhase1Errors(prev => prev + 1);
                       setGameState(prev => ({ ...prev, morale: Math.max(0, prev.morale - 2) }));
                     }}
                     onLogAction={handleLogAction}
                  />
                ) : gameState.currentPhase === 2 ? (
                  <Phase2
                     onComplete={() => {
                       setPhase2Complete(true);
                       triggerConfetti();
                       if (phase2Errors === 0) unlockAchievement('empath');
                     }}
                     onCorrect={() => { AudioEngine.init(); AudioEngine.play('success'); setGameState(prev => ({ ...prev, score: prev.score + 100, morale: Math.min(100, prev.morale + 10) })); }}
                     onJargon={() => { AudioEngine.init(); AudioEngine.play('error');
                       setPhase2Errors(prev => prev + 1);
                       setGameState(prev => ({ ...prev, score: prev.score + 10, morale: Math.max(0, prev.morale - 5) }));
                     }}
                     onIncorrect={() => { AudioEngine.init(); AudioEngine.play('error');
                       setPhase2Errors(prev => prev + 1);
                       setGameState(prev => ({ ...prev, morale: Math.max(0, prev.morale - 15) }));
                     }}
                     onLogAction={handleLogAction}
                  />
                ) : gameState.currentPhase === 3 ? (
                  <Phase3 
                     onComplete={() => {
                       setPhase3Complete(true);
                       triggerConfetti();
                       if (Date.now() - phase3StartTime < 20000) unlockAchievement('speed');
                     }}
                     onCorrect={() => { AudioEngine.init(); AudioEngine.play('success'); setGameState(prev => ({ ...prev, score: prev.score + 150 })); }}
                     onIncorrect={() => { AudioEngine.init(); AudioEngine.play('error'); setGameState(prev => ({ ...prev, morale: Math.max(0, prev.morale - 10) })) }}
                     onLogAction={handleLogAction}
                  />
                ) : gameState.currentPhase === 4 ? (
                  <Phase4 
                     onComplete={() => {
                       setPhase4Complete(true);
                       triggerConfetti();
                       if (phase4Errors === 0) unlockAchievement('vigilant');
                     }}
                     onCorrect={() => { AudioEngine.init(); AudioEngine.play('success'); setGameState(prev => ({ ...prev, score: prev.score + 50, morale: Math.min(100, prev.morale + 5) })); }}
                     onIncorrect={() => { AudioEngine.init(); AudioEngine.play('error');
                       setPhase4Errors(prev => prev + 1);
                       setGameState(prev => ({ ...prev, morale: Math.max(0, prev.morale - 5) }));
                     }}
                     onLogAction={handleLogAction}
                  />
                ) : gameState.currentPhase === 5 ? (
                  <Phase5 
                     onComplete={() => {
                       setPhase5Complete(true);
                       triggerConfetti();
                       if (phase5Errors === 0) unlockAchievement('flawless');
                     }}
                     onCorrect={() => { AudioEngine.init(); AudioEngine.play('success'); setGameState(prev => ({ ...prev, score: prev.score + 200, morale: Math.min(100, prev.morale + 10) })); }}
                     onIncorrect={() => { AudioEngine.init(); AudioEngine.play('error');
                       setPhase5Errors(prev => prev + 1);
                       setGameState(prev => ({ ...prev, morale: Math.max(0, prev.morale - 10) }));
                     }}
                     onLogAction={handleLogAction}
                  />
                ) : gameState.currentPhase === 6 ? (
                  <Certificate score={gameState.score} morale={gameState.morale} badges={unlockedAchievements} />
                ) : null}
              </motion.div>
            </AnimatePresence>
              </div>
            </div>
          </div>

        </div>

        {/* Collapsible Mission Log Panel at bottom of workspace */}
        <MissionLog 
          entries={missionLog} 
          currentPhase={gameState.currentPhase} 
          onClearLog={() => setMissionLog([])} 
          snapshots={snapshots}
          onTakeSnapshot={handleTakeSnapshot}
          onRestoreSnapshot={handleRestoreSnapshot}
          onDeleteSnapshot={handleDeleteSnapshot}
        />
      </main>

      <Wiki />

      {/* Detective's Handbook Modal Overlay */}
      <DetectivesHandbook
        currentPhase={gameState.currentPhase}
        isOpen={isHandbookOpen}
        onClose={() => setIsHandbookOpen(false)}
      />

      {/* Footer Comic Strip Bar */}
      <footer className="bg-white comic-panel px-4 py-2 mt-4 shrink-0 print-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-xs font-bold text-black">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 bg-rose-500 rounded-full border border-black animate-ping"></span>
            <span className="font-bangers text-sm">STATUS: ISMS SHIELD ACTIVE</span>
            <span>|</span>
            <span>ISO/IEC 27001:2022 EDITION</span>
          </div>
          <div className="flex items-center space-x-4 text-slate-700">
            <span>ISSUE VER: 2.4.0</span>
            <span>HERO ACADEMY: READY</span>
          </div>
        </div>
      </footer>
      
      {/* Toast Notification - Comic Sound Pop */}
      <AnimatePresence>
        {recentAchievement && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: -20, scale: 0.8 }}
            className="fixed top-20 right-6 z-50 flex items-center gap-4 bg-yellow-300 comic-panel p-4 pr-6 print-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-rose-500 border-2 border-black flex items-center justify-center text-white font-bangers text-2xl shadow-[2px_2px_0px_0px_#000] shrink-0">
              <Trophy size={26} className="text-yellow-300" />
            </div>
            <div>
              <p className="font-bangers text-sm text-rose-600 uppercase tracking-wider">ACHIEVEMENT UNLOCKED!</p>
              <h4 className="font-extrabold text-base text-black">{recentAchievement.name}</h4>
              <p className="text-xs text-black font-semibold">{recentAchievement.description}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
