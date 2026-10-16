import React, { useState } from 'react';
import { PRO_TIPS_BY_CODE, DEFAULT_AUDIT_PRO_TIP, AuditProTip } from '../data/proTipsData';
import { soundFx } from '../utils/audioSynth';

interface ProTipSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  panelStandardCode?: string;
  customTip?: {
    title: string;
    content: string;
    auditorAnecdote?: string;
    keyTakeaway?: string;
    clauseRef?: string;
  };
}

export const ProTipSidebar: React.FC<ProTipSidebarProps> = ({
  isOpen,
  onClose,
  panelStandardCode,
  customTip,
}) => {
  const [selectedCode, setSelectedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  // Resolve tip content: custom override -> panel code match -> selected code -> default fallback
  let activeTip: AuditProTip = DEFAULT_AUDIT_PRO_TIP;

  if (selectedCode && PRO_TIPS_BY_CODE[selectedCode]) {
    activeTip = PRO_TIPS_BY_CODE[selectedCode];
  } else if (customTip) {
    activeTip = {
      title: customTip.title,
      clauseRef: customTip.clauseRef || panelStandardCode || 'ISO Standard Insight',
      category: 'Auditor Insight',
      content: customTip.content,
      auditorAnecdote: customTip.auditorAnecdote || DEFAULT_AUDIT_PRO_TIP.auditorAnecdote,
      keyTakeaway: customTip.keyTakeaway || DEFAULT_AUDIT_PRO_TIP.keyTakeaway,
      commonAuditPitfall: DEFAULT_AUDIT_PRO_TIP.commonAuditPitfall,
    };
  } else if (panelStandardCode && PRO_TIPS_BY_CODE[panelStandardCode]) {
    activeTip = PRO_TIPS_BY_CODE[panelStandardCode];
  }

  const allTipCodes = Object.keys(PRO_TIPS_BY_CODE);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden pointer-events-auto">
      {/* Backdrop overlay */}
      <div
        onClick={() => {
          soundFx.playPop();
          onClose();
        }}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      {/* Slide-out Panel (Right Side Drawer) */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-amber-50 border-l-4 border-black shadow-bold-xl flex flex-col justify-between overflow-hidden bg-halftone animate-slide-in-right">
          {/* Drawer Header */}
          <div className="bg-yellow-300 border-b-4 border-black p-4 sm:p-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="text-3xl animate-bounce">💡</span>
              <div>
                <span className="font-bebas text-xs font-bold text-slate-800 tracking-wider bg-white/80 border border-black px-2 py-0.5 rounded">
                  ISO LEAD AUDITOR ANECDOTES & INSIGHTS
                </span>
                <h3 className="font-bangers text-xl sm:text-2xl text-black leading-tight uppercase">
                  Audit Pro-Tip Sidebar
                </h3>
              </div>
            </div>

            <button
              onClick={() => {
                soundFx.playPop();
                onClose();
              }}
              className="bg-rose-500 hover:bg-rose-600 text-white border-2 border-black h-8 w-8 rounded-lg font-bangers text-base shadow-bold-sm flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Drawer Content */}
          <div className="p-4 sm:p-6 flex-1 overflow-y-auto space-y-5">
            {/* Clause & Category Pill */}
            <div className="flex items-center justify-between gap-2">
              <span className="font-bebas text-sm bg-cyan-400 text-black border border-black px-2.5 py-1 rounded-md font-bold shadow-bold-sm">
                📌 {activeTip.clauseRef}
              </span>
              <span className="font-bebas text-xs bg-purple-200 text-purple-950 border border-black px-2 py-0.5 rounded font-bold">
                {activeTip.category}
              </span>
            </div>

            {/* Title */}
            <h4 className="font-bangers text-2xl text-black leading-tight border-b-2 border-black/20 pb-2">
              {activeTip.title}
            </h4>

            {/* Main Expert Insight */}
            <div className="bg-white border-3 border-black rounded-2xl p-4 shadow-bold-md space-y-2">
              <h5 className="font-bebas text-sm text-slate-700 font-bold uppercase flex items-center gap-1.5">
                <span>🔍</span> Standard Requirements & Real-World Context
              </h5>
              <p className="font-body text-xs sm:text-sm text-slate-900 leading-relaxed font-bold">
                {activeTip.content}
              </p>
            </div>

            {/* Auditor Real-World Anecdote Box (Quote Style) */}
            <div className="bg-yellow-200 border-3 border-black rounded-2xl p-4 shadow-bold-md relative">
              <div className="absolute -top-3 left-4 bg-rose-500 text-white border border-black px-2 py-0.5 rounded font-bebas text-xs font-bold uppercase">
                🎙️ Lead Auditor Real-World Anecdote
              </div>
              <p className="font-body text-xs sm:text-sm text-slate-950 italic leading-relaxed font-bold pt-1">
                {activeTip.auditorAnecdote}
              </p>
            </div>

            {/* Key Takeaway */}
            <div className="bg-emerald-100 border-3 border-black rounded-2xl p-4 shadow-bold-md space-y-1">
              <h5 className="font-bebas text-sm text-emerald-950 font-bold uppercase flex items-center gap-1.5">
                <span>⚡</span> Key Auditor Takeaway
              </h5>
              <p className="font-body text-xs sm:text-sm text-emerald-950 font-bold leading-snug">
                {activeTip.keyTakeaway}
              </p>
            </div>

            {/* Common Audit Pitfall */}
            {activeTip.commonAuditPitfall && (
              <div className="bg-rose-100 border-3 border-black rounded-2xl p-4 shadow-bold-md space-y-1">
                <h5 className="font-bebas text-sm text-rose-950 font-bold uppercase flex items-center gap-1.5">
                  <span>⚠️</span> Common Audit Non-Conformity Pitfall
                </h5>
                <p className="font-body text-xs sm:text-sm text-rose-950 font-bold leading-snug">
                  {activeTip.commonAuditPitfall}
                </p>
              </div>
            )}

            {/* QUICK BROWSE OTHER ISO CLAUSES */}
            <div className="border-t-2 border-black/20 pt-4 space-y-2">
              <span className="font-bebas text-xs font-bold text-slate-700 uppercase block">
                📖 Browse Pro-Tips for Other ISO Controls:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {allTipCodes.map((code) => {
                  const isCurrent = (selectedCode || panelStandardCode) === code;
                  return (
                    <button
                      key={code}
                      onClick={() => {
                        soundFx.playPop();
                        setSelectedCode(code);
                      }}
                      className={`font-bebas text-xs px-2 py-1 rounded border border-black font-bold transition-all shadow-bold-sm ${
                        isCurrent
                          ? 'bg-yellow-400 text-black ring-2 ring-black scale-105'
                          : 'bg-white hover:bg-yellow-100 text-slate-800'
                      }`}
                    >
                      {code}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="bg-yellow-200 border-t-3 border-black p-4 flex items-center justify-between">
            <span className="font-body text-xs font-bold text-slate-800">
              💡 Pro-Tips boost ISO 27017 & 27018 exam readiness!
            </span>
            <button
              onClick={() => {
                soundFx.playPop();
                onClose();
              }}
              className="font-bangers text-lg bg-cyan-400 hover:bg-cyan-300 text-black border-2 border-black px-4 py-1.5 rounded-xl shadow-bold cursor-pointer"
            >
              Got It! 👍
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
