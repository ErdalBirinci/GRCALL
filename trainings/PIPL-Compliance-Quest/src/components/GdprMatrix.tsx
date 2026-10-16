import React, { useState } from 'react';
import { GDPR_VS_PIPL_MATRIX } from '../data/glossaryData';
import { Sparkles, Search, CheckCircle2, AlertTriangle, Scale } from 'lucide-react';

export const GdprMatrix: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStrictness, setFilterStrictness] = useState<string>('ALL');

  const filteredRows = GDPR_VS_PIPL_MATRIX.filter((row) => {
    const matchesSearch =
      row.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.piplRule.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.gdprRule.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStrictness === 'ALL' || row.strictness === filterStrictness;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Title */}
      <div className="bg-white border-3 border-black rounded-2xl p-6 mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-600 border-2 border-black flex items-center justify-center text-white shrink-0 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <Scale className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="bg-indigo-100 text-indigo-900 font-black text-xs px-2.5 py-0.5 rounded border border-black uppercase">
              GLOBAL STATUTORY MATRIX
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
              PIPL (China) vs. GDPR (EU) Comparison Matrix
            </h1>
            <p className="text-xs sm:text-sm font-bold text-slate-600 mt-0.5">
              Side-by-side comparison of China's Personal Information Protection Law vs Europe's GDPR.
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search topics (e.g., Legitimate Interest, Fines, Cross-Border, Separate Consent)..."
            className="w-full bg-white border-2 border-black rounded-xl pl-9 pr-3 py-2 text-xs font-bold text-slate-900 outline-none shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
          />
        </div>

        <div className="flex items-center gap-1 w-full sm:w-auto">
          {['ALL', 'PIPL Stricter', 'Equivalent'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStrictness(st)}
              className={`px-3 py-2 rounded-xl border-2 border-black font-black text-xs uppercase transition-all ${
                filterStrictness === st
                  ? 'bg-indigo-600 text-white shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
                  : 'bg-white text-slate-800 hover:bg-slate-100'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Cards */}
      <div className="space-y-4">
        {filteredRows.map((row, idx) => (
          <div
            key={idx}
            className="bg-amber-50/70 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:border-indigo-700 transition-colors"
          >
            <div className="flex items-center justify-between border-b-2 border-black/20 pb-2 mb-3">
              <h3 className="font-black text-base text-slate-900 tracking-tight">
                {row.topic}
              </h3>
              <span
                className={`px-2.5 py-0.5 rounded font-black text-[10px] border border-black uppercase ${
                  row.strictness === 'PIPL Stricter'
                    ? 'bg-red-500 text-white'
                    : 'bg-emerald-500 text-white'
                }`}
              >
                {row.strictness}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
              {/* PIPL Side */}
              <div className="bg-red-50/80 border-2 border-red-800 p-3.5 rounded-xl">
                <span className="font-black text-xs uppercase text-red-900 block mb-1">
                  🇨🇳 CHINA PIPL RULE:
                </span>
                <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                  {row.piplRule}
                </p>
              </div>

              {/* GDPR Side */}
              <div className="bg-blue-50/80 border-2 border-blue-800 p-3.5 rounded-xl">
                <span className="font-black text-xs uppercase text-blue-900 block mb-1">
                  🇪🇺 EUROPE GDPR RULE:
                </span>
                <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                  {row.gdprRule}
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-400 p-2.5 rounded-lg text-xs font-bold text-slate-700">
              <span className="font-black text-slate-900 mr-1 uppercase">EXECUTIVE INSIGHT:</span>
              {row.details}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
