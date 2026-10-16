import React, { useState } from 'react';
import { GRC_ARTICLES } from '../data/grcFrameworks';
import { GRC_GLOSSARY_TERMS } from '../data/grcTermsGlossary';
import { soundFX } from '../utils/soundEffects';
import { BookOpen, Search, Copy, Check, X, Info, FileText, HelpCircle, Shield, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface KnowledgeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KnowledgeDrawer: React.FC<KnowledgeDrawerProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'glossary' | 'frameworks'>('glossary');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredTerms = GRC_GLOSSARY_TERMS.filter((t) => {
    const q = searchQuery.toLowerCase();
    return (
      t.term.toLowerCase().includes(q) ||
      t.definition.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.framework.toLowerCase().includes(q)
    );
  });

  const filteredArticles = GRC_ARTICLES.filter((art) => {
    const q = searchQuery.toLowerCase();
    return (
      art.title.toLowerCase().includes(q) ||
      art.summary.toLowerCase().includes(q) ||
      art.category.toLowerCase().includes(q) ||
      art.framework.toLowerCase().includes(q)
    );
  });

  const handleCopy = (id: string, text: string) => {
    soundFX.playSound('CLICK');
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs pointer-events-auto"
          />

          {/* Slide-out Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-lg bg-zinc-950 border-l-4 border-yellow-300 shadow-[-12px_0px_0px_#000] text-white flex flex-col pointer-events-auto"
          >
            {/* Drawer Header */}
            <div className="p-4 bg-yellow-300 text-black border-b-4 border-black flex items-center justify-between gap-2 shadow-[0px_4px_0px_#000]">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-black text-yellow-300 border border-black">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-black/70 block">
                    QUICK REFERENCE DRAWER
                  </span>
                  <h3 className="font-black text-base text-black uppercase tracking-tight">
                    GRC KNOWLEDGE BASE
                  </h3>
                </div>
              </div>

              <button
                onClick={() => {
                  soundFX.playSound('CLICK');
                  onClose();
                }}
                className="p-1.5 bg-red-600 text-white font-black hover:bg-red-700 border-2 border-black shadow-[2px_2px_0px_#000] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Input Bar */}
            <div className="p-3 bg-zinc-900 border-b-2 border-zinc-800">
              <div className="relative">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search NIST SP 800-39, ISO 27001, waivers, controls..."
                  className="w-full pl-9 pr-3 py-2 bg-zinc-950 border-2 border-zinc-700 font-bold text-xs text-yellow-300 focus:outline-none focus:border-yellow-300"
                />
              </div>

              {/* Mode Tabs */}
              <div className="flex items-center gap-2 mt-3 text-xs font-black uppercase">
                <button
                  onClick={() => {
                    soundFX.playSound('CLICK');
                    setActiveTab('glossary');
                  }}
                  className={`flex-1 py-1.5 text-center border-2 border-black shadow-[2px_2px_0px_#000] transition-colors ${
                    activeTab === 'glossary'
                      ? 'bg-yellow-300 text-black'
                      : 'bg-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  GLOSSARY ({filteredTerms.length})
                </button>

                <button
                  onClick={() => {
                    soundFX.playSound('CLICK');
                    setActiveTab('frameworks');
                  }}
                  className={`flex-1 py-1.5 text-center border-2 border-black shadow-[2px_2px_0px_#000] transition-colors ${
                    activeTab === 'frameworks'
                      ? 'bg-yellow-300 text-black'
                      : 'bg-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  GUIDELINES ({filteredArticles.length})
                </button>
              </div>
            </div>

            {/* Scrollable Content Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {activeTab === 'glossary' ? (
                /* Glossary Terms List */
                <div className="space-y-3">
                  {filteredTerms.length === 0 ? (
                    <div className="text-center text-zinc-500 py-12 italic text-xs">
                      No matching GRC glossary terms found for "{searchQuery}".
                    </div>
                  ) : (
                    filteredTerms.map((t) => (
                      <div
                        key={t.id}
                        className="bg-zinc-900 border-2 border-zinc-800 p-3.5 shadow-[3px_3px_0px_#000] space-y-2 hover:border-yellow-300 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-black text-xs text-yellow-300 uppercase flex items-center gap-1.5">
                            <HelpCircle className="w-3.5 h-3.5 text-red-500" />
                            <span>{t.term}</span>
                          </span>
                          <span className="text-[9px] font-black uppercase px-1.5 py-0.5 bg-zinc-950 border border-zinc-700 text-cyan-400">
                            {t.framework}
                          </span>
                        </div>

                        <p className="text-xs font-semibold text-zinc-200 leading-relaxed bg-zinc-950 p-2 border border-zinc-800">
                          {t.definition}
                        </p>

                        {t.keyNote && (
                          <div className="bg-yellow-950/40 border border-yellow-600/50 p-2 text-[10px] font-bold text-yellow-200">
                            <span className="text-yellow-300 font-black block uppercase mb-0.5">
                              💡 AUDIT ADVISORY NOTE:
                            </span>
                            <span>{t.keyNote}</span>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              ) : (
                /* Framework Articles & Policy Templates List */
                <div className="space-y-4">
                  {filteredArticles.length === 0 ? (
                    <div className="text-center text-zinc-500 py-12 italic text-xs">
                      No matching framework guidelines found for "{searchQuery}".
                    </div>
                  ) : (
                    filteredArticles.map((art) => (
                      <div
                        key={art.id}
                        className="bg-zinc-900 border-2 border-zinc-800 p-4 shadow-[3px_3px_0px_#000] space-y-3 hover:border-yellow-300 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="bg-yellow-300 text-black font-black text-[9px] px-2 py-0.5 border border-black uppercase">
                            {art.framework}
                          </span>
                          <span className="text-[10px] font-bold text-zinc-400 uppercase">
                            {art.category}
                          </span>
                        </div>

                        <h4 className="font-black text-sm text-yellow-300">
                          {art.title}
                        </h4>

                        <p className="text-xs font-semibold text-zinc-300 leading-relaxed">
                          {art.summary}
                        </p>

                        <div className="bg-zinc-950 p-2.5 border border-zinc-800 space-y-1">
                          <span className="font-black text-[10px] uppercase text-cyan-400 block mb-1">
                            Key Framework Takeaways:
                          </span>
                          {art.keyTakeaways.map((pt, idx) => (
                            <div key={idx} className="text-[11px] text-zinc-300 flex items-start gap-1">
                              <span className="text-emerald-400 font-bold">✓</span>
                              <span>{pt}</span>
                            </div>
                          ))}
                        </div>

                        {art.sampleTemplate && (
                          <div className="bg-zinc-950 border border-zinc-800 p-2 text-[10px]">
                            <div className="flex items-center justify-between text-zinc-400 font-black mb-1">
                              <span>POLICY TEMPLATE SNIPPET</span>
                              <button
                                onClick={() => handleCopy(art.id, art.sampleTemplate!)}
                                className="text-yellow-300 hover:underline flex items-center gap-1 uppercase"
                              >
                                {copiedId === art.id ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-400" />
                                    <span className="text-emerald-400">COPIED</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>COPY</span>
                                  </>
                                )}
                              </button>
                            </div>
                            <pre className="font-mono text-zinc-300 bg-black p-2 border border-zinc-800 overflow-x-auto text-[10px] whitespace-pre-wrap">
                              {art.sampleTemplate}
                            </pre>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-3 bg-zinc-900 border-t-2 border-zinc-800 text-center text-[10px] font-bold text-zinc-400">
              NIST SP 800-39, ISO 27001 & ISACA GRC Governance Handbook
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
