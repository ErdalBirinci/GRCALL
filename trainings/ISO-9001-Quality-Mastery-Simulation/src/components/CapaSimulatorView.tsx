import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, ArrowRight, Award, Zap, HelpCircle } from 'lucide-react';
import { playComicPop, playSuccessChime } from '../utils/audio';

interface CapaScenario {
  id: string;
  title: string;
  ncNumber: string;
  clauseRef: string;
  problemDescription: string;
  containmentOptions: { text: string; isCorrect: boolean; feedback: string }[];
  rootCauseOptions: { text: string; isCorrect: boolean; feedback: string }[];
  systemicActionOptions: { text: string; isCorrect: boolean; feedback: string }[];
  verificationOptions: { text: string; isCorrect: boolean; feedback: string }[];
}

const CAPA_SCENARIOS: CapaScenario[] = [
  {
    id: 'capa_1',
    title: 'Expired Micrometer Used on High-Precision Turbine Shafts',
    ncNumber: 'NC-2026-001',
    clauseRef: '7.1.5.2 & 10.2',
    problemDescription: 'During an internal audit of Machine Shop B, Inspector Nova found digital micrometer MIC-04 was past its calibration due date by 14 days and actively in use on CNC turbine shaft production.',
    containmentOptions: [
      { text: 'Quarantine MIC-04 immediately, halt current turbine batch, and re-inspect all parts produced in the last 14 days.', isCorrect: true, feedback: 'Perfect! Immediate containment isolates suspect product and equipment.' },
      { text: 'Calibrate MIC-04 next week and keep production running as long as parts fit.', isCorrect: false, feedback: 'Flawed! Production cannot continue with un-verified suspect measuring equipment.' },
    ],
    rootCauseOptions: [
      { text: 'The operator forgot to check the sticker.', isCorrect: false, feedback: 'Incomplete! Blaming individuals fails to address systemic process breakdown.' },
      { text: 'Calibration software did not send automated alerts 30 days prior, and no pre-use verification rule was embedded in work instructions.', isCorrect: true, feedback: 'Correct! Systemic root cause addresses software alert gaps and work instruction safeguards.' },
    ],
    systemicActionOptions: [
      { text: 'Configure automated email/ERP lockouts for expired tools AND update Work Instruction WI-402 to mandate daily zero & sticker checks.', isCorrect: true, feedback: 'Outstanding! Systemic action prevents recurrence across all equipment.' },
      { text: 'Issue a verbal reprimand to the machine operator.', isCorrect: false, feedback: 'Invalid! Reprimands do not prevent recurrence.' },
    ],
    verificationOptions: [
      { text: 'Audit calibration records 30 days later and verify zero expired tools are active on shop floor.', isCorrect: true, feedback: 'Spot on! Clause 10.2 requires mandatory effectiveness review.' },
      { text: 'Close CAPA immediately upon signing the form.', isCorrect: false, feedback: 'Violation! CAPAs cannot be closed without verified effectiveness review.' },
    ],
  },
  {
    id: 'capa_2',
    title: 'Unapproved Supplier Delivery Accepted Without Quality Audit',
    ncNumber: 'NC-2026-002',
    clauseRef: '8.4.1 & 10.2',
    problemDescription: 'Procurement purchased 500 kg of raw steel from "FastMetals Inc." which was not listed on the Approved Supplier List (ASL) and had no quality evaluation certificate.',
    containmentOptions: [
      { text: 'Place immediate red quarantine tag on all 500 kg of FastMetals steel and hold incoming PO releases.', isCorrect: true, feedback: 'Excellent containment! Prevents non-conforming material from entering assembly.' },
      { text: 'Use the steel immediately since the price was 20% cheaper.', isCorrect: false, feedback: 'Major Non-Conformity! Price never overrides Clause 8.4 qualification.' },
    ],
    rootCauseOptions: [
      { text: 'ERP purchasing module allowed PO generation without checking the ASL database flag.', isCorrect: true, feedback: 'Right on target! Software validation logic failure.' },
      { text: 'The buyer was in a rush.', isCorrect: false, feedback: 'Surface observation. Why was the buyer able to bypass the system?' },
    ],
    systemicActionOptions: [
      { text: 'Enforce hard ERP system block preventing PO approval unless ASL status = Active, and train buyers.', isCorrect: true, feedback: 'Excellent systemic corrective action!' },
      { text: 'Ask buyers to double check manually next time.', isCorrect: false, feedback: 'Manual checks without system controls are prone to human error.' },
    ],
    verificationOptions: [
      { text: 'Sample 100 random purchase orders next month to verify 100% compliance with ASL requirements.', isCorrect: true, feedback: 'Complies fully with Clause 10.2 effectiveness monitoring.' },
      { text: 'Assume everything is fine if no complaints arrive.', isCorrect: false, feedback: 'Passive assumptions violate ISO 9001 performance evaluation.' },
    ],
  },
];

export const CapaSimulatorView: React.FC = () => {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState<number>(0);
  const [step, setStep] = useState<number>(1); // 1: Containment, 2: Root Cause, 3: Systemic Action, 4: Verification, 5: Summary
  const [selectedContainment, setSelectedContainment] = useState<number | null>(null);
  const [selectedRootCause, setSelectedRootCause] = useState<number | null>(null);
  const [selectedSystemic, setSelectedSystemic] = useState<number | null>(null);
  const [selectedVerification, setSelectedVerification] = useState<number | null>(null);

  const scenario = CAPA_SCENARIOS[activeScenarioIdx];

  const handleNextStep = () => {
    playComicPop();
    setStep((prev) => prev + 1);
  };

  const handleReset = () => {
    playComicPop();
    setStep(1);
    setSelectedContainment(null);
    setSelectedRootCause(null);
    setSelectedSystemic(null);
    setSelectedVerification(null);
  };

  const calculateScore = () => {
    let score = 0;
    if (selectedContainment !== null && scenario.containmentOptions[selectedContainment]?.isCorrect) score += 25;
    if (selectedRootCause !== null && scenario.rootCauseOptions[selectedRootCause]?.isCorrect) score += 25;
    if (selectedSystemic !== null && scenario.systemicActionOptions[selectedSystemic]?.isCorrect) score += 25;
    if (selectedVerification !== null && scenario.verificationOptions[selectedVerification]?.isCorrect) score += 25;
    return score;
  };

  const totalScore = calculateScore();

  return (
    <div className="bg-white border-4 border-black rounded-2xl p-5 md:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-3 border-black pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-rose-500 text-white font-black text-xs px-2.5 py-0.5 rounded border border-black uppercase">
              CLAUSE 10.2 CAPA SIMULATOR
            </span>
            <span className="bg-black text-yellow-300 font-mono font-black text-xs px-2.5 py-0.5 rounded border border-black">
              {scenario.ncNumber}
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-black tracking-tight uppercase">
            CORRECTIVE ACTION PLAN BUILDER
          </h3>
        </div>

        {/* Scenario Switcher Buttons */}
        <div className="flex items-center gap-2">
          {CAPA_SCENARIOS.map((sc, idx) => (
            <button
              key={sc.id}
              onClick={() => {
                playComicPop();
                setActiveScenarioIdx(idx);
                handleReset();
              }}
              className={`px-3 py-1.5 rounded-xl border-2 border-black font-black text-xs transition-all ${
                idx === activeScenarioIdx
                  ? 'bg-yellow-400 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                  : 'bg-white text-gray-700 hover:bg-amber-100'
              }`}
            >
              Case #{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Problem Description Box */}
      <div className="bg-amber-50 border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-black text-xs text-amber-900 uppercase tracking-widest flex items-center gap-1">
            <ShieldAlert className="w-4 h-4 text-rose-600" /> AUDIT NON-CONFORMITY FINDING:
          </span>
          <span className="font-mono font-black text-xs text-black">
            ISO Clause Ref: {scenario.clauseRef}
          </span>
        </div>
        <p className="text-sm font-bold text-black leading-relaxed">
          {scenario.problemDescription}
        </p>
      </div>

      {/* Wizard Progress Steps Bar */}
      <div className="grid grid-cols-5 gap-1 text-center font-black text-[11px] uppercase">
        {['1. Containment', '2. Root Cause', '3. Corrective Action', '4. Verification', '5. Evaluation'].map(
          (label, idx) => {
            const stepNum = idx + 1;
            const isCurrent = step === stepNum;
            const isDone = step > stepNum;
            return (
              <div
                key={label}
                className={`p-2 rounded-lg border-2 border-black transition-all ${
                  isCurrent
                    ? 'bg-yellow-400 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                    : isDone
                    ? 'bg-emerald-300 text-black'
                    : 'bg-gray-100 text-gray-500'
                }`}
              >
                {label}
              </div>
            );
          }
        )}
      </div>

      {/* Wizard Step Content */}
      <div className="bg-white border-3 border-black p-5 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
        {step === 1 && (
          <div className="space-y-4">
            <h4 className="font-black text-base text-black uppercase flex items-center gap-2">
              Step 1: Immediate Containment / Correction
            </h4>
            <p className="text-xs font-bold text-gray-700">
              What immediate action must be taken right now to stop non-conforming product from reaching customers?
            </p>
            <div className="space-y-3">
              {scenario.containmentOptions.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    playSuccessChime();
                    setSelectedContainment(idx);
                  }}
                  className={`w-full p-4 rounded-xl border-3 border-black text-left font-bold text-sm transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                    selectedContainment === idx
                      ? opt.isCorrect
                        ? 'bg-emerald-300 text-black ring-2 ring-black'
                        : 'bg-rose-300 text-black ring-2 ring-black'
                      : 'bg-white hover:bg-amber-50 text-black'
                  }`}
                >
                  <p>{opt.text}</p>
                  {selectedContainment === idx && (
                    <p className="text-xs font-black mt-2 pt-2 border-t border-black/20 italic">
                      {opt.feedback}
                    </p>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h4 className="font-black text-base text-black uppercase flex items-center gap-2">
              Step 2: Root Cause Analysis (5-Whys)
            </h4>
            <p className="text-xs font-bold text-gray-700">
              Which statement identifies the genuine systemic root cause of the failure?
            </p>
            <div className="space-y-3">
              {scenario.rootCauseOptions.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    playSuccessChime();
                    setSelectedRootCause(idx);
                  }}
                  className={`w-full p-4 rounded-xl border-3 border-black text-left font-bold text-sm transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                    selectedRootCause === idx
                      ? opt.isCorrect
                        ? 'bg-emerald-300 text-black ring-2 ring-black'
                        : 'bg-rose-300 text-black ring-2 ring-black'
                      : 'bg-white hover:bg-amber-50 text-black'
                  }`}
                >
                  <p>{opt.text}</p>
                  {selectedRootCause === idx && (
                    <p className="text-xs font-black mt-2 pt-2 border-t border-black/20 italic">
                      {opt.feedback}
                    </p>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h4 className="font-black text-base text-black uppercase flex items-center gap-2">
              Step 3: Systemic Corrective Action Plan
            </h4>
            <p className="text-xs font-bold text-gray-700">
              What long-term process or system modification will permanently prevent recurrence across Titan Dynamics?
            </p>
            <div className="space-y-3">
              {scenario.systemicActionOptions.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    playSuccessChime();
                    setSelectedSystemic(idx);
                  }}
                  className={`w-full p-4 rounded-xl border-3 border-black text-left font-bold text-sm transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                    selectedSystemic === idx
                      ? opt.isCorrect
                        ? 'bg-emerald-300 text-black ring-2 ring-black'
                        : 'bg-rose-300 text-black ring-2 ring-black'
                      : 'bg-white hover:bg-amber-50 text-black'
                  }`}
                >
                  <p>{opt.text}</p>
                  {selectedSystemic === idx && (
                    <p className="text-xs font-black mt-2 pt-2 border-t border-black/20 italic">
                      {opt.feedback}
                    </p>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h4 className="font-black text-base text-black uppercase flex items-center gap-2">
              Step 4: Effectiveness Review Plan
            </h4>
            <p className="text-xs font-bold text-gray-700">
              How will the Lead Auditor verify that the CAPA was effective prior to official closure?
            </p>
            <div className="space-y-3">
              {scenario.verificationOptions.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    playSuccessChime();
                    setSelectedVerification(idx);
                  }}
                  className={`w-full p-4 rounded-xl border-3 border-black text-left font-bold text-sm transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                    selectedVerification === idx
                      ? opt.isCorrect
                        ? 'bg-emerald-300 text-black ring-2 ring-black'
                        : 'bg-rose-300 text-black ring-2 ring-black'
                      : 'bg-white hover:bg-amber-50 text-black'
                  }`}
                >
                  <p>{opt.text}</p>
                  {selectedVerification === idx && (
                    <p className="text-xs font-black mt-2 pt-2 border-t border-black/20 italic">
                      {opt.feedback}
                    </p>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6 text-center py-4">
            <div className="w-16 h-16 rounded-2xl bg-yellow-300 border-4 border-black mx-auto flex items-center justify-center text-2xl font-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              🏆
            </div>

            <div>
              <h4 className="text-2xl font-black text-black tracking-tight uppercase">
                CAPA AUDIT EVALUATION SCORE: {totalScore}%
              </h4>
              <p className="text-sm font-bold text-gray-800 mt-1">
                {totalScore >= 100
                  ? 'FLAWLESS! Inspector Nova approves your Corrective Action Plan for Clause 10.2!'
                  : totalScore >= 75
                  ? 'Great effort! Your CAPA plan passes lead auditor review with minor tweaks.'
                  : 'Needs Review. Re-evaluate root cause and systemic preventive actions.'}
              </p>
            </div>

            <button
              onClick={handleReset}
              className="px-6 py-3 bg-yellow-400 hover:bg-yellow-300 rounded-xl border-3 border-black font-black text-sm text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            >
              Try Scenario Again
            </button>
          </div>
        )}

        {/* Wizard Controls */}
        {step < 5 && (
          <div className="flex items-center justify-between pt-4 border-t-2 border-black/20">
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 border-2 border-black rounded-xl font-black text-xs text-gray-700"
            >
              Reset Step
            </button>

            <button
              onClick={handleNextStep}
              className="px-6 py-2.5 bg-yellow-400 hover:bg-yellow-300 border-3 border-black rounded-xl font-black text-xs text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 transition-transform hover:scale-105"
            >
              <span>{step === 4 ? 'Complete Evaluation' : 'Next Step'}</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
