import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { GameStats } from '../types';
import { Award, Zap, Euro, ShieldCheck, RotateCcw, CheckCircle2, XCircle, FileText, Download } from 'lucide-react';

interface ReportCardProps {
  stats: GameStats;
  onRestart: () => void;
  onOpenLexicon: () => void;
}

export const ReportCard: React.FC<ReportCardProps> = ({ stats, onRestart, onOpenLexicon }) => {
  useEffect(() => {
    // Trigger celebratory confetti blast
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
    });
  }, []);

  // Calculate final grade
  const avgScore = (stats.complianceRating + stats.deploymentSpeed) / 2;
  let grade = 'A+';
  let badgeTitle = 'Certified EU AI Compliance Architect';
  let badgeColor = 'bg-emerald-300';
  let summaryText = 'Outstanding mastery of the EU AI Act! You successfully balanced risk classification, bias mitigation, data governance, conformity assessments, and human oversight.';

  if (stats.complianceRating < 50) {
    grade = 'F (Regulatory Failure)';
    badgeTitle = 'Exile to Regulatory Probation';
    badgeColor = 'bg-red-300';
    summaryText = 'Catastrophic regulatory failures! OmnisCorp received multi-million Euro fines and trade suspensions across the European Single Market.';
  } else if (avgScore < 70) {
    grade = 'B-';
    badgeTitle = 'Junior Compliance Officer';
    badgeColor = 'bg-yellow-300';
    summaryText = 'Good effort, but some blind spots in data governance and risk management left vulnerabilities exposed to EU auditors.';
  }

  const handleExportDossier = () => {
    const reportData = {
      title: 'OmnisCorp EU AI Act Compliance Audit Dossier',
      timestamp: new Date().toISOString(),
      finalGrade: grade,
      complianceRating: stats.complianceRating,
      deploymentSpeed: stats.deploymentSpeed,
      budgetRemaining: stats.budget,
      completedModules: stats.completedModules,
      decisionsHistory: stats.decisionsHistory,
      bookmarkedArticles: stats.bookmarkedArticles,
      articleNotes: stats.articleNotes,
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'OmnisCorp_EU_AI_Act_Compliance_Dossier.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <div className="bg-amber-50 border-4 border-black rounded-3xl p-6 md:p-10 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        {/* Header Ribbon */}
        <div className="text-center mb-8">
          <div className="inline-block bg-yellow-300 border-3 border-black px-4 py-1.5 rounded-full font-mono text-xs font-black uppercase mb-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transform -rotate-1">
            Official AI Compliance Performance Report Card
          </div>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-wider font-mono text-black">
            Simulation Completed!
          </h1>
          <p className="text-sm font-bold text-slate-700 mt-2">
            OmnisCorp AI Risk & Regulatory Audit Evaluation
          </p>
        </div>

        {/* Certificate Badge Card */}
        <div className={`${badgeColor} border-4 border-black rounded-2xl p-6 mb-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row items-center gap-6`}>
          <div className="bg-white border-3 border-black p-5 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center shrink-0">
            <Award className="w-16 h-16 text-black mx-auto mb-1" />
            <span className="font-mono text-2xl font-black block">{grade}</span>
          </div>
          <div className="flex-1 text-center md:text-left">
            <span className="bg-black text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider font-mono">
              Final Credential
            </span>
            <h2 className="text-2xl font-black text-black mt-2 mb-1 font-sans">
              {badgeTitle}
            </h2>
            <p className="text-xs md:text-sm font-bold text-slate-900 leading-relaxed">
              {summaryText}
            </p>
          </div>
        </div>

        {/* Core Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white border-3 border-black rounded-xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center">
            <div className="bg-emerald-100 border-2 border-black w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <ShieldCheck className="w-6 h-6 text-emerald-700" />
            </div>
            <span className="text-xs font-black uppercase text-slate-500 block">Compliance Rating</span>
            <span className="text-2xl font-black font-mono text-emerald-700">{stats.complianceRating}%</span>
          </div>

          <div className="bg-white border-3 border-black rounded-xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center">
            <div className="bg-amber-100 border-2 border-black w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Zap className="w-6 h-6 text-amber-600" />
            </div>
            <span className="text-xs font-black uppercase text-slate-500 block">Deployment Velocity</span>
            <span className="text-2xl font-black font-mono text-amber-600">{stats.deploymentSpeed}%</span>
          </div>

          <div className="bg-white border-3 border-black rounded-xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center">
            <div className="bg-blue-100 border-2 border-black w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Euro className="w-6 h-6 text-blue-700" />
            </div>
            <span className="text-xs font-black uppercase text-slate-500 block">Remaining Budget</span>
            <span className="text-2xl font-black font-mono text-blue-700">€{stats.budget.toFixed(1)}M</span>
          </div>
        </div>

        {/* Decision History Audit Log */}
        <div className="bg-white border-3 border-black rounded-2xl p-6 mb-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
            <h3 className="text-lg font-black uppercase tracking-wider font-mono flex items-center gap-2">
              <FileText className="w-5 h-5 text-black" /> Decision Audit Trail ({stats.decisionsHistory.length} Decisions)
            </h3>
            <button
              onClick={handleExportDossier}
              className="bg-yellow-300 hover:bg-yellow-400 border-2 border-black px-4 py-2 rounded-xl font-black text-xs uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5 active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              <Download className="w-4 h-4" /> Export Audit Dossier (JSON)
            </button>
          </div>
          <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
            {stats.decisionsHistory.map((d, i) => (
              <div
                key={i}
                className={`p-3 border-2 border-black rounded-xl flex items-center justify-between gap-4 text-xs font-bold ${
                  d.isCorrect ? 'bg-emerald-50' : 'bg-red-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  {d.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                  )}
                  <div>
                    <span className="font-mono uppercase text-slate-500 mr-2">Module {d.moduleId}</span>
                    <span className="text-black">Decision ID: {d.chosenOptionId}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 font-mono">
                  <span className={d.complianceDelta >= 0 ? 'text-emerald-700' : 'text-red-600'}>
                    Compliance: {d.complianceDelta > 0 ? `+${d.complianceDelta}%` : `${d.complianceDelta}%`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onRestart}
            className="w-full sm:w-auto bg-black text-yellow-300 hover:bg-yellow-400 hover:text-black border-3 border-black px-8 py-4 rounded-xl font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-sm md:text-base flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" /> Replay Simulation
          </button>
          <button
            onClick={onOpenLexicon}
            className="w-full sm:w-auto bg-cyan-300 hover:bg-cyan-400 border-3 border-black px-8 py-4 rounded-xl font-black uppercase tracking-wider text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-sm md:text-base flex items-center justify-center gap-2"
          >
            Review EU AI Act Lexicon
          </button>
        </div>
      </div>
    </div>
  );
};

