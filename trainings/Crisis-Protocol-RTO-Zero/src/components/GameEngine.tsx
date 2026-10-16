import React, { useEffect, useRef, useState } from 'react';
import { GameState, Choice, Modifiers, Difficulty, CrisisChoice } from '../types';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

import { storyData } from '../data/story';
import { crises } from '../data/crises';
import { Terminal, ShieldAlert, Activity, DollarSign, Database, Clock, ChevronRight } from 'lucide-react';
import PostIncidentReport from './PostIncidentReport';
import DifficultySelector from './DifficultySelector';
import CrisisModal from './CrisisModal';
import TypewriterText from './TypewriterText';
import IntroScreen from './IntroScreen';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocalStorage } from 'usehooks-ts';

const INITIAL_STATE: GameState = {
  rto_clock: 24,
  reputation: 100,
  financial_loss: 0,
  data_loss: 0,
  current_node_id: 'intro',
  logs: ['[SYS_INIT] Incident Response Simulation Started.'],
  difficulty: null,
  history: [{ step: 0, rto: 24, reputation: 100 }],
  active_crisis: null,
};

export default function GameEngine() {
  const [gameState, setGameState] = useLocalStorage<GameState>('crisis-protocol-save', INITIAL_STATE);
  const [recentModifiers, setRecentModifiers] = useState<Modifiers | null>(null);
  const [shake, setShake] = useState(false);
  const logsEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logs
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [gameState.logs]);

  // Trigger shake on crisis
  useEffect(() => {
    if (gameState.active_crisis) {
      setShake(true);
      const timer = setTimeout(() => setShake(false), 500);
      return () => clearTimeout(timer);
    }
  }, [gameState.active_crisis]);

  const handleStartGame = (difficulty: Difficulty) => {
    let rto_clock = 24;
    let reputation = 100;
    let financial_loss = 0;
    
    if (difficulty === 'easy') {
      rto_clock = 36;
    } else if (difficulty === 'hard') {
      rto_clock = 19;
      reputation = 80;
      financial_loss = 500000;
    }

    setGameState({
      rto_clock,
      reputation,
      financial_loss,
      data_loss: 0,
      current_node_id: 'start',
      logs: [`[SYS_INIT] Incident Response Simulation Started. Difficulty: ${difficulty.toUpperCase()}`],
      difficulty,
      history: [{ step: 0, rto: rto_clock, reputation }],
      active_crisis: null,
    });
  };

  const handleChoice = (choice: Choice) => {
    if (choice.next_node_id === 'start') {
      setGameState(INITIAL_STATE);
      setRecentModifiers(null);
      return;
    }

    const multiplier = gameState.difficulty === 'easy' ? 0.5 : gameState.difficulty === 'hard' ? 1.5 : 1.0;
    
    const scaledModifiers: Modifiers = {
      rto_hours: choice.modifiers.rto_hours ? Math.round(choice.modifiers.rto_hours * multiplier) : undefined,
      reputation_percent: choice.modifiers.reputation_percent ? Math.round(choice.modifiers.reputation_percent * multiplier) : undefined,
      financial_loss_dollars: choice.modifiers.financial_loss_dollars ? Math.round(choice.modifiers.financial_loss_dollars * multiplier) : undefined,
      data_loss_hours: choice.modifiers.data_loss_hours ? +(choice.modifiers.data_loss_hours * multiplier).toFixed(1) : undefined,
    };

    setRecentModifiers(scaledModifiers);
    setTimeout(() => setRecentModifiers(null), 2000);

    // Shake if things get worse
    if ((scaledModifiers.rto_hours && scaledModifiers.rto_hours < 0) || (scaledModifiers.reputation_percent && scaledModifiers.reputation_percent < -10)) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }

    setGameState((prevState) => {
      const newLogs = [...prevState.logs, `> COMMAND: ${choice.text}`];
      
      if (scaledModifiers.rto_hours) newLogs.push(`[IMPACT] RTO Clock changed by ${scaledModifiers.rto_hours}h`);
      if (scaledModifiers.reputation_percent) newLogs.push(`[IMPACT] Reputation changed by ${scaledModifiers.reputation_percent}%`);
      if (scaledModifiers.financial_loss_dollars) newLogs.push(`[IMPACT] Financial Loss increased by $${scaledModifiers.financial_loss_dollars.toLocaleString()}`);
      if (scaledModifiers.data_loss_hours) newLogs.push(`[IMPACT] Data Loss increased by ${scaledModifiers.data_loss_hours}h`);

      const newRto = Math.max(0, prevState.rto_clock + (scaledModifiers.rto_hours || 0));
      const newReputation = Math.max(0, Math.min(100, prevState.reputation + (scaledModifiers.reputation_percent || 0)));

      return {
        ...prevState,
        rto_clock: newRto,
        reputation: newReputation,
        financial_loss: prevState.financial_loss + (scaledModifiers.financial_loss_dollars || 0),
        data_loss: prevState.data_loss + (scaledModifiers.data_loss_hours || 0),
        current_node_id: choice.next_node_id,
        logs: newLogs,
        history: [...(prevState.history || []), { step: (prevState.history?.length || 0), rto: newRto, reputation: newReputation }],
        active_crisis: (Math.random() < 0.3 && choice.next_node_id !== 'post_incident_report' && choice.next_node_id !== 'start') ? crises[Math.floor(Math.random() * crises.length)] : null,
      };
    });
  };

  const handleResolveCrisis = (choice: CrisisChoice) => {
    const multiplier = gameState.difficulty === 'easy' ? 0.5 : gameState.difficulty === 'hard' ? 1.5 : 1.0;
    
    const scaledModifiers: Modifiers = {
      rto_hours: choice.modifiers.rto_hours ? Math.round(choice.modifiers.rto_hours * multiplier) : undefined,
      reputation_percent: choice.modifiers.reputation_percent ? Math.round(choice.modifiers.reputation_percent * multiplier) : undefined,
      financial_loss_dollars: choice.modifiers.financial_loss_dollars ? Math.round(choice.modifiers.financial_loss_dollars * multiplier) : undefined,
      data_loss_hours: choice.modifiers.data_loss_hours ? +(choice.modifiers.data_loss_hours * multiplier).toFixed(1) : undefined,
    };

    setRecentModifiers(scaledModifiers);
    setTimeout(() => setRecentModifiers(null), 2000);

    // Shake if things get worse
    if ((scaledModifiers.rto_hours && scaledModifiers.rto_hours < 0) || (scaledModifiers.reputation_percent && scaledModifiers.reputation_percent < -10)) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }

    setGameState((prevState) => {
      const newLogs = [...prevState.logs, `> CRISIS RESOLVED: ${choice.text}`];
      
      if (scaledModifiers.rto_hours) newLogs.push(`[IMPACT] RTO Clock changed by ${scaledModifiers.rto_hours}h`);
      if (scaledModifiers.reputation_percent) newLogs.push(`[IMPACT] Reputation changed by ${scaledModifiers.reputation_percent}%`);
      if (scaledModifiers.financial_loss_dollars) newLogs.push(`[IMPACT] Financial Loss increased by $${scaledModifiers.financial_loss_dollars.toLocaleString()}`);
      if (scaledModifiers.data_loss_hours) newLogs.push(`[IMPACT] Data Loss increased by ${scaledModifiers.data_loss_hours}h`);

      const newRto = Math.max(0, prevState.rto_clock + (scaledModifiers.rto_hours || 0));
      const newReputation = Math.max(0, Math.min(100, prevState.reputation + (scaledModifiers.reputation_percent || 0)));

      return {
        ...prevState,
        rto_clock: newRto,
        reputation: newReputation,
        financial_loss: prevState.financial_loss + (scaledModifiers.financial_loss_dollars || 0),
        data_loss: prevState.data_loss + (scaledModifiers.data_loss_hours || 0),
        logs: newLogs,
        history: [...(prevState.history || []), { step: (prevState.history?.length || 0), rto: newRto, reputation: newReputation }],
        active_crisis: null,
      };
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
  };

  if (gameState.current_node_id === 'intro' || (!gameState.difficulty && gameState.current_node_id !== 'difficulty')) {
    return <IntroScreen onStart={() => setGameState({ ...gameState, current_node_id: 'difficulty' })} />;
  }

  if (gameState.current_node_id === 'difficulty' || !gameState.difficulty) {
    return <DifficultySelector onSelect={handleStartGame} />;
  }

  if (gameState.current_node_id === 'post_incident_report') {
    return (
      <PostIncidentReport 
        gameState={gameState} 
        onRestart={() => {
          setGameState(INITIAL_STATE);
          setRecentModifiers(null);
        }} 
      />
    );
  }

  const currentNode = storyData[gameState.current_node_id];

  if (!currentNode) {
    return <div className="p-8 text-rose-500 font-mono">ERROR: Node not found.</div>;
  }

  return (
    <div className={`flex flex-col h-screen w-full bg-amber-200 text-black font-sans overflow-hidden ${shake ? 'screen-shake' : ''}`}>
      <div className="bg-halftone"></div>
      <div className="scanline"></div>
      
      {/* Header */}
      <header className="h-16 border-b-4 border-black flex items-center justify-between px-4 md:px-6 bg-yellow-300 flex-shrink-0 z-10 relative shadow-[0_4px_0_#000]">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 bg-red-600 border border-black alert-pulse"></div>
          <h1 className="font-comic text-xl md:text-2xl font-extrabold tracking-wide text-black uppercase">
            CRISIS COMICS: <span className="text-red-600 bg-white px-2 py-0.5 border border-black shadow-[2px_2px_0px_#000] inline-block transform -rotate-1">RTO ZERO</span>
          </h1>
          <span className="hidden md:inline-block font-comic text-xs font-bold text-black bg-cyan-300 border border-black px-2 py-0.5 shadow-[2px_2px_0px_#000]">
            ISSUE #1
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs font-comic font-bold">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-black uppercase text-[10px]">ENCRYPTION</span>
            <span className="bg-black text-yellow-300 px-2 py-0.5 border border-black">AES-256-GCM</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-black uppercase text-[10px]">THREAT STATUS</span>
            <span className="bg-red-600 text-white px-2 py-0.5 border border-black font-extrabold uppercase animate-pulse">
              {gameState.current_node_id === 'start' ? 'INITIALIZING' : 'INCIDENT ACTIVE'}
            </span>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-2 p-2 overflow-hidden z-10 relative">
        
        {/* Top Metrics Row */}
        <div className="col-span-1 md:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-2 h-auto md:h-24 flex-shrink-0">
          
          <CrisisModal
            isOpen={!!gameState.active_crisis}
            title={gameState.active_crisis?.title || ''}
            description={gameState.active_crisis?.description || ''}
            choices={gameState.active_crisis?.choices || []}
            onResolve={handleResolveCrisis}
          />

          <div className="comic-box bg-white p-2.5 flex flex-col justify-between relative border-3 border-black shadow-[4px_4px_0px_#000]">
            <span className="font-comic text-xs text-black uppercase font-extrabold tracking-wider flex items-center gap-1 bg-yellow-300 border border-black px-1.5 py-0.5 w-max">
              <Clock className="w-3.5 h-3.5" /> RTO COUNTDOWN
            </span>
            <div className="flex items-baseline gap-2">
              <span className={`font-comic text-2xl md:text-3xl font-extrabold ${gameState.rto_clock <= 4 ? 'text-red-600' : gameState.rto_clock <= 12 ? 'text-orange-600' : 'text-black'}`}>
                {gameState.rto_clock.toString().padStart(2, '0')}:00:00
              </span>
              <span className="font-comic text-xs font-bold text-slate-700">HOURS</span>
            </div>
            <div className="w-full bg-slate-200 h-2 border border-black overflow-hidden">
              <div className={`${gameState.rto_clock <= 4 ? 'bg-red-600' : gameState.rto_clock <= 12 ? 'bg-orange-500' : 'bg-emerald-500'} h-full transition-all`} style={{ width: `${Math.min(100, (gameState.rto_clock / 24) * 100)}%` }}></div>
            </div>
            <AnimatePresence>
              {recentModifiers?.rto_hours && (
                <motion.div
                  initial={{ opacity: 0, y: 10, x: 20 }}
                  animate={{ opacity: 1, y: -20, x: 20 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-3 top-2 bg-red-600 text-white font-comic font-black px-2 py-0.5 border border-black text-sm shadow-[2px_2px_0px_#000]"
                >
                  {recentModifiers.rto_hours}h
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="comic-box bg-white p-2.5 flex flex-col justify-between relative border-3 border-black shadow-[4px_4px_0px_#000]">
            <span className="font-comic text-xs text-black uppercase font-extrabold tracking-wider flex items-center gap-1 bg-cyan-300 border border-black px-1.5 py-0.5 w-max">
              <Activity className="w-3.5 h-3.5" /> REPUTATION SCORE
            </span>
            <div className="flex items-baseline gap-2">
              <span className={`font-comic text-2xl md:text-3xl font-extrabold ${gameState.reputation < 50 ? 'text-red-600' : gameState.reputation <= 80 ? 'text-orange-600' : 'text-emerald-600'}`}>
                {gameState.reputation}%
              </span>
              <span className="font-comic text-xs font-bold text-black">{gameState.reputation < 50 ? 'CRITICAL!' : gameState.reputation <= 80 ? 'WARNING!' : 'STABLE'}</span>
            </div>
            <div className="w-full bg-slate-200 h-2 border border-black overflow-hidden">
              <div className={`${gameState.reputation < 50 ? 'bg-red-600' : gameState.reputation <= 80 ? 'bg-orange-500' : 'bg-emerald-500'} h-full transition-all`} style={{ width: `${gameState.reputation}%` }}></div>
            </div>
            <AnimatePresence>
              {recentModifiers?.reputation_percent && (
                <motion.div
                  initial={{ opacity: 0, y: 10, x: 20 }}
                  animate={{ opacity: 1, y: -20, x: 20 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-3 top-2 bg-orange-500 text-black font-comic font-black px-2 py-0.5 border border-black text-sm shadow-[2px_2px_0px_#000]"
                >
                  {recentModifiers.reputation_percent}%
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="comic-box bg-white p-2.5 flex flex-col justify-between relative border-3 border-black shadow-[4px_4px_0px_#000]">
            <span className="font-comic text-xs text-black uppercase font-extrabold tracking-wider flex items-center gap-1 bg-red-400 text-black border border-black px-1.5 py-0.5 w-max">
              <DollarSign className="w-3.5 h-3.5" /> FINANCIAL IMPACT
            </span>
            <div className="flex items-baseline gap-2 truncate">
              <span className={`font-comic text-xl md:text-2xl font-extrabold ${gameState.financial_loss > 1000000 ? 'text-red-600' : gameState.financial_loss > 500000 ? 'text-orange-600' : 'text-black'}`}>
                {formatCurrency(gameState.financial_loss)}
              </span>
            </div>
            <div className="w-full bg-slate-200 h-2 border border-black overflow-hidden">
              <div className={`${gameState.financial_loss > 1000000 ? 'bg-red-600' : gameState.financial_loss > 500000 ? 'bg-orange-500' : 'bg-emerald-500'} h-full transition-all`} style={{ width: `${Math.min(100, (gameState.financial_loss / 5000000) * 100)}%` }}></div>
            </div>
            <AnimatePresence>
              {recentModifiers?.financial_loss_dollars && (
                <motion.div
                  initial={{ opacity: 0, y: 10, x: 20 }}
                  animate={{ opacity: 1, y: -20, x: 20 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-3 top-2 bg-red-600 text-white font-comic font-black px-2 py-0.5 border border-black text-xs shadow-[2px_2px_0px_#000]"
                >
                  +{formatCurrency(recentModifiers.financial_loss_dollars)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="comic-box bg-white p-2.5 flex flex-col justify-between relative border-3 border-black shadow-[4px_4px_0px_#000]">
            <span className="font-comic text-xs text-black uppercase font-extrabold tracking-wider flex items-center gap-1 bg-purple-300 border border-black px-1.5 py-0.5 w-max">
              <Database className="w-3.5 h-3.5" /> RPO DRIFT
            </span>
            <div className="flex items-baseline gap-2">
              <span className={`font-comic text-2xl md:text-3xl font-extrabold ${gameState.data_loss > 4 ? 'text-purple-700' : gameState.data_loss > 0 ? 'text-purple-600' : 'text-black'}`}>
                {gameState.data_loss.toString().padStart(2, '0')}.0h
              </span>
              <span className="font-comic text-xs font-bold text-slate-700">DATA LOSS</span>
            </div>
            <div className="w-full bg-slate-200 h-2 border border-black overflow-hidden">
              <div className={`${gameState.data_loss > 4 ? 'bg-purple-700' : gameState.data_loss > 0 ? 'bg-purple-500' : 'bg-emerald-500'} h-full transition-all`} style={{ width: `${Math.min(100, (gameState.data_loss / 72) * 100)}%` }}></div>
            </div>
            <AnimatePresence>
              {recentModifiers?.data_loss_hours && (
                <motion.div
                  initial={{ opacity: 0, y: 10, x: 20 }}
                  animate={{ opacity: 1, y: -20, x: 20 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-3 top-2 bg-purple-600 text-white font-comic font-black px-2 py-0.5 border border-black text-sm shadow-[2px_2px_0px_#000]"
                >
                  +{recentModifiers.data_loss_hours}h
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Center Panel: Story & Actions */}
        <div className="col-span-1 md:col-span-8 flex flex-col gap-1 min-h-0 relative">
          <section className="flex-1 bg-white border-4 border-black p-4 md:p-5 flex flex-col overflow-y-auto custom-scrollbar overflow-x-hidden shadow-[6px_6px_0px_#000]">
            <AnimatePresence mode="wait">
              <motion.div 
                key={currentNode.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col h-full"
              >
                {/* Node Title & Story Narrative Speech Panel */}
                <div className="mb-4 pb-3 border-b-3 border-black">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="bg-black text-yellow-300 font-comic text-xs px-2 py-0.5 border border-black uppercase font-bold">
                      PANEL #{currentNode.id.toUpperCase()}
                    </span>
                    <h2 className="font-comic text-xl md:text-2xl font-black uppercase text-black tracking-tight leading-tight">{currentNode.title}</h2>
                  </div>
                  <div className="bg-yellow-100 border-2 border-black p-3 shadow-[3px_3px_0px_#000] relative mt-2">
                    <p className="font-sans font-bold text-slate-900 text-sm leading-relaxed">{currentNode.description}</p>
                  </div>
                </div>

                {/* Evidence Terminal Box */}
                <div className="flex-1 flex flex-col xl:flex-row gap-4 mb-4 min-h-0">
                  <div className="flex-1 bg-slate-900 border-3 border-black p-3 font-mono text-xs overflow-y-auto custom-scrollbar flex flex-col relative text-emerald-400 shadow-[4px_4px_0px_#000]">
                    <span className="font-comic text-xs text-yellow-300 mb-2 block uppercase flex items-center gap-2 flex-shrink-0 border-b border-slate-700 pb-1">
                      ⚡ INCIDENT_TERMINAL_LOGS
                    </span>
                    <div className="terminal-text space-y-2 flex-1">
                      {currentNode.evidence_panel.map((evidence, idx) => (
                        <motion.div 
                          key={idx} 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.15 + 0.2 }}
                          className={`${evidence.includes('CRITICAL') || evidence.includes('ALERT') ? 'text-red-400 font-bold' : evidence.includes('WARN') ? 'text-yellow-300 font-bold' : 'text-cyan-300'}`}
                        >
                          <TypewriterText text={evidence} delay={15} />
                        </motion.div>
                      ))}
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: currentNode.evidence_panel.length * 0.15 + 0.4 }}
                        className="mt-3 border-t border-slate-700 pt-2 animate-pulse text-yellow-400 font-bold"
                      >
                        PROMPT: Awaiting commander directive...
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Choice Buttons Grid */}
                <div className="mt-auto grid grid-cols-1 md:grid-cols-2 gap-2 flex-shrink-0">
                  {currentNode.choices.map((choice, idx) => (
                    <motion.button
                      key={choice.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ delay: idx * 0.1 + 0.4 }}
                      onClick={() => handleChoice(choice)}
                      className="comic-button min-h-16 bg-yellow-300 hover:bg-yellow-200 border-3 border-black p-3 flex flex-col items-start transition-all group text-left shadow-[4px_4px_0px_#000] active:shadow-[1px_1px_0px_#000]"
                    >
                      <span className="font-comic text-base font-black text-black leading-tight mb-1 group-hover:text-red-700 transition-colors">
                        ► {choice.text}
                      </span>
                      <div className="flex flex-wrap gap-2 text-xs font-comic font-bold mt-1">
                        {choice.modifiers.rto_hours && <span className="bg-red-500 text-white px-1.5 py-0.5 border border-black">RTO: {choice.modifiers.rto_hours}h</span>}
                        {choice.modifiers.reputation_percent && <span className="bg-black text-yellow-300 px-1.5 py-0.5 border border-black">REP: {choice.modifiers.reputation_percent}%</span>}
                        {choice.modifiers.financial_loss_dollars && <span className="bg-red-600 text-yellow-300 px-1.5 py-0.5 border border-black">LOSS: +{formatCurrency(choice.modifiers.financial_loss_dollars)}</span>}
                        {choice.modifiers.data_loss_hours && <span className="bg-cyan-400 text-black px-1.5 py-0.5 border border-black">DATA: {choice.modifiers.data_loss_hours}h</span>}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </section>
        </div>

        {/* Right Panel: Logs */}
        <div className="col-span-1 md:col-span-4 flex flex-col gap-2 min-h-0">
          <section className="flex-1 bg-white border-4 border-black flex flex-col overflow-hidden shadow-[6px_6px_0px_#000]">
            <div className="p-2.5 border-b-3 border-black bg-yellow-300 flex justify-between items-center flex-shrink-0">
              <span className="font-comic text-sm font-black uppercase text-black">COMMAND LOG RESTRUCTURING</span>
              <span className="font-comic text-xs text-black bg-white px-2 py-0.5 border border-black font-bold flex items-center gap-1">
                <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div> LIVE
              </span>
            </div>
            <div className="flex-1 p-3 overflow-y-auto custom-scrollbar text-xs space-y-2 font-mono relative bg-slate-900 text-slate-200">
              <AnimatePresence initial={false}>
                {gameState.logs.map((log, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex gap-2 relative z-10 ${
                      log.startsWith('>') ? 'text-cyan-300 mt-2 border-t border-slate-800 pt-2 font-bold' : 
                      log.includes('IMPACT') ? 'text-yellow-300' : 
                      'text-slate-300'
                    }`}
                  >
                    {log.startsWith('>') ? (
                      <>
                        <span className="text-slate-500">[{idx.toString().padStart(3, '0')}]</span>
                        <span className="text-yellow-300 uppercase font-comic">CMD</span>
                        <span className="flex-1"><TypewriterText text={log.replace('> COMMAND: ', '')} delay={10} /></span>
                      </>
                    ) : log.includes('IMPACT') ? (
                      <>
                        <span className="text-slate-500">[{idx.toString().padStart(3, '0')}]</span>
                        <span className="text-red-400 uppercase font-comic">IMP</span>
                        <span className="flex-1"><TypewriterText text={log.replace('[IMPACT] ', '')} delay={10} /></span>
                      </>
                    ) : (
                      <>
                        <span className="text-slate-500">[{idx.toString().padStart(3, '0')}]</span>
                        <span className="text-cyan-400 uppercase font-comic">SYS</span>
                        <span className="flex-1"><TypewriterText text={log.replace('[SYS_INIT] ', '')} delay={10} /></span>
                      </>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={logsEndRef} />
            </div>
          </section>
          
          <section className="h-44 bg-white border-4 border-black p-2.5 flex-shrink-0 flex flex-col shadow-[6px_6px_0px_#000]">
            <span className="font-comic text-xs font-black uppercase text-black mb-1.5 block">RECOVERY TELEMETRY CHART</span>
            <div className="flex-1 w-full h-full min-h-0 bg-yellow-50 border border-black p-1">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={gameState.history || []} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" vertical={false} />
                  <XAxis dataKey="step" tick={{ fontSize: 9, fill: '#000', fontWeight: 'bold' }} axisLine={{ stroke: '#000' }} tickLine={false} />
                  <YAxis yAxisId="left" tick={{ fontSize: 9, fill: '#000', fontWeight: 'bold' }} axisLine={{ stroke: '#000' }} tickLine={false} domain={[0, 48]} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 9, fill: '#000', fontWeight: 'bold' }} axisLine={{ stroke: '#000' }} tickLine={false} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fef08a', border: '2px solid #000', borderRadius: '0px', fontSize: '11px', fontWeight: 'bold' }}
                    labelStyle={{ color: '#000', fontWeight: 'bold', marginBottom: '4px' }}
                  />
                  <Line yAxisId="left" type="monotone" dataKey="rto" stroke="#dc2626" strokeWidth={3} dot={{ r: 3, fill: '#dc2626', stroke: '#000', strokeWidth: 1 }} activeDot={{ r: 5 }} name="RTO (h)" />
                  <Line yAxisId="right" type="stepAfter" dataKey="reputation" stroke="#2563eb" strokeWidth={3} dot={{ r: 3, fill: '#2563eb', stroke: '#000', strokeWidth: 1 }} activeDot={{ r: 5 }} name="Reputation (%)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

      </main>
    </div>
  );
}
