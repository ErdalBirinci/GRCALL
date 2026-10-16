import React, { useState } from 'react';
import { ISM_CONTROLS_DATABASE } from '../data/ismControlsData';
import { ISMControl, SecurityClassification } from '../types';
import { Search, FileText, Filter, ShieldCheck, AlertCircle, Bookmark } from 'lucide-react';

export const IsmExplorer: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClassification, setSelectedClassification] = useState<string>('ALL');
  const [selectedControl, setSelectedControl] = useState<ISMControl | null>(ISM_CONTROLS_DATABASE[0]);

  const classifications = ['ALL', 'OFFICIAL', 'OFFICIAL: Sensitive', 'PROTECTED', 'SECRET', 'TOP SECRET'];

  const filteredControls = ISM_CONTROLS_DATABASE.filter(ctrl => {
    const matchesSearch =
      ctrl.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ctrl.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ctrl.guideline.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ctrl.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesClass =
      selectedClassification === 'ALL' || ctrl.classification === selectedClassification;

    return matchesSearch && matchesClass;
  });

  return (
    <div className="max-w-7xl mx-auto py-6 px-4">
      {/* Title Header */}
      <div className="bg-slate-900 text-white comic-border-lg rounded-2xl p-6 mb-6 shadow-xl bg-halftone-cyan">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black comic-border">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-amber-400">
              Information Security Manual (ISM) Control Matrix Explorer
            </h2>
            <p className="text-slate-300 text-xs md:text-sm font-medium">
              Search and inspect official Australian ISM Controls across all security classification domains!
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white comic-border-lg rounded-2xl p-4 mb-6 shadow-md flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search Bar */}
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search ISM ID (e.g. ISM-0580), title, or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border-2 border-slate-900 rounded-xl text-sm font-medium focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Classification Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto scrollbar-none">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          {classifications.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedClassification(c)}
              className={`px-3 py-1.5 rounded-lg border-2 text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                selectedClassification === c
                  ? 'bg-amber-400 border-slate-900 text-slate-950 shadow-[2px_2px_0px_#0f172a]'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Controls List & Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Control Cards List */}
        <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-2">
          {filteredControls.map((ctrl) => {
            const isSelected = selectedControl?.id === ctrl.id;

            return (
              <button
                key={ctrl.id}
                onClick={() => setSelectedControl(ctrl)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-400 border-slate-900 text-slate-950 font-extrabold shadow-[4px_4px_0px_#0f172a]'
                    : 'bg-white border-slate-900 hover:bg-slate-50 text-slate-800 shadow-[2px_2px_0px_#0f172a]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold mb-1">
                  <span className="bg-slate-900 text-amber-400 font-mono px-2 py-0.5 rounded text-[11px]">
                    {ctrl.id} (Rev {ctrl.revision})
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase border border-slate-900 ${
                    ctrl.classification === 'PROTECTED'
                      ? 'bg-cyan-400 text-slate-950'
                      : ctrl.classification === 'SECRET'
                      ? 'bg-amber-500 text-slate-950'
                      : ctrl.classification === 'TOP SECRET'
                      ? 'bg-rose-500 text-white'
                      : 'bg-slate-200 text-slate-900'
                  }`}>
                    {ctrl.classification}
                  </span>
                </div>
                <div className="text-sm font-bold">{ctrl.title}</div>
                <div className="text-[11px] font-medium opacity-80 mt-1 truncate">
                  {ctrl.guideline}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Selected Control Detailed Dossier */}
        <div className="lg:col-span-7 bg-white comic-border-lg rounded-2xl p-6 shadow-xl">
          {selectedControl ? (
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-slate-200">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-slate-900 text-amber-400 font-mono text-xs font-black px-2.5 py-0.5 rounded comic-border">
                      {selectedControl.id}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      Revision {selectedControl.revision}
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900">
                    {selectedControl.title}
                  </h3>
                </div>
                <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase comic-border ${
                  selectedControl.classification === 'PROTECTED'
                    ? 'bg-cyan-400 text-slate-950'
                    : selectedControl.classification === 'SECRET'
                    ? 'bg-amber-500 text-slate-950'
                    : selectedControl.classification === 'TOP SECRET'
                    ? 'bg-rose-500 text-white'
                    : 'bg-slate-200 text-slate-900'
                }`}>
                  {selectedControl.classification}
                </span>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <span className="text-xs font-extrabold uppercase text-slate-500 block mb-1">
                    Guideline Domain:
                  </span>
                  <div className="font-bold text-slate-900 bg-slate-100 p-2 rounded-lg border border-slate-300">
                    {selectedControl.guideline}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-extrabold uppercase text-slate-500 block mb-1">
                    Control Description & Requirement Clause:
                  </span>
                  <p className="text-slate-800 font-medium leading-relaxed bg-amber-50 p-3 rounded-xl border border-amber-200">
                    {selectedControl.description}
                  </p>
                </div>

                {selectedControl.essentialEightMapping && (
                  <div className="bg-cyan-50 p-3 rounded-xl border-2 border-cyan-500 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-extrabold text-cyan-950 uppercase">Essential Eight Strategy:</span>
                      <div className="font-black text-cyan-900 text-sm">{selectedControl.essentialEightMapping}</div>
                    </div>
                    {selectedControl.maturityLevel && (
                      <span className="bg-cyan-500 text-slate-950 text-xs font-black px-2.5 py-1 rounded comic-border">
                        Target {selectedControl.maturityLevel}
                      </span>
                    )}
                  </div>
                )}

                <div>
                  <span className="text-xs font-extrabold uppercase text-emerald-700 block mb-1 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    IRAP Phase 2 Audit Evidence Requirements:
                  </span>
                  <div className="bg-emerald-50 text-emerald-950 p-3 rounded-xl border border-emerald-300 font-medium text-xs md:text-sm">
                    {selectedControl.auditEvidence}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-extrabold uppercase text-rose-700 block mb-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    Common Audit Gaps & Non-Compliance Patterns:
                  </span>
                  <ul className="list-disc pl-5 bg-rose-50 text-rose-950 p-3 rounded-xl border border-rose-300 font-medium text-xs md:text-sm space-y-1">
                    {selectedControl.commonGaps.map((gap, i) => (
                      <li key={i}>{gap}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400">
              Select a control from the matrix list to view details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
