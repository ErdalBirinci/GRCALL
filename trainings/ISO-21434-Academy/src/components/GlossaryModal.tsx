import React, { useState } from 'react';
import { glossaryTerms } from '../data/curriculumData';
import { X, Search, BookOpen } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({
  isOpen,
  onClose
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filtered = glossaryTerms.filter(item =>
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.clause.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-slate-900 rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-[10px_10px_0_0_#34d399] relative my-8 max-h-[85vh] flex flex-col">
        {/* Close */}
        <button
          onClick={() => { soundFX.playClick(); onClose(); }}
          className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-rose-100 border-2 border-slate-900 rounded-xl font-black text-slate-700 hover:text-rose-700"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-emerald-300 border-3 border-slate-900 rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#0f172a]">
            <BookOpen className="w-6 h-6 text-slate-900" />
          </div>
          <div>
            <span className="text-xs font-black uppercase tracking-wider bg-slate-900 text-yellow-300 px-2 py-0.5 rounded-md">
              Reference
            </span>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">ISO 21434 Glossary</h3>
          </div>
        </div>

        {/* Search input */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search terms, definitions, clauses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border-3 border-slate-900 rounded-xl py-3 pl-12 pr-4 font-semibold text-slate-900 focus:outline-none focus:bg-white shadow-[3px_3px_0_0_#0f172a]"
          />
        </div>

        {/* List */}
        <div className="space-y-4 overflow-y-auto flex-1 pr-2">
          {filtered.length === 0 ? (
            <p className="text-center text-slate-500 py-8 font-medium">No glossary terms found.</p>
          ) : (
            filtered.map((item, idx) => (
              <div key={idx} className="bg-amber-50/60 border-3 border-slate-900 rounded-2xl p-4 shadow-[3px_3px_0_0_#0f172a]">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-black text-slate-900 text-lg">{item.term}</h4>
                  <span className="text-xs font-black bg-emerald-200 border border-slate-900 px-2 py-0.5 rounded-md text-emerald-950">
                    {item.clause}
                  </span>
                </div>
                <p className="text-slate-700 text-sm font-medium leading-relaxed">
                  {item.definition}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
