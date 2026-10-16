import React, { useState } from 'react';
import { GLOSSARY_ITEMS } from '../data/glossaryData';
import { HelpCircle, Search, X, BookOpen } from 'lucide-react';

interface GlossaryModalProps {
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = GLOSSARY_ITEMS.filter(
    item =>
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 relative shadow-2xl comic-border-lg">
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-200 mb-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-amber-500" />
            <h3 className="font-black text-slate-900 text-lg">Australian Infosec Acronym Glossary</h3>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-900 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search acronyms (e.g. ASD, IRAP, PSPF, AACA)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border-2 border-slate-900 rounded-xl text-sm font-medium focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Glossary Items List */}
        <div className="space-y-3 max-h-[450px] overflow-y-auto pr-2">
          {filteredItems.map((item) => (
            <div key={item.term} className="p-4 bg-slate-50 border-2 border-slate-900 rounded-xl">
              <div className="flex items-center justify-between mb-1">
                <span className="font-black text-slate-900 text-base">{item.term}</span>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 bg-amber-400 text-slate-950 rounded border border-slate-900">
                  {item.category}
                </span>
              </div>
              <div className="text-xs font-bold text-amber-600 mb-2">{item.fullName}</div>
              <p className="text-xs text-slate-700 font-medium leading-relaxed mb-2">{item.definition}</p>
              <div className="text-[11px] font-semibold text-cyan-900 bg-cyan-50 p-2 rounded border border-cyan-200">
                💡 ISM Context: {item.ismContext}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
