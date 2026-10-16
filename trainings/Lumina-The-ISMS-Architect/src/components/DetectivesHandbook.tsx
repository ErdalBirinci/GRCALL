import React, { useState, useEffect } from 'react';
import { Search, X, BookOpen, Users, ShieldAlert, Award, Sparkles, HelpCircle, Bookmark, Compass, Lightbulb, FileText, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import handbookData from '../data/handbookData.json';

interface DetectivesHandbookProps {
  currentPhase: number;
  isOpen: boolean;
  onClose: () => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  BookOpen,
  Users,
  ShieldAlert,
  Search,
  Award
};

export function DetectivesHandbook({ currentPhase, isOpen, onClose }: DetectivesHandbookProps) {
  const [selectedPhase, setSelectedPhase] = useState<number>(currentPhase <= 5 ? currentPhase : 1);
  const [searchQuery, setSearchQuery] = useState('');

  // Sync tab with active phase when modal opens
  useEffect(() => {
    if (currentPhase >= 1 && currentPhase <= 5) {
      setSelectedPhase(currentPhase);
    }
  }, [currentPhase, isOpen]);

  if (!isOpen) return null;

  const currentPhaseData = handbookData.phases.find(p => p.phase === selectedPhase) || handbookData.phases[0];

  // Filter tips across all phases or current phase based on search query
  const allTips = handbookData.phases.flatMap(p => p.tips.map(t => ({ ...t, phase: p.phase, phaseTitle: p.title })));
  
  const filteredTips = searchQuery.trim()
    ? allTips.filter(t => 
        t.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.definition.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.detectiveNote.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : currentPhaseData.tips.map(t => ({ ...t, phase: currentPhaseData.phase, phaseTitle: currentPhaseData.title }));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.2 }}
          className="bg-yellow-50 comic-panel w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-[8px_8px_0px_0px_#000] relative border-4 border-black"
          role="dialog"
          aria-modal="true"
          aria-label="Detective's Handbook"
        >
          {/* Header Banner */}
          <div className="bg-yellow-300 p-3 md:p-4 border-b-4 border-black flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-rose-500 text-yellow-300 rounded-xl border-3 border-black flex items-center justify-center font-bangers text-2xl shadow-[2px_2px_0px_0px_#000] -rotate-3">
                <Compass size={28} />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-bangers text-2xl md:text-3xl text-black tracking-wide uppercase">
                    DETECTIVE'S ISMS HANDBOOK
                  </h2>
                  <span className="bg-rose-500 text-white font-bangers text-xs px-2 py-0.5 rounded border border-black uppercase shadow-[1px_1px_0px_0px_#000]">
                    CONFIDENTIAL
                  </span>
                </div>
                <p className="text-xs font-extrabold text-black uppercase tracking-wider">
                  FIELD GUIDE & CHEATSHEET FOR ACT {currentPhase}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="bg-white hover:bg-rose-100 text-rose-600 font-bangers text-sm px-3 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] comic-button flex items-center gap-1"
            >
              <X size={18} />
              <span>CLOSE HANDBOOK</span>
            </button>
          </div>

          {/* Search & Phase Selector Bar */}
          <div className="p-3 md:p-4 bg-white border-b-2 border-black flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search terms, ISO clauses, or notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-yellow-50 border-2 border-black rounded-xl pl-9 pr-3 py-1.5 font-bold text-xs text-black placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500 shadow-[2px_2px_0px_0px_#000]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-black text-xs font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Act Navigation Buttons */}
            {!searchQuery && (
              <div className="flex items-center gap-1.5 flex-wrap w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                {handbookData.phases.map(p => {
                  const isCurrentGamePhase = p.phase === currentPhase;
                  const isSelected = p.phase === selectedPhase;

                  return (
                    <button
                      key={p.phase}
                      onClick={() => setSelectedPhase(p.phase)}
                      className={`font-bangers text-xs px-2.5 py-1 rounded-xl border-2 border-black transition-all flex items-center gap-1 relative ${
                        isSelected
                          ? 'bg-rose-500 text-white shadow-[2px_2px_0px_0px_#000]'
                          : isCurrentGamePhase
                          ? 'bg-yellow-300 text-black shadow-[2px_2px_0px_0px_#000]'
                          : 'bg-white text-black hover:bg-yellow-100'
                      }`}
                    >
                      <span>ACT {p.phase}</span>
                      {isCurrentGamePhase && (
                        <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Handbook Content Area */}
          <div className="p-4 md:p-6 overflow-y-auto flex-1 space-y-4 bg-yellow-50/70">
            {searchQuery ? (
              <div className="mb-2 font-bangers text-sm text-black uppercase flex items-center justify-between">
                <span>SEARCH RESULTS FOR "{searchQuery}" ({filteredTips.length} FOUND)</span>
                <button onClick={() => setSearchQuery('')} className="text-rose-600 underline text-xs">
                  Back to Phase View
                </button>
              </div>
            ) : (
              <div className="bg-yellow-200 border-2 border-black p-3 rounded-xl flex items-center justify-between gap-2 shadow-[2px_2px_0px_0px_#000]">
                <div>
                  <h3 className="font-bangers text-lg text-black uppercase tracking-wide">
                    {currentPhaseData.title}
                  </h3>
                  <p className="text-xs font-extrabold text-slate-800">
                    {currentPhaseData.subtitle}
                  </p>
                </div>
                {selectedPhase === currentPhase && (
                  <span className="bg-rose-500 text-white font-bangers text-xs px-2.5 py-1 rounded-lg border border-black shadow-[1px_1px_0px_0px_#000]">
                    ACTIVE GAME PHASE
                  </span>
                )}
              </div>
            )}

            {/* Knowledge Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredTips.map((tip, idx) => (
                <div
                  key={idx}
                  className="bg-white border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] flex flex-col justify-between hover:border-rose-500 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b-2 border-slate-100">
                      <span className="font-bangers text-base text-rose-600 uppercase tracking-wide flex items-center gap-1.5">
                        <FileText size={16} className="text-rose-500" />
                        {tip.term}
                      </span>
                      {searchQuery && 'phase' in tip && (
                        <span className="bg-cyan-300 border border-black text-black font-bangers text-[10px] px-1.5 py-0.5 rounded">
                          ACT {tip.phase}
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-extrabold text-black leading-relaxed mb-3">
                      {tip.definition}
                    </p>
                  </div>

                  {/* Detective Note Footer */}
                  <div className="bg-yellow-100 border-2 border-black p-2.5 rounded-xl flex items-start gap-2 mt-2">
                    <Lightbulb size={16} className="text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bangers text-xs text-amber-900 uppercase">
                        DETECTIVE'S RULE OF THUMB:
                      </p>
                      <p className="text-xs font-bold text-black italic">
                        "{tip.detectiveNote}"
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredTips.length === 0 && (
              <div className="text-center py-10 bg-white border-2 border-black border-dashed rounded-2xl p-6">
                <p className="font-bangers text-xl text-black">NO HANDBOOK TIPS FOUND FOR "{searchQuery}"</p>
                <p className="text-xs font-bold text-slate-600 mt-1">Try searching for terms like 'CIA', 'Audit', 'Risk', or 'CFO'.</p>
              </div>
            )}
          </div>

          {/* Footer Quick Action */}
          <div className="bg-white p-3 border-t-2 border-black flex items-center justify-between text-xs font-bangers text-black">
            <span>TIP: Press HANDBOOK anytime during gameplay to review cheatsheets!</span>
            <button
              onClick={onClose}
              className="bg-cyan-300 hover:bg-cyan-400 text-black border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0px_0px_#000] comic-button"
            >
              RETURN TO GAME
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
