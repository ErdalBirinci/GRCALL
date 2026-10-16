import React, { useState } from 'react';
import { EvidenceDocument } from '../types';
import { MODULE_1 } from '../data/scenarios/module1_access';
import { MODULE_2 } from '../data/scenarios/module2_change';
import { MODULE_3 } from '../data/scenarios/module3_vendor';
import { MODULE_4 } from '../data/scenarios/module4_incident';
import { MODULE_5 } from '../data/scenarios/module5_management';
import { Search, Lock, ShieldCheck, AlertTriangle, ArrowLeft } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface EvidenceSandboxScreenProps {
  onGoHome: () => void;
}

export const EvidenceSandboxScreen: React.FC<EvidenceSandboxScreenProps> = ({ onGoHome }) => {
  // Collect all evidence documents across all modules
  const allModules = [MODULE_1, MODULE_2, MODULE_3, MODULE_4, MODULE_5];
  const allEvidence: (EvidenceDocument & { moduleTitle: string })[] = [];

  allModules.forEach((mod) => {
    mod.steps.forEach((step) => {
      step.evidenceOptions.forEach((ev) => {
        allEvidence.push({
          ...ev,
          moduleTitle: mod.title,
        });
      });
    });
  });

  const [selectedEvidence, setSelectedEvidence] = useState<(EvidenceDocument & { moduleTitle: string }) | null>(
    allEvidence[0] || null
  );
  const [activeHotspotIndex, setActiveHotspotIndex] = useState<number | null>(null);

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      {/* Header Bar */}
      <div className="bg-amber-300 border-4 border-slate-950 p-4 rounded-2xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              onGoHome();
              soundFx.playPop();
            }}
            className="p-2 bg-white text-slate-950 rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-yellow-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-slate-700 block">
              ISMS ARTIFACT LABORATORY
            </span>
            <h2 className="text-xl md:text-2xl font-black uppercase text-slate-950">
              EVIDENCE INSPECTOR & RED-FLAG SANDBOX
            </h2>
          </div>
        </div>

        <span className="px-3 py-1 bg-white font-black text-xs uppercase rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
          {allEvidence.length} ARTIFACTS INDEXED
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Evidence Selection List Sidebar */}
        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider">SELECT ARTIFACT TO INSPECT:</h3>
          <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
            {allEvidence.map((ev, i) => {
              const isSelected = selectedEvidence?.id === ev.id;
              return (
                <div
                  key={i}
                  onClick={() => {
                    setSelectedEvidence(ev);
                    setActiveHotspotIndex(null);
                    soundFx.playPop();
                  }}
                  className={`p-3 rounded-xl border-2 border-slate-950 cursor-pointer transition-all shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] ${
                    isSelected ? 'bg-amber-300 border-slate-950 font-black' : 'bg-white hover:bg-yellow-100'
                  }`}
                >
                  <span className="text-[10px] font-black uppercase text-slate-600 block">{ev.moduleTitle}</span>
                  <h4 className="text-xs font-black text-slate-950 uppercase line-clamp-1">{ev.title}</h4>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">{ev.type}</span>
                    <span
                      className={`text-[9px] font-black px-1.5 py-0.2 rounded border border-slate-950 uppercase ${
                        ev.isStrong ? 'bg-emerald-300 text-slate-950' : 'bg-rose-300 text-slate-950'
                      }`}
                    >
                      {ev.isStrong ? 'VALID' : 'DEFECTIVE'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Evidence Inspection Screen */}
        {selectedEvidence && (
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white p-5 rounded-2xl border-4 border-slate-950 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-4">
              <div className="flex items-center justify-between border-b-2 border-slate-950 pb-3">
                <div>
                  <span className="text-xs font-black uppercase text-slate-500 block">
                    {selectedEvidence.moduleTitle}
                  </span>
                  <h3 className="text-lg font-black text-slate-950 uppercase">{selectedEvidence.title}</h3>
                </div>
                <span
                  className={`px-3 py-1 font-black text-xs uppercase rounded-lg border-2 border-slate-950 ${
                    selectedEvidence.isStrong ? 'bg-emerald-400 text-slate-950' : 'bg-rose-400 text-slate-950'
                  }`}
                >
                  {selectedEvidence.isStrong ? 'VERIFIED HIGH INTEGRITY' : 'WEAK / RED-FLAGS DETECTED'}
                </span>
              </div>

              {/* Terminal Code Preview */}
              <div className="bg-slate-950 text-emerald-400 p-5 rounded-xl border-3 border-slate-950 font-mono text-xs leading-relaxed overflow-x-auto min-h-[200px]">
                <div className="flex items-center justify-between border-b border-emerald-900 pb-2 mb-3 text-[10px] text-emerald-500">
                  <span className="flex items-center gap-1">
                    <Lock className="w-3 h-3" /> CONFIDENTIAL EVIDENCE ARTIFACT
                  </span>
                  <span>SHA-256 VERIFIED</span>
                </div>

                <pre className="whitespace-pre-wrap">{selectedEvidence.contentSnippet}</pre>

                {/* Hotspot buttons */}
                {selectedEvidence.hotspots && selectedEvidence.hotspots.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-emerald-900 flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-sans font-bold text-amber-300 uppercase mr-2">
                      🔍 INSPECTION HOTSPOTS:
                    </span>
                    {selectedEvidence.hotspots.map((hs, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveHotspotIndex(activeHotspotIndex === idx ? null : idx);
                          soundFx.playPop();
                        }}
                        className={`px-2 py-1 text-[11px] font-sans font-black rounded border border-slate-950 ${
                          hs.isFlaw ? 'bg-rose-500 text-white' : 'bg-emerald-400 text-slate-950'
                        }`}
                      >
                        {hs.isFlaw ? '⚠️ FLAW #' + (idx + 1) : '✅ SEAL #' + (idx + 1)}: {hs.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Hotspot detail */}
              {activeHotspotIndex !== null && selectedEvidence.hotspots && selectedEvidence.hotspots[activeHotspotIndex] && (
                <div
                  className={`p-3 rounded-xl border-2 border-slate-950 text-xs font-bold ${
                    selectedEvidence.hotspots[activeHotspotIndex].isFlaw
                      ? 'bg-rose-100 text-rose-950 border-rose-900'
                      : 'bg-emerald-100 text-emerald-950 border-emerald-900'
                  }`}
                >
                  <span className="font-black uppercase block mb-0.5">
                    HOTSPOT ANALYSIS: {selectedEvidence.hotspots[activeHotspotIndex].label}
                  </span>
                  {selectedEvidence.hotspots[activeHotspotIndex].description}
                </div>
              )}

              {/* Analysis */}
              <div className="bg-yellow-50 p-4 rounded-xl border-2 border-slate-950 text-xs font-bold text-slate-900 space-y-1">
                <span className="font-black uppercase text-slate-600 block">DESCRIPTION & EVALUATION:</span>
                <p>{selectedEvidence.description}</p>
                {selectedEvidence.flawReason && (
                  <div className="mt-2 p-2.5 bg-rose-50 border border-rose-300 rounded-lg text-rose-950">
                    <span className="font-black uppercase text-rose-900 block">CRITICAL DEFICIENCY:</span>
                    {selectedEvidence.flawReason}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
