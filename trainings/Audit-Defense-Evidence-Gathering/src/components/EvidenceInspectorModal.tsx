import React, { useState } from 'react';
import { EvidenceDocument } from '../types';
import { X, Search, AlertCircle, CheckCircle, FileText, Lock, AlertTriangle, Stamp, Highlighter } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface EvidenceInspectorModalProps {
  evidence: EvidenceDocument | null;
  onClose: () => void;
  onSelectAndSubmit: (evidenceId: string) => void;
}

export const EvidenceInspectorModal: React.FC<EvidenceInspectorModalProps> = ({
  evidence,
  onClose,
  onSelectAndSubmit,
}) => {
  const [activeHotspotIndex, setActiveHotspotIndex] = useState<number | null>(null);
  const [highlightedLines, setHighlightedLines] = useState<number[]>([]);
  const [appliedStamp, setAppliedStamp] = useState<string | null>(null);

  if (!evidence) return null;

  const lines = evidence.contentSnippet.split('\n');

  const toggleHighlightLine = (idx: number) => {
    if (highlightedLines.includes(idx)) {
      setHighlightedLines(highlightedLines.filter((i) => i !== idx));
    } else {
      setHighlightedLines([...highlightedLines, idx]);
      soundFx.playHighlight();
    }
  };

  const applyStamp = (stampName: string) => {
    setAppliedStamp(stampName);
    soundFx.playObjection();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-4xl bg-yellow-100 rounded-3xl border-4 border-slate-950 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] p-6 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b-3 border-slate-950 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-400 border-2 border-slate-950 rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <Search className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <span className="text-xs font-black uppercase text-slate-600 tracking-wider">EVIDENCE INSPECTOR</span>
              <h3 className="text-xl font-black text-slate-950 uppercase tracking-tight">{evidence.title}</h3>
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

        {/* Inspection Body */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {/* Document Metadata Card */}
          <div className="bg-white p-4 rounded-2xl border-3 border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
            <div>
              <p className="text-xs font-black text-slate-500 uppercase">DOCUMENT TYPE</p>
              <p className="text-sm font-bold text-slate-900 uppercase">{evidence.type.toUpperCase()} ARTIFACT</p>
            </div>
            <div>
              <p className="text-xs font-black text-slate-500 uppercase">EVIDENCE STRENGTH EVALUATION</p>
              <span
                className={`inline-block px-3 py-0.5 rounded font-black text-xs uppercase border border-slate-950 ${
                  evidence.isStrong ? 'bg-emerald-400 text-slate-950' : 'bg-rose-400 text-slate-950'
                }`}
              >
                {evidence.isStrong ? 'VERIFIED HIGH INTEGRITY' : 'WEAK / POTENTIAL DEFICIENCIES'}
              </span>
            </div>
          </div>

          {/* Stamp & Annotation Toolbar */}
          <div className="bg-amber-200 p-3 rounded-2xl border-2 border-slate-950 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-black uppercase text-slate-950 flex items-center gap-1.5">
              <Stamp className="w-4 h-4 text-slate-950" />
              <span>AUDITOR STAMP & ANNOTATION TOOLKIT:</span>
            </span>

            <div className="flex items-center gap-2 flex-wrap">
              {['APPROVED', 'CONFIDENTIAL', 'DEFICIENT', 'REDACTED'].map((stamp) => (
                <button
                  key={stamp}
                  onClick={() => applyStamp(stamp)}
                  className={`px-2.5 py-1 text-[10px] font-black uppercase rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-transform ${
                    appliedStamp === stamp
                      ? 'bg-rose-500 text-white scale-105'
                      : 'bg-white text-slate-950 hover:bg-yellow-300'
                  }`}
                >
                  STAMP {stamp}
                </button>
              ))}
            </div>
          </div>

          {/* Mock Document Reader Box with Interactive Hotspots */}
          <div className="relative bg-slate-950 text-emerald-400 p-5 rounded-2xl border-3 border-slate-950 font-mono text-sm leading-relaxed overflow-x-auto min-h-[220px] shadow-[inner_0_2px_4px_rgba(0,0,0,0.6)]">
            {/* Stamp Overlay Graphic */}
            {appliedStamp && (
              <div className="absolute top-4 right-6 pointer-events-none z-10 animate-bounce">
                <div className="border-4 border-rose-500 text-rose-500 font-black text-xl md:text-2xl uppercase tracking-widest px-4 py-1 rounded-xl -rotate-12 bg-slate-950/80 shadow-[4px_4px_0px_0px_rgba(244,63,94,0.5)]">
                  {appliedStamp}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between border-b border-emerald-900/60 pb-2 mb-3 text-xs text-emerald-500">
              <span className="flex items-center gap-1">
                <Lock className="w-3.5 h-3.5" /> CONFIDENTIAL ISMS EVIDENCE ARTIFACT
              </span>
              <span>SHA-256 VERIFIED</span>
            </div>

            <div className="space-y-1 font-mono text-xs md:text-sm text-emerald-300 leading-relaxed cursor-pointer">
              {lines.map((line, idx) => {
                const isHighlighted = highlightedLines.includes(idx);
                return (
                  <div
                    key={idx}
                    onClick={() => toggleHighlightLine(idx)}
                    className={`p-1 rounded transition-colors flex items-center justify-between ${
                      isHighlighted
                        ? 'bg-amber-400 text-slate-950 font-bold border border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                        : 'hover:bg-emerald-950/80 hover:text-emerald-200'
                    }`}
                  >
                    <span>{line}</span>
                    {isHighlighted && <span className="text-[10px] font-black uppercase px-1.5 py-0.5 bg-rose-500 text-white rounded">FLAGGED</span>}
                  </div>
                );
              })}
            </div>

            {/* Interactive Hotspot Overlay Pins */}
            {evidence.hotspots && evidence.hotspots.length > 0 && (
              <div className="mt-4 pt-3 border-t border-emerald-900/60 flex items-center gap-2 flex-wrap">
                <span className="text-xs font-sans font-bold text-amber-300 uppercase mr-2">
                  🔍 INSPECTION HOTSPOTS DETECTED:
                </span>
                {evidence.hotspots.map((hs, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveHotspotIndex(activeHotspotIndex === idx ? null : idx);
                      soundFx.playPop();
                    }}
                    className={`px-2.5 py-1 text-xs font-sans font-black rounded border border-slate-950 transition-transform ${
                      hs.isFlaw ? 'bg-rose-500 text-white animate-bounce' : 'bg-emerald-400 text-slate-950'
                    }`}
                  >
                    {hs.isFlaw ? '⚠️ FLAW #' + (idx + 1) : '✅ VERIFICATION #' + (idx + 1)}: {hs.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Active Hotspot Detail Callout */}
          {activeHotspotIndex !== null && evidence.hotspots && evidence.hotspots[activeHotspotIndex] && (
            <div
              className={`p-4 rounded-2xl border-3 border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] ${
                evidence.hotspots[activeHotspotIndex].isFlaw ? 'bg-rose-100 text-rose-950 border-rose-900' : 'bg-emerald-100 text-emerald-950 border-emerald-900'
              }`}
            >
              <div className="flex items-center gap-2 font-black text-sm uppercase mb-1">
                {evidence.hotspots[activeHotspotIndex].isFlaw ? (
                  <AlertTriangle className="w-5 h-5 text-rose-600" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                )}
                <span>HOTSPOT DETAIL: {evidence.hotspots[activeHotspotIndex].label}</span>
              </div>
              <p className="text-xs font-bold leading-relaxed">
                {evidence.hotspots[activeHotspotIndex].description}
              </p>
            </div>
          )}

          {/* Document Description & Flaw Warning */}
          <div className="bg-white p-4 rounded-2xl border-3 border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
            <h4 className="text-xs font-black uppercase text-slate-500 mb-1">ANALYSIS SUMMARY</h4>
            <p className="text-sm font-bold text-slate-900 leading-relaxed mb-2">{evidence.description}</p>
            {evidence.flawReason && (
              <div className="mt-2 p-3 bg-rose-50 border border-rose-300 rounded-xl flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <p className="text-xs font-bold text-rose-900">
                  <span className="font-black uppercase">AUDITOR RED-FLAG WARNING: </span>
                  {evidence.flawReason}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer / Submit Action */}
        <div className="mt-4 pt-4 border-t-3 border-slate-950 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              soundFx.playPop();
            }}
            className="w-full sm:w-auto px-5 py-2.5 bg-slate-200 text-slate-950 font-black text-xs uppercase rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-slate-300 transition-colors"
          >
            RETURN TO SELECTION
          </button>

          <button
            onClick={() => {
              onSelectAndSubmit(evidence.id);
              onClose();
              soundFx.playPop();
            }}
            className="w-full sm:w-auto px-6 py-3 bg-rose-500 text-white font-black text-sm uppercase rounded-xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:bg-rose-600 transition-all active:translate-y-0.5"
          >
            SUBMIT THIS EVIDENCE TO AUDITOR VANCE 📜
          </button>
        </div>
      </div>
    </div>
  );
};
