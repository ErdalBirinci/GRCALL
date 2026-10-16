import React, { useState } from 'react';
import { ScrollText, ChevronUp, ChevronDown, CheckCircle2, XCircle, AlertTriangle, Zap, Trash2, Filter, Camera, Bookmark, RotateCcw, Clock, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface MissionLogEntry {
  id: string;
  timestamp: string;
  phase: number;
  phaseTitle: string;
  type: 'success' | 'error' | 'warning' | 'info';
  action: string;
  feedback: string;
  details?: string;
}

export interface GameSnapshot {
  id: string;
  timestamp: string;
  phase: number;
  phaseTitle: string;
  score: number;
  morale: number;
  logCount: number;
}

interface MissionLogProps {
  entries: MissionLogEntry[];
  currentPhase: number;
  onClearLog: () => void;
  snapshots: GameSnapshot[];
  onTakeSnapshot: () => void;
  onRestoreSnapshot: (snapshot: GameSnapshot) => void;
  onDeleteSnapshot: (id: string) => void;
}

export function MissionLog({ 
  entries, 
  currentPhase, 
  onClearLog, 
  snapshots = [], 
  onTakeSnapshot, 
  onRestoreSnapshot, 
  onDeleteSnapshot 
}: MissionLogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'feed' | 'snapshots'>('feed');
  const [filter, setFilter] = useState<'all' | 'current' | 'success' | 'error'>('all');
  const [justSaved, setJustSaved] = useState(false);

  const filteredEntries = entries.filter(e => {
    if (filter === 'current') return e.phase === currentPhase;
    if (filter === 'success') return e.type === 'success';
    if (filter === 'error') return e.type === 'error' || e.type === 'warning';
    return true;
  });

  const currentPhaseCount = entries.filter(e => e.phase === currentPhase).length;

  const handleSnapshotClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onTakeSnapshot();
    setJustSaved(true);
    if (!isOpen) setIsOpen(true);
    setActiveTab('snapshots');
    setTimeout(() => setJustSaved(false), 2500);
  };

  return (
    <div className="w-full shrink-0 mt-3 print-hidden">
      {/* Collapsible Container Panel */}
      <div className="bg-white comic-panel overflow-hidden transition-all duration-200">
        
        {/* Header Bar */}
        <div 
          onClick={() => setIsOpen(!isOpen)}
          className="bg-yellow-300 hover:bg-yellow-400 p-3 border-b-2 border-black flex items-center justify-between cursor-pointer select-none transition-colors"
          role="button"
          aria-expanded={isOpen}
          aria-label="Toggle Mission Log"
        >
          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="w-8 h-8 bg-rose-500 text-yellow-300 rounded-lg border-2 border-black flex items-center justify-center font-bangers shadow-[2px_2px_0px_0px_#000]">
              <ScrollText size={18} />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bangers text-lg md:text-xl text-black tracking-wide uppercase">
                MISSION LOG & AUDIT FEED
              </h3>
              <span className="bg-rose-500 text-white font-bangers text-xs px-2 py-0.5 rounded-md border border-black shadow-[1px_1px_0px_0px_#000]">
                {entries.length} {entries.length === 1 ? 'ACTION' : 'ACTIONS'}
              </span>
              {snapshots.length > 0 && (
                <span className="bg-cyan-300 text-black font-bangers text-xs px-2 py-0.5 rounded-md border border-black shadow-[1px_1px_0px_0px_#000]">
                  {snapshots.length} {snapshots.length === 1 ? 'SNAPSHOT' : 'SNAPSHOTS'}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Take Snapshot Quick Button in Header */}
            <button
              onClick={handleSnapshotClick}
              className="bg-rose-500 hover:bg-rose-600 text-yellow-300 border-2 border-black font-bangers text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-[2px_2px_0px_0px_#000] comic-button"
              title="Bookmark current game state snapshot"
            >
              <Camera size={14} />
              <span className="hidden sm:inline">TAKE SNAPSHOT</span>
            </button>

            <div className="w-7 h-7 bg-white border-2 border-black rounded-lg flex items-center justify-center text-black font-bold shadow-[2px_2px_0px_0px_#000]">
              {isOpen ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
            </div>
          </div>
        </div>

        {/* Collapsible Content Area */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-yellow-50/70 p-3 md:p-4 border-t-2 border-black"
            >
              {/* Tab Navigation: Log Feed vs Audit Snapshots */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b-2 border-black">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('feed')}
                    className={`font-bangers text-xs md:text-sm px-3 py-1.5 rounded-xl border-2 border-black flex items-center gap-1.5 transition-all ${
                      activeTab === 'feed'
                        ? 'bg-rose-500 text-white shadow-[2px_2px_0px_0px_#000]'
                        : 'bg-white text-black hover:bg-yellow-200'
                    }`}
                  >
                    <ScrollText size={16} />
                    <span>LOG FEED ({entries.length})</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('snapshots')}
                    className={`font-bangers text-xs md:text-sm px-3 py-1.5 rounded-xl border-2 border-black flex items-center gap-1.5 transition-all ${
                      activeTab === 'snapshots'
                        ? 'bg-rose-500 text-white shadow-[2px_2px_0px_0px_#000]'
                        : 'bg-white text-black hover:bg-yellow-200'
                    }`}
                  >
                    <Bookmark size={16} />
                    <span>AUDIT SNAPSHOTS ({snapshots.length})</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {justSaved && (
                    <span className="font-bangers text-xs bg-emerald-400 text-black border border-black px-2 py-1 rounded animate-bounce shadow-[1px_1px_0px_0px_#000]">
                      <Sparkles size={12} className="inline mr-1" /> SNAPSHOT BOOKMARKED!
                    </span>
                  )}

                  {activeTab === 'feed' && entries.length > 0 && (
                    <button
                      onClick={(e) => { e.stopPropagation(); onClearLog(); }}
                      className="font-bangers text-xs bg-white hover:bg-rose-100 text-rose-600 border-2 border-black px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-[2px_2px_0px_0px_#000] comic-button"
                      title="Clear Mission Log Feed"
                    >
                      <Trash2 size={14} />
                      <span>CLEAR LOG</span>
                    </button>
                  )}
                </div>
              </div>

              {/* TAB 1: LOG FEED VIEW */}
              {activeTab === 'feed' && (
                <div>
                  {/* Filter sub-bar */}
                  <div className="flex items-center gap-1.5 flex-wrap mb-3">
                    <span className="font-bangers text-xs text-black uppercase flex items-center gap-1 mr-1">
                      <Filter size={14} /> FILTER:
                    </span>
                    {[
                      { id: 'all', label: 'ALL ACTIONS' },
                      { id: 'current', label: `ACT ${currentPhase} ONLY` },
                      { id: 'success', label: 'VICTORIES' },
                      { id: 'error', label: 'ERRORS / WARNINGS' },
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={(e) => { e.stopPropagation(); setFilter(tab.id as any); }}
                        className={`font-bangers text-xs px-2.5 py-1 rounded-lg border-2 border-black transition-all ${
                          filter === tab.id
                            ? 'bg-yellow-300 text-black font-extrabold shadow-[2px_2px_0px_0px_#000]'
                            : 'bg-white text-black hover:bg-yellow-100'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Log Feed Items List */}
                  <div className="max-h-60 overflow-y-auto pr-1 space-y-2">
                    {filteredEntries.length > 0 ? (
                      filteredEntries.map(entry => {
                        const isSuccess = entry.type === 'success';
                        const isError = entry.type === 'error';
                        const isWarning = entry.type === 'warning';

                        return (
                          <div
                            key={entry.id}
                            className={`p-3 rounded-xl border-2 border-black flex flex-col md:flex-row items-start md:items-center justify-between gap-2 shadow-[2px_2px_0px_0px_#000] ${
                              isSuccess
                                ? 'bg-emerald-100'
                                : isError
                                ? 'bg-rose-100'
                                : isWarning
                                ? 'bg-amber-100'
                                : 'bg-white'
                            }`}
                          >
                            <div className="flex items-start gap-2.5 flex-1">
                              <div className={`w-7 h-7 rounded-lg border-2 border-black flex items-center justify-center shrink-0 mt-0.5 ${
                                isSuccess
                                  ? 'bg-emerald-400 text-black'
                                  : isError
                                  ? 'bg-rose-500 text-white'
                                  : isWarning
                                  ? 'bg-amber-400 text-black'
                                  : 'bg-cyan-300 text-black'
                              }`}>
                                {isSuccess && <CheckCircle2 size={16} />}
                                {isError && <XCircle size={16} />}
                                {isWarning && <AlertTriangle size={16} />}
                                {!isSuccess && !isError && !isWarning && <Zap size={16} />}
                              </div>

                              <div className="flex-1">
                                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                                  <span className="font-bangers text-xs bg-yellow-300 border border-black px-1.5 rounded uppercase">
                                    ACT {entry.phase}
                                  </span>
                                  <span className="font-bangers text-sm text-black uppercase tracking-wide">
                                    {entry.action}
                                  </span>
                                  <span className="text-[10px] font-bold text-slate-500 ml-auto">
                                    {entry.timestamp}
                                  </span>
                                </div>
                                <p className="text-xs font-bold text-black leading-snug">
                                  "{entry.feedback}"
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-6 text-black font-bangers text-base bg-white border-2 border-black border-dashed rounded-xl p-4">
                        {entries.length === 0 ? (
                          <p>NO MISSION ACTIONS RECORDED YET. TAKE ACTION IN THE CURRENT CHAPTER!</p>
                        ) : (
                          <p>NO LOG ENTRIES MATCH THE SELECTED FILTER.</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: AUDIT SNAPSHOTS VIEW */}
              {activeTab === 'snapshots' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-yellow-200 border-2 border-black rounded-xl p-2.5">
                    <p className="font-bangers text-xs text-black uppercase">
                      BOOKMARKED AUDIT PATHS ({snapshots.length})
                    </p>
                    <button
                      onClick={handleSnapshotClick}
                      className="bg-rose-500 hover:bg-rose-600 text-white font-bangers text-xs px-3 py-1 rounded-lg border-2 border-black flex items-center gap-1 shadow-[2px_2px_0px_0px_#000] comic-button"
                    >
                      <Camera size={14} />
                      <span>TAKE NEW SNAPSHOT</span>
                    </button>
                  </div>

                  <div className="max-h-60 overflow-y-auto pr-1 space-y-2">
                    {snapshots.length > 0 ? (
                      snapshots.map((snap, idx) => (
                        <div
                          key={snap.id}
                          className="p-3 bg-white border-2 border-black rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3 shadow-[2px_2px_0px_0px_#000]"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-cyan-300 text-black border-2 border-black rounded-lg flex items-center justify-center font-bangers text-lg shadow-[1px_1px_0px_0px_#000]">
                              #{idx + 1}
                            </div>

                            <div>
                              <div className="flex items-center gap-2 flex-wrap mb-0.5">
                                <span className="font-bangers text-xs bg-rose-500 text-white border border-black px-1.5 rounded uppercase">
                                  ACT {snap.phase}: {snap.phaseTitle}
                                </span>
                                <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
                                  <Clock size={11} /> {snap.timestamp}
                                </span>
                              </div>

                              <div className="flex items-center gap-3 font-bangers text-xs text-black">
                                <span>SCORE: <span className="text-rose-600">{snap.score} PTS</span></span>
                                <span>MORALE: <span className="text-rose-600">{snap.morale}%</span></span>
                                <span className="text-slate-600">({snap.logCount} ACTIONS LOGGED)</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 self-end md:self-center">
                            <button
                              onClick={() => onRestoreSnapshot(snap)}
                              className="bg-cyan-300 hover:bg-cyan-400 text-black font-bangers text-xs px-2.5 py-1 rounded-lg border-2 border-black flex items-center gap-1 shadow-[2px_2px_0px_0px_#000] comic-button"
                              title="Restore this saved game snapshot state"
                            >
                              <RotateCcw size={14} />
                              <span>RESTORE PATH</span>
                            </button>

                            <button
                              onClick={() => onDeleteSnapshot(snap.id)}
                              className="bg-white hover:bg-rose-100 text-rose-600 font-bangers text-xs p-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] comic-button"
                              title="Delete snapshot"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-6 text-black font-bangers text-base bg-white border-2 border-black border-dashed rounded-xl p-4">
                        <p>NO AUDIT SNAPSHOTS BOOKMARKED YET.</p>
                        <p className="text-xs text-slate-600 mt-1">CLICK 'TAKE SNAPSHOT' TO SAVE YOUR CURRENT GAME MILESTONE!</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

