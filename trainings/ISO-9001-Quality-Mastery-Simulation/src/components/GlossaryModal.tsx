import React, { useState } from 'react';
import { ISO_GLOSSARY } from '../data/glossary';
import { GlossaryTerm } from '../types';
import { X, Search, BookOpen } from 'lucide-react';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCat, setSelectedCat] = useState<string>('All');

  const filtered = ISO_GLOSSARY.filter((item) => {
    const matchesSearch =
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.shortDef.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.clause && item.clause.includes(searchTerm));

    const matchesCat = selectedCat === 'All' || item.category === selectedCat;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-amber-300 w-full max-w-4xl max-h-[90vh] rounded-3xl border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-5 border-b-4 border-black flex items-center justify-between bg-yellow-400">
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-black" />
            <h3 className="font-black text-xl text-black uppercase">
              ISO 9001 CLAUSE HANDBOOK & GLOSSARY
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 bg-black text-yellow-300 rounded-xl border-2 border-black hover:bg-rose-500 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Controls */}
        <div className="p-4 bg-white border-b-3 border-black space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-gray-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by clause (e.g. 7.1.5), term (e.g. CAPA), or keyword..."
              className="w-full pl-9 pr-4 py-2 bg-amber-50 rounded-xl border-2 border-black text-xs md:text-sm font-bold text-black focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto">
            {['All', 'Principle', 'Requirement', 'Audit', 'Structure'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-black transition-all ${
                  selectedCat === cat
                    ? 'bg-amber-300 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                    : 'bg-slate-100 text-gray-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Glossary Terms List */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-10 text-gray-800 font-bold">
              No matching ISO 9001 terms found for "{searchTerm}".
            </div>
          ) : (
            filtered.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-2xl border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-black text-base text-black flex items-center gap-2">
                    {item.term}
                    {item.clause && (
                      <span className="font-mono text-[10px] bg-black text-yellow-300 font-bold px-2 py-0.5 rounded border border-black">
                        Clause {item.clause}
                      </span>
                    )}
                  </h4>
                  <span className="font-mono text-[10px] bg-cyan-100 text-cyan-900 font-bold px-2 py-0.5 rounded border border-black uppercase">
                    {item.category}
                  </span>
                </div>

                <p className="text-xs md:text-sm text-gray-800 font-medium">
                  {item.shortDef}
                </p>

                <div className="bg-amber-50 border-2 border-black p-2.5 rounded-xl text-xs text-black font-semibold">
                  <span className="text-rose-500 font-bold">🦸 INSPECTOR NOVA EXPLANATION: </span>
                  <span>{item.comicExplanation}</span>
                </div>

                <div className="text-[11px] text-gray-700 font-bold">
                  <span className="text-black uppercase">Real Example: </span>
                  <span>{item.example}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
