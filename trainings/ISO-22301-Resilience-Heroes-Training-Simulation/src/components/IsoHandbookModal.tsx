import React, { useState } from 'react';
import { ISO_GLOSSARY, IsoGlossaryItem } from '../data/isoGlossaryData';
import { soundFx } from '../utils/sound';
import { BookOpen, Search, Bookmark, Sparkles, X, ChevronRight } from 'lucide-react';

interface IsoHandbookModalProps {
  onClose: () => void;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
}

export const IsoHandbookModal: React.FC<IsoHandbookModalProps> = ({
  onClose,
  bookmarks,
  onToggleBookmark,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Clause' | 'Metric' | 'Definition'>('All');
  const [activeItem, setActiveItem] = useState<IsoGlossaryItem>(ISO_GLOSSARY[0]);

  const filteredItems = ISO_GLOSSARY.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.detailedExplanation.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-black rounded-2xl shadow-2xl w-full max-w-5xl max-h-[92vh] flex flex-col relative animate-fade-in font-sans">
        {/* Header */}
        <div className="bg-yellow-400 border-b-3 border-black p-4 sm:p-5 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-sky-500 border-2 border-black rounded-xl shadow-md flex items-center justify-center text-white">
              <BookOpen className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bangers text-2xl sm:text-3xl text-black tracking-wide uppercase">
                  ISO 22301 CLAUSE EXPLORER & GLOSSARY
                </h2>
                <span className="bg-sky-600 text-white font-bold text-xs px-2 py-0.5 rounded border border-black shadow-md">
                  REFERENCE MANUAL
                </span>
              </div>
              <p className="text-xs font-bold text-slate-800">
                100% Clause coverage (Clauses 4-10), core metric definitions & lead implementer rules.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundFx.pop();
              onClose();
            }}
            className="p-2 bg-white hover:bg-red-100 text-black border-2 border-black rounded-lg shadow-md font-bold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Controls Bar */}
        <div className="p-4 bg-white border-b-2 border-black flex flex-wrap items-center justify-between gap-3 shrink-0">
          {/* Search Box */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search clauses, RTO, BIA, MTPD..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border-2 border-black rounded-lg font-sans font-bold text-xs sm:text-sm text-slate-900 shadow-md"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
            {(['All', 'Clause', 'Metric', 'Definition'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  soundFx.pop();
                  setSelectedCategory(cat);
                }}
                className={`px-3 py-1 rounded-lg border-2 border-black font-bangers text-xs tracking-wider transition ${
                  selectedCategory === cat
                    ? 'bg-yellow-400 text-black shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}s
              </button>
            ))}
          </div>
        </div>

        {/* Master Details Split View */}
        <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x-3 divide-black">
          {/* Items List Column */}
          <div className="p-3 overflow-y-auto max-h-[45vh] md:max-h-full space-y-2 bg-yellow-50/50">
            {filteredItems.map((item) => {
              const isSelected = activeItem.id === item.id;
              const isBookmarked = bookmarks.includes(item.id);

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    soundFx.pageTurn();
                    setActiveItem(item);
                  }}
                  className={`p-3 rounded-xl border-2 border-black cursor-pointer transition flex items-start justify-between gap-2 ${
                    isSelected
                      ? 'bg-sky-500 text-white shadow-md scale-[1.02]'
                      : 'bg-white hover:bg-yellow-100 text-slate-900 shadow-md'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block text-[10px] font-bangers px-1.5 py-0.2 rounded border border-black mb-1 uppercase ${
                        isSelected ? 'bg-yellow-300 text-black' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {item.category}
                    </span>
                    <h4 className="font-bangers text-sm sm:text-base leading-snug">
                      {item.term}
                    </h4>
                    <p className={`text-[11px] font-sans line-clamp-2 mt-0.5 ${isSelected ? 'text-sky-100' : 'text-slate-600'}`}>
                      {item.summary}
                    </p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      soundFx.pop();
                      onToggleBookmark(item.id);
                    }}
                    className={`p-1 rounded border border-black text-xs shrink-0 ${
                      isBookmarked
                        ? 'bg-yellow-400 text-black'
                        : 'bg-white text-slate-400 hover:text-black'
                    }`}
                    title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Item'}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-black' : ''}`} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Active Detail Display Column */}
          <div className="md:col-span-2 p-5 overflow-y-auto space-y-4 bg-white">
            <div className="flex items-center justify-between border-b-2 border-slate-200 pb-3">
              <div>
                <span className="bg-yellow-300 text-black font-bangers text-xs px-2.5 py-0.5 rounded border border-black uppercase shadow-md">
                  {activeItem.category} {activeItem.isoRef && `• ${activeItem.isoRef}`}
                </span>
                <h3 className="font-bangers text-2xl sm:text-3xl text-black mt-1">
                  {activeItem.term}
                </h3>
              </div>

              <button
                onClick={() => {
                  soundFx.pop();
                  onToggleBookmark(activeItem.id);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-black font-bangers text-xs shadow-md ${
                  bookmarks.includes(activeItem.id)
                    ? 'bg-yellow-400 text-black'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${bookmarks.includes(activeItem.id) ? 'fill-black' : ''}`} />
                {bookmarks.includes(activeItem.id) ? 'BOOKMARKED' : 'BOOKMARK'}
              </button>
            </div>

            {/* Summary Box */}
            <div className="bg-sky-50 border-2 border-sky-800 p-3 rounded-xl font-bold text-sm text-sky-950">
              💡 <span className="underline uppercase font-bangers">Core Principle:</span> {activeItem.summary}
            </div>

            {/* Detailed Explanation */}
            <div>
              <h4 className="font-bangers text-lg text-black uppercase mb-1">
                DETAILED ISO 22301 STANDARD MANDATE:
              </h4>
              <div className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed font-sans bg-slate-50 p-4 rounded-xl border-2 border-black shadow-md">
                {activeItem.detailedExplanation}
              </div>
            </div>

            {/* Sim Tip Box */}
            <div className="bg-yellow-100 border-2 border-black p-3.5 rounded-xl shadow-md flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bangers text-xs text-black uppercase">
                  CAPTAIN CONTINUITY PRO TIP:
                </span>
                <p className="font-sans font-bold text-sm text-slate-900">
                  {activeItem.SimTip}
                </p>
              </div>
            </div>

            {/* Practical Example Scenario */}
            <div className="bg-emerald-50 border-2 border-emerald-800 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-950 font-bold">
              🏢 <span className="underline uppercase font-bangers">Real-World Scenario:</span> {activeItem.exampleScenario}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-100 border-t-3 border-black p-3.5 flex justify-between items-center shrink-0">
          <span className="font-sans font-bold text-xs text-slate-600">
            Total {filteredItems.length} Reference Entries Loaded
          </span>
          <button
            onClick={onClose}
            className="px-5 py-1.5 bg-yellow-400 hover:bg-yellow-300 text-black font-bangers text-base rounded-lg border-2 border-black shadow-md"
          >
            CLOSE HANDBOOK
          </button>
        </div>
      </div>
    </div>
  );
};
