import React, { useState } from 'react';
import { glossaryTerms } from '../data/simulationData';
import { BookOpen, X, Search } from 'lucide-react';

interface GlossaryModalProps {
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = glossaryTerms.filter(item =>
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-[10px_10px_0_0_#000] relative space-y-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-rose-200 hover:bg-rose-300 border-2 border-black rounded-xl shadow-[2px_2px_0_0_#000]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 border-b-3 border-black pb-4">
          <div className="w-10 h-10 bg-purple-300 border-2 border-black rounded-xl flex items-center justify-center text-xl shadow-[2px_2px_0_0_#000]">
            📖
          </div>
          <div>
            <h2 className="text-2xl font-black text-neutral-900">ISO 14001:2015 Glossary</h2>
            <p className="text-xs font-bold text-neutral-600">Key terminology & definitions</p>
          </div>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search ISO terms (e.g., aspect, impact, non-conformity)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-neutral-50 border-3 border-black rounded-xl font-medium text-sm shadow-[3px_3px_0_0_#000] focus:outline-none focus:bg-white"
          />
        </div>

        {/* Terms list */}
        <div className="max-h-96 overflow-y-auto space-y-4 pr-2">
          {filteredTerms.length > 0 ? (
            filteredTerms.map((item, idx) => (
              <div key={idx} className="bg-neutral-50 border-2 border-black rounded-xl p-4 shadow-[3px_3px_0_0_#000] space-y-1">
                <h4 className="font-black text-base text-emerald-800">{item.term}</h4>
                <p className="text-sm text-neutral-700 leading-relaxed font-medium">{item.definition}</p>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-neutral-500 font-bold">
              No matching terms found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
