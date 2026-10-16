import React, { useState } from 'react';
import { GLOSSARY_TERMS } from '../data/glossaryData';
import { X, Search, BookOpen } from 'lucide-react';

interface GlossaryModalProps {
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = GLOSSARY_TERMS.filter(item => 
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white border-4 border-black rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[85vh] flex flex-col shadow-[8px_8px_0_0_rgba(0,0,0,1)] animate-in fade-in zoom-in duration-200">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-black">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber-300 border-2 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <BookOpen className="w-5 h-5 text-black" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-black uppercase">
              ISO 30415 Glossary
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-rose-200 hover:bg-rose-300 border-2 border-black rounded-xl shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Search input */}
        <div className="py-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search D&I terminology (e.g. Equity, Inclusion, Bias)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border-3 border-black rounded-xl font-bold text-sm text-black focus:outline-none focus:bg-white"
            />
          </div>
        </div>

        {/* Terms list */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {filteredTerms.length > 0 ? (
            filteredTerms.map((item, idx) => (
              <div key={idx} className="bg-slate-50 border-3 border-black p-4 rounded-2xl shadow-[3px_3px_0_0_rgba(0,0,0,1)] space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-black text-base text-black">{item.term}</h3>
                  <span className="text-[11px] font-black uppercase bg-purple-100 border border-purple-300 px-2 py-0.5 rounded text-purple-800">
                    {item.isoReference}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">
                  {item.definition}
                </p>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-slate-500 font-bold">
              No matching glossary terms found.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t-2 border-black text-center text-xs font-bold text-slate-500">
          ISO 30415:2021 Official Terminology Standards
        </div>

      </div>
    </div>
  );
};
