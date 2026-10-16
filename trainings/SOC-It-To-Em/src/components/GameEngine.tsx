import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Activity, DollarSign, Target, Mail, History, ChevronRight, FileText, User, HelpCircle, Zap, Flame, Award, AlertTriangle } from 'lucide-react';
import { GameState, Choice } from '../types';
import { narrativeNodes } from '../data/narrative';
import AuditorReportCard from './AuditorReportCard';
import TutorialTour from './TutorialTour';
import HowToPlayModal from './HowToPlayModal';
import { validateNarrativeNodes } from '../utils/validateNodes';

const INITIAL_STATE: GameState = {
  compliance: 20,
  engineering: 100,
  budget: 50000,
  salesPressure: 0,
  currentNodeId: 'start',
  turnCount: 0,
  flags: {},
  history: [],
};

export default function GameEngine() {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem('grcp_save_state');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse save", e);
      }
    }
    return INITIAL_STATE;
  });
  const [activeTab, setActiveTab] = useState<'evidence' | 'history'>('evidence');
  const [howToPlayOpen, setHowToPlayOpen] = useState(false);
  
  const currentNode = narrativeNodes[gameState.currentNodeId];

  useEffect(() => {
    validateNarrativeNodes();
  }, []);

  useEffect(() => {
    localStorage.setItem('grcp_save_state', JSON.stringify(gameState));
  }, [gameState]);

  const handleChoice = (choice: Choice) => {
    if (choice.next_node_id === 'start') {
      localStorage.removeItem('grcp_save_state');
      setGameState(INITIAL_STATE);
      setActiveTab('evidence');
      return;
    }

    setGameState((prev) => {
      const nextCompliance = Math.min(100, Math.max(0, prev.compliance + (choice.modifiers.compliance || 0)));
      const nextEngineering = Math.min(100, Math.max(0, prev.engineering + (choice.modifiers.engineering || 0)));
      const nextBudget = Math.max(0, prev.budget + (choice.modifiers.budget || 0));
      const basePressureIncrease = 5;
      const nextSalesPressure = Math.min(100, Math.max(0, prev.salesPressure + basePressureIncrease + (choice.modifiers.salesPressure || 0)));

      let nextNodeId = choice.next_node_id;
      if (nextNodeId === 'evaluate_end') {
        if (nextEngineering <= 20) {
          nextNodeId = 'ending_mutiny';
        } else if (nextCompliance >= 80) {
          nextNodeId = 'ending_unqualified';
        } else if (nextCompliance >= 50) {
          nextNodeId = 'ending_qualified';
        } else {
          nextNodeId = 'ending_adverse';
        }
      }
      
      const newFlags = { ...prev.flags, ...(choice.set_flags || {}) };
      
      const historyEntry = {
        turn: prev.turnCount,
        text: narrativeNodes[prev.currentNodeId].narrative_text.split('\n\n')[0],
        choice: choice.text
      };

      return {
        compliance: nextCompliance,
        engineering: nextEngineering,
        budget: nextBudget,
        salesPressure: nextSalesPressure,
        currentNodeId: nextNodeId,
        turnCount: prev.turnCount + 1,
        flags: newFlags,
        history: [...prev.history, historyEntry],
      };
    });
  };

  const paragraphs = currentNode.narrative_text.split('\n\n');
  const isEnding = gameState.currentNodeId.startsWith('ending_');
  
  const availableChoices = currentNode.choices.filter(choice => {
    if (!choice.require_flags) return true;
    for (const [flag, value] of Object.entries(choice.require_flags)) {
      if (!!gameState.flags[flag] !== value) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-halftone text-slate-900 font-sans flex flex-col overflow-hidden selection:bg-yellow-300 selection:text-black">
      <TutorialTour />
      <HowToPlayModal isOpen={howToPlayOpen} onClose={() => setHowToPlayOpen(false)} />

      {/* Comic Header / Top Banner */}
      <header className="bg-yellow-400 border-b-4 border-black px-4 md:px-8 py-3 shrink-0 shadow-[0_4px_0_0_#000] z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Logo & Issue Badge */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-rose-500 border-3 border-black rounded-lg flex items-center justify-center font-heading text-white shadow-[3px_3px_0_0_#000] transform -rotate-3 hover:rotate-0 transition-transform">
              <ShieldCheck className="w-8 h-8 text-white drop-shadow-[2px_2px_0_#000]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-black text-yellow-300 text-[10px] font-heading px-1.5 py-0.5 uppercase tracking-wider rounded border border-yellow-400">
                  ISSUE #{gameState.turnCount + 1}
                </span>
                <span className="bg-cyan-400 text-black text-[10px] font-heading px-1.5 py-0.5 uppercase tracking-wider rounded border border-black shadow-[1px_1px_0_0_#000]">
                  GRAPHIC NOVEL
                </span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <h1 className="text-xl md:text-2xl font-heading tracking-wider uppercase text-black drop-shadow-[1px_1px_0_#fff]">
                  SOC IT TO 'EM
                </h1>
                <button 
                  onClick={() => setHowToPlayOpen(true)}
                  className="bg-white border-2 border-black p-1 hover:bg-cyan-300 shadow-[2px_2px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center gap-1 text-xs font-heading"
                  title="How to Play"
                >
                  <HelpCircle size={15} className="text-black" />
                  <span className="hidden sm:inline">RULES!</span>
                </button>
              </div>
            </div>
          </div>

          {/* Metrics Gauges */}
          <div className="grid grid-cols-2 md:flex gap-2 md:gap-4">
            <ComicMetricItem 
              icon={<ShieldCheck size={14} className="stroke-[3]" />} 
              label="COMPLIANCE" 
              value={gameState.compliance} 
              type="progress" 
              colorTheme="emerald" 
            />
            <ComicMetricItem 
              icon={<Activity size={14} className="stroke-[3]" />} 
              label="ENG BANDWIDTH" 
              value={gameState.engineering} 
              type="progress" 
              colorTheme="cyan" 
            />
            <ComicMetricItem 
              icon={<DollarSign size={14} className="stroke-[3]" />} 
              label="BUDGET" 
              value={gameState.budget} 
              type="budget" 
              colorTheme="emerald" 
              isCurrency={true} 
            />
            <ComicMetricItem 
              icon={<Target size={14} className="stroke-[3]" />} 
              label="SALES PRESSURE" 
              value={gameState.salesPressure} 
              type="pulse" 
              colorTheme="rose" 
            />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-1 overflow-hidden flex-col lg:flex-row">
        
        {/* Narrative Panel (Left/Center) */}
        <section className="flex-1 flex flex-col p-4 md:p-8 justify-between overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={gameState.currentNodeId}
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -15 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex flex-col max-w-4xl w-full mx-auto"
            >
              {/* Scenario Header Tag */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-2 bg-yellow-300 border-3 border-black px-3 py-1 shadow-[3px_3px_0_0_#000] transform -rotate-1">
                  <Zap className="w-4 h-4 text-black fill-yellow-400" />
                  <span className="font-heading text-sm text-black tracking-wider uppercase">
                    PANEL {gameState.turnCount + 1}: AUDIT CHRONICLES
                  </span>
                </div>
                <div className="bg-white border-2 border-black px-2 py-0.5 text-[11px] font-mono font-bold text-slate-800 shadow-[2px_2px_0_0_#000]">
                  SCENARIO_REF: {currentNode.id}
                </div>
              </div>

              {/* Main Narrative Speech Panel */}
              <div className="relative bg-white border-4 border-black p-6 md:p-8 mb-6 shadow-[8px_8px_0_0_#000] speech-bubble-tail">
                
                {/* Comic Caption Box */}
                <div className="absolute -top-4 left-6 bg-rose-500 border-2 border-black text-white font-heading text-xs px-3 py-0.5 tracking-wider uppercase shadow-[2px_2px_0_0_#000] transform rotate-1">
                  MEANWHILE IN GRC HEADQUARTERS...
                </div>

                <h2 className="text-xl md:text-2xl font-comic font-bold text-black leading-snug mt-2 mb-4">
                  "{paragraphs[0]}"
                </h2>

                {paragraphs.length > 1 && (
                  <div className="text-base text-slate-800 leading-relaxed space-y-3 font-comic font-semibold border-t-2 border-dashed border-slate-300 pt-4">
                    {paragraphs.slice(1).map((p, i) => (
                      <p key={i} className="bg-amber-50/60 p-3 border-l-4 border-yellow-400">
                        {p}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* Auditor Final Report Card (When story reaches an ending) */}
              {isEnding && <AuditorReportCard gameState={gameState} />}

              {/* Action / Decision Title Badge */}
              {!isEnding && (
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-rose-500 text-white font-heading text-base px-3 py-0.5 border-2 border-black shadow-[2px_2px_0_0_#000] uppercase tracking-wider transform -rotate-1">
                    CHOOSE YOUR ACTION!
                  </span>
                  <div className="h-0.5 flex-1 bg-black"></div>
                </div>
              )}

              {/* Choice Buttons Panel */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mt-auto mb-4">
                {availableChoices.map((choice, index) => {
                  const compMod = choice.modifiers.compliance || 0;
                  const engMod = choice.modifiers.engineering || 0;
                  const isRisky = compMod < 0 || engMod < 0;

                  return (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.01, x: -2, y: -2 }}
                      whileTap={{ scale: 0.99, x: 2, y: 2 }}
                      onClick={() => handleChoice(choice)}
                      className={`group relative p-5 bg-white border-3 border-black text-left cursor-pointer shadow-[5px_5px_0_0_#000] hover:shadow-[8px_8px_0_0_#000] transition-all flex flex-col justify-between ${
                        isRisky ? 'hover:bg-rose-50' : 'hover:bg-cyan-50'
                      }`}
                    >
                      <div>
                        {/* Option Tag */}
                        <div className="flex items-center justify-between mb-2">
                          <span className="bg-yellow-300 border-2 border-black text-black font-heading text-xs px-2 py-0.5 uppercase tracking-wider shadow-[1px_1px_0_0_#000]">
                            OPTION {index + 1}
                          </span>
                          <ChevronRight className="w-5 h-5 text-black transform group-hover:translate-x-1.5 transition-transform stroke-[3]" />
                        </div>
                        
                        {/* Choice Text */}
                        <div className="text-base text-black font-comic font-bold leading-snug mb-3">
                          {choice.text}
                        </div>
                      </div>

                      {/* Stat Modifiers Badges */}
                      <div className="mt-3 flex flex-wrap gap-1.5 pt-2 border-t-2 border-slate-200">
                        {Object.entries(choice.modifiers).map(([key, val]) => {
                          if (val === 0 || val === undefined) return null;
                          
                          const label = {
                            compliance: 'Compliance',
                            engineering: 'Eng',
                            budget: 'Budget',
                            salesPressure: 'Sales Pressure'
                          }[key] || key;

                          let colorStyle = 'bg-slate-100 text-slate-800 border-black';
                          if (key === 'compliance' || key === 'engineering') {
                            colorStyle = val > 0 ? 'bg-emerald-300 text-black border-black' : 'bg-rose-300 text-black border-black';
                          } else if (key === 'salesPressure') {
                            colorStyle = val > 0 ? 'bg-rose-300 text-black border-black' : 'bg-cyan-300 text-black border-black';
                          } else if (key === 'budget') {
                            colorStyle = val < 0 ? 'bg-amber-300 text-black border-black' : 'bg-emerald-300 text-black border-black';
                          }

                          const displayVal = key === 'budget' 
                            ? `${val < 0 ? '-' : '+'}$${Math.abs(val)}` 
                            : `${val > 0 ? '+' : ''}${val}%`;

                          return (
                            <span key={key} className={`text-xs font-mono font-bold px-2 py-0.5 border-2 ${colorStyle} shadow-[1px_1px_0_0_#000]`}>
                              {displayVal} {label}
                            </span>
                          );
                        })}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Secret Dossier & Evidence Panel (Right Sidebar) */}
        <aside className="w-full lg:w-[340px] bg-yellow-50 border-t-4 lg:border-t-0 lg:border-l-4 border-black flex flex-col shrink-0 shadow-[-4px_0_0_0_#000]">
          
          {/* Header & Tabs */}
          <div className="p-3 bg-yellow-400 border-b-4 border-black flex items-center justify-between shrink-0">
            <div className="flex gap-2">
              <button 
                onClick={() => setActiveTab('evidence')}
                className={`flex items-center gap-1.5 font-heading text-xs px-3 py-1.5 border-2 border-black tracking-wider uppercase transition-all ${
                  activeTab === 'evidence' 
                    ? 'bg-white text-black shadow-[2px_2px_0_0_#000] -translate-y-0.5' 
                    : 'bg-yellow-200 text-slate-800 hover:bg-white'
                }`}
              >
                <Mail size={14} className="stroke-[2.5]" />
                EVIDENCE
              </button>
              <button 
                onClick={() => setActiveTab('history')}
                className={`flex items-center gap-1.5 font-heading text-xs px-3 py-1.5 border-2 border-black tracking-wider uppercase transition-all ${
                  activeTab === 'history' 
                    ? 'bg-white text-black shadow-[2px_2px_0_0_#000] -translate-y-0.5' 
                    : 'bg-yellow-200 text-slate-800 hover:bg-white'
                }`}
              >
                <History size={14} className="stroke-[2.5]" />
                HISTORY
              </button>
            </div>
            {activeTab === 'evidence' && currentNode.evidence_content && (
              <span className="bg-rose-500 text-white font-heading text-xs w-6 h-6 rounded-full flex items-center justify-center border-2 border-black shadow-[1px_1px_0_0_#000] animate-bounce">
                !
              </span>
            )}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto max-h-[320px] lg:max-h-none p-4">
            <AnimatePresence mode="wait">
              {activeTab === 'evidence' ? (
                currentNode.evidence_content ? (
                  <motion.div
                    key={gameState.currentNodeId + '-evidence'}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white border-3 border-black p-4 shadow-[4px_4px_0_0_#000] relative"
                  >
                    {/* Stamp */}
                    <div className="absolute top-2 right-2 border-2 border-rose-600 text-rose-600 font-heading text-[10px] px-1.5 py-0.5 tracking-widest uppercase transform rotate-6 pointer-events-none">
                      TOP SECRET
                    </div>

                    <div className="border-b-2 border-black pb-2 mb-3">
                      <span className="text-xs font-heading text-slate-500 uppercase tracking-wider block">DISPATCH SUBJECT:</span>
                      <h3 className="text-sm font-comic font-bold text-black leading-tight">
                        {currentNode.evidence_content.subject}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 mb-3 bg-amber-50 p-2 border-2 border-black">
                      <div className="w-8 h-8 rounded-full bg-cyan-400 border-2 border-black flex items-center justify-center font-heading text-black shadow-[1px_1px_0_0_#000]">
                        <User size={16} />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs font-comic font-bold text-black truncate">{currentNode.evidence_content.sender}</p>
                        <p className="text-[10px] font-mono text-slate-600 truncate">&lt;{currentNode.evidence_content.sender.replace(/\s+/g, '.').toLowerCase()}@internal.sys&gt;</p>
                      </div>
                    </div>

                    <div className="bg-yellow-50 border-2 border-black p-3 text-xs font-comic text-slate-900 leading-relaxed whitespace-pre-wrap">
                      {currentNode.evidence_content.body}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="empty-evidence"
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="p-8 text-center bg-white border-3 border-black text-slate-500 font-heading text-sm uppercase shadow-[4px_4px_0_0_#000]"
                  >
                    NO ACTIVE EVIDENCE DOSSIER FOR THIS PANEL
                  </motion.div>
                )
              ) : (
                <motion.div
                  key="history-content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                >
                  {gameState.history.length === 0 ? (
                    <div className="p-8 text-center bg-white border-3 border-black text-slate-500 font-heading text-sm uppercase shadow-[4px_4px_0_0_#000]">
                      CHRONICLES ARE EMPTY
                    </div>
                  ) : (
                    [...gameState.history].reverse().map((entry, idx) => (
                      <div key={idx} className="bg-white border-3 border-black p-3 shadow-[3px_3px_0_0_#000]">
                        <div className="flex items-center justify-between mb-1">
                          <span className="bg-black text-yellow-300 font-heading text-[10px] px-1.5 py-0.2 uppercase">
                            TURN {entry.turn + 1}
                          </span>
                        </div>
                        <p className="text-slate-900 font-comic font-semibold text-xs mb-2 line-clamp-2">
                          "{entry.text}"
                        </p>
                        <div className="text-xs font-comic font-bold text-black bg-cyan-200 border-2 border-black p-1.5">
                          ↳ CHOICE: {entry.choice}
                        </div>
                      </div>
                    ))
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Status Footer */}
          <div className="p-3 bg-yellow-300 border-t-4 border-black shrink-0">
            <div className="flex items-center justify-between mb-1">
              <span className="font-heading text-xs text-black uppercase">AUDIT ENGINE STATUS</span>
              <span className="bg-emerald-400 text-black border border-black font-heading text-[10px] px-1">ONLINE</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono font-bold">
              <div className="bg-white border-2 border-black p-1 text-center">DR: ACTIVE</div>
              <div className="bg-white border-2 border-black p-1 text-center">BCP: READY</div>
            </div>
          </div>
        </aside>
      </main>

      {/* Bottom Footer */}
      <footer className="h-8 bg-black text-white font-heading text-xs px-4 flex items-center justify-between shrink-0 border-t-2 border-yellow-400">
        <div className="tracking-widest truncate mr-4">SOC IT TO 'EM • THE SOC 2 COMPLIANCE COMIC NOVEL</div>
        <div className="text-yellow-400 hidden sm:block">COLLECTOR'S EDITION</div>
      </footer>
    </div>
  );
}

// Sub-components

interface ComicMetricItemProps {
  label: string;
  value: number;
  type: 'progress' | 'budget' | 'pulse';
  colorTheme: 'emerald' | 'cyan' | 'amber' | 'rose';
  isCurrency?: boolean;
  icon?: React.ReactNode;
}

function ComicMetricItem({ label, value, type, colorTheme, isCurrency, icon }: ComicMetricItemProps) {
  const displayValue = isCurrency ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value) : `${value}%`;
  
  const barColor = {
    emerald: 'bg-emerald-400',
    cyan: 'bg-cyan-400',
    amber: 'bg-amber-400',
    rose: 'bg-rose-500'
  }[colorTheme];

  return (
    <div className="bg-white border-2 border-black p-1.5 shadow-[2px_2px_0_0_#000] flex flex-col justify-between min-w-[120px]">
      <div className="flex items-center gap-1 text-[10px] font-heading text-black tracking-wider uppercase">
        {icon}
        <span className="truncate">{label}</span>
      </div>
      <div className="flex items-center justify-between gap-2 mt-1">
        {type === 'progress' && (
          <div className="flex-1 h-3 bg-slate-100 border-2 border-black overflow-hidden relative">
            <motion.div 
              className={`h-full ${barColor}`}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        )}
        <span className="text-xs font-mono font-bold text-black">{displayValue}</span>
      </div>
    </div>
  );
}
