import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Award, RotateCcw, ShieldCheck, Download, BookOpen, CheckCircle2, Lock, FileText } from 'lucide-react';
import { GameState } from '../types';
import { BADGE_DEFINITIONS } from '../data/badgeDefinitions';
import { playComicSound } from '../utils/audio';
import { ScoreTrendChart } from './ScoreTrendChart';
import { evaluateBranchingNarrative } from '../data/branchingNarrative';
import { BranchingNarrativeBanner } from './BranchingNarrativeBanner';
import { RiskResumeModal } from './RiskResumeModal';

interface PerformanceReportCardProps {
  gameState: GameState;
  onResetGame: () => void;
  onOpenReference: () => void;
  onOpenSandbox: () => void;
}

export const PerformanceReportCard: React.FC<PerformanceReportCardProps> = ({
  gameState,
  onResetGame,
  onOpenReference,
  onOpenSandbox,
}) => {
  const branchSummary = evaluateBranchingNarrative(gameState);
  const [showCertificate, setShowCertificate] = useState(false);
  const [showRiskResume, setShowRiskResume] = useState(false);

  useEffect(() => {
    // Fire confetti celebration on completion
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
    playComicSound('fanfare', gameState.audioEnabled);
  }, [gameState.audioEnabled]);

  const { securityScore, velocityScore, userPlayerName } = gameState;

  // Calculate overall grade
  const overallAverage = (securityScore + velocityScore) / 2;
  let grade = 'B';
  let gradeTitle = 'Senior TPRM Analyst';
  let gradeBadgeBg = 'bg-blue-600 text-white';

  if (overallAverage >= 88 && securityScore >= 80) {
    grade = 'S';
    gradeTitle = 'Master Cyber Supply Chain Risk Auditor';
    gradeBadgeBg = 'bg-purple-600 text-yellow-300';
  } else if (overallAverage >= 78) {
    grade = 'A';
    gradeTitle = 'Lead Vendor Risk Specialist';
    gradeBadgeBg = 'bg-emerald-600 text-white';
  } else if (overallAverage >= 65) {
    grade = 'B';
    gradeTitle = 'Associate TPRM Evaluator';
    gradeBadgeBg = 'bg-yellow-400 text-black';
  } else {
    grade = 'C';
    gradeTitle = 'Junior Risk Reviewer';
    gradeBadgeBg = 'bg-rose-500 text-white';
  }

  const currentDateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-yellow-400 border-4 border-black rounded-2xl p-6 shadow-[8px_8px_0_0_rgba(0,0,0,1)] text-center space-y-3">
        <div className="inline-block px-3 py-1 bg-black text-yellow-300 rounded-lg font-mono font-black text-xs uppercase border border-black">
          FINAL ASSESSMENT REPORT
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-black uppercase tracking-tight">
          TPRM Analyst Performance Report Card
        </h1>

        <p className="text-xs sm:text-sm font-bold text-black max-w-2xl mx-auto">
          Comprehensive evaluation of Third-Party Risk Management rigor, audit cross-examination, cloud cryptography governance, and DPA contract negotiations.
        </p>
      </div>

      {/* Main Score Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Overall Grade Card */}
        <div className="bg-white rounded-2xl border-4 border-black p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] text-center flex flex-col justify-between space-y-3">
          <span className="text-xs font-black uppercase text-zinc-500">Overall Analyst Designation</span>

          <div className="py-2">
            <div className={`w-24 h-24 mx-auto rounded-3xl border-4 border-black flex items-center justify-center font-black text-5xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] ${gradeBadgeBg}`}>
              {grade}
            </div>
            <h3 className="text-base font-black text-black uppercase mt-3">{gradeTitle}</h3>
          </div>

          <div className="text-[10px] font-mono font-bold bg-zinc-100 p-2 rounded border border-zinc-300">
            Assessed User: {userPlayerName || 'Alex Vance'}
          </div>
        </div>

        {/* Security Rating Card */}
        <div className="bg-white rounded-2xl border-4 border-black p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-black flex items-center gap-1">
              <ShieldCheck size={18} className="text-rose-600" />
              Supply Chain Security
            </span>
            <span className="font-mono font-black text-xs bg-rose-500 text-white px-2 py-0.5 rounded border border-black">
              NIST C-SCRM
            </span>
          </div>

          <div className="text-center py-2">
            <div className="text-4xl font-black text-black font-mono">{securityScore}%</div>
            <div className="w-full bg-zinc-200 h-4 rounded-full border-2 border-black overflow-hidden mt-2 p-0.5">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                style={{ width: `${Math.min(100, Math.max(0, securityScore))}%` }}
              />
            </div>
          </div>

          <p className="text-[11px] font-bold text-zinc-600 text-center">
            {securityScore >= 80
              ? 'Ironclad security defense! All critical vendor vulnerabilities and fourth-party exposures mitigated.'
              : 'Acceptable security baseline with minor unmitigated operational risks.'}
          </p>
        </div>

        {/* Procurement Velocity Card */}
        <div className="bg-white rounded-2xl border-4 border-black p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-black flex items-center gap-1">
              ⚡ Procurement Velocity
            </span>
            <span className="font-mono font-black text-xs bg-blue-600 text-white px-2 py-0.5 rounded border border-black">
              BUSINESS AGILITY
            </span>
          </div>

          <div className="text-center py-2">
            <div className="text-4xl font-black text-black font-mono">{velocityScore}%</div>
            <div className="w-full bg-zinc-200 h-4 rounded-full border-2 border-black overflow-hidden mt-2 p-0.5">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-700"
                style={{ width: `${Math.min(100, Math.max(0, velocityScore))}%` }}
              />
            </div>
          </div>

          <p className="text-[11px] font-bold text-zinc-600 text-center">
            {velocityScore >= 75
              ? 'High onboarding velocity! Kept business procurement moving smoothly without unnecessary friction.'
              : 'Slower onboarding pace due to strict pre-onboarding blockers.'}
          </p>
        </div>

      </div>

      {/* D3.js Score Fluctuation Chart */}
      <ScoreTrendChart
        scoreHistory={gameState.scoreHistory || []}
        currentSecurityScore={securityScore}
        currentVelocityScore={velocityScore}
      />

      {/* Branching Narrative Consequence Breakdown */}
      <BranchingNarrativeBanner
        summary={branchSummary}
        audioEnabled={gameState.audioEnabled}
        currentStage="reportCard"
      />

      {/* Module Skill Breakdown */}
      <div className="bg-white rounded-2xl border-4 border-black p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
        <h3 className="font-black text-sm uppercase text-black flex items-center gap-2 border-b-2 border-black/10 pb-2">
          <span>📊 Module Performance Breakdown</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-bold">
          <div className="bg-amber-50 p-3.5 rounded-xl border-2 border-black space-y-1">
            <div className="flex items-center justify-between font-black uppercase">
              <span>Module 1: SIG / CAIQ Audit Trap</span>
              <span className="text-emerald-600">PASSED ✓</span>
            </div>
            <p className="text-zinc-700 font-normal">
              Cross-examined vendor's 100% Yes claims against operational evidence files to catch MFA bypasses and SOC staffing traps.
            </p>
          </div>

          <div className="bg-amber-50 p-3.5 rounded-xl border-2 border-black space-y-1">
            <div className="flex items-center justify-between font-black uppercase">
              <span>Module 2: SOC 2 Detective</span>
              <span className="text-emerald-600">PASSED ✓</span>
            </div>
            <p className="text-zinc-700 font-normal">
              Uncovered Grant Thornton's qualified audit opinion, 11-month testing period gap, and carved-out NeuralNet AI subprocessor.
            </p>
          </div>

          <div className="bg-amber-50 p-3.5 rounded-xl border-2 border-black space-y-1">
            <div className="flex items-center justify-between font-black uppercase">
              <span>Module 3: Cloud & Key Security</span>
              <span className="text-emerald-600">PASSED ✓</span>
            </div>
            <p className="text-zinc-700 font-normal">
              Reconfigured AWS KMS to Customer-Managed Keys (BYOK) and localized AI processing inside EU under GDPR.
            </p>
          </div>

          <div className="bg-amber-50 p-3.5 rounded-xl border-2 border-black space-y-1">
            <div className="flex items-center justify-between font-black uppercase">
              <span>Module 4 & 5: NIST Matrix & DPA</span>
              <span className="text-emerald-600">PASSED ✓</span>
            </div>
            <p className="text-zinc-700 font-normal">
              Calibrated 5x5 NIST threat ratings and negotiated 24h breach notice & NIST 800-88 data destruction certificates.
            </p>
          </div>
        </div>
      </div>

      {/* Earned Badges Showcase */}
      <div className="bg-yellow-100 rounded-2xl border-4 border-black p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-sm uppercase text-black flex items-center gap-2">
            <span>🎖️ TPRM Badges & Achievements Unlocked</span>
          </h3>
          <span className="bg-black text-yellow-300 font-mono font-black text-xs px-2.5 py-0.5 rounded border border-black">
            {BADGE_DEFINITIONS.filter((b) => (gameState.badges || []).includes(b.id)).length} / {BADGE_DEFINITIONS.length} EARNED
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {BADGE_DEFINITIONS.map((b) => {
            const isEarned = (gameState.badges || []).includes(b.id);

            return (
              <div
                key={b.id}
                className={`p-3 rounded-xl border-2 border-black text-center space-y-1 transition-all ${
                  isEarned
                    ? 'bg-white shadow-[3px_3px_0_0_rgba(0,0,0,1)]'
                    : 'bg-zinc-200/70 text-zinc-500 opacity-60'
                }`}
              >
                <div className="text-3xl">{isEarned ? b.icon : '🔒'}</div>
                <div className="font-black text-xs uppercase text-black leading-tight">
                  {b.title}
                </div>
                <div className="text-[10px] text-zinc-600 line-clamp-2">
                  {isEarned ? b.thresholdDescription : 'Target: ' + b.thresholdDescription}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
        <button
          onClick={() => {
            playComicSound('pop', gameState.audioEnabled);
            setShowRiskResume(true);
          }}
          className="px-6 py-3 bg-yellow-400 text-black font-black text-sm uppercase rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-yellow-300 flex items-center gap-2 transition-transform active:translate-y-0.5 cursor-pointer"
        >
          <FileText size={20} />
          <span>Generate Vendor Risk Resume Brief</span>
        </button>

        <button
          onClick={() => {
            playComicSound('pop', gameState.audioEnabled);
            setShowCertificate(true);
          }}
          className="px-6 py-3 bg-purple-600 text-white font-black text-sm uppercase rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-purple-700 flex items-center gap-2 transition-transform active:translate-y-0.5"
        >
          <Award size={20} />
          <span>View TPRM Certificate</span>
        </button>

        <button
          onClick={() => {
            playComicSound('pop', gameState.audioEnabled);
            onOpenSandbox();
          }}
          className="px-6 py-3 bg-emerald-500 text-white font-black text-sm uppercase rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-emerald-600 flex items-center gap-2 transition-transform active:translate-y-0.5"
        >
          <span>Open Interactive Vendor Lab</span>
        </button>

        <button
          onClick={() => {
            playComicSound('page', gameState.audioEnabled);
            onOpenReference();
          }}
          className="px-6 py-3 bg-white text-black font-black text-sm uppercase rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-yellow-200 flex items-center gap-2"
        >
          <BookOpen size={20} />
          <span>Study Reference Library</span>
        </button>

        <button
          onClick={() => {
            playComicSound('click', gameState.audioEnabled);
            onResetGame();
          }}
          className="px-6 py-3 bg-black text-yellow-400 font-black text-sm uppercase rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-zinc-900 flex items-center gap-2"
        >
          <RotateCcw size={20} />
          <span>Restart Simulation</span>
        </button>
      </div>

      {/* Risk Resume Modal */}
      <RiskResumeModal
        isOpen={showRiskResume}
        gameState={gameState}
        audioEnabled={gameState.audioEnabled}
        onClose={() => setShowRiskResume(false)}
      />

      {/* Certificate Modal */}
      {showCertificate && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-yellow-50 border-8 border-black rounded-3xl p-8 max-w-2xl w-full shadow-[12px_12px_0_0_rgba(0,0,0,1)] relative text-center space-y-6">
            
            <button
              onClick={() => setShowCertificate(false)}
              className="absolute top-4 right-4 p-2 bg-black text-white rounded-lg border-2 border-black font-black text-xs"
            >
              ✕
            </button>

            <div className="border-4 border-dashed border-black p-6 rounded-2xl bg-white space-y-4">
              <div className="flex items-center justify-center gap-2 text-yellow-500 text-3xl font-black">
                🏆 CERTIFICATE OF TPRM MASTERY 🏆
              </div>

              <p className="text-xs font-black uppercase text-zinc-500 tracking-widest">
                THIS CERTIFIES THAT
              </p>

              <h2 className="text-3xl font-black uppercase text-black underline decoration-yellow-400 decoration-4">
                {userPlayerName || 'Alex Vance'}
              </h2>

              <p className="text-xs font-bold text-zinc-800 leading-relaxed max-w-lg mx-auto">
                Has successfully completed the immersive simulation game on <strong>Third-Party Risk Management (TPRM) & Vendor Assessment</strong>, demonstrating mastery across SIG/CAIQ cross-examination, SOC 2 Type II audit detective analysis, cloud cryptography (BYOK), NIST SP 800-161 C-SCRM risk scoring, and DPA contract negotiations.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t-2 border-black/10 text-xs font-black">
                <div>
                  <span className="text-zinc-500 uppercase block text-[10px]">ISSUED DATE</span>
                  <span>{currentDateStr}</span>
                </div>
                <div>
                  <span className="text-zinc-500 uppercase block text-[10px]">DESIGNATION</span>
                  <span className="text-purple-700">{gradeTitle}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                window.print();
              }}
              className="px-6 py-2.5 bg-black text-yellow-400 font-black text-xs uppercase rounded-xl border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-zinc-800 inline-flex items-center gap-2"
            >
              <Download size={16} />
              <span>Print / Save Certificate</span>
            </button>

          </div>
        </div>
      )}

    </div>
  );
};
