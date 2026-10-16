import React, { useState } from 'react';
import { GLOSSARY_TERMS } from '../data/iso37001Data';
import { X, Search, BookOpen } from 'lucide-react';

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
    item.isoReference.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white story-border rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-amber-300 p-6 border-b-4 border-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-400 p-2 rounded-xl story-border-sm">
              <BookOpen className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">ISO 37001 Master Glossary</h2>
              <p className="text-xs font-bold text-slate-700">Anti-Bribery Terminology & Clause References</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="bg-white hover:bg-slate-100 p-2 rounded-xl story-button text-slate-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 bg-slate-50 border-b-2 border-slate-200">
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search terms like due diligence, facilitation payment, PEP..."
              className="w-full bg-white pl-10 pr-4 py-3 rounded-xl story-border-sm font-bold text-slate-900 text-sm outline-none"
            />
          </div>
        </div>

        {/* Terms List */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {filteredTerms.length === 0 ? (
            <p className="text-center text-slate-500 py-8 font-bold">No matching ISO 37001 terms found.</p>
          ) : (
            filteredTerms.map((item, idx) => (
              <div key={idx} className="bg-white story-border-sm rounded-2xl p-4 hover:bg-amber-50/50 transition-colors">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-base font-black text-slate-900">{item.term}</h3>
                  <span className="text-[10px] font-black bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded shrink-0">
                    {item.isoReference}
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
        <div className="p-4 bg-slate-100 border-t-2 border-slate-200 text-center">
          <button
            onClick={onClose}
            className="bg-slate-900 text-amber-300 font-black px-6 py-2.5 rounded-xl story-button text-xs uppercase tracking-wider cursor-pointer"
          >
            Close Glossary
          </button>
        </div>

      </div>
    </div>
  );
};
