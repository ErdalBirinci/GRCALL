import React, { useState } from 'react';
import { AUDIT_SCENARIOS } from '../data/auditLab';
import { FindingType } from '../types';
import { CharacterAvatar } from './CharacterAvatar';
import { Search, FileText, CheckCircle, AlertTriangle, XCircle, ShieldCheck, ArrowRight, ClipboardList } from 'lucide-react';
import { playSuccessChime, playErrorBuzzer, playComicPop } from '../utils/audio';
import { AuditChecklistBuilder } from './AuditChecklistBuilder';

interface AuditLabViewProps {
  onCompleteAuditLab: (score: number) => void;
  isCompleted: boolean;
  score: number;
}

export const AuditLabView: React.FC<AuditLabViewProps> = ({
  onCompleteAuditLab,
  isCompleted,
  score,
}) => {
  const [activeTab, setActiveTab] = useState<'scenarios' | 'checklist'>('scenarios');
  const [activeScenarioIdx, setActiveScenarioIdx] = useState<number>(0);
  const [userFindings, setUserFindings] = useState<Record<string, FindingType>>({});
  const [submittedScenarios, setSubmittedScenarios] = useState<Record<string, boolean>>({});

  const scenario = AUDIT_SCENARIOS[activeScenarioIdx];

  const handleSelectFinding = (finding: FindingType) => {
    setUserFindings((prev) => ({ ...prev, [scenario.id]: finding }));
    playComicPop();
  };

  const handleConfirmFinding = () => {
    const selected = userFindings[scenario.id];
    if (!selected) return;

    setSubmittedScenarios((prev) => ({ ...prev, [scenario.id]: true }));

    const isRight = selected === scenario.correctFinding;
    if (isRight) {
      playSuccessChime();
    } else {
      playErrorBuzzer();
    }

    // Check if all completed
    const totalDone = Object.keys({ ...submittedScenarios, [scenario.id]: true }).length;
    if (totalDone === AUDIT_SCENARIOS.length) {
      let correctCount = 0;
      AUDIT_SCENARIOS.forEach((s) => {
        const sel = userFindings[s.id] || selected;
        if (sel === s.correctFinding) correctCount++;
      });
      const finalScorePct = Math.round((correctCount / AUDIT_SCENARIOS.length) * 100);
      onCompleteAuditLab(finalScorePct);
    }
  };

  const isCurrentSubmitted = submittedScenarios[scenario.id];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-8">
      {/* Header Banner */}
      <div className="bg-cyan-400 p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-block bg-black text-cyan-300 font-mono font-black text-xs uppercase px-3 py-1 rounded-md border border-black mb-2">
              SIMULATED LIVE AUDIT LAB • TITAN DYNAMICS FACILITY
            </div>
            <h2 className="text-2xl md:text-4xl font-black text-black tracking-tight leading-none uppercase">
              LEAD AUDITOR INSPECTION LAB
            </h2>
            <p className="text-sm md:text-base font-bold text-gray-900 mt-1">
              Inspect shop floor documents, interview auditees, cite ISO clauses, and build custom Audit Checklists!
            </p>
          </div>
          {isCompleted && (
            <div className="bg-emerald-300 text-black p-4 rounded-2xl border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-black text-sm flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-black" />
              <div>
                <p className="text-xs uppercase">LAB COMPLETED</p>
                <p className="text-lg">{score}% ACCURACY</p>
              </div>
            </div>
          )}
        </div>

        {/* View Switcher Sub-tabs */}
        <div className="flex items-center gap-2 pt-4 mt-4 border-t-2 border-black/30">
          <button
            onClick={() => {
              playComicPop();
              setActiveTab('scenarios');
            }}
            className={`px-4 py-2 rounded-xl font-black text-xs uppercase border-2 border-black transition-all ${
              activeTab === 'scenarios'
                ? 'bg-black text-cyan-300 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]'
                : 'bg-white text-black hover:bg-cyan-100'
            }`}
          >
            🔍 Simulated Audit Stations
          </button>
          <button
            onClick={() => {
              playComicPop();
              setActiveTab('checklist');
            }}
            className={`px-4 py-2 rounded-xl font-black text-xs uppercase border-2 border-black transition-all flex items-center gap-1.5 ${
              activeTab === 'checklist'
                ? 'bg-black text-cyan-300 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]'
                : 'bg-white text-black hover:bg-cyan-100'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            <span>Interactive Audit Checklist & Findings Builder</span>
          </button>
        </div>
      </div>

      {activeTab === 'checklist' ? (
        <AuditChecklistBuilder />
      ) : (
        <>
          {/* Station Tabs */}
          <div className="bg-white p-3 rounded-2xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 overflow-x-auto">
            {AUDIT_SCENARIOS.map((s, idx) => {
              const isSelected = idx === activeScenarioIdx;
              const isDone = submittedScenarios[s.id];
              const isCorrect = isDone && userFindings[s.id] === s.correctFinding;

              return (
                <button
                  key={s.id}
                  onClick={() => {
                    playComicPop();
                    setActiveScenarioIdx(idx);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap border-2 ${
                    isSelected
                      ? 'bg-amber-300 text-black border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] scale-105'
                      : isDone
                      ? isCorrect
                        ? 'bg-emerald-100 text-emerald-900 border-emerald-700'
                        : 'bg-rose-100 text-rose-900 border-rose-700'
                      : 'bg-slate-100 text-gray-700 border-gray-400 hover:bg-slate-200'
                  }`}
                >
                  <span>{isDone ? (isCorrect ? '✅' : '❌') : `Station ${idx + 1}`}</span>
                  <span className="hidden sm:inline">: {s.department.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Station Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column: Auditee Interview & Scenario */}
            <div className="bg-white p-6 rounded-3xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
              <div className="flex items-center justify-between border-b-3 border-black pb-3">
                <div>
                  <span className="font-mono text-xs font-black bg-black text-yellow-300 px-2 py-0.5 rounded border border-black">
                    STATION {activeScenarioIdx + 1} OF 6
                  </span>
                  <h3 className="font-black text-lg md:text-xl text-black mt-1">
                    {scenario.department}
                  </h3>
                </div>
                <span className="font-mono text-xs font-bold bg-cyan-100 text-cyan-900 px-2.5 py-1 rounded-lg border border-black">
                  {scenario.clauseRef}
                </span>
              </div>

              <div className="bg-amber-50 p-4 rounded-2xl border-2 border-black space-y-2">
                <h4 className="font-black text-xs uppercase text-amber-900">🔍 AUDIT OBSERVATION:</h4>
                <p className="text-xs md:text-sm text-gray-900 font-medium leading-relaxed">
                  {scenario.scenarioDescription}
                </p>
              </div>

              {/* Interview Dialogue */}
              <div className="space-y-4">
                <h4 className="font-black text-xs uppercase text-black flex items-center gap-1.5">
                  <span>💬</span> AUDITEE INTERVIEW LOG:
                </h4>
                <div className="space-y-3">
                  {scenario.interviewDialogue.map((dlg, idx) => {
                    const isNova = dlg.characterId === 'nova';
                    return (
                      <div
                        key={idx}
                        className={`flex items-start gap-3 ${
                          isNova ? 'flex-row-reverse' : ''
                        }`}
                      >
                        <CharacterAvatar characterId={dlg.characterId} size="sm" />
                        <div
                          className={`p-3 rounded-xl border-2 border-black text-xs leading-relaxed max-w-[85%] ${
                            isNova
                              ? 'bg-amber-100 text-black border-black font-semibold'
                              : 'bg-cyan-50 text-black border-black font-normal'
                          }`}
                        >
                          {dlg.text}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Document Snippet & Finding Classifier */}
            <div className="space-y-6">
              {/* Document Snippet */}
              {scenario.documentSnippet && (
                <div className="bg-slate-900 text-amber-300 p-5 rounded-3xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] font-mono space-y-3">
                  <div className="flex items-center justify-between border-b border-amber-400/40 pb-2">
                    <span className="text-xs font-bold text-amber-400 uppercase flex items-center gap-1.5">
                      <FileText className="w-4 h-4" /> AUDIT EVIDENCE DOCUMENT
                    </span>
                    <span className="text-[10px] bg-amber-400 text-black font-black px-1.5 py-0.5 rounded">
                      {scenario.documentSnippet.code}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-white">{scenario.documentSnippet.title}</h4>
                  <pre className="text-xs font-mono text-amber-200 whitespace-pre-wrap leading-relaxed bg-black/50 p-3 rounded-xl border border-amber-400/30">
                    {scenario.documentSnippet.content}
                  </pre>
                </div>
              )}

              {/* Finding Selection */}
              <div className="bg-white p-6 rounded-3xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-4">
                <h4 className="font-black text-sm uppercase text-black flex items-center gap-1.5">
                  <span>⚖️</span> CLASSIFY AUDIT FINDING:
                </h4>

                <div className="grid grid-cols-2 gap-2.5">
                  {(['Major NC', 'Minor NC', 'OFI', 'Conformity'] as FindingType[]).map((type) => {
                    const isSelected = userFindings[scenario.id] === type;
                    let btnColor = 'bg-slate-100 text-gray-800 border-gray-400 hover:bg-slate-200';

                    if (isSelected) {
                      if (type === 'Major NC') btnColor = 'bg-rose-500 text-white border-black font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]';
                      else if (type === 'Minor NC') btnColor = 'bg-amber-400 text-black border-black font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]';
                      else if (type === 'OFI') btnColor = 'bg-cyan-400 text-black border-black font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]';
                      else btnColor = 'bg-emerald-400 text-black border-black font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]';
                    }

                    return (
                      <button
                        key={type}
                        onClick={() => handleSelectFinding(type)}
                        disabled={isCurrentSubmitted}
                        className={`p-3 rounded-xl border-2 text-xs md:text-sm transition-all ${btnColor}`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>

                {/* Rationale Cards */}
                {userFindings[scenario.id] && (
                  <div className="space-y-2 pt-2">
                    <p className="text-xs font-bold text-gray-700">Audit Finding Rationale:</p>
                    {scenario.findingOptions.map((opt) => {
                      if (opt.type !== userFindings[scenario.id]) return null;
                      return (
                        <div
                          key={opt.type}
                          className="bg-slate-50 border-2 border-black p-3 rounded-xl text-xs font-medium text-black leading-relaxed"
                        >
                          {opt.rationale}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Submit / Confirm Button */}
                {!isCurrentSubmitted ? (
                  <button
                    onClick={handleConfirmFinding}
                    disabled={!userFindings[scenario.id]}
                    className={`w-full py-3 rounded-xl font-black text-xs uppercase tracking-wider border-2 border-black transition-transform ${
                      userFindings[scenario.id]
                        ? 'bg-amber-400 text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:scale-105'
                        : 'bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed'
                    }`}
                  >
                    Log Official Finding to Audit Report
                  </button>
                ) : (
                  <div
                    className={`p-4 rounded-2xl border-3 border-black text-xs font-bold space-y-2 ${
                      userFindings[scenario.id] === scenario.correctFinding
                        ? 'bg-emerald-200 text-emerald-900 border-emerald-800'
                        : 'bg-rose-200 text-rose-900 border-rose-800'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-black">
                      {userFindings[scenario.id] === scenario.correctFinding ? (
                        <>
                          <span>🎉 CORRECT CLASSIFICATION!</span>
                        </>
                      ) : (
                        <>
                          <span>❌ INCORRECT FINDING</span>
                        </>
                      )}
                    </div>
                    <p>
                      Correct Finding: <span className="underline font-black">{scenario.correctFinding}</span> against Clause {scenario.clauseApplicable}.
                    </p>

                    {activeScenarioIdx < AUDIT_SCENARIOS.length - 1 && (
                      <button
                        onClick={() => {
                          setActiveScenarioIdx((prev) => prev + 1);
                        }}
                        className="mt-2 px-4 py-2 bg-black text-yellow-300 font-black text-xs uppercase rounded-xl border border-black shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] hover:scale-105 transition-transform flex items-center gap-1.5"
                      >
                        <span>Proceed to Station {activeScenarioIdx + 2}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
