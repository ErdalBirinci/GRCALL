import React, { useState } from 'react';
import { NESA_CONTROLS_DATABASE } from '../data/nesaControlsData';
import { NesaControl } from '../types';
import { Search, Filter, BookOpen, CheckCircle, ShieldCheck, FileText, HelpCircle, X } from 'lucide-react';

interface Props {
  onControlInspected?: (controlId: string) => void;
}

export const NesaControlMatrix: React.FC<Props> = ({ onControlInspected }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [domainFilter, setDomainFilter] = useState<'All' | 'Management' | 'Technical'>('All');
  const [tierFilter, setTierFilter] = useState<'All' | 'T1' | 'T2' | 'T3' | 'T4'>('All');
  const [selectedControl, setSelectedControl] = useState<NesaControl | null>(null);

  const filteredControls = NESA_CONTROLS_DATABASE.filter((c) => {
    const matchesSearch =
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDomain = domainFilter === 'All' || c.domain === domainFilter;
    const matchesTier = tierFilter === 'All' || c.tiers.includes(tierFilter as any);

    return matchesSearch && matchesDomain && matchesTier;
  });

  const handleInspect = (c: NesaControl) => {
    setSelectedControl(c);
    if (onControlInspected) {
      onControlInspected(c.id);
    }
  };

  return (
    <div className="app-panel bg-white p-6 rounded-2xl bg-halftone-dots space-y-6">
      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-3 border-black pb-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-7 h-7 text-blue-600" />
          <h2 className="font-app-header text-2xl text-black">
            NESA IAS CONTROL MATRIX & KNOWLEDGE VAULT
          </h2>
        </div>
        <span className="bg-blue-400 text-black border-2 border-black font-app-header px-3 py-1 rounded text-xs shadow">
          {filteredControls.length} CONTROLS LOADED
        </span>
      </div>

      {/* Filter Controls Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-5 h-5 text-gray-500 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by ID, keyword, or domain..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full font-sans-ui pl-10 pr-4 py-2.5 rounded-xl border-2 border-black bg-white font-semibold text-sm shadow"
          />
        </div>

        {/* Domain Filter */}
        <div className="flex items-center gap-1 bg-yellow-50 p-1.5 rounded-xl border-2 border-black">
          {['All', 'Management', 'Technical'].map((d) => (
            <button
              key={d}
              onClick={() => setDomainFilter(d as any)}
              className={`flex-1 py-1.5 rounded-lg font-app-header text-xs border border-black shadow transition ${
                domainFilter === d ? 'bg-yellow-400 text-black font-bold' : 'bg-white text-black'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Tier Filter */}
        <div className="flex items-center gap-1 bg-cyan-50 p-1.5 rounded-xl border-2 border-black">
          {['All', 'T1', 'T2', 'T3', 'T4'].map((t) => (
            <button
              key={t}
              onClick={() => setTierFilter(t as any)}
              className={`flex-1 py-1 rounded-lg font-app-header text-xs border border-black shadow transition ${
                tierFilter === t ? 'bg-cyan-400 text-black font-bold' : 'bg-white text-black'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredControls.map((c) => (
          <div
            key={c.id}
            onClick={() => handleInspect(c)}
            className="app-panel app-panel-hover p-4 rounded-xl bg-white border-3 border-black cursor-pointer space-y-2 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="bg-black text-yellow-300 font-app-header px-2 py-0.5 rounded text-sm">
                  {c.id}
                </span>
                <span
                  className={`font-app-header text-xs px-2 py-0.5 rounded border border-black ${
                    c.domain === 'Management' ? 'bg-amber-300 text-black' : 'bg-emerald-300 text-black'
                  }`}
                >
                  {c.domain}
                </span>
              </div>

              <h4 className="font-app-header text-lg text-black line-clamp-1">{c.title}</h4>
              <p className="font-sans-ui text-xs text-gray-600 line-clamp-2 mt-1">{c.description}</p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-black/20 text-[11px] font-sans-ui font-bold text-gray-700">
              <span>Category: {c.category}</span>
              <span className="text-blue-700 underline">Inspect Details →</span>
            </div>
          </div>
        ))}
      </div>

      {/* Inspect Control Detail Modal */}
      {selectedControl && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="app-panel bg-white p-6 rounded-2xl border-3 border-black max-w-2xl w-full space-y-4 max-h-[90vh] overflow-y-auto app-pop shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between border-b-3 border-black pb-3">
              <div className="flex items-center gap-2">
                <span className="bg-black text-yellow-300 font-app-header px-3 py-1 rounded text-lg">
                  {selectedControl.id}
                </span>
                <h3 className="font-app-header text-2xl text-black">
                  {selectedControl.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedControl(null)}
                className="app-btn bg-rose-500 text-white p-1 rounded-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <p className="font-sans-ui text-sm text-gray-800 font-medium">
              {selectedControl.description}
            </p>

            {/* Applicable Tiers */}
            <div className="flex items-center gap-2 font-sans-ui text-xs font-bold">
              <span>Applicable NESA Tiers:</span>
              {selectedControl.tiers.map((t) => (
                <span
                  key={t}
                  className="bg-yellow-400 text-black border border-black px-2 py-0.5 rounded font-app-header"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Key Requirements */}
            <div className="bg-yellow-50 p-4 rounded-xl border-2 border-black space-y-2">
              <h4 className="font-app-header text-base text-black flex items-center gap-1.5">
                <ShieldCheck className="w-5 h-5 text-amber-600" />
                MANDATORY IMPLEMENTATION REQUIREMENTS:
              </h4>
              <ul className="list-disc list-inside space-y-1 font-sans-ui text-xs text-gray-800 font-semibold">
                {selectedControl.keyRequirements.map((req, idx) => (
                  <li key={idx}>{req}</li>
                ))}
              </ul>
            </div>

            {/* Evidence Artifacts */}
            <div className="bg-cyan-50 p-4 rounded-xl border-2 border-black space-y-1">
              <h4 className="font-app-header text-base text-black flex items-center gap-1.5">
                <FileText className="w-5 h-5 text-cyan-700" />
                REQUIRED AUDIT EVIDENCE ARTIFACT:
              </h4>
              <p className="font-sans-ui text-xs text-cyan-950 font-semibold">
                {selectedControl.evidenceRequired}
              </p>
            </div>

            {/* Audit Check Tip */}
            <div className="bg-purple-50 p-4 rounded-xl border-2 border-black space-y-1">
              <h4 className="font-app-header text-base text-black flex items-center gap-1.5">
                <HelpCircle className="w-5 h-5 text-purple-700" />
                AUDITOR INSPECTION TIP:
              </h4>
              <p className="font-sans-ui text-xs text-purple-950 font-semibold">
                {selectedControl.auditCheckTip}
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedControl(null)}
                className="app-btn bg-black text-yellow-300 px-6 py-2 rounded-xl text-base font-bold"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
