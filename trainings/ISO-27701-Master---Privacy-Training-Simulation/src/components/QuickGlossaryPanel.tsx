import React, { useState } from 'react';
import { GLOSSARY_DATA } from '../data/glossaryData';
import { comicSound } from '../utils/sound';
import { 
  BookOpen, 
  Search, 
  X, 
  Sparkles, 
  Minimize2, 
  Maximize2, 
  HelpCircle,
  Tag,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

interface QuickGlossaryPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const FEATURED_TERMS = [
  'PIMS',
  'Data Controller',
  'Processor',
  'PII Principal',
  'DPIA',
  'Data Minimization',
  'DSAR'
];

export const QuickGlossaryPanel: React.FC<QuickGlossaryPanelProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  if (!isOpen) return null;

  // Search logic supporting 'Data Controller' -> 'PII Controller', 'Processor' -> 'PII Processor', etc.
  const filteredTerms = GLOSSARY_DATA.filter(item => {
    const termLower = item.term.toLowerCase();
    const defLower = item.definition.toLowerCase();
    const simpleLower = (item.simpleExplanation || '').toLowerCase();
    const refLower = item.isoRef.toLowerCase();
    const query = searchTerm.toLowerCase().trim();

    if (!query) return true;

    // Special aliases mapping
    if (query === 'data controller' && termLower.includes('controller')) return true;
    if (query === 'processor' && termLower.includes('processor')) return true;

    return (
      termLower.includes(query) ||
      defLower.includes(query) ||
      simpleLower.includes(query) ||
      refLower.includes(query)
    );
  });

  const handleChipClick = (term: string) => {
    setSearchTerm(term);
    setExpandedIndex(0);
    comicSound.playClick();
  };

  const handleToggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
    comicSound.playClick();
  };

  return (
    <div 
      className={`fixed z-50 transition-all duration-300 ease-in-out ${
        isMinimized 
          ? 'bottom-4 right-4 w-72' 
          : 'bottom-4 right-4 sm:right-6 w-[92vw] sm:w-[420px] max-h-[80vh]'
      }`}
    >
      <div className="bg-white border-4 border-slate-900 rounded-2xl shadow-[8px_8px_0_0_#0f172a] overflow-hidden flex flex-col border-slate-900">
        {/* Header Bar */}
        <div className="bg-purple-400 border-b-3 border-slate-900 p-3 flex items-center justify-between text-slate-900 select-none">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-yellow-400 border-2 border-slate-900 rounded-lg flex items-center justify-center font-black">
              <BookOpen className="w-4 h-4 text-slate-900" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-xs uppercase tracking-wider italic text-slate-900">
                  Quick Glossary
                </span>
                <span className="bg-slate-900 text-yellow-300 text-[9px] font-black px-1.5 py-0.2 rounded">
                  ISO 27701
                </span>
              </div>
              {!isMinimized && (
                <p className="text-[10px] font-bold text-slate-900/80">
                  Instant Terminology Lookup
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                comicSound.playClick();
                setIsMinimized(!isMinimized);
              }}
              className="p-1.5 bg-yellow-300 hover:bg-yellow-200 text-slate-900 rounded-lg border border-slate-900 text-xs font-black"
              title={isMinimized ? "Expand Panel" : "Minimize Panel"}
            >
              {isMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={() => {
                comicSound.playClick();
                onClose();
              }}
              className="p-1.5 bg-rose-500 hover:bg-rose-400 text-white rounded-lg border border-slate-900 text-xs font-black"
              title="Close Quick Glossary"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Minimized View Bar */}
        {isMinimized ? (
          <div className="p-2.5 bg-yellow-50 flex items-center justify-between">
            <span className="text-xs font-black text-slate-900 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              {searchTerm ? `Searching: "${searchTerm}"` : 'Quick Term Lookup Ready'}
            </span>
            <button
              onClick={() => {
                setIsMinimized(false);
                comicSound.playClick();
              }}
              className="text-[10px] font-black bg-cyan-400 text-slate-900 px-2 py-0.5 rounded border border-slate-900"
            >
              Open
            </button>
          </div>
        ) : (
          /* Expanded Content Area */
          <div className="p-3.5 space-y-3 overflow-y-auto max-h-[calc(80vh-60px)] bg-slate-50">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
              <input
                type="text"
                placeholder="Search 'PIMS', 'Controller', 'Processor'..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border-2 border-slate-900 rounded-xl pl-9 pr-8 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-yellow-400 placeholder:text-slate-400"
                autoFocus
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-900 text-xs"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Featured Chips */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] font-black text-slate-600 uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  <Tag className="w-3 h-3 text-purple-600" /> Key ISO 27701 Terms:
                </span>
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm('')}
                    className="text-purple-600 hover:underline"
                  >
                    Clear Filter
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {FEATURED_TERMS.map(term => {
                  const isActive = searchTerm.toLowerCase() === term.toLowerCase();
                  return (
                    <button
                      key={term}
                      onClick={() => handleChipClick(term)}
                      className={`text-[10px] font-black px-2 py-1 rounded-lg border border-slate-900 transition-all ${
                        isActive
                          ? 'bg-yellow-400 text-slate-900 scale-105 shadow-[1px_1px_0_0_#0f172a]'
                          : 'bg-white hover:bg-yellow-100 text-slate-800'
                      }`}
                    >
                      {term}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Terms List Results */}
            <div className="space-y-2 pt-1">
              {filteredTerms.length === 0 ? (
                <div className="p-4 bg-white border-2 border-dashed border-slate-300 rounded-xl text-center space-y-1">
                  <HelpCircle className="w-6 h-6 text-slate-400 mx-auto" />
                  <p className="text-xs font-bold text-slate-600">
                    No matching ISO 27701 terms found for "{searchTerm}"
                  </p>
                  <button
                    onClick={() => setSearchTerm('')}
                    className="text-xs font-black text-purple-600 underline"
                  >
                    Show All Terms
                  </button>
                </div>
              ) : (
                filteredTerms.map((item, idx) => {
                  const isExpanded = expandedIndex === idx;

                  return (
                    <div 
                      key={item.term}
                      className="bg-white border-2 border-slate-900 rounded-xl shadow-[2px_2px_0_0_#0f172a] overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => handleToggleExpand(idx)}
                        className="w-full p-2.5 text-left flex items-start justify-between gap-2 hover:bg-yellow-50 transition-colors"
                      >
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-black text-slate-900">
                              {item.term}
                            </span>
                            <span className="text-[9px] font-black bg-cyan-200 text-slate-900 px-1.5 py-0.2 rounded border border-slate-900">
                              {item.isoRef}
                            </span>
                          </div>
                          {item.simpleExplanation && !isExpanded && (
                            <p className="text-[11px] font-semibold text-slate-600 line-clamp-1">
                              {item.simpleExplanation}
                            </p>
                          )}
                        </div>

                        <div className="mt-0.5 text-slate-500">
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 text-slate-900" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-slate-900" />
                          )}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="p-3 bg-yellow-50/50 border-t-2 border-slate-900 space-y-2 text-xs">
                          {item.simpleExplanation && (
                            <div>
                              <strong className="text-[10px] uppercase font-black text-purple-700 block">
                                Plain English Explanation:
                              </strong>
                              <p className="font-bold text-slate-800">
                                {item.simpleExplanation}
                              </p>
                            </div>
                          )}

                          <div>
                            <strong className="text-[10px] uppercase font-black text-slate-600 block">
                              ISO 27701 Formal Definition:
                            </strong>
                            <p className="font-medium text-slate-700 leading-snug">
                              {item.definition}
                            </p>
                          </div>

                          {item.comicMetaphor && (
                            <div className="bg-amber-100 border border-slate-900 p-2 rounded-lg text-slate-900">
                              <strong className="text-[10px] uppercase font-black text-rose-600 block">
                                Comic Superhero Analogy:
                              </strong>
                              <p className="font-bold italic text-slate-900 text-[11px]">
                                "{item.comicMetaphor}"
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
