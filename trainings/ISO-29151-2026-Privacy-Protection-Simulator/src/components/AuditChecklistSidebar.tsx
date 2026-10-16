import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckSquare,
  Square,
  X,
  Search,
  CheckCircle2,
  AlertCircle,
  Filter,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Download,
  BookOpen,
  RotateCcw,
  ShieldCheck,
  Award,
  Layers,
  FileText,
} from 'lucide-react';
import { ISO_29151_CLAUSES } from '../data/isoContent';
import { IsoClause } from '../types';
import { soundManager } from '../utils/audioUtils';
import { RichComicText } from './RichComicText';

const STORAGE_KEY = 'iso_29151_mastered_controls_v1';

interface AuditChecklistSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onMasteryChange?: (masteredIds: string[]) => void;
}

export const AuditChecklistSidebar: React.FC<AuditChecklistSidebarProps> = ({
  isOpen,
  onClose,
  onMasteryChange,
}) => {
  // Load initial mastered IDs from localStorage
  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : ['clause-5', 'clause-6']; // default starting progress
    } catch (e) {
      return ['clause-5', 'clause-6'];
    }
  });

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterMode, setFilterMode] = useState<'all' | 'mastered' | 'pending'>('all');
  const [expandedClauseId, setExpandedClauseId] = useState<string | null>(null);
  const [showExportModal, setShowExportModal] = useState<boolean>(false);

  // Sync to localStorage and notify parent
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(masteredIds));
    } catch (e) {
      console.error('Failed to save audit checklist to localStorage', e);
    }
    if (onMasteryChange) {
      onMasteryChange(masteredIds);
    }
  }, [masteredIds, onMasteryChange]);

  const toggleControlMastery = (clauseId: string) => {
    if (masteredIds.includes(clauseId)) {
      soundManager.playPop();
      setMasteredIds((prev) => prev.filter((id) => id !== clauseId));
    } else {
      soundManager.playSuccess();
      setMasteredIds((prev) => [...prev, clauseId]);
    }
  };

  const handleMarkAll = () => {
    soundManager.playSuccess();
    const allIds = ISO_29151_CLAUSES.map((c) => c.id);
    setMasteredIds(allIds);
  };

  const handleResetAll = () => {
    soundManager.playSwoosh();
    setMasteredIds([]);
  };

  // Filter clauses
  const filteredClauses = ISO_29151_CLAUSES.filter((clause) => {
    const isMastered = masteredIds.includes(clause.id);
    if (filterMode === 'mastered' && !isMastered) return false;
    if (filterMode === 'pending' && isMastered) return false;

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        clause.number.toLowerCase().includes(q) ||
        clause.title.toLowerCase().includes(q) ||
        clause.summary.toLowerCase().includes(q) ||
        clause.controlObjective.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const totalCount = ISO_29151_CLAUSES.length;
  const masteredCount = masteredIds.length;
  const progressPercent = Math.round((masteredCount / totalCount) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="audit-sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer Panel */}
          <motion.div
            key="audit-sidebar-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-lg bg-white border-l-4 border-black shadow-[-12px_0px_0px_0px_#FFE600] flex flex-col h-full overflow-hidden"
          >
            {/* Header */}
            <div className="bg-yellow-400 p-4 border-b-4 border-black flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="bg-black text-yellow-300 p-2 rounded-xl border-2 border-black -skew-x-6 shadow-[2px_2px_0px_0px_#000]">
                  <CheckSquare className="w-6 h-6 text-yellow-300" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="bg-black text-white font-black text-[9px] px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                      ISO 29151 COMPLIANCE
                    </span>
                    <span className="bg-purple-900 text-yellow-300 font-black text-[9px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                      {masteredCount}/{totalCount} MASTERED
                    </span>
                  </div>
                  <h2 className="text-lg font-black text-black leading-tight mt-0.5">
                    Audit & Control Checklist
                  </h2>
                </div>
              </div>

              <button
                onClick={() => {
                  soundManager.playPop();
                  onClose();
                }}
                className="bg-white hover:bg-gray-100 p-2 rounded-xl border-2 border-black text-black cursor-pointer shadow-[2px_2px_0px_0px_#000] transition-transform hover:scale-105"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Overall Mastery Progress Bar */}
            <div className="p-3.5 bg-purple-900 border-b-3 border-black text-yellow-300 flex-shrink-0 space-y-2">
              <div className="flex items-center justify-between text-xs font-black">
                <span className="flex items-center gap-1.5 text-white">
                  <Award className="w-4 h-4 text-yellow-300" />
                  <span>AUDITOR READINESS SCORE</span>
                </span>
                <span className="bg-yellow-300 text-black px-2 py-0.5 rounded border border-black text-xs font-black">
                  {progressPercent}% COMPLETE
                </span>
              </div>

              <div className="w-full h-3 bg-purple-950 border-2 border-black rounded-full overflow-hidden p-0.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-yellow-400 to-emerald-400 rounded-full border border-black"
                />
              </div>
            </div>

            {/* Search & Filter Controls */}
            <div className="p-3 bg-amber-50 border-b-2 border-black flex-shrink-0 space-y-2">
              <div className="flex items-center bg-white border-2 border-black rounded-xl px-3 py-1.5 shadow-[2px_2px_0px_0px_#000]">
                <Search className="w-4 h-4 text-gray-500 mr-2" />
                <input
                  type="text"
                  placeholder="Filter by clause or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="text-xs font-bold text-black bg-transparent focus:outline-none w-full"
                />
              </div>

              <div className="flex items-center justify-between gap-1 flex-wrap">
                <div className="flex items-center gap-1">
                  {[
                    { id: 'all', label: 'ALL' },
                    { id: 'mastered', label: 'MASTERED' },
                    { id: 'pending', label: 'PENDING' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => {
                        soundManager.playPop();
                        setFilterMode(f.id as any);
                      }}
                      className={`text-[10px] font-black px-2.5 py-1 rounded-lg border border-black cursor-pointer shadow-[1px_1px_0px_0px_#000] ${
                        filterMode === f.id
                          ? 'bg-black text-yellow-300'
                          : 'bg-white hover:bg-yellow-100 text-black'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={handleMarkAll}
                    title="Mark all controls as mastered"
                    className="text-[10px] font-black bg-emerald-400 hover:bg-emerald-500 text-black px-2 py-1 rounded-lg border border-black cursor-pointer shadow-[1px_1px_0px_0px_#000]"
                  >
                    SELECT ALL
                  </button>
                  <button
                    onClick={handleResetAll}
                    title="Reset audit checklist"
                    className="text-[10px] font-black bg-rose-200 hover:bg-rose-300 text-rose-900 px-2 py-1 rounded-lg border border-black cursor-pointer shadow-[1px_1px_0px_0px_#000]"
                  >
                    RESET
                  </button>
                </div>
              </div>
            </div>

            {/* Checklist Scrollable Items */}
            <div className="p-3.5 space-y-3 overflow-y-auto flex-1 bg-amber-50/30">
              {filteredClauses.length === 0 ? (
                <div className="p-6 text-center bg-white border-2 border-black rounded-2xl space-y-2">
                  <AlertCircle className="w-8 h-8 text-yellow-500 mx-auto" />
                  <p className="text-xs font-black text-black">No ISO controls match your filter.</p>
                </div>
              ) : (
                filteredClauses.map((clause, idx) => {
                  const isMastered = masteredIds.includes(clause.id);
                  const isExpanded = expandedClauseId === clause.id;

                  return (
                    <motion.div
                      key={clause.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      className={`border-3 border-black rounded-2xl p-3.5 shadow-[3px_3px_0px_0px_#000] transition-all ${
                        isMastered
                          ? 'bg-emerald-50/80 border-emerald-900'
                          : 'bg-white'
                      }`}
                    >
                      {/* Top Checkbox Bar */}
                      <div className="flex items-start gap-3">
                        <button
                          onClick={() => toggleControlMastery(clause.id)}
                          className="mt-0.5 cursor-pointer text-black hover:scale-110 transition-transform flex-shrink-0"
                          title={isMastered ? 'Mark as pending' : 'Mark as mastered'}
                        >
                          {isMastered ? (
                            <CheckSquare className="w-6 h-6 text-emerald-600 fill-emerald-100" />
                          ) : (
                            <Square className="w-6 h-6 text-gray-400 hover:text-black" />
                          )}
                        </button>

                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="bg-black text-white font-black text-[10px] px-2 py-0.5 rounded border border-black">
                              CLAUSE {clause.number}
                            </span>

                            <span
                              className={`text-[9px] font-black px-2 py-0.5 rounded-md border border-black ${
                                isMastered
                                  ? 'bg-emerald-400 text-black shadow-[1px_1px_0px_0px_#000]'
                                  : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {isMastered ? '✓ MASTERED' : 'PENDING'}
                            </span>
                          </div>

                          <h4 className="text-xs sm:text-sm font-black text-black leading-snug">
                            {clause.title}
                          </h4>

                          <p className="text-[11px] font-bold text-gray-700 leading-snug line-clamp-2">
                            {clause.summary}
                          </p>

                          {/* Toggle Expand Details */}
                          <div className="pt-1.5 flex items-center justify-between">
                            <button
                              onClick={() => {
                                soundManager.playPop();
                                setExpandedClauseId(isExpanded ? null : clause.id);
                              }}
                              className="text-[10px] font-black text-purple-900 hover:text-purple-950 flex items-center gap-1 cursor-pointer"
                            >
                              <span>{isExpanded ? 'Hide Control Guidance' : 'Inspect Control Guidance'}</span>
                              {isExpanded ? (
                                <ChevronUp className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                              )}
                            </button>

                            {clause.relatedIso27002 && (
                              <span className="text-[9px] font-extrabold text-gray-500">
                                {clause.relatedIso27002.split(' ')[0]}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Expandable Control Details */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-3 pt-3 border-t-2 border-black/15 space-y-2.5 text-xs font-bold text-black"
                          >
                            <div className="bg-yellow-100 border border-black p-2.5 rounded-xl space-y-1">
                              <span className="font-black text-[10px] text-yellow-950 uppercase block">
                                🎯 Control Objective
                              </span>
                              <p className="text-black text-[11px]">{clause.controlObjective}</p>
                            </div>

                            <div className="bg-purple-50 border border-black p-2.5 rounded-xl space-y-1">
                              <span className="font-black text-[10px] text-purple-950 uppercase block">
                                📋 Implementation Guideline
                              </span>
                              <p className="text-black text-[11px]">{clause.implementationGuideline}</p>
                            </div>

                            {clause.examples && clause.examples.length > 0 && (
                              <div className="space-y-1">
                                <span className="font-black text-[10px] text-gray-700 uppercase block">
                                  💡 Real-World Audit Examples
                                </span>
                                <ul className="list-disc list-inside space-y-1 text-[11px] text-gray-900 pl-1">
                                  {clause.examples.map((ex, i) => (
                                    <li key={i}>{ex}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Footer & Audit Report Export */}
            <div className="p-3.5 bg-white border-t-4 border-black flex items-center justify-between flex-shrink-0">
              <button
                onClick={() => {
                  soundManager.playPop();
                  setShowExportModal(true);
                }}
                className="bg-purple-900 hover:bg-purple-950 text-yellow-300 font-black text-xs px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-yellow-300" />
                <span>EXPORT AUDIT REPORT</span>
              </button>

              <button
                onClick={() => {
                  soundManager.playPop();
                  onClose();
                }}
                className="bg-black hover:bg-gray-800 text-white font-black text-xs px-5 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#FFE600] cursor-pointer"
              >
                DONE
              </button>
            </div>
          </motion.div>

          {/* Export Printable Audit Certificate / Summary Modal */}
          {showExportModal && (
            <div
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
              onClick={() => setShowExportModal(false)}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="bg-white border-4 border-black rounded-3xl p-6 shadow-[12px_12px_0px_0px_#FFE600] max-w-xl w-full space-y-4 my-auto"
              >
                <div className="flex items-center justify-between border-b-3 border-black pb-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-6 h-6 text-purple-900" />
                    <h3 className="text-lg font-black text-black">
                      ISO 29151 Audit Attestation Report
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowExportModal(false)}
                    className="p-1 rounded-lg border-2 border-black hover:bg-gray-100 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-4 bg-amber-50 border-2 border-black rounded-2xl space-y-3 text-xs font-bold text-black font-mono">
                  <div className="text-center border-b border-black pb-2">
                    <p className="font-black text-sm text-purple-950">OFFICIAL COMPLIANCE SIMULATION SUMMARY</p>
                    <p className="text-[10px] text-gray-600">Generated on {new Date().toLocaleDateString()}</p>
                  </div>

                  <div className="flex justify-between">
                    <span>Audit Subject:</span>
                    <span className="font-black">ISO/IEC 29151:2017 Code of Practice</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mastered Controls:</span>
                    <span className="font-black text-emerald-700">{masteredCount} of {totalCount} ({progressPercent}%)</span>
                  </div>

                  <div className="pt-2 border-t border-black space-y-1">
                    <p className="font-black uppercase text-[10px] text-gray-700">Mastery Record Checklist:</p>
                    {ISO_29151_CLAUSES.map((c) => (
                      <div key={c.id} className="flex justify-between text-[11px]">
                        <span>[Clause {c.number}] {c.title.slice(0, 32)}...</span>
                        <span className={masteredIds.includes(c.id) ? 'text-emerald-700 font-black' : 'text-gray-400'}>
                          {masteredIds.includes(c.id) ? '[PASSED]' : '[PENDING]'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => {
                      window.print();
                    }}
                    className="bg-yellow-300 hover:bg-yellow-400 text-black font-black text-xs px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] cursor-pointer flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    <span>PRINT / SAVE PDF</span>
                  </button>
                  <button
                    onClick={() => setShowExportModal(false)}
                    className="bg-black text-white font-black text-xs px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#FFE600] cursor-pointer"
                  >
                    CLOSE
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </AnimatePresence>
  );
};
