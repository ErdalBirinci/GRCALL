import React, { useState } from 'react';
import { GLOSSARY_TERMS } from '../data/glossary';
import { NIST_KEY_CONTROLS, NIST_FAMILIES } from '../data/nistControls';
import { Search, X, BookOpen, Shield, Layers, Filter } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const GlossaryModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'glossary' | 'controls'>('glossary');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  if (!isOpen) return null;

  const filteredTerms = GLOSSARY_TERMS.filter(item => {
    const matchesSearch =
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.abbreviation && item.abbreviation.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const filteredControls = NIST_KEY_CONTROLS.filter(ctrl => {
    return (
      ctrl.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ctrl.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ctrl.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ctrl.familyName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in font-sans">
      <div className="bg-amber-50 w-full max-w-4xl max-h-[88vh] rounded-2xl border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] flex flex-col overflow-hidden">
        {/* MODAL HEADER */}
        <div className="bg-amber-300 border-b-3 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-cyan-400 p-2 rounded-lg border-2 border-black">
              <BookOpen className="w-6 h-6 text-black" />
            </div>
            <div>
              <h3 className="font-comic text-2xl text-slate-900 tracking-wide">
                FEDRAMP CODEX & NIST CONTROLS ENCYCLOPEDIA
              </h3>
              <p className="text-xs font-bold text-slate-800">
                Search 40+ official terms, comic analogies, and NIST SP 800-53 Rev 5 control baselines.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-rose-500 hover:bg-rose-400 text-white rounded-lg border-2 border-black font-bold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* CONTROLS / GLOSSARY TAB TOGGLE & SEARCH */}
        <div className="p-4 bg-white border-b-2 border-black space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('glossary')}
                className={`comic-btn px-4 py-2 rounded-lg text-sm flex items-center gap-2 ${
                  activeTab === 'glossary'
                    ? 'bg-cyan-400 text-black font-bold'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                <BookOpen className="w-4 h-4" /> GLOSSARY ({GLOSSARY_TERMS.length})
              </button>

              <button
                onClick={() => setActiveTab('controls')}
                className={`comic-btn px-4 py-2 rounded-lg text-sm flex items-center gap-2 ${
                  activeTab === 'controls'
                    ? 'bg-yellow-400 text-black font-bold'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                <Shield className="w-4 h-4" /> NIST 800-53 CONTROLS
              </button>
            </div>

            {/* Category Filter for Glossary */}
            {activeTab === 'glossary' && (
              <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
                <Filter className="w-3.5 h-3.5 text-slate-500" />
                {['All', 'Governance', 'Authorization', 'Controls', 'Technical', 'Operations'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-full font-bold border border-black ${
                      selectedCategory === cat ? 'bg-black text-yellow-300' : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* SEARCH BAR */}
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder={
                activeTab === 'glossary'
                  ? 'Search terms (e.g., SSP, 3PAO, ConMon, FIPS, Boundary)...'
                  : 'Search NIST controls (e.g., AC-2, Multi-Factor, Encryption, Logging)...'
              }
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-2 border-black rounded-xl font-bold text-sm text-slate-900 focus:outline-none focus:bg-yellow-50"
            />
          </div>
        </div>

        {/* MODAL BODY */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'glossary' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTerms.map(term => (
                <div
                  key={term.id}
                  className="bg-white rounded-xl border-2 border-black p-4 space-y-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] transition"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-comic text-xl text-slate-900">{term.term}</span>
                      {term.abbreviation && (
                        <span className="bg-sky-200 text-sky-950 font-mono text-xs px-2 py-0.5 rounded font-bold border border-black">
                          {term.abbreviation}
                        </span>
                      )}
                    </div>
                    <span className="text-xs bg-amber-200 text-amber-950 px-2 py-0.5 rounded font-bold border border-black">
                      {term.category}
                    </span>
                  </div>

                  <p className="text-xs text-slate-800 leading-relaxed font-medium">
                    {term.definition}
                  </p>

                  <div className="bg-yellow-100 border border-black/30 p-2 rounded text-xs text-amber-950 font-bold">
                    💥 <strong>Comic Analogy:</strong> {term.comicAnalogy}
                  </div>

                  {term.nistRef && (
                    <div className="text-[10px] font-mono font-bold text-slate-500">
                      Ref: {term.nistRef}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {/* NIST Families Overview Bar */}
              <div className="bg-yellow-100 p-3 rounded-xl border-2 border-black font-xs text-slate-900 font-bold flex items-center justify-between">
                <span>NIST SP 800-53 Rev 5 Control Families Covered:</span>
                <span className="font-mono bg-black text-yellow-300 px-2 py-0.5 rounded">
                  18 Families (AC, AU, CM, IA, SC, SI, etc.)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredControls.map(ctrl => (
                  <div
                    key={ctrl.id}
                    className="bg-white rounded-xl border-2 border-black p-4 space-y-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-extrabold bg-black text-yellow-300 px-2 py-0.5 rounded">
                        {ctrl.id}
                      </span>
                      <span className="text-xs font-bold text-slate-600">{ctrl.familyName}</span>
                    </div>

                    <h4 className="font-bold text-sm text-slate-900">{ctrl.title}</h4>
                    <p className="text-xs text-slate-700">{ctrl.description}</p>

                    <div className="flex items-center gap-2 pt-1">
                      <span className="text-[10px] font-bold text-slate-500">FedRAMP Baselines:</span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${ctrl.lowBaseline ? 'bg-emerald-200 text-black' : 'bg-slate-200 text-slate-400'}`}>LOW</span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${ctrl.moderateBaseline ? 'bg-amber-300 text-black' : 'bg-slate-200 text-slate-400'}`}>MODERATE</span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${ctrl.highBaseline ? 'bg-rose-400 text-white' : 'bg-slate-200 text-slate-400'}`}>HIGH</span>
                    </div>

                    <div className="bg-sky-50 border border-sky-300 p-2 rounded text-xs text-sky-950 font-medium">
                      💡 <strong>FedRAMP Key Takeaway:</strong> {ctrl.fedrampKeyTakeaway}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
