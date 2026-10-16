import React, { useState } from 'react';
import { GLOSSARY_TERMS } from '../data/simulationData';
import { Search, X, BookOpen } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-amber-50 border-4 border-black rounded-2xl shadow-[10px_10px_0_0_#000] max-w-2xl w-full p-6 sm:p-8 relative max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b-3 border-black pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-300 border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0_0_#000]">
              <BookOpen className="w-5 h-5 text-black stroke-[2.5]" />
            </div>
            <div>
              <span className="bg-black text-yellow-300 font-black text-xs px-2 py-0.5 uppercase tracking-wider">
                ISO 14064 DICTIONARY
              </span>
              <h2 className="text-xl font-black text-black uppercase">
                Carbon Glossary
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-white hover:bg-gray-100 border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000]"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Search input */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search ISO terms (e.g. Scope 1, GWP, Verification)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border-3 border-black rounded-xl font-bold text-sm shadow-[3px_3px_0_0_#000] focus:outline-none"
          />
        </div>

        {/* Terms list */}
        <div className="space-y-4 overflow-y-auto flex-1 pr-2">
          {filteredTerms.map((item, idx) => (
            <div key={idx} className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000]">
              <h3 className="text-base font-black text-emerald-700 uppercase mb-1">
                {item.term}
              </h3>
              <p className="text-sm font-semibold text-gray-800 leading-relaxed">
                {item.definition}
              </p>
            </div>
          ))}

          {filteredTerms.length === 0 && (
            <div className="text-center py-8 text-gray-500 font-bold">
              No matching ISO 14064 terms found.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
