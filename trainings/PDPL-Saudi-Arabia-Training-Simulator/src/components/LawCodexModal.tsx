import React, { useState } from 'react';
import { PDPL_LAW_ARTICLES } from '../data/lawCodex';
import { CHARACTERS } from '../data/characters';
import { Search, X, BookOpen, Users, Scale, Quote, Shield } from 'lucide-react';

interface LawCodexModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LawCodexModal: React.FC<LawCodexModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'CODEX' | 'CHARACTERS'>('CODEX');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  if (!isOpen) return null;

  const categories = ['ALL', 'General Principles', 'Data Rights', 'Controller Duties', 'Cross-Border', 'Security & Breach', 'Penalties & Enforcement'];

  const filteredArticles = PDPL_LAW_ARTICLES.filter(art => {
    const matchesCategory = selectedCategory === 'ALL' || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.number.toString().includes(searchTerm) ||
      art.practicalKeyTakeaway.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const characterList = Object.values(CHARACTERS);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-pop">
      <div className="bg-white app-border app-shadow-lg rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border-4 border-slate-950">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b-4 border-slate-950">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber-400 app-border-sm flex items-center justify-center text-slate-950 font-black text-xl rounded-lg rotate-[-3deg]">
              ⚖️
            </div>
            <div>
              <h3 className="font-extrabold text-lg sm:text-xl tracking-tight text-amber-300">
                PDPL LAW CODEX & SIMULATOR HANDBOOK
              </h3>
              <p className="text-xs text-slate-300">
                Royal Decree No. M/19 & M/148 • Articles, Guidance & Character Directory
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white app-border-sm transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Top View Mode Switcher */}
        <div className="flex border-b-2 border-slate-900 bg-slate-950 text-xs font-black uppercase">
          <button
            onClick={() => setActiveTab('CODEX')}
            className={`flex-1 py-3 px-4 flex items-center justify-center space-x-2 transition-colors ${
              activeTab === 'CODEX'
                ? 'bg-amber-400 text-slate-950 border-r-2 border-slate-900'
                : 'text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-850'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>PDPL Articles & Law Codex</span>
          </button>

          <button
            onClick={() => setActiveTab('CHARACTERS')}
            className={`flex-1 py-3 px-4 flex items-center justify-center space-x-2 transition-colors ${
              activeTab === 'CHARACTERS'
                ? 'bg-amber-400 text-slate-950 border-l-2 border-slate-900'
                : 'text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-850'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Simulator Characters ({characterList.length})</span>
          </button>
        </div>

        {activeTab === 'CODEX' ? (
          <>
            {/* Search & Category Filter Controls */}
            <div className="p-4 bg-slate-100 border-b-2 border-slate-900 space-y-3">
              
              {/* Search Input */}
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search by article number, title, keyword (e.g., 'breach', 'consent', 'transfer', 'fine')..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white app-border-sm rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400 text-slate-900 placeholder-slate-400"
                />
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1 text-xs">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg font-bold app-border-sm transition-colors whitespace-nowrap ${
                      selectedCategory === cat
                        ? 'bg-amber-400 text-slate-950 app-shadow-sm'
                        : 'bg-white hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

            </div>

            {/* Articles List */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50 halftone-bg">
              {filteredArticles.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <BookOpen className="w-12 h-12 mx-auto mb-2 opacity-40 text-slate-900" />
                  <p className="font-bold text-sm">No PDPL articles matched your search.</p>
                  <p className="text-xs text-slate-400">Try searching for terms like 'consent', 'breach', '30 days', or '5 million'.</p>
                </div>
              ) : (
                filteredArticles.map((art) => (
                  <div
                    key={art.number}
                    className="bg-white app-border rounded-xl p-4 app-shadow-sm border-2 border-slate-900 hover:border-amber-500 transition-all"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2 mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="bg-slate-900 text-amber-300 font-extrabold text-xs px-2.5 py-0.5 rounded app-border-sm font-mono">
                          ARTICLE {art.number}
                        </span>
                        <h4 className="font-black text-sm sm:text-base text-slate-900">
                          {art.title}
                        </h4>
                      </div>
                      <span className="bg-emerald-100 text-emerald-900 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-300 uppercase">
                        {art.category}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-800 font-semibold mb-2">
                      {art.summary}
                    </p>

                    <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                      {art.fullTextSummary}
                    </p>

                    <div className="bg-amber-50 border-l-4 border-amber-500 p-2.5 rounded-r-lg text-xs font-semibold text-amber-950">
                      <span className="font-black text-amber-900 block uppercase text-[10px] mb-0.5">
                        💡 PRACTICAL COMPLIANCE TAKEAWAY
                      </span>
                      {art.practicalKeyTakeaway}
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        ) : (
          /* Characters View Section */
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50 halftone-bg">
            <div className="bg-amber-100 app-border p-3.5 rounded-xl text-xs text-slate-900 font-bold border-2 border-slate-900 mb-2">
              🎭 Meet the recurring cast of characters in the PDPL enterprise scenario panels. Each character represents key corporate stakeholders, regulatory auditors, or data subjects facing privacy dilemmas under KSA law.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {characterList.map((char) => (
                <div
                  key={char.id}
                  className={`bg-white app-border rounded-xl p-4 app-shadow-sm border-2 border-slate-900 flex flex-col justify-between`}
                >
                  <div>
                    {/* Character Header */}
                    <div className="flex items-center space-x-3 border-b-2 border-slate-200 pb-3 mb-3">
                      <div
                        className="w-12 h-12 rounded-xl app-border-sm flex items-center justify-center text-2xl flex-shrink-0"
                        style={{ backgroundColor: char.bgColor }}
                      >
                        {char.avatar}
                      </div>
                      <div>
                        <h4 className="font-black text-base text-slate-900 leading-tight">
                          {char.name}
                        </h4>
                        <span
                          className="text-[11px] font-extrabold uppercase font-mono px-2 py-0.5 rounded inline-block mt-0.5 border"
                          style={{
                            color: char.color,
                            backgroundColor: char.bgColor,
                            borderColor: char.color,
                          }}
                        >
                          {char.title}
                        </span>
                      </div>
                    </div>

                    {/* Famous Quote */}
                    <div className="bg-slate-50 app-border-sm p-3 rounded-lg mb-3 flex items-start space-x-2">
                      <Quote className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                      <p className="text-xs font-semibold text-slate-700 italic leading-snug">
                        "{char.quote}"
                      </p>
                    </div>
                  </div>

                  {/* Simulator Role Description */}
                  <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-600 font-medium">
                    <span className="font-extrabold text-slate-900 block uppercase text-[10px] mb-0.5">
                      📌 SIMULATOR ROLE
                    </span>
                    {char.id === 'CPO' && 'The protagonist and player avatar responsible for maintaining legal compliance, conducting DPIAs, managing breach timelines, and balancing business velocity with privacy rules.'}
                    {char.id === 'SDAIA_INSPECTOR' && 'Senior regulatory auditor from the Saudi Data and AI Authority (SDAIA). Conducts inspections, audits RoPA logs, and enforces Article 35-39 penalties.'}
                    {char.id === 'DEVELOPER' && 'Technical lead overseeing database schemas, cloud infrastructure, API consent flags, anonymization pipelines, and technical security controls.'}
                    {char.id === 'MARKETING_DIR' && 'Drives customer acquisition, direct messaging campaigns, promotional offers, and customer profiling under strict consent rules (Article 5 & 10).'}
                    {char.id === 'CEO' && 'Executive leader focusing on business launch targets, revenue growth, enterprise valuation, and mitigating corporate fine liabilities up to 5,000,000 SAR.'}
                    {char.id === 'CUSTOMER' && 'Individual data subject whose personal data is processed. Requests access, corrections, or complete data erasure under Data Subject Rights (Article 4).'}
                    {char.id === 'SECURITY_ENG' && 'Defends cloud infrastructure against cybersecurity threats, detects unauthorized bucket exposures, and triggers the 72-hour incident clock (Article 14).'}
                    {char.id === 'SYSTEM' && 'AI-driven compliance engine delivering legal feedback, explaining PDPL articles, and calculating penalty risk scores in real-time.'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="p-3 bg-slate-900 text-white border-t-2 border-slate-950 text-center text-xs text-slate-400 font-medium">
          Source: Saudi Data and AI Authority (SDAIA) & National Data Management Office (NDMO) • Royal Decree M/19
        </div>

      </div>
    </div>
  );
};

