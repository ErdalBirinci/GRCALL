import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { AUDIT_CASES } from '../data/auditData';
import { UserProgress } from '../types';
import { ShieldCheck, CheckCircle2, AlertTriangle, AlertCircle, Info, ArrowRight } from 'lucide-react';

interface Props {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
}

export const AuditSimulator: React.FC<Props> = ({ progress, onUpdateProgress }) => {
  const [activeCaseId, setActiveCaseId] = useState<string>(AUDIT_CASES[0].id);
  const [selectedFinding, setSelectedFinding] = useState<'Conformity' | 'Minor NC' | 'Major NC' | 'OFI' | null>(null);

  const activeCase = AUDIT_CASES.find((c) => c.id === activeCaseId) || AUDIT_CASES[0];
  const isCaseCompleted = progress.auditCasesCompleted.includes(activeCase.id);

  const handleSelectFinding = (finding: 'Conformity' | 'Minor NC' | 'Major NC' | 'OFI') => {
    setSelectedFinding(finding);
    const isCorrect = finding === activeCase.correctFinding;

    if (isCorrect) {
      confetti({
        particleCount: 50,
        spread: 50,
      });
    }

    onUpdateProgress((prev) => {
      let updatedCompleted = [...prev.auditCasesCompleted];
      if (isCorrect && !updatedCompleted.includes(activeCase.id)) {
        updatedCompleted.push(activeCase.id);
      }

      let auditReadinessDelta = isCorrect ? 10 : -5;
      let updatedReadiness = Math.min(100, Math.max(0, prev.auditReadiness + auditReadinessDelta));

      return {
        ...prev,
        auditCasesCompleted: updatedCompleted,
        auditReadiness: updatedReadiness,
      };
    });
  };

  const findingButtons: {
    id: 'Conformity' | 'Minor NC' | 'Major NC' | 'OFI';
    label: string;
    bgClass: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'Conformity',
      label: 'Conformity (Pass)',
      bgClass: 'bg-emerald-300 hover:bg-emerald-400',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-900" />,
    },
    {
      id: 'Minor NC',
      label: 'Minor Non-Conformity',
      bgClass: 'bg-amber-300 hover:bg-amber-400',
      icon: <AlertTriangle className="w-5 h-5 text-amber-900" />,
    },
    {
      id: 'Major NC',
      label: 'Major Non-Conformity',
      bgClass: 'bg-red-400 hover:bg-red-500 text-white',
      icon: <AlertCircle className="w-5 h-5 text-red-950" />,
    },
    {
      id: 'OFI',
      label: 'Opportunity for Improvement',
      bgClass: 'bg-sky-300 hover:bg-sky-400',
      icon: <Info className="w-5 h-5 text-sky-900" />,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Banner */}
      <div className="bg-cyan-200 border-4 border-black rounded-2xl p-6 shadow-pop bg-theme-cyan">
        <div className="flex items-center gap-3">
          <div className="bg-black text-cyan-300 p-3 rounded-2xl border-2 border-white shadow-[2px_2px_0px_0px_#000]">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-black">ISO 20000-1 Lead Auditor Simulator</h2>
            <p className="text-sm font-bold text-cyan-950 mt-1">
              Inspect real-world IT department evidence and issue audit findings based on ISO 20000-1 clauses!
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Case Sidebar Selector */}
        <div className="space-y-3">
          <h3 className="text-sm font-black text-black uppercase tracking-wider px-1">
            📁 Evidence File List ({progress.auditCasesCompleted.length}/{AUDIT_CASES.length} Completed)
          </h3>

          <div className="space-y-2">
            {AUDIT_CASES.map((c, index) => {
              const isSelected = c.id === activeCaseId;
              const isCompleted = progress.auditCasesCompleted.includes(c.id);

              return (
                <button
                  key={c.id}
                  onClick={() => {
                    setActiveCaseId(c.id);
                    setSelectedFinding(null);
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border-3 transition-all flex items-center justify-between shadow-[2px_2px_0px_0px_#000] ${
                    isSelected
                      ? 'bg-black text-yellow-400 border-black'
                      : 'bg-white hover:bg-yellow-100 text-black border-black'
                  }`}
                >
                  <div>
                    <span className="text-[10px] font-black uppercase opacity-80 block">Case #{index + 1}</span>
                    <span className="text-xs font-black block line-clamp-1">{c.title}</span>
                  </div>
                  {isCompleted && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Case Inspector */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-pop bg-dots space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-3 border-black pb-3">
              <div>
                <span className="bg-yellow-400 border-2 border-black text-xs font-black px-2.5 py-0.5 rounded-md uppercase">
                  {activeCase.department}
                </span>
                <h3 className="text-xl font-black text-black mt-1">{activeCase.title}</h3>
              </div>
              <span className="bg-cyan-300 border-2 border-black text-xs font-black px-2.5 py-0.5 rounded-md text-black">
                📌 {activeCase.clauseRef}
              </span>
            </div>

            {/* Evidence Text Box */}
            <div className="bg-yellow-50 border-3 border-black p-4 rounded-xl shadow-pop-sm">
              <h4 className="text-xs font-black text-black uppercase mb-1 flex items-center gap-1">
                🔍 Auditor Field Notes & Evidence:
              </h4>
              <p className="text-sm font-bold text-gray-900 leading-relaxed">{activeCase.evidenceText}</p>
            </div>

            {/* Document Snippet */}
            {activeCase.documentSnippet && (
              <div className="bg-slate-900 text-green-400 font-mono text-xs p-4 rounded-xl border-3 border-black shadow-pop-sm">
                <span className="text-gray-400 block mb-1 text-[10px] uppercase font-sans font-bold">
                  📄 Excerpt from TechCorp Quality Document:
                </span>
                "{activeCase.documentSnippet}"
              </div>
            )}

            {/* Finding Decision Buttons */}
            <div className="pt-2">
              <h4 className="text-sm font-black text-black uppercase mb-3">
                ⚖️ What finding will you log in your ISO 20000-1 Audit Report?
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {findingButtons.map((btn) => {
                  const isSelected = selectedFinding === btn.id;
                  return (
                    <button
                      key={btn.id}
                      onClick={() => handleSelectFinding(btn.id)}
                      className={`p-3.5 rounded-xl border-3 font-black text-xs md:text-sm text-black transition-all flex items-center gap-2.5 shadow-[3px_3px_0px_0px_#000] active:translate-y-0.5 ${btn.bgClass} ${
                        isSelected ? 'ring-4 ring-black scale-[1.02]' : ''
                      }`}
                    >
                      {btn.icon}
                      <span>{btn.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Result Feedback Box */}
          {selectedFinding && (
            <div
              className={`border-4 border-black p-6 rounded-2xl shadow-pop-lg animate-hero-pop ${
                selectedFinding === activeCase.correctFinding ? 'bg-emerald-200' : 'bg-red-200'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">
                  {selectedFinding === activeCase.correctFinding ? '🎯' : '❌'}
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-black text-black uppercase">
                    {selectedFinding === activeCase.correctFinding
                      ? 'AUDITOR DECISION CONFIRMED!'
                      : `INCORRECT FINDING! Correct: ${activeCase.correctFinding}`}
                  </h4>

                  <p className="text-sm font-bold text-black leading-relaxed">
                    {activeCase.explanation}
                  </p>

                  <div className="bg-white/80 border-2 border-black p-3 rounded-xl mt-3">
                    <span className="text-xs font-black text-black uppercase block mb-0.5">
                      💡 Lead Auditor Remediation Advice:
                    </span>
                    <p className="text-xs font-bold text-black">{activeCase.remediationAdvice}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
