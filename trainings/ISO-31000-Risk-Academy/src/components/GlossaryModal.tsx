import React, { useState } from 'react';
import { GLOSSARY_TERMS } from '../data/simulationData';
import { X, Search, BookOpen, ShieldAlert } from 'lucide-react';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filteredTerms = GLOSSARY_TERMS.filter(item =>
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.isoClause.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-amber-50 border-4 border-slate-900 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-[8px_8px_0px_0px_#0f172a] overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b-4 border-slate-900">
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-black uppercase tracking-wider font-mono">ISO 31000 Risk Glossary</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 bg-amber-400 text-slate-900 hover:bg-amber-300 rounded-lg border-2 border-slate-900 font-bold transition-transform hover:scale-105"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 bg-amber-100 border-b-2 border-slate-900">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
            <input
              type="text"
              placeholder="Search terms, definitions, or ISO clauses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border-3 border-slate-900 rounded-xl font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-amber-500 shadow-[3px_3px_0px_0px_#0f172a]"
            />
          </div>
        </div>

        {/* List */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {filteredTerms.length === 0 ? (
            <div className="text-center py-12 text-slate-600 font-bold">
              <ShieldAlert className="w-12 h-12 mx-auto mb-2 text-amber-600" />
              No ISO 31000 terms found matching "{searchTerm}"
            </div>
          ) : (
            filteredTerms.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border-3 border-slate-900 rounded-xl p-4 shadow-[4px_4px_0px_0px_#0f172a] hover:translate-x-1 transition-transform"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-lg font-black text-slate-900 font-mono flex items-center gap-2">
                    <span className="w-3 h-3 bg-amber-500 rounded-full border border-slate-900 inline-block"></span>
                    {item.term}
                  </h3>
                  <span className="px-2.5 py-1 bg-amber-200 border-2 border-slate-900 text-xs font-black rounded-md text-slate-900 font-mono">
                    {item.isoClause}
                  </span>
                </div>
                <p className="text-slate-700 text-sm font-medium leading-relaxed">
                  {item.definition}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-100 border-t-3 border-slate-900 text-center text-xs font-bold text-slate-600">
          ISO 31000:2018 Official Standard Reference Dictionary
        </div>
      </div>
    </div>
  );
};
