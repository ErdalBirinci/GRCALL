import React, { useState } from 'react';
import { X, BookOpen, Search, ShieldCheck } from 'lucide-react';
import { CODEX_ENTRIES, CodexEntry } from '../data/codex';
import { soundFx } from '../utils/sound';

interface CodexModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CodexModal: React.FC<CodexModalProps> = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFramework, setSelectedFramework] = useState<string>('ALL');

  if (!isOpen) return null;

  const filteredEntries = CODEX_ENTRIES.filter((entry) => {
    const matchesFramework = selectedFramework === 'ALL' || entry.framework === selectedFramework;
    const matchesQuery =
      entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.controlNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFramework && matchesQuery;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-4xl bg-cyan-100 rounded-3xl border-4 border-slate-950 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] p-6 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b-3 border-slate-950 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-400 border-2 border-slate-950 rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <BookOpen className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <span className="text-xs font-black uppercase text-cyan-900 tracking-wider">COMPLIANCE REFERENCE MANUAL</span>
              <h3 className="text-xl font-black text-slate-950 uppercase tracking-tight">
                ISO 27001:2022 • SOC 2 • TISAX Codex
              </h3>
            </div>
          </div>
          <button
            onClick={() => {
              onClose();
              soundFx.playPop();
            }}
            className="p-2 bg-rose-500 text-white rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-rose-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search controls (e.g. Access, SDLC, Vendor, Incident)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border-2 border-slate-950 rounded-xl pl-9 pr-3 py-2 font-bold text-xs text-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1 w-full sm:w-auto">
            {['ALL', 'ISO 27001:2022', 'SOC 2', 'TISAX'].map((fw) => (
              <button
                key={fw}
                onClick={() => {
                  setSelectedFramework(fw);
                  soundFx.playPop();
                }}
                className={`px-2.5 py-1.5 font-black text-[11px] uppercase rounded-lg border-2 border-slate-950 transition-colors ${
                  selectedFramework === fw
                    ? 'bg-slate-950 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                    : 'bg-white text-slate-950 hover:bg-cyan-200'
                }`}
              >
                {fw}
              </button>
            ))}
          </div>
        </div>

        {/* Codex Entries List */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {filteredEntries.map((entry) => (
            <div
              key={entry.id}
              className="bg-white rounded-2xl border-3 border-slate-950 p-4 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:border-cyan-700 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-yellow-400 text-slate-950 font-black text-xs uppercase rounded border border-slate-950">
                    {entry.controlNumber}
                  </span>
                  <h4 className="text-base font-black text-slate-950 uppercase">{entry.title}</h4>
                </div>
                <span className="px-2 py-0.5 bg-cyan-300 text-slate-950 font-black text-[10px] uppercase rounded border border-slate-950">
                  {entry.framework}
                </span>
              </div>

              <p className="text-xs font-bold text-slate-800 leading-relaxed mb-3">{entry.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-slate-200 text-xs">
                {/* Evidence Examples */}
                <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-300">
                  <span className="font-black text-emerald-900 uppercase block mb-1">✅ VALID EVIDENCE EXAMPLES:</span>
                  <ul className="list-disc list-inside space-y-0.5 font-bold text-emerald-950 text-[11px]">
                    {entry.evidenceExamples.map((ex, i) => (
                      <li key={i}>{ex}</li>
                    ))}
                  </ul>
                </div>

                {/* Common Auditor Deficiencies */}
                <div className="bg-rose-50 p-2.5 rounded-xl border border-rose-300">
                  <span className="font-black text-rose-900 uppercase block mb-1">❌ COMMON AUDITOR DEFICIENCIES:</span>
                  <ul className="list-disc list-inside space-y-0.5 font-bold text-rose-950 text-[11px]">
                    {entry.commonDeficiencies.map((def, i) => (
                      <li key={i}>{def}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-2.5 p-2 bg-amber-50 rounded-lg border border-amber-300 text-[11px] font-bold text-amber-950">
                <span className="font-black uppercase text-amber-900">🔍 AUDITOR LOOKOUT: </span>
                {entry.auditorLookout}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t-3 border-slate-950 flex justify-end">
          <button
            onClick={() => {
              onClose();
              soundFx.playPop();
            }}
            className="px-6 py-2.5 bg-cyan-400 text-slate-950 font-black text-xs uppercase rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-cyan-500 transition-colors"
          >
            CLOSE MANUAL
          </button>
        </div>
      </div>
    </div>
  );
};
