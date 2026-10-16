import React, { useState } from 'react';
import { X, BookOpen, Search } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/lgpdData';
import { soundFX } from '../utils/sound';

interface GlossaryModalProps {
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = GLOSSARY_TERMS.filter(item =>
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.article.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-2xl w-full max-w-3xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex flex-col overflow-hidden max-h-[85vh]">
        
        {/* Header */}
        <div className="bg-yellow-400 border-b-4 border-black p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <BookOpen className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-black text-black font-mono uppercase">LGPD Legal Glossary</h2>
              <p className="text-xs font-bold text-gray-800">Law 13.709 key terms, articles, and definitions</p>
            </div>
          </div>
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="w-10 h-10 bg-white hover:bg-rose-200 border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 bg-white border-b-3 border-black shrink-0">
          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search legal term, article, or definition..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-amber-50 border-3 border-black rounded-xl pl-11 pr-4 py-2.5 font-bold text-black focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-sm"
            />
          </div>
        </div>

        {/* Content list */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          {filteredTerms.length > 0 ? (
            filteredTerms.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border-3 border-black rounded-xl p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)] space-y-2 hover:bg-yellow-50/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black text-black font-mono">{item.term}</h3>
                  <span className="text-xs bg-yellow-300 text-black font-black px-2.5 py-0.5 rounded border-2 border-black shadow-[1px_1px_0_0_rgba(0,0,0,1)]">
                    {item.article}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-800 leading-relaxed">{item.definition}</p>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-600 font-bold">
              No matching legal terms found. Try a different search!
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t-3 border-black flex justify-end shrink-0">
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-black px-6 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] uppercase text-sm cursor-pointer"
          >
            Close Glossary
          </button>
        </div>

      </div>
    </div>
  );
};
