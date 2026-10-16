import React, { useState, useEffect } from 'react';
import { GLOSSARY } from '../data/iecCoreData';
import { GlossaryItem } from '../types';
import { soundFx } from '../utils/soundEffects';
import { BookOpen, Search, X, Tag, FileText, CheckCircle2 } from 'lucide-react';

interface QuickGlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTerm?: string | null;
}

export const QuickGlossaryModal: React.FC<QuickGlossaryModalProps> = ({
  isOpen,
  onClose,
  initialTerm,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<GlossaryItem>(GLOSSARY[0]);

  useEffect(() => {
    if (initialTerm) {
      const match = GLOSSARY.find(
        (g) =>
          g.term.toLowerCase().includes(initialTerm.toLowerCase()) ||
          initialTerm.toLowerCase().includes(g.term.toLowerCase())
      );
      if (match) {
        setSelectedItem(match);
      }
    }
  }, [initialTerm, isOpen]);

  if (!isOpen) return null;

  const filtered = GLOSSARY.filter(
    (item) =>
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.acronym && item.acronym.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-yellow-50 border-4 border-black rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-[12px_12px_0px_#000] overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="bg-cyan-300 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-7 h-7 text-black" />
            <div>
              <h2 className="font-black text-xl text-black uppercase italic">
                IEC 62443 QUICK GLOSSARY
              </h2>
              <p className="text-xs font-extrabold text-cyan-950 uppercase">
                INSTANT OT SECURITY DEFINITIONS & CLAUSES
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="p-1.5 bg-black text-yellow-400 rounded-lg border-2 border-black hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 bg-white border-b-4 border-black flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search terms, acronyms, or clauses..."
              className="w-full bg-slate-100 border-2 border-black pl-9 pr-4 py-2 rounded-lg font-extrabold text-xs text-black focus:outline-none focus:bg-white shadow-[2px_2px_0px_#000]"
            />
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-3">
          {/* Terms List Sidebar */}
          <div className="border-b-4 md:border-b-0 md:border-r-4 border-black overflow-y-auto max-h-[30vh] md:max-h-none p-3 space-y-2 bg-yellow-100/60">
            {filtered.map((item) => {
              const isSelected = selectedItem.term === item.term;
              return (
                <button
                  key={item.term}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedItem(item);
                  }}
                  className={`w-full text-left p-2.5 rounded-lg border-2 border-black font-black text-xs transition-all shadow-[2px_2px_0px_#000] flex items-center justify-between ${
                    isSelected
                      ? 'bg-yellow-400 text-black border-black translate-x-1'
                      : 'bg-white hover:bg-yellow-200 text-slate-800'
                  }`}
                >
                  <span className="truncate pr-1">{item.term}</span>
                  <span className="bg-black text-yellow-300 text-[9px] font-mono px-1 rounded flex-shrink-0">
                    {item.iecPart}
                  </span>
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div className="text-center py-6 text-xs font-bold text-slate-500">
                No matching terms found.
              </div>
            )}
          </div>

          {/* Selected Term Detail Pane */}
          <div className="p-5 overflow-y-auto md:col-span-2 bg-white flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between border-b-3 border-black pb-3 mb-4 gap-2">
                <div>
                  <h3 className="font-black text-2xl text-black uppercase italic">
                    {selectedItem.term}
                  </h3>
                  {selectedItem.acronym && (
                    <p className="font-extrabold text-xs text-purple-900 mt-0.5">
                      {selectedItem.acronym}
                    </p>
                  )}
                </div>
                <span className="bg-black text-yellow-400 font-mono font-black text-xs px-2.5 py-1 rounded border-2 border-black shadow-[2px_2px_0px_#000] whitespace-nowrap">
                  IEC 62443-{selectedItem.iecPart}
                </span>
              </div>

              {/* Definition */}
              <div className="mb-4">
                <span className="block text-[10px] font-black uppercase text-slate-700 tracking-wider mb-1 flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" /> OFFICIAL DEFINITION
                </span>
                <p className="text-xs md:text-sm font-semibold text-slate-900 leading-relaxed bg-yellow-50 border-2 border-black p-3 rounded-lg shadow-[2px_2px_0px_#000]">
                  {selectedItem.definition}
                </p>
              </div>

              {/* Real World Example */}
              {selectedItem.example && (
                <div className="mb-4">
                  <span className="block text-[10px] font-black uppercase text-slate-700 tracking-wider mb-1 flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5" /> REAL-WORLD OT EXAMPLE
                  </span>
                  <p className="text-xs font-medium text-slate-800 bg-cyan-50 border-2 border-black p-3 rounded-lg italic shadow-[2px_2px_0px_#000]">
                    "{selectedItem.example}"
                  </p>
                </div>
              )}
            </div>

            {/* Quick Tip */}
            <div className="bg-purple-100 border-2 border-black p-3 rounded-lg text-xs font-bold text-purple-950 flex items-center gap-2 mt-4">
              <CheckCircle2 className="w-5 h-5 text-purple-900 flex-shrink-0" />
              <span>You can click highlighted technical terms anywhere in the story to open this glossary!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
