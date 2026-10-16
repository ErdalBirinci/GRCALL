import React, { useState } from 'react';
import { CLAUSES_DATA } from '../data/clausesData';
import { HeroArchiveViewer } from './HeroArchiveViewer';
import { Layers, Search, FileText, CheckSquare, Lightbulb, HelpCircle, BookOpen, ShieldCheck } from 'lucide-react';

export const ClauseExplorer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'clauses' | 'archive'>('clauses');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeClauseNum, setActiveClauseNum] = useState<string>(CLAUSES_DATA[0].clauseNumber);

  const filteredClauses = CLAUSES_DATA.filter(
    (c) =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.clauseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.keyRequirements.some((r) => r.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const activeClause = CLAUSES_DATA.find((c) => c.clauseNumber === activeClauseNum) || CLAUSES_DATA[0];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-yellow-300 border-4 border-black rounded-2xl p-6 shadow-pop bg-theme-yellow">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-400 p-3 rounded-2xl border-2 border-white shadow-[2px_2px_0px_0px_#000]">
              <Layers className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-black">ISO/IEC 20000-1 Clause Explorer & Hero Archive</h2>
              <p className="text-sm font-bold text-black/80">
                A-Z Standard Reference, Mandatory Document Checklists, & Service Hero Knowledge Vault
              </p>
            </div>
          </div>

          {/* View Mode Toggle Tabs */}
          <div className="flex items-center gap-2 bg-black p-1.5 rounded-xl border-2 border-black shrink-0">
            <button
              onClick={() => setActiveTab('clauses')}
              className={`px-4 py-2 rounded-lg font-black text-xs md:text-sm transition-all flex items-center gap-1.5 ${
                activeTab === 'clauses'
                  ? 'bg-yellow-400 text-black shadow-pop-sm'
                  : 'text-white hover:text-yellow-300'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Clause Reference</span>
            </button>

            <button
              onClick={() => setActiveTab('archive')}
              className={`px-4 py-2 rounded-lg font-black text-xs md:text-sm transition-all flex items-center gap-1.5 ${
                activeTab === 'archive'
                  ? 'bg-yellow-400 text-black shadow-pop-sm'
                  : 'text-white hover:text-yellow-300'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Service Hero Archive</span>
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'archive' ? (
        <HeroArchiveViewer />
      ) : (
        <>
          {/* Clause Search & Filter Row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Clause Selector Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none w-full md:w-auto">
              {CLAUSES_DATA.map((c) => {
                const isActive = c.clauseNumber === activeClause.clauseNumber;
                return (
                  <button
                    key={c.clauseNumber}
                    onClick={() => setActiveClauseNum(c.clauseNumber)}
                    className={`px-4 py-2.5 rounded-xl border-3 font-black text-xs md:text-sm whitespace-nowrap transition-all shadow-[2px_2px_0px_0px_#000] ${
                      isActive
                        ? 'bg-black text-yellow-400 border-black scale-105'
                        : 'bg-white text-black border-black hover:bg-yellow-100'
                    }`}
                  >
                    <span>{c.clauseNumber}</span>
                  </button>
                );
              })}
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-5 h-5 absolute left-3 top-3 text-black" />
              <input
                type="text"
                placeholder="Search clause, doc, or requirement..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border-3 border-black rounded-xl text-xs md:text-sm font-bold placeholder-gray-500 shadow-pop-sm focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          </div>

          {/* Main Clause Detail Card */}
          <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-pop bg-dots space-y-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b-2 border-gray-200 pb-4">
              <div>
                <div className="inline-block bg-cyan-300 border-2 border-black font-black text-xs px-2.5 py-0.5 rounded-md uppercase mb-1">
                  Official Standard Section
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-black">
                  {activeClause.clauseNumber}: {activeClause.title}
                </h3>
              </div>

              {/* Shortcut to Service Hero Archive */}
              <button
                onClick={() => setActiveTab('archive')}
                className="bg-yellow-300 hover:bg-yellow-400 text-black font-black text-xs border-2 border-black px-3.5 py-2 rounded-xl shadow-pop-sm transition-transform active:translate-y-0.5 flex items-center gap-1.5 shrink-0"
              >
                <BookOpen className="w-4 h-4 text-black" />
                <span>View Hero Archive Diagrams & Pro-Tips</span>
              </button>
            </div>

            <p className="text-sm font-bold text-gray-800 leading-relaxed bg-yellow-50 p-4 rounded-xl border-2 border-black">
              {activeClause.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Mandatory Documents Checklist */}
              <div className="bg-emerald-50 border-3 border-black p-5 rounded-2xl shadow-pop-sm space-y-3">
                <h4 className="font-black text-sm text-black uppercase flex items-center gap-2 border-b-2 border-black pb-2">
                  <FileText className="w-5 h-5 text-emerald-800" />
                  <span>Mandatory Documented Information</span>
                </h4>
                <ul className="space-y-2">
                  {activeClause.mandatoryDocuments.map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs md:text-sm font-bold text-gray-900">
                      <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Clause Requirements */}
              <div className="bg-sky-50 border-3 border-black p-5 rounded-2xl shadow-pop-sm space-y-3">
                <h4 className="font-black text-sm text-black uppercase flex items-center gap-2 border-b-2 border-black pb-2">
                  <CheckSquare className="w-5 h-5 text-sky-800" />
                  <span>Core Operational Requirements</span>
                </h4>
                <ul className="space-y-2">
                  {activeClause.keyRequirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs md:text-sm font-bold text-gray-900">
                      <span className="bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 font-black">
                        {idx + 1}
                      </span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Practical Examples & Audit Secrets */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {/* Practical Implementation Examples */}
              <div className="bg-purple-50 border-3 border-black p-5 rounded-2xl shadow-pop-sm space-y-3">
                <h4 className="font-black text-sm text-black uppercase flex items-center gap-2 border-b-2 border-black pb-2">
                  <Lightbulb className="w-5 h-5 text-purple-800" />
                  <span>Practical Real-World Implementation</span>
                </h4>
                <ul className="space-y-2">
                  {activeClause.practicalExamples.map((ex, idx) => (
                    <li key={idx} className="text-xs md:text-sm font-bold text-gray-900 bg-white p-2.5 rounded-lg border-2 border-black">
                      💡 {ex}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Auditor Pro Tips */}
              <div className="bg-red-50 border-3 border-black p-5 rounded-2xl shadow-pop-sm space-y-3">
                <h4 className="font-black text-sm text-black uppercase flex items-center gap-2 border-b-2 border-black pb-2">
                  <HelpCircle className="w-5 h-5 text-red-800" />
                  <span>Auditor Pro Tips & Non-Conformity Traps</span>
                </h4>
                <ul className="space-y-2">
                  {activeClause.auditTips.map((tip, idx) => (
                    <li key={idx} className="text-xs md:text-sm font-bold text-gray-900 bg-white p-2.5 rounded-lg border-2 border-black">
                      ⚠️ {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
