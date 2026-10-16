import React, { useState } from 'react';
import { AUDIT_STATIONS } from '../data/auditData';
import { UserProgress } from '../types';
import { comicSound } from '../utils/sound';
import { fireCelebratoryConfetti } from '../utils/confetti';
import { 
  ClipboardCheck, 
  Building, 
  FileText, 
  Search, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

interface AuditSimulatorProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onNavigateNext: () => void;
}

export const AuditSimulator: React.FC<AuditSimulatorProps> = ({
  progress,
  onUpdateProgress,
  onNavigateNext
}) => {
  const [activeStationIndex, setActiveStationIndex] = useState(0);
  const [stationDecisions, setStationDecisions] = useState<Record<string, string>>({});
  const [inspectedEvidences, setInspectedEvidences] = useState<Record<string, boolean>>({});

  const currentStation = AUDIT_STATIONS[activeStationIndex];

  const handleInspectEvidence = (evidenceId: string) => {
    setInspectedEvidences(prev => ({ ...prev, [evidenceId]: true }));
    comicSound.playZap();
  };

  const handleSelectAuditFinding = (stationId: string, optionId: string, scoreDelta: number) => {
    setStationDecisions(prev => ({ ...prev, [stationId]: optionId }));
    comicSound.playSuccess();

    onUpdateProgress(prev => ({
      ...prev,
      auditScore: prev.auditScore + scoreDelta
    }));
  };

  const isCurrentStationCompleted = stationDecisions[currentStation.id] !== undefined;
  const completedStationsCount = Object.keys(stationDecisions).length;
  const isAuditComplete = completedStationsCount === AUDIT_STATIONS.length;

  const handleFinishAudit = () => {
    fireCelebratoryConfetti();
    comicSound.playFanfare();
    onUpdateProgress(prev => ({
      ...prev,
      auditCompleted: true
    }));
    onNavigateNext();
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Lead Auditor Hero Banner */}
      <div className="rounded-2xl border-4 border-slate-900 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500 p-6 shadow-[8px_8px_0_0_#0f172a] text-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-slate-900 text-yellow-300 text-xs font-black px-3 py-1 rounded-full border border-yellow-300 uppercase tracking-widest">
              MODULE 6: AUDIT SIMULATOR
            </span>
            <span className="bg-white text-slate-900 text-xs font-bold px-2.5 py-1 rounded border border-slate-900">
              Station {activeStationIndex + 1} of {AUDIT_STATIONS.length}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black italic tracking-tight text-slate-900 drop-shadow-[1px_1px_0_#fff]">
            The CyberByte ISO 27701 Lead Audit
          </h2>
          <p className="text-sm font-bold text-slate-900/90 mt-1 max-w-3xl">
            You are Lead Auditor Vance. Inspect evidence across 6 company departments, cross-examine staff, and issue Non-Conformity reports!
          </p>
        </div>

        <div className="bg-slate-900 text-white font-black px-4 py-2.5 rounded-xl border-2 border-yellow-400 shadow-[3px_3px_0_0_#0f172a] flex items-center gap-3">
          <ClipboardCheck className="w-6 h-6 text-yellow-400" />
          <div>
            <div className="text-[10px] text-slate-400 uppercase">Audit Score</div>
            <div className="text-lg text-yellow-300">{progress.auditScore} Points</div>
          </div>
        </div>
      </div>

      {/* Station Selector Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
        {AUDIT_STATIONS.map((st, idx) => {
          const isDone = stationDecisions[st.id] !== undefined;
          const isCurrent = activeStationIndex === idx;

          return (
            <button
              key={st.id}
              onClick={() => {
                setActiveStationIndex(idx);
                comicSound.playClick();
              }}
              className={`p-2.5 rounded-xl text-left border-3 border-slate-900 text-xs font-black shadow-[2px_2px_0_0_#0f172a] transition-all flex flex-col justify-between ${
                isCurrent
                  ? 'bg-yellow-400 text-slate-900 ring-2 ring-slate-900 scale-105'
                  : isDone
                  ? 'bg-emerald-300 text-slate-900'
                  : 'bg-white hover:bg-slate-100 text-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>Station {idx + 1}</span>
                {isDone && <CheckCircle2 className="w-4 h-4 text-slate-900" />}
              </div>
              <div className="text-[10px] font-bold text-slate-700 truncate mt-1">
                {st.department}
              </div>
            </button>
          );
        })}
      </div>

      {/* ACTIVE STATION CONTENT */}
      <div className="bg-white border-4 border-slate-900 rounded-2xl p-6 shadow-[6px_6px_0_0_#0f172a] space-y-6">
        {/* Station Location Header */}
        <div className="border-b-3 border-slate-900 pb-4 flex flex-wrap items-center justify-between gap-3 bg-amber-50 p-4 rounded-xl border-2 border-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-400 border-2 border-slate-900 rounded-xl flex items-center justify-center font-black text-slate-900">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase text-amber-900 bg-amber-200 px-2 py-0.5 rounded border border-slate-900">
                Department: {currentStation.department}
              </span>
              <h3 className="text-xl font-black text-slate-900 mt-0.5">
                {currentStation.title}
              </h3>
              <p className="text-xs font-bold text-slate-600">
                Location: {currentStation.locationName}
              </p>
            </div>
          </div>
        </div>

        {/* Interviewee Dialogue Box */}
        <div className="bg-cyan-50 border-3 border-slate-900 p-4 rounded-xl space-y-2 shadow-[3px_3px_0_0_#0f172a]">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg ${currentStation.interviewee.avatarColor} border-2 border-slate-900 flex items-center justify-center font-black text-xs`}>
              {currentStation.interviewee.name.charAt(0)}
            </div>
            <div>
              <div className="font-black text-xs text-slate-900">{currentStation.interviewee.name}</div>
              <div className="text-[10px] font-bold text-slate-600">{currentStation.interviewee.title}</div>
            </div>
          </div>
          <p className="text-xs sm:text-sm font-extrabold text-slate-800 italic bg-white p-3 rounded-lg border border-slate-300">
            "{currentStation.introDialogue}"
          </p>
        </div>

        {/* Audit Evidence File Drawer */}
        <div className="space-y-3">
          <h4 className="font-black text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
            <Search className="w-4 h-4 text-blue-600" />
            Inspect Station Evidence Files:
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentStation.evidences.map(ev => {
              const isInspected = inspectedEvidences[ev.id];

              return (
                <div key={ev.id} className="bg-slate-50 border-3 border-slate-900 p-4 rounded-xl space-y-3 shadow-[3px_3px_0_0_#0f172a]">
                  <div className="flex items-center justify-between border-b border-slate-300 pb-2">
                    <span className="font-black text-xs text-slate-900 flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-cyan-600" />
                      {ev.title}
                    </span>
                    <span className="text-[10px] font-black uppercase bg-slate-200 px-2 py-0.5 rounded border border-slate-900">
                      {ev.category}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-slate-700 bg-white p-2.5 rounded border border-slate-300">
                    "{ev.snippet}"
                  </p>

                  {isInspected ? (
                    <div className="bg-yellow-100 p-3 rounded-lg border border-slate-900 text-xs font-bold text-slate-900 space-y-1">
                      <div className="font-black text-slate-900 uppercase text-[10px]">
                        Detailed Auditor Inspection Note:
                      </div>
                      <div>{ev.details}</div>
                      <div className="text-[10px] font-black text-slate-600">
                        ISO Clause Ref: {ev.clauseRef}
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleInspectEvidence(ev.id)}
                      className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-black text-xs px-3 py-1.5 rounded-lg border border-slate-900 w-full"
                    >
                      🔍 Inspect File Details
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Audit Challenge / Non-Conformity Classification */}
        <div className="bg-yellow-300 border-3 border-slate-900 rounded-xl p-5 shadow-[4px_4px_0_0_#0f172a] space-y-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-slate-900" />
            <h4 className="font-black text-slate-900 text-base uppercase">
              Lead Auditor Decision Challenge
            </h4>
          </div>

          <p className="text-sm font-black text-slate-900 bg-white p-3 rounded-lg border-2 border-slate-900">
            {currentStation.auditChallenge.prompt}
          </p>

          <div className="space-y-3">
            {currentStation.auditChallenge.options.map(opt => {
              const selectedOptId = stationDecisions[currentStation.id];
              const isSelected = selectedOptId === opt.id;

              return (
                <div key={opt.id} className="space-y-2">
                  <button
                    onClick={() => handleSelectAuditFinding(currentStation.id, opt.id, opt.scoreDelta)}
                    disabled={isCurrentStationCompleted}
                    className={`w-full text-left p-3.5 rounded-xl border-2 border-slate-900 text-xs sm:text-sm font-bold transition-all shadow-[3px_3px_0_0_#0f172a] ${
                      isSelected
                        ? 'bg-emerald-400 text-slate-900 ring-2 ring-slate-900'
                        : 'bg-white hover:bg-cyan-100 text-slate-900'
                    }`}
                  >
                    <div className="font-black text-sm">{opt.title}</div>
                    <div className="text-xs mt-1 text-slate-800">{opt.justification}</div>
                    <div className="text-[10px] font-black uppercase text-slate-600 mt-1">
                      Clause Ref: {opt.clauseRef}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation Control */}
        <div className="flex justify-between items-center pt-4 border-t-2 border-slate-900">
          <button
            onClick={() => {
              setActiveStationIndex(prev => Math.max(0, prev - 1));
              comicSound.playClick();
            }}
            disabled={activeStationIndex === 0}
            className="bg-slate-200 disabled:opacity-50 text-slate-900 font-bold text-xs px-4 py-2 rounded-lg border-2 border-slate-900"
          >
            ← Previous Station
          </button>

          {activeStationIndex < AUDIT_STATIONS.length - 1 ? (
            <button
              onClick={() => {
                setActiveStationIndex(prev => prev + 1);
                comicSound.playClick();
              }}
              disabled={!isCurrentStationCompleted}
              className="bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 text-slate-900 font-black text-xs px-5 py-2.5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a]"
            >
              Next Audit Station →
            </button>
          ) : (
            <button
              onClick={handleFinishAudit}
              disabled={!isAuditComplete}
              className="bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 text-slate-900 font-black text-sm px-6 py-3 rounded-xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a] flex items-center gap-2"
            >
              <span>Complete Lead Audit & Unlock Certification Exam</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
