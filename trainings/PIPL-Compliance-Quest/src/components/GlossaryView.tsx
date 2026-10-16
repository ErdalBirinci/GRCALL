import React, { useState } from 'react';
import { PIPL_ARTICLES } from '../data/piplArticles';
import { Search, BookOpen, AlertTriangle, ShieldCheck, Tag } from 'lucide-react';

export const GlossaryView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('ALL');

  const allTags = Array.from(new Set(PIPL_ARTICLES.flatMap((a) => a.tags)));

  const filteredArticles = PIPL_ARTICLES.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.keyText.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.plainEnglish.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.number.toString() === searchTerm.trim();
    const matchesTag = selectedTag === 'ALL' || art.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Title */}
      <div className="bg-white border-3 border-black rounded-2xl p-6 mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-teal-600 border-2 border-black flex items-center justify-center text-white shrink-0 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <BookOpen className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="bg-teal-100 text-teal-900 font-black text-xs px-2.5 py-0.5 rounded border border-black uppercase">
              EXHAUSTIVE LEGAL REPOSITORY
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
              PIPL Legal Articles & Statutory Directory
            </h1>
            <p className="text-xs sm:text-sm font-bold text-slate-600 mt-0.5">
              Browse articles with plain-English breakdowns, separate consent tags, and penalty details.
            </p>
          </div>
        </div>
      </div>

      {/* Search & Tag Filter */}
      <div className="space-y-3 mb-6">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search article number or keywords (e.g., Article 3, 13, 28, 38, Separate Consent, Fine)..."
            className="w-full bg-white border-2 border-black rounded-xl pl-9 pr-3 py-2.5 text-xs font-bold text-slate-900 outline-none shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
          />
        </div>

        {/* Tags list */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedTag('ALL')}
            className={`px-2.5 py-1 rounded-lg border border-black font-black text-[11px] uppercase whitespace-nowrap transition-all ${
              selectedTag === 'ALL'
                ? 'bg-teal-600 text-white shadow-[1px_1px_0_0_rgba(0,0,0,1)]'
                : 'bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            ALL STATUTES
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-2.5 py-1 rounded-lg border border-black font-black text-[11px] uppercase whitespace-nowrap transition-all ${
                selectedTag === tag
                  ? 'bg-teal-600 text-white shadow-[1px_1px_0_0_rgba(0,0,0,1)]'
                  : 'bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Articles List */}
      <div className="space-y-4">
        {filteredArticles.map((art) => (
          <div
            key={art.number}
            className="bg-amber-50/70 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black/20 pb-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="bg-black text-amber-300 font-black text-xs px-2.5 py-0.5 rounded border border-black uppercase">
                  ARTICLE {art.number}
                </span>
                <h3 className="font-black text-base text-slate-900 tracking-tight">
                  {art.title}
                </h3>
              </div>

              {art.requiresSeparateConsent && (
                <span className="bg-red-600 text-white font-black text-[10px] px-2.5 py-0.5 rounded border border-black uppercase shadow-[1px_1px_0_0_rgba(0,0,0,1)] animate-pulse">
                  ⚡ SEPARATE CONSENT MANDATORY
                </span>
              )}
            </div>

            {/* Official Legal Text */}
            <div className="bg-white border-2 border-black p-3 rounded-xl mb-3">
              <span className="font-black text-[10px] uppercase text-slate-500 block mb-0.5">
                STATUTORY TEXT PROVISION:
              </span>
              <p className="text-xs font-bold text-slate-800 leading-relaxed">
                "{art.keyText}"
              </p>
            </div>

            {/* Plain English & GDPR Notes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
              <div className="bg-emerald-50 border border-emerald-700 p-3 rounded-xl">
                <span className="font-black text-[10px] uppercase text-emerald-900 block mb-0.5">
                  💡 PLAIN-ENGLISH EXECUTIVE SUMMARY:
                </span>
                <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                  {art.plainEnglish}
                </p>
              </div>

              <div className="bg-purple-50 border border-purple-700 p-3 rounded-xl">
                <span className="font-black text-[10px] uppercase text-purple-900 block mb-0.5">
                  🇪U GDPR COMPARISON NOTE:
                </span>
                <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                  {art.gdprComparison}
                </p>
              </div>
            </div>

            {/* Statutory Penalty Risk */}
            <div className="bg-red-50 border border-red-300 p-2.5 rounded-lg text-xs font-bold text-red-900 flex items-center justify-between">
              <span>⚠️ STATUTORY PENALTY: {art.penalties}</span>
              <div className="flex items-center gap-1">
                {art.tags.map((t) => (
                  <span key={t} className="text-[9px] bg-white border border-red-300 px-1.5 py-0.2 rounded font-black text-slate-700">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
