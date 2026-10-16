import React, { useState } from 'react';
import { GRC_ARTICLES } from '../data/grcFrameworks';
import { GRC_GLOSSARY_TERMS } from '../data/grcTermsGlossary';
import { soundFX } from '../utils/soundEffects';
import { BookOpen, Search, Copy, Check, FileText, Bookmark, HelpCircle, X, Zap, ShieldCheck } from 'lucide-react';

export const GRCKnowledgeBase: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFramework, setSelectedFramework] = useState<string>('All');
  const [viewTab, setViewTab] = useState<'all' | 'glossary' | 'articles'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Real-time filtering for Glossary Terms
  const filteredTerms = GRC_GLOSSARY_TERMS.filter((term) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      term.term.toLowerCase().includes(q) ||
      term.definition.toLowerCase().includes(q) ||
      term.category.toLowerCase().includes(q) ||
      term.framework.toLowerCase().includes(q) ||
      (term.keyNote && term.keyNote.toLowerCase().includes(q));

    const matchesFramework =
      selectedFramework === 'All' || term.framework === selectedFramework;

    return matchesSearch && matchesFramework;
  });

  // Real-time filtering for Framework Articles
  const filteredArticles = GRC_ARTICLES.filter((article) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.summary.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q) ||
      article.framework.toLowerCase().includes(q) ||
      article.keyTakeaways.some((pt) => pt.toLowerCase().includes(q));

    const matchesFramework =
      selectedFramework === 'All' || article.framework === selectedFramework;

    return matchesSearch && matchesFramework;
  });

  const totalResults =
    (viewTab === 'all' || viewTab === 'glossary' ? filteredTerms.length : 0) +
    (viewTab === 'all' || viewTab === 'articles' ? filteredArticles.length : 0);

  const handleCopyTemplate = (id: string, text: string) => {
    soundFX.playSound('CLICK');
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto p-2 sm:p-4 md:p-6 select-none">
      {/* Header Banner */}
      <div className="bg-yellow-300 border-3 sm:border-4 border-black p-3 sm:p-4 md:p-5 shadow-[4px_4px_0px_#000] sm:shadow-[6px_6px_0px_#000] mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="p-2 sm:p-3 bg-black text-yellow-300 border-2 border-black shadow-[2px_2px_0px_#000] shrink-0">
            <BookOpen className="w-5 h-5 sm:w-7 sm:h-7" />
          </div>
          <div>
            <div className="bg-black text-yellow-300 font-black px-2 py-0.5 text-[9px] sm:text-[10px] uppercase inline-block border border-black mb-1">
              GRC KNOWLEDGE BASE & POLICY GUIDELINES
            </div>
            <h2 className="font-black text-lg sm:text-xl md:text-2xl text-black uppercase tracking-tight">
              NIST SP 800-39, ISO 27001 & ISACA Governance Library
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 bg-black text-white px-2.5 sm:px-3 py-1 sm:py-1.5 border-2 border-black shadow-[2px_2px_0px_#000] text-[10px] sm:text-xs font-black">
          <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
          <span>{totalResults} DEFINITIONS & TEMPLATES READY</span>
        </div>
      </div>

      {/* Quick Search & Filter Controls Panel */}
      <div className="bg-white border-3 sm:border-4 border-black p-3 sm:p-4 shadow-[4px_4px_0px_#000] sm:shadow-[6px_6px_0px_#000] mb-4 sm:mb-6 space-y-3 sm:space-y-4">
        {/* Real-time Quick Search Input Field */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 sm:w-5 sm:h-5 text-black absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Quick Search: Type term, control name, NIST tier, waiver, BYOK..."
              className="w-full pl-9 sm:pl-11 pr-9 sm:pr-10 py-2 sm:py-2.5 bg-zinc-50 border-2 sm:border-3 border-black font-black text-xs text-black focus:outline-none focus:bg-yellow-100 placeholder:text-zinc-500 shadow-[2px_2px_0px_#000]"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  soundFX.playSound('CLICK');
                  setSearchQuery('');
                }}
                className="absolute right-2.5 top-2.5 p-1 bg-red-600 text-white font-black hover:bg-red-700 border border-black shadow-[1px_1px_0px_#000] cursor-pointer"
                title="Clear quick search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Quick Search Live Status Badge */}
          <div className="bg-zinc-900 text-yellow-300 font-black text-[10px] sm:text-xs px-2.5 sm:px-3 py-2 sm:py-2.5 border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-between gap-2 shrink-0">
            <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-300 animate-pulse shrink-0" />
            <span>
              {searchQuery ? `FOUND ${totalResults} MATCHES` : 'REAL-TIME FILTERING'}
            </span>
          </div>
        </div>

        {/* View Mode & Framework Filters Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 pt-2.5 sm:pt-3 border-t-2 border-zinc-200">
          {/* View Mode Selector Tabs */}
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 font-black text-[10px] sm:text-xs uppercase">
            {[
              { id: 'all', label: `ALL (${filteredTerms.length + filteredArticles.length})` },
              { id: 'glossary', label: `GLOSSARY (${filteredTerms.length})` },
              { id: 'articles', label: `GUIDELINES (${filteredArticles.length})` }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  soundFX.playSound('CLICK');
                  setViewTab(tab.id as any);
                }}
                className={`px-2.5 sm:px-3 py-1 sm:py-1.5 border-2 border-black shadow-[2px_2px_0px_#000] transition-transform active:translate-y-0.5 cursor-pointer ${
                  viewTab === tab.id
                    ? 'bg-yellow-300 text-black'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Framework Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {['All', 'NIST SP 800-39', 'ISO 27001', 'ISACA Risk IT', 'General GRC'].map((fw) => (
              <button
                key={fw}
                onClick={() => {
                  soundFX.playSound('CLICK');
                  setSelectedFramework(fw);
                }}
                className={`px-2.5 py-1 font-black text-[11px] uppercase border-2 border-black shadow-[1px_1px_0px_#000] ${
                  selectedFramework === fw
                    ? 'bg-black text-white'
                    : 'bg-zinc-100 text-zinc-800 hover:bg-yellow-200'
                }`}
              >
                {fw}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* No Search Results State */}
      {totalResults === 0 && (
        <div className="bg-white border-4 border-black p-8 text-center shadow-[6px_6px_0px_#000] my-8">
          <HelpCircle className="w-12 h-12 text-zinc-400 mx-auto mb-3" />
          <h3 className="font-black text-lg text-black uppercase mb-1">
            No GRC definitions or guidelines found
          </h3>
          <p className="text-xs font-semibold text-zinc-600 mb-4">
            No terms matched your quick search query "{searchQuery}" under framework "{selectedFramework}".
          </p>
          <button
            onClick={() => {
              soundFX.playSound('CLICK');
              setSearchQuery('');
              setSelectedFramework('All');
            }}
            className="bg-yellow-300 text-black font-black text-xs px-4 py-2 border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-yellow-400 uppercase"
          >
            RESET QUICK SEARCH & FILTERS
          </button>
        </div>
      )}

      {/* Glossary Terms Section */}
      {(viewTab === 'all' || viewTab === 'glossary') && filteredTerms.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b-3 border-black">
            <HelpCircle className="w-5 h-5 text-red-600" />
            <h3 className="font-black text-lg text-black uppercase tracking-tight">
              GRC GLOSSARY DEFINITIONS ({filteredTerms.length})
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTerms.map((term) => (
              <div
                key={term.id}
                className="bg-white border-3 border-black p-4 shadow-[4px_4px_0px_#000] flex flex-col justify-between hover:border-yellow-400 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <span className="bg-yellow-300 text-black font-black text-[9px] px-2 py-0.5 border border-black uppercase shadow-[1px_1px_0px_#000]">
                      {term.framework}
                    </span>
                    <span className="text-[9px] font-black uppercase text-zinc-500">
                      {term.category}
                    </span>
                  </div>

                  <h4 className="font-black text-base text-black mb-1.5 flex items-center gap-1.5">
                    <span>{term.term}</span>
                  </h4>

                  <p className="font-semibold text-xs text-zinc-700 leading-relaxed mb-3 bg-zinc-50 p-2.5 border border-zinc-300">
                    {term.definition}
                  </p>
                </div>

                {term.keyNote && (
                  <div className="bg-yellow-100 border-2 border-black p-2 text-[10px] font-extrabold text-black mt-2 shadow-[2px_2px_0px_#000]">
                    <span className="bg-black text-yellow-300 px-1 text-[9px] uppercase font-black mr-1">
                      AUDIT NOTE
                    </span>
                    <span>{term.keyNote}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Framework Articles & Guidelines Section */}
      {(viewTab === 'all' || viewTab === 'articles') && filteredArticles.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b-3 border-black">
            <FileText className="w-5 h-5 text-cyan-600" />
            <h3 className="font-black text-lg text-black uppercase tracking-tight">
              FRAMEWORK POLICY GUIDELINES & TEMPLATES ({filteredArticles.length})
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                className="bg-white border-4 border-black p-5 shadow-[6px_6px_0px_#000] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="bg-yellow-300 text-black font-black text-[10px] px-2 py-0.5 border border-black uppercase shadow-[1px_1px_0px_#000]">
                      {article.framework}
                    </span>
                    <span className="text-[10px] font-bold text-zinc-600 uppercase">
                      {article.category}
                    </span>
                  </div>

                  <h3 className="font-black text-base text-black mb-2">
                    {article.title}
                  </h3>

                  <p className="font-medium text-xs text-zinc-700 leading-relaxed mb-4">
                    {article.summary}
                  </p>

                  <div className="bg-zinc-50 p-3 border-2 border-black mb-4">
                    <span className="font-black text-[11px] uppercase text-black block mb-1.5">
                      Key Framework Takeaways:
                    </span>
                    <ul className="space-y-1">
                      {article.keyTakeaways.map((point, idx) => (
                        <li key={idx} className="text-xs font-semibold text-zinc-800 flex items-start gap-1.5">
                          <span className="text-emerald-600 font-bold">✓</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Optional Template Block */}
                {article.sampleTemplate && (
                  <div className="bg-zinc-900 text-emerald-400 p-3 border-2 border-black font-mono text-[11px] relative">
                    <div className="flex items-center justify-between mb-1 text-zinc-400 text-[10px] font-bold uppercase border-b border-zinc-800 pb-1">
                      <span>SAMPLE POLICY TEMPLATE</span>
                      <button
                        onClick={() => handleCopyTemplate(article.id, article.sampleTemplate!)}
                        className="flex items-center gap-1 text-yellow-300 hover:text-white"
                      >
                        {copiedId === article.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span>COPIED!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>COPY</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap font-mono text-[10px] leading-tight text-emerald-300">
                      {article.sampleTemplate}
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

