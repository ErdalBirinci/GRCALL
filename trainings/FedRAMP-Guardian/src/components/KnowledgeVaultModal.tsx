import React, { useState, useMemo } from 'react';
import { UserProgress } from '../types';
import { buildVaultCatalog, VaultItem } from '../data/vault';
import {
  Database,
  Search,
  X,
  Lock,
  Unlock,
  Lightbulb,
  BookOpen,
  ShieldCheck,
  Filter,
  Sparkles,
  Copy,
  Check,
  BookMarked,
  Share2
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  progress: UserProgress;
  onClose: () => void;
}

export const KnowledgeVaultModal: React.FC<Props> = ({ isOpen, progress, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'takeaway' | 'definition' | 'control'>('all');
  const [selectedChapter, setSelectedChapter] = useState<number | 'all'>('all');
  const [selectedLockStatus, setSelectedLockStatus] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Build full vault catalog based on user progress
  const allVaultItems = useMemo(() => {
    return buildVaultCatalog(progress.completedEpisodes, progress.currentEpisodeId);
  }, [progress.completedEpisodes, progress.currentEpisodeId]);

  // Statistics
  const unlockedCount = useMemo(() => allVaultItems.filter(i => i.isUnlocked).length, [allVaultItems]);
  const totalCount = allVaultItems.length;
  const unlockPercentage = Math.round((unlockedCount / totalCount) * 100) || 0;

  // Filtered items
  const filteredItems = useMemo(() => {
    return allVaultItems.filter(item => {
      // Type filter
      if (selectedType !== 'all' && item.type !== selectedType) return false;

      // Chapter filter
      if (selectedChapter !== 'all' && item.episodeId !== selectedChapter) return false;

      // Lock status filter
      if (selectedLockStatus === 'unlocked' && !item.isUnlocked) return false;
      if (selectedLockStatus === 'locked' && item.isUnlocked) return false;

      // Search term filter
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(query);
        const matchContent = item.content.toLowerCase().includes(query);
        const matchSecondary = item.secondaryContent?.toLowerCase().includes(query);
        const matchNist = item.nistRef?.toLowerCase().includes(query);
        const matchCategory = item.category.toLowerCase().includes(query);
        const matchTags = item.tags.some(t => t.includes(query));

        if (!matchTitle && !matchContent && !matchSecondary && !matchNist && !matchCategory && !matchTags) {
          return false;
        }
      }

      return true;
    });
  }, [allVaultItems, selectedType, selectedChapter, selectedLockStatus, searchTerm]);

  const handleCopyText = (item: VaultItem) => {
    const textToCopy = `[FedRAMP Vault] ${item.title}\n${item.content}\n${item.secondaryContent || ''}\nRef: ${item.nistRef || 'N/A'}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm font-sans animate-fade-in">
      <div className="bg-amber-100 border-4 border-black rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        
        {/* MODAL HEADER */}
        <div className="bg-black text-white p-4 sm:p-5 border-b-4 border-black flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-400 text-black p-3 rounded-xl border-2 border-white shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
              <Database className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-yellow-300 uppercase tracking-wide leading-none">
                  KNOWLEDGE VAULT
                </h2>
                <span className="bg-rose-600 text-white font-mono text-[10px] px-2 py-0.5 rounded font-extrabold uppercase border border-white">
                  SEARCHABLE INDEX
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium mt-1">
                Unlocked Takeaways, Definitions & NIST SP 800-53 Control Concepts
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="self-end sm:self-auto p-2 bg-yellow-400 hover:bg-yellow-300 text-black rounded-xl border-2 border-black font-extrabold shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] transition-transform active:translate-y-0.5"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* PROGRESS BAR & STATS PANEL */}
        <div className="bg-amber-200 border-b-3 border-black p-3 sm:p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-900">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-700" />
              <span>VAULT UNLOCK PROGRESS:</span>
              <span className="font-mono bg-black text-yellow-300 px-2 py-0.5 rounded text-xs">
                {unlockedCount} / {totalCount} CONCEPTS ({unlockPercentage}%)
              </span>
            </div>

            <div className="text-[11px] font-mono text-slate-700">
              Showing {filteredItems.length} of {totalCount} indexed entries
            </div>
          </div>

          {/* PROGRESS METER */}
          <div className="w-full bg-black/20 h-3 rounded-full border-2 border-black overflow-hidden p-0.5">
            <div
              className="bg-gradient-to-r from-yellow-400 via-amber-400 to-emerald-400 h-full rounded-full transition-all duration-500 border border-black"
              style={{ width: `${unlockPercentage}%` }}
            />
          </div>
        </div>

        {/* CONTROLS BAR: SEARCH & FILTERS */}
        <div className="bg-amber-50 p-3 sm:p-4 border-b-3 border-black space-y-3">
          {/* SEARCH INPUT */}
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search concepts, NIST control IDs (e.g. AC-2), terms (e.g. 3PAO, FIPS), or keywords..."
              className="w-full pl-10 pr-10 py-2.5 bg-white border-2 border-black rounded-xl font-sans text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-black p-0.5"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* FILTER BUTTONS ROW */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            {/* TYPE FILTER BUTTONS */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-700 font-bold flex items-center gap-1 mr-1">
                <Filter className="w-3.5 h-3.5" /> Type:
              </span>
              {(['all', 'takeaway', 'definition', 'control'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-2.5 py-1 rounded-lg border-2 border-black text-xs font-bold transition-all shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${
                    selectedType === type
                      ? 'bg-black text-yellow-300'
                      : 'bg-white hover:bg-yellow-100 text-slate-900'
                  }`}
                >
                  {type === 'all' && 'All Types'}
                  {type === 'takeaway' && '💡 Takeaways'}
                  {type === 'definition' && '📖 Definitions'}
                  {type === 'control' && '🛡️ NIST Controls'}
                </button>
              ))}
            </div>

            {/* CHAPTER & LOCK FILTERS */}
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                aria-label="Filter by chapter"
                className="bg-white border-2 border-black rounded-lg px-2.5 py-1 text-xs font-bold text-slate-900 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] focus:outline-none"
              >
                <option value="all">All Chapters</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map(ch => (
                  <option key={ch} value={ch}>Chapter {ch}</option>
                ))}
              </select>

              <select
                value={selectedLockStatus}
                onChange={(e) => setSelectedLockStatus(e.target.value as any)}
                aria-label="Filter by status"
                className="bg-white border-2 border-black rounded-lg px-2.5 py-1 text-xs font-bold text-slate-900 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="unlocked">🔓 Unlocked Only</option>
                <option value="locked">🔒 Locked Only</option>
              </select>
            </div>
          </div>
        </div>

        {/* VAULT CARDS GRID */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 bg-amber-100/60 custom-scrollbar">
          {filteredItems.length === 0 ? (
            <div className="bg-white border-3 border-black rounded-2xl p-8 text-center space-y-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-w-md mx-auto my-8">
              <Search className="w-12 h-12 text-slate-400 mx-auto" />
              <h3 className="font-display font-extrabold text-xl text-slate-900">
                NO MATCHING VAULT ITEMS
              </h3>
              <p className="text-xs text-slate-600 font-medium">
                Try searching for broader terms like "boundary", "cryptography", "AC-2", or clear your filter selections.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedType('all');
                  setSelectedChapter('all');
                  setSelectedLockStatus('all');
                }}
                className="bg-black text-yellow-300 font-comic text-sm px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredItems.map((item) => {
                const isUnlocked = item.isUnlocked;

                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border-3 border-black p-4 flex flex-col justify-between transition-all relative overflow-hidden ${
                      isUnlocked
                        ? 'bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:-translate-y-0.5'
                        : 'bg-slate-200/90 border-dashed border-slate-400 shadow-none opacity-80'
                    }`}
                  >
                    <div className="space-y-2">
                      {/* CARD HEADER TAGS */}
                      <div className="flex items-center justify-between gap-2 border-b-2 border-black/10 pb-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span
                            className={`font-mono text-[10px] px-2 py-0.5 rounded font-extrabold uppercase border border-black ${
                              item.type === 'takeaway'
                                ? 'bg-amber-300 text-black'
                                : item.type === 'definition'
                                ? 'bg-cyan-300 text-black'
                                : 'bg-rose-300 text-black'
                            }`}
                          >
                            {item.type === 'takeaway' && '💡 TAKEAWAY'}
                            {item.type === 'definition' && '📖 DEFINITION'}
                            {item.type === 'control' && '🛡️ NIST CONTROL'}
                          </span>

                          <span className="bg-slate-100 text-slate-800 font-mono text-[10px] px-2 py-0.5 rounded font-bold border border-slate-300">
                            {item.category}
                          </span>
                        </div>

                        {isUnlocked ? (
                          <span className="bg-emerald-200 text-emerald-900 border border-emerald-800 font-mono text-[10px] px-1.5 py-0.5 rounded font-extrabold flex items-center gap-1">
                            <Unlock className="w-3 h-3 text-emerald-800" /> UNLOCKED
                          </span>
                        ) : (
                          <span className="bg-slate-300 text-slate-700 border border-slate-500 font-mono text-[10px] px-1.5 py-0.5 rounded font-bold flex items-center gap-1">
                            <Lock className="w-3 h-3 text-slate-600" /> LOCKED
                          </span>
                        )}
                      </div>

                      {/* TITLE */}
                      <h4
                        className={`font-display text-lg font-bold leading-tight ${
                          isUnlocked ? 'text-slate-900' : 'text-slate-600 line-through'
                        }`}
                      >
                        {item.title}
                      </h4>

                      {/* CONTENT */}
                      {isUnlocked ? (
                        <p className="text-xs text-slate-800 leading-relaxed font-medium">
                          {item.content}
                        </p>
                      ) : (
                        <div className="bg-slate-300/80 p-2.5 rounded-lg border border-slate-400 space-y-1">
                          <span className="font-comic text-xs font-bold text-slate-700 block">
                            🔒 {item.unlockCondition}
                          </span>
                          <p className="text-[11px] text-slate-500 italic">
                            Complete the required story chapter to reveal this FedRAMP concept takeaway.
                          </p>
                        </div>
                      )}

                      {/* SECONDARY CALLOUT (COMIC ANALOGY / NIST DETAIL) */}
                      {isUnlocked && item.secondaryContent && (
                        <div className="bg-yellow-50 rounded-lg p-2.5 border-2 border-black/80 space-y-1">
                          <p className="text-[11px] text-slate-800 font-medium">
                            {item.secondaryContent}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* CARD FOOTER */}
                    {isUnlocked && (
                      <div className="pt-3 mt-2 border-t-2 border-black/10 flex items-center justify-between text-xs">
                        <span className="font-mono text-[11px] text-slate-600 font-semibold bg-slate-100 px-2 py-0.5 rounded border border-slate-300">
                          {item.nistRef}
                        </span>

                        <button
                          onClick={() => handleCopyText(item)}
                          className="bg-black hover:bg-slate-800 text-yellow-300 px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 border border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5"
                          title="Copy concept to clipboard"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" /> Copy
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* MODAL FOOTER */}
        <div className="bg-amber-200 border-t-4 border-black p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-900">
          <div className="flex items-center gap-2">
            <BookMarked className="w-4 h-4 text-slate-800" />
            <span>Pro-Tip: Re-read story episodes or complete Daily Missions to unlock all 100% of intelligence entries!</span>
          </div>

          <button
            onClick={onClose}
            className="comic-btn bg-black text-yellow-300 px-5 py-2 rounded-xl font-comic text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            CLOSE VAULT
          </button>
        </div>

      </div>
    </div>
  );
};
