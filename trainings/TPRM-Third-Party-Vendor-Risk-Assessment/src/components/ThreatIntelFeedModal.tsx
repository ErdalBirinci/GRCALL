import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { THREAT_INTEL_FEED, ThreatIntelItem } from '../data/threatIntelFeed';
import { Globe, Search, Filter, ShieldAlert, Zap, X, ExternalLink, Sparkles, BookMarked, ArrowRight } from 'lucide-react';
import { playComicSound } from '../utils/audio';
import { ModuleId } from '../types';

interface ThreatIntelFeedModalProps {
  isOpen: boolean;
  audioEnabled: boolean;
  currentModule: ModuleId;
  onClose: () => void;
  onNavigateModule: (moduleId: ModuleId) => void;
}

export const ThreatIntelFeedModal: React.FC<ThreatIntelFeedModalProps> = ({
  isOpen,
  audioEnabled,
  currentModule,
  onClose,
  onNavigateModule,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedIntelId, setExpandedIntelId] = useState<string | null>(THREAT_INTEL_FEED[0].id);

  if (!isOpen) return null;

  const categories = ['All', 'SIG Questionnaire', 'SOC 2 Audit', 'Cloud KMS & Residency', 'NIST Risk Matrix', 'DPA & Legal'];

  const filteredFeed = THREAT_INTEL_FEED.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.headline.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getSeverityBadge = (severity: ThreatIntelItem['severity']) => {
    switch (severity) {
      case 'CRITICAL':
        return 'bg-rose-600 text-white border-black';
      case 'HIGH':
        return 'bg-amber-500 text-black border-black';
      case 'MEDIUM':
        return 'bg-blue-600 text-white border-black';
      default:
        return 'bg-zinc-700 text-white border-black';
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative max-w-4xl w-full bg-amber-400 border-4 border-black rounded-3xl p-4 sm:p-6 shadow-[12px_12px_0_0_rgba(0,0,0,1)] text-black max-h-[90vh] flex flex-col my-auto"
        >
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-4 border-black pb-4 shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-black text-yellow-300 rounded-2xl border-2 border-black shadow-[3px_3px_0_0_rgba(255,255,255,1)]">
                <Globe size={28} className="animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-rose-600 text-white font-mono font-black text-[10px] uppercase rounded border border-black shadow-[1px_1px_0_0_rgba(0,0,0,1)]">
                    LIVE OSINT WIRE
                  </span>
                  <span className="font-mono font-black text-[10px] bg-white text-black px-2 py-0.5 rounded border border-black">
                    {filteredFeed.length} Headlines Available
                  </span>
                </div>
                <h2 className="font-black text-xl sm:text-2xl uppercase tracking-tight text-black mt-0.5">
                  Vendor Threat Intelligence Feed
                </h2>
              </div>
            </div>

            <button
              onClick={() => {
                playComicSound('pop', audioEnabled);
                onClose();
              }}
              className="self-end sm:self-auto p-2 bg-white hover:bg-rose-100 text-black rounded-full border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] transition-transform hover:scale-110 cursor-pointer"
            >
              <X size={22} />
            </button>
          </div>

          {/* Search & Category Filter Toolbar */}
          <div className="py-3 space-y-2 shrink-0">
            <div className="flex flex-col sm:flex-row items-center gap-2">
              {/* Search Box */}
              <div className="relative w-full sm:w-1/2">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Search threat keywords, CVEs, or tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white border-2 border-black rounded-xl text-xs font-bold font-mono placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
                />
              </div>

              {/* Quick Filter Info */}
              <div className="text-xs font-bold text-zinc-800 flex items-center gap-1.5 ml-auto">
                <Sparkles size={16} className="text-amber-700" />
                <span>Use news analysis to back up your audit decisions!</span>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    playComicSound('click', audioEnabled);
                    setSelectedCategory(cat);
                  }}
                  className={`px-3 py-1.5 rounded-xl border-2 border-black font-black text-xs uppercase whitespace-nowrap transition-all shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-black text-yellow-300 translate-y-0.5'
                      : 'bg-white text-black hover:bg-yellow-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Headline Articles Scroll Area */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-1 py-1 scrollbar-thin scrollbar-thumb-black scrollbar-track-amber-200">
            {filteredFeed.length === 0 ? (
              <div className="bg-white p-8 rounded-2xl border-3 border-black text-center space-y-2">
                <div className="text-3xl">🔍</div>
                <div className="font-black text-base uppercase text-black">No Threat Intelligence Articles Found</div>
                <p className="text-xs font-bold text-zinc-600">
                  Try clearing your search term or selecting a different category filter.
                </p>
              </div>
            ) : (
              filteredFeed.map((item) => {
                const isExpanded = expandedIntelId === item.id;
                const isCurrentModuleRelated = item.relatedModuleId === currentModule;

                return (
                  <div
                    key={item.id}
                    className={`bg-white rounded-2xl border-3 border-black p-4 space-y-3 shadow-[5px_5px_0_0_rgba(0,0,0,1)] transition-all ${
                      isCurrentModuleRelated ? 'ring-3 ring-black bg-yellow-50/90' : ''
                    }`}
                  >
                    {/* Item Top Bar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-black/10 pb-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2 py-0.5 font-mono font-black text-[10px] uppercase rounded border ${getSeverityBadge(item.severity)}`}>
                          {item.severity} SEVERITY
                        </span>
                        <span className="px-2 py-0.5 bg-black text-white font-mono font-black text-[10px] uppercase rounded border border-black">
                          {item.category}
                        </span>
                        <span className="text-[10px] font-mono font-bold text-zinc-500">
                          {item.source} • {item.timestamp}
                        </span>
                      </div>

                      {isCurrentModuleRelated && (
                        <span className="self-start sm:self-auto px-2 py-0.5 bg-emerald-400 text-black border border-black font-mono font-black text-[10px] uppercase rounded shadow-[1px_1px_0_0_rgba(0,0,0,1)] flex items-center gap-1">
                          <Zap size={12} />
                          <span>Directly Relevant to Current Stage</span>
                        </span>
                      )}
                    </div>

                    {/* Headline Title */}
                    <button
                      onClick={() => {
                        playComicSound('pop', audioEnabled);
                        setExpandedIntelId(isExpanded ? null : item.id);
                      }}
                      className="w-full text-left font-black text-base sm:text-lg text-black hover:text-rose-700 transition-colors flex items-start justify-between gap-2 cursor-pointer"
                    >
                      <span>{item.headline}</span>
                      <span className="text-xs font-mono font-black underline shrink-0 mt-1">
                        {isExpanded ? 'Collapse ▲' : 'Read Brief ▼'}
                      </span>
                    </button>

                    {/* Summary & TPRM Action Breakdown */}
                    {isExpanded && (
                      <div className="space-y-3 pt-2 border-t-2 border-dashed border-black/20">
                        <p className="text-xs font-bold text-zinc-800 leading-relaxed">
                          {item.summary}
                        </p>

                        {/* TPRM Practitioner Takeaway Box */}
                        <div className="bg-amber-100 p-3 rounded-xl border-2 border-black space-y-1">
                          <div className="flex items-center gap-1.5 font-mono font-black text-[11px] uppercase text-black">
                            <BookMarked size={16} className="text-amber-800" />
                            <span>TPRM AUDITOR ACTION RECOMMENDATION:</span>
                          </div>
                          <p className="text-xs font-bold text-black leading-snug">
                            {item.tprmTakeaway}
                          </p>
                        </div>

                        {/* Tags & Module Jump Action */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-1">
                          <div className="flex flex-wrap items-center gap-1">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 bg-zinc-100 text-zinc-800 font-mono font-bold text-[10px] rounded border border-zinc-300"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>

                          <button
                            onClick={() => {
                              playComicSound('page', audioEnabled);
                              onClose();
                              onNavigateModule(item.relatedModuleId);
                            }}
                            className="px-3 py-1.5 bg-black hover:bg-zinc-800 text-yellow-300 rounded-lg font-black text-xs uppercase border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] flex items-center gap-1.5 self-end sm:self-auto cursor-pointer"
                          >
                            <span>Jump to {item.category}</span>
                            <ArrowRight size={14} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Bar */}
          <div className="pt-3 border-t-4 border-black flex flex-col sm:flex-row items-center justify-between gap-2 shrink-0">
            <span className="text-xs font-bold text-black">
              💡 <em>OSINT Intelligence Feed stays synchronized with active TPRM audit modules.</em>
            </span>

            <button
              onClick={() => {
                playComicSound('pop', audioEnabled);
                onClose();
              }}
              className="w-full sm:w-auto px-5 py-2 bg-black hover:bg-zinc-800 text-white rounded-xl font-black text-xs uppercase border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] cursor-pointer"
            >
              Close Feed
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
