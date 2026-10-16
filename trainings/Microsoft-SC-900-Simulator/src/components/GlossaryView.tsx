import React, { useState } from 'react';
import { GLOSSARY_ITEMS } from '../data/glossaryData';
import { Search, BookOpen, Layers, Key, Lock, FileText, CheckCircle2, Copy, Check } from 'lucide-react';

export const GlossaryView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredItems = GLOSSARY_ITEMS.filter(item => {
    const matchesSearch = item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.definition.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (item.keyExamDifference && item.keyExamDifference.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCat = selectedCat === 'All' || item.category === selectedCat;
    return matchesSearch && matchesCat;
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="bg-cyan-300 border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="bg-black text-white font-black text-xs px-3 py-1 rounded uppercase">
            ULTIMATE CHEAT SHEET
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-black uppercase tracking-tight mt-1">
            SC-900 COMPARISON GUIDE & GLOSSARY
          </h2>
          <p className="font-bold text-black text-xs sm:text-sm mt-1">
            Quickly reference core differences, acronyms, and key exam distractors.
          </p>
        </div>

        <div className="bg-white border-3 border-black px-4 py-2 rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-center">
          <span className="font-black text-xs text-slate-500 uppercase block">TERMS CATALOG</span>
          <span className="font-black text-2xl text-black">{filteredItems.length} / {GLOSSARY_ITEMS.length}</span>
        </div>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="bg-white border-4 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
          <input
            type="text"
            placeholder="Search SC-900 terms, e.g. Authentication, B2B, Retention, Audit..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border-2 border-black pl-10 pr-4 py-2.5 rounded-xl font-bold text-sm text-black"
          />
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-black">
          {['All', 'Concepts', 'Identity (Entra)', 'Security (Defender/Sentinel)', 'Compliance (Purview/Governance)'].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1.5 rounded-lg border-2 border-black uppercase transition-all shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${
                selectedCat === cat ? 'bg-cyan-300 text-black' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Glossary Items List */}
      <div className="space-y-4">
        {filteredItems.map(item => {
          const copyText = `${item.term} (${item.category}): ${item.definition}${item.keyExamDifference ? `\nExam Note: ${item.keyExamDifference}` : ''}`;
          const isCopied = copiedId === item.id;

          return (
            <div key={item.id} className="bg-white border-3 border-black p-5 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3 relative group">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <h3 className="font-black text-lg text-black uppercase">{item.term}</h3>
                  <button
                    onClick={() => handleCopy(item.id, copyText)}
                    className="p-1 bg-slate-100 hover:bg-amber-300 border border-black rounded transition-colors text-black"
                    title="Copy summary to clipboard"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  {isCopied && <span className="font-black text-[10px] text-emerald-700 uppercase bg-emerald-100 px-1.5 py-0.5 rounded border border-emerald-500">COPIED!</span>}
                </div>

                <span className="font-black text-xs bg-amber-300 text-black border border-black px-2.5 py-0.5 rounded">
                  {item.category}
                </span>
              </div>

              <p className="font-extrabold text-sm text-slate-800 leading-relaxed">
                {item.definition}
              </p>

              {item.keyExamDifference && (
                <div className="bg-cyan-50 border-2 border-black p-3 rounded-xl flex items-start gap-2">
                  <span className="font-black text-sm">⚡</span>
                  <div>
                    <span className="font-black text-xs text-cyan-950 uppercase block">CRITICAL SC-900 EXAM DISTINCTION:</span>
                    <p className="font-black text-xs text-black mt-0.5">{item.keyExamDifference}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
