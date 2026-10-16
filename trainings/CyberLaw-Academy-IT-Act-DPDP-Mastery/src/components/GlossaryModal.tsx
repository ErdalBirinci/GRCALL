import React, { useState } from 'react';
import { GLOSSARY_TERMS } from '../data/trainingData';
import { HelpCircle, Search, X, Scale } from 'lucide-react';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  if (!isOpen) return null;

  const filteredTerms = GLOSSARY_TERMS.filter(item => {
    const matchesSearch = item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.definition.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.statute.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border-4 border-black rounded-3xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-[8px_8px_0_0_#000] overflow-hidden">
        
        {/* Header */}
        <div className="p-6 bg-yellow-400 border-b-4 border-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black text-yellow-400 rounded-xl border-2 border-black flex items-center justify-center shadow-[2px_2px_0_0_#fff]">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h2 className="text-xl md:text-2xl font-black font-serif text-slate-900 uppercase">
              Statute Lexicon & Glossary
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white hover:bg-red-100 text-slate-900 rounded-xl border-2 border-black flex items-center justify-center shadow-[2px_2px_0_0_#000]"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Search & Filters */}
        <div className="p-6 border-b-2 border-slate-200 dark:border-slate-800 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search terms, sections, acts (e.g. Section 43, Fiduciary, DPBI)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border-3 border-black rounded-xl pl-12 pr-4 py-3 font-bold text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {['All', 'DPDP Act', 'IT Act', 'General Cyber Law'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg border-2 border-black font-bold text-xs transition-all ${
                  selectedCategory === cat
                    ? 'bg-black text-yellow-400 shadow-[2px_2px_0_0_#fff]'
                    : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-yellow-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Terms List */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {filteredTerms.length > 0 ? (
            filteredTerms.map((item, idx) => (
              <div
                key={idx}
                className="bg-amber-50/60 dark:bg-slate-800/80 border-3 border-black rounded-2xl p-5 space-y-2 shadow-[4px_4px_0_0_#000]"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-black font-serif text-slate-900 dark:text-white">
                    {item.term}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase bg-indigo-200 text-indigo-900 px-2 py-0.5 rounded border border-indigo-700">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-black uppercase bg-yellow-200 text-yellow-900 px-2 py-0.5 rounded border border-yellow-700">
                      {item.statute}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                  {item.definition}
                </p>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-slate-500 font-bold">
              No matching legal terms found. Try another search query!
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
