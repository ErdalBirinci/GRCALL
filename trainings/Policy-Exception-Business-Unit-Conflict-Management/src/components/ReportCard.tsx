import React, { useState } from 'react';
import { GameMetrics, DecisionHistoryItem, Achievement } from '../types';
import { soundFX } from '../utils/soundEffects';
import { Award, ShieldCheck, CheckCircle2, RotateCcw, FileText, Download, Star, Sparkles, ExternalLink, Eye } from 'lucide-react';
import { ApproachAnalytics } from './ApproachAnalytics';
import { DecisionDetailModal } from './DecisionDetailModal';
import { ScenarioTreeFlowchart } from './ScenarioTreeFlowchart';

interface ReportCardProps {
  metrics: GameMetrics;
  history: DecisionHistoryItem[];
  onRestart: () => void;
}

export const ReportCard: React.FC<ReportCardProps> = ({ metrics, history, onRestart }) => {
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<DecisionHistoryItem | null>(null);

  // Determine Final Risk Advisor Persona Title
  const getAdvisorTitle = () => {
    const avg = (metrics.businessScore + metrics.securityScore + metrics.auditScore + metrics.trustScore) / 4;
    if (avg >= 80) return { title: 'MASTER GRC DIPLOMAT & VALUE ARCHITECT', color: 'bg-emerald-400 text-black', badge: '🏆 RANK S' };
    if (metrics.businessScore >= 80 && metrics.securityScore < 50) return { title: 'RECKLESS REVENUE ALLY (CAPITULATOR)', color: 'bg-amber-400 text-black', badge: '⚠️ RANK C' };
    if (metrics.securityScore >= 80 && metrics.businessScore < 50) return { title: 'BUREAUCRATIC SECURITY BLOCKER', color: 'bg-red-500 text-white', badge: '🛑 RANK C' };
    if (avg >= 60) return { title: 'PRAGMATIC RISK ADVISOR', color: 'bg-yellow-300 text-black', badge: '🥇 RANK A' };
    return { title: 'JUNIOR RISK COMPLIANCE ADVISOR', color: 'bg-zinc-300 text-black', badge: '🥈 RANK B' };
  };

  const persona = getAdvisorTitle();

  const achievements: Achievement[] = [
    {
      id: 'ach-risk-negotiator',
      title: 'Risk Negotiator',
      description: 'Maintained both Business Enablement (≥65%) and Security Posture (≥65%) simultaneously.',
      iconName: '🤝',
      category: 'Risk Management',
      rarity: 'Rare',
      thresholdRequirement: { businessScore: 65, securityScore: 65 },
      unlocked: metrics.businessScore >= 65 && metrics.securityScore >= 65
    },
    {
      id: 'ach-policy-architect',
      title: 'Policy Architect',
      description: 'Engineered robust exception policies (Security ≥75% & Audit ≥70%).',
      iconName: '📐',
      category: 'Policy & Compliance',
      rarity: 'Epic',
      thresholdRequirement: { securityScore: 75, auditScore: 70 },
      unlocked: metrics.securityScore >= 75 && metrics.auditScore >= 70
    },
    {
      id: 'ach-auditors-darling',
      title: "Auditor's Darling",
      description: 'Achieved top-tier audit trail rigor (Audit Score ≥80%) with full traceability.',
      iconName: '📋',
      category: 'Audit & Control',
      rarity: 'Rare',
      thresholdRequirement: { auditScore: 80 },
      unlocked: metrics.auditScore >= 80
    },
    {
      id: 'ach-dealmaker',
      title: 'The $12M Dealmaker',
      description: 'Saved the enterprise deal using BYOK encryption keys (Business ≥75%).',
      iconName: '💼',
      category: 'Risk Management',
      rarity: 'Common',
      thresholdRequirement: { businessScore: 75 },
      unlocked: metrics.businessScore >= 75
    }
  ];

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 select-none">
      {/* Header Certificate */}
      <div className="bg-yellow-300 border-4 border-black p-6 shadow-[8px_8px_0px_#000] mb-8 text-center bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:12px_12px]">
        <div className="inline-block bg-black text-yellow-300 font-black text-xs px-3 py-1 uppercase tracking-widest border border-yellow-300 mb-2">
          OFFICIAL GRC SIMULATION EVALUATION
        </div>

        <h2 className="font-black text-3xl md:text-4xl text-black uppercase tracking-tight mb-2">
          RISK ADVISOR PERFORMANCE REPORT CARD
        </h2>

        <div className={`inline-flex items-center gap-2 px-4 py-1.5 border-3 border-black font-black text-sm uppercase shadow-[3px_3px_0px_#000] my-3 ${persona.color}`}>
          <span>{persona.badge}</span>
          <span className="mx-1">|</span>
          <span>{persona.title}</span>
        </div>

        <p className="font-extrabold text-xs md:text-sm text-zinc-800 max-w-xl mx-auto mt-2">
          Based on NIST SP 800-39 Organization Risk Management and ISO/IEC 27001 Risk Treatment standards.
        </p>
      </div>

      {/* Metrics Score Breakdown Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border-3 border-black p-4 shadow-[4px_4px_0px_#000] text-center">
          <span className="text-[10px] font-black uppercase text-zinc-500 block mb-1">Business Enablement</span>
          <span className="font-black text-3xl text-yellow-500">{metrics.businessScore}%</span>
        </div>

        <div className="bg-white border-3 border-black p-4 shadow-[4px_4px_0px_#000] text-center">
          <span className="text-[10px] font-black uppercase text-zinc-500 block mb-1">Security Posture</span>
          <span className="font-black text-3xl text-cyan-600">{metrics.securityScore}%</span>
        </div>

        <div className="bg-white border-3 border-black p-4 shadow-[4px_4px_0px_#000] text-center">
          <span className="text-[10px] font-black uppercase text-zinc-500 block mb-1">Audit Trail Rigor</span>
          <span className="font-black text-3xl text-emerald-600">{metrics.auditScore}%</span>
        </div>

        <div className="bg-white border-3 border-black p-4 shadow-[4px_4px_0px_#000] text-center">
          <span className="text-[10px] font-black uppercase text-zinc-500 block mb-1">Board Trust Index</span>
          <span className="font-black text-3xl text-purple-600">{metrics.trustScore}%</span>
        </div>
      </div>

      {/* Recharts Decision Approach Visualization Component */}
      <ApproachAnalytics history={history} metrics={metrics} />

      {/* Visual Scenario Tree Flowchart & Branching Analysis */}
      <ScenarioTreeFlowchart history={history} />

      {/* Earned Achievements Badge Grid */}
      <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_#000] mb-8">
        <h3 className="font-black text-sm uppercase text-black mb-4 pb-2 border-b-2 border-black flex items-center gap-2">
          <Award className="w-5 h-5 text-yellow-500" />
          <span>EARNED BADGES & GOVERNANCE ACHIEVEMENTS</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`p-3 border-2 border-black flex items-start gap-3 shadow-[2px_2px_0px_#000] ${
                ach.unlocked ? 'bg-yellow-50 text-black border-3' : 'bg-zinc-100 text-zinc-400 opacity-60'
              }`}
            >
              <span className="text-2xl">{ach.iconName}</span>
              <div>
                <div className="font-black text-xs uppercase flex items-center gap-2">
                  <span>{ach.title}</span>
                  {ach.unlocked && <span className="text-emerald-600 font-extrabold text-[10px]">UNLOCKED</span>}
                </div>
                <p className="text-[11px] font-semibold text-zinc-700 mt-0.5">{ach.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decision History Traceability Table */}
      {history.length > 0 && (
        <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_#000] mb-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b-2 border-black">
            <h3 className="font-black text-sm uppercase text-black flex items-center gap-2">
              <FileText className="w-5 h-5 text-black" />
              <span>DECISION TRACEABILITY LOG (AUDIT TRAIL)</span>
            </h3>
            <span className="text-[10px] font-black uppercase text-black bg-yellow-300 px-2.5 py-1 border border-black shadow-[2px_2px_0px_#000] flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-black" />
              <span>CLICK ENTRY TO REPLAY COMIC SCENE & CHOICE DETAILS</span>
            </span>
          </div>

          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
            {history.map((item, idx) => (
              <div
                key={idx}
                onClick={() => {
                  soundFX.playSound('CLICK');
                  setSelectedHistoryItem(item);
                }}
                className="bg-zinc-50 hover:bg-yellow-100 p-3.5 border-2 border-black text-xs font-bold cursor-pointer transition-all hover:border-black hover:shadow-[4px_4px_0px_#000] group relative"
              >
                <div className="flex items-center justify-between text-[10px] font-black uppercase text-zinc-500 mb-1.5">
                  <span className="flex items-center gap-2">
                    <span className="bg-black text-yellow-300 px-1.5 py-0.5 border border-black text-[9px] font-black">
                      STEP {idx + 1}
                    </span>
                    <span className="text-black font-extrabold">MODULE: {item.moduleId.toUpperCase()}</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-black bg-yellow-300 px-2 py-0.5 border border-black font-black">
                      {item.approachType.toUpperCase()}
                    </span>
                    <span className="text-[11px] text-black font-black opacity-80 group-hover:opacity-100 flex items-center gap-1 bg-white px-2 py-0.5 border border-black shadow-[1px_1px_0px_#000]">
                      <span>REPLAY PANEL</span>
                      <ExternalLink className="w-3 h-3 text-black" />
                    </span>
                  </div>
                </div>
                <p className="text-black font-extrabold group-hover:text-amber-950 text-sm leading-snug">
                  {item.choiceText}
                </p>
                <p className="text-zinc-600 text-[11px] mt-1.5 italic font-semibold">
                  {item.frameworkNote}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedHistoryItem && (
        <DecisionDetailModal
          item={selectedHistoryItem}
          onClose={() => setSelectedHistoryItem(null)}
        />
      )}

      {/* Footer Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={() => {
            soundFX.playSound('CLICK');
            onRestart();
          }}
          className="bg-red-600 hover:bg-red-700 text-white font-black text-sm uppercase px-6 py-3 border-3 border-black shadow-[4px_4px_0px_#000] active:translate-y-0.5 transition-transform flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4 text-yellow-300" />
          <span>RESTART SIMULATION & TRY NEW STRATEGIES</span>
        </button>
      </div>
    </div>
  );
};
