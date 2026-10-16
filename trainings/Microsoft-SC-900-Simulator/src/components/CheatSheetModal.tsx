import React, { useState } from 'react';
import { SC900_CHEAT_SHEET } from '../data/cheatSheetData';
import { X, Printer, Copy, Check, Zap, AlertTriangle, BookOpen, Search, ShieldCheck } from 'lucide-react';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const filteredSections = SC900_CHEAT_SHEET.filter(sec => {
    if (activeTab !== 'all' && sec.id !== activeTab) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const titleMatch = sec.title.toLowerCase().includes(q) || sec.domain.toLowerCase().includes(q);
    const pointMatch = sec.keyPoints.some(
      p => p.concept.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.examTrap.toLowerCase().includes(q)
    );
    return titleMatch || pointMatch;
  });

  const handleCopyAll = () => {
    let fullText = "=== MICROSOFT SC-900 EXAM HIGH-YIELD CRAM SHEET ===\n\n";
    SC900_CHEAT_SHEET.forEach(sec => {
      fullText += `--- ${sec.domain.toUpperCase()} ---\nTitle: ${sec.title}\n\n`;
      sec.keyPoints.forEach(p => {
        fullText += `• ${p.concept}\n  Details: ${p.description}\n  EXAM TRAP: ${p.examTrap}\n\n`;
      });
    });
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white border-4 border-black rounded-3xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        
        {/* Modal Header */}
        <div className="bg-amber-300 border-b-4 border-black p-4 sm:p-6 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-black text-amber-300 rounded-2xl border-2 border-black">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-black text-white font-black text-[10px] sm:text-xs px-2 py-0.5 rounded uppercase">
                  HIGH-YIELD REVISION
                </span>
                <span className="font-black text-xs text-black uppercase hidden sm:inline">100% PASS GUARANTEE NOTES</span>
              </div>
              <h2 className="font-black text-lg sm:text-2xl text-black uppercase tracking-tight">
                SC-900 OFFICIAL EXAM CRAM SHEET
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyAll}
              className="px-3 py-2 bg-white hover:bg-slate-100 border-2 border-black rounded-xl font-black text-xs text-black uppercase flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5"
              title="Copy text to notes"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span className="hidden sm:inline">{copied ? 'COPIED!' : 'COPY SHEET'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-2 bg-white hover:bg-slate-100 border-2 border-black rounded-xl font-black text-xs text-black uppercase flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5"
              title="Print cheat sheet"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">PRINT</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 bg-red-400 hover:bg-red-500 text-black border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-slate-100 border-b-3 border-black p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto no-scrollbar">
            {[
              { id: 'all', label: 'ALL DOMAINS' },
              { id: 'concepts', label: '1. CONCEPTS' },
              { id: 'entra', label: '2. ENTRA' },
              { id: 'defender', label: '3. DEFENDER' },
              { id: 'purview', label: '4. PURVIEW' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg border-2 border-black font-black text-xs uppercase whitespace-nowrap transition-all ${
                  activeTab === tab.id ? 'bg-black text-amber-300' : 'bg-white text-black hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search concepts, traps..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-white border-2 border-black pl-9 pr-3 py-1.5 rounded-xl font-bold text-xs text-black"
            />
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-8 flex-1">
          {filteredSections.map(sec => (
            <div key={sec.id} className="bg-white border-3 border-black rounded-2xl p-5 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] space-y-5">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-3 border-black pb-3">
                <div>
                  <span className={`font-black text-xs uppercase px-2.5 py-0.5 rounded border border-black inline-block mb-1 ${sec.color}`}>
                    {sec.domain}
                  </span>
                  <h3 className="font-black text-xl text-black uppercase">{sec.title}</h3>
                </div>
                <div className="flex items-center gap-1 text-xs font-black text-slate-600 bg-slate-100 border border-black px-2.5 py-1 rounded-lg">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>HIGH WEIGHTAGE DOMAIN</span>
                </div>
              </div>

              {/* Key Concept Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sec.keyPoints.map((pt, idx) => (
                  <div key={idx} className="bg-slate-50 border-2 border-black p-4 rounded-xl space-y-2 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <BookOpen className="w-4 h-4 text-purple-700" />
                        <h4 className="font-black text-sm text-black uppercase">{pt.concept}</h4>
                      </div>
                      <p className="font-bold text-xs text-slate-800 leading-relaxed">
                        {pt.description}
                      </p>
                    </div>

                    <div className="bg-amber-100 border-2 border-black p-2.5 rounded-lg text-xs font-black text-black flex items-start gap-2 mt-2">
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-amber-900 uppercase block text-[10px]">EXAM TRAP / DISTRACTOR:</span>
                        <span className="text-black">{pt.examTrap}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Comparison Table */}
              {sec.comparisonTable && (
                <div className="space-y-2 pt-2">
                  <span className="font-black text-xs text-black uppercase block">QUICK COMPARISON MATRIX</span>
                  <div className="overflow-x-auto border-2 border-black rounded-xl">
                    <table className="w-full text-left text-xs font-bold border-collapse">
                      <thead>
                        <tr className="bg-black text-white font-black uppercase border-b-2 border-black">
                          {sec.comparisonTable.headers.map((h, i) => (
                            <th key={i} className="p-2.5 border-r border-slate-700 last:border-r-0">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.comparisonTable.rows.map((row, rIdx) => (
                          <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                            {row.map((cell, cIdx) => (
                              <th key={cIdx} className="p-2.5 border-t border-r border-slate-200 last:border-r-0 font-extrabold text-black">
                                {cell}
                              </th>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="bg-slate-900 border-t-3 border-black p-3 sm:p-4 text-center shrink-0">
          <p className="font-black text-xs text-white uppercase tracking-wider">
            ⚡ MASTER ALL 4 DOMAINS TO ASSURE YOUR SC-900 CERTIFICATION PASS (84/120 REQUIRED ON FULL SIMULATOR)
          </p>
        </div>

      </div>
    </div>
  );
};
