import React, { useState } from 'react';
import { X, Search, BookOpen, ShieldCheck, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { TPRM_REFERENCE_LIBRARY, ReferenceTopic } from '../data/tprmReference';

interface ReferenceLibraryProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReferenceLibrary: React.FC<ReferenceLibraryProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFramework, setSelectedFramework] = useState<string>('ALL');

  if (!isOpen) return null;

  const filteredTopics = TPRM_REFERENCE_LIBRARY.filter((topic) => {
    const matchesSearch =
      topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      topic.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      topic.keyPrinciples.some((p) => p.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesFramework = selectedFramework === 'ALL' || topic.framework === selectedFramework;

    return matchesSearch && matchesFramework;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex justify-end p-2 sm:p-4">
      <div className="w-full max-w-2xl bg-yellow-50 border-4 border-black rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex flex-col h-full max-h-[95vh] overflow-hidden">
        
        {/* Header */}
        <div className="bg-yellow-400 p-4 border-b-4 border-black flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-black text-yellow-400 rounded-lg border-2 border-black flex items-center justify-center font-black text-xl">
              📚
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-black">TPRM Framework Library</h2>
              <p className="text-xs font-bold text-black/80">NIST SP 800-161 • SOC 2 • CSA CAIQ • SIG • GDPR</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-black text-white hover:bg-rose-600 rounded-lg border-2 border-black font-black text-xs transition-colors shadow-[2px_2px_0_0_rgba(255,255,255,1)]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Controls: Search & Framework Tabs */}
        <div className="p-4 bg-white border-b-3 border-black space-y-3">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-3 text-zinc-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search controls, CUECs, encryption, 4th-party, GDPR..."
              className="w-full pl-10 pr-4 py-2 bg-zinc-100 border-2 border-black rounded-lg text-sm font-bold text-black placeholder:text-zinc-500 focus:outline-hidden focus:bg-yellow-100 shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {['ALL', 'NIST SP 800-161', 'SOC 2 TSC', 'CSA CAIQ', 'SIG', 'GDPR / Legal'].map((fw) => (
              <button
                key={fw}
                onClick={() => setSelectedFramework(fw)}
                className={`px-3 py-1 rounded-lg border-2 border-black text-xs font-black uppercase whitespace-nowrap transition-all ${
                  selectedFramework === fw
                    ? 'bg-black text-yellow-300 shadow-[2px_2px_0_0_rgba(255,255,255,1)]'
                    : 'bg-zinc-100 text-black hover:bg-yellow-200'
                }`}
              >
                {fw}
              </button>
            ))}
          </div>
        </div>

        {/* Topic List Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {filteredTopics.length === 0 ? (
            <div className="p-8 text-center bg-white border-3 border-black rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
              <BookOpen size={40} className="mx-auto text-zinc-400 mb-2" />
              <p className="font-black text-black uppercase">No framework matching search criteria.</p>
              <p className="text-xs text-zinc-600 mt-1">Try clearing filters or search terms.</p>
            </div>
          ) : (
            filteredTopics.map((topic) => (
              <div
                key={topic.id}
                className="bg-white border-3 border-black rounded-xl p-5 shadow-[5px_5px_0_0_rgba(0,0,0,1)] space-y-3"
              >
                <div className="flex items-center justify-between border-b-2 border-black/10 pb-2">
                  <span className="px-2.5 py-1 bg-yellow-300 text-black border-2 border-black rounded text-xs font-black uppercase">
                    {topic.framework}
                  </span>
                  <span className="text-xs font-bold text-zinc-500 font-mono">Reference Guide</span>
                </div>

                <h3 className="text-lg font-black text-black leading-snug uppercase">{topic.title}</h3>
                <p className="text-xs font-medium text-zinc-800 leading-relaxed bg-zinc-50 p-3 rounded-lg border border-zinc-200">
                  {topic.summary}
                </p>

                {/* Key Principles */}
                <div>
                  <h4 className="text-xs font-black uppercase text-black flex items-center gap-1.5 mb-2">
                    <ShieldCheck size={16} className="text-emerald-600" />
                    Key Core Principles
                  </h4>
                  <ul className="space-y-1.5">
                    {topic.keyPrinciples.map((principle, idx) => (
                      <li key={idx} className="text-xs font-bold text-zinc-800 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-black rounded-full mt-1.5 shrink-0" />
                        <span>{principle}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Auditor Tip */}
                <div className="bg-blue-50 border-2 border-blue-600 rounded-lg p-3">
                  <p className="text-xs font-bold text-blue-900 flex items-start gap-1.5">
                    <CheckCircle2 size={16} className="text-blue-600 shrink-0 mt-0.5" />
                    <span><strong>Auditor Pro-Tip:</strong> {topic.auditorTips}</span>
                  </p>
                </div>

                {/* Common Red Flags */}
                <div className="bg-rose-50 border-2 border-rose-500 rounded-lg p-3">
                  <h4 className="text-xs font-black uppercase text-rose-900 flex items-center gap-1 mb-1.5">
                    <AlertTriangle size={14} className="text-rose-600" />
                    Common Red Flags
                  </h4>
                  <ul className="space-y-1">
                    {topic.commonRedFlags.map((flag, idx) => (
                      <li key={idx} className="text-xs font-bold text-rose-950 flex items-start gap-1.5">
                        <span className="text-rose-600 font-black">•</span>
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-yellow-400 border-t-4 border-black text-center">
          <p className="text-xs font-black text-black">
            💡 Tip: Use these reference standards to cross-examine questionnaire answers and contract clauses!
          </p>
        </div>

      </div>
    </div>
  );
};
