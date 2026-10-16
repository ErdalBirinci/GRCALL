import React, { useState, useEffect } from 'react';
import { AlertTriangle, Clock, ShieldCheck, ShieldAlert, CheckCircle2, ArrowRight } from 'lucide-react';

interface MiniGameBreachSimulatorProps {
  onGameComplete: (score: number) => void;
}

interface BreachStep {
  hourMark: number;
  title: string;
  situation: string;
  options: {
    id: string;
    label: string;
    isCompliant: boolean;
    explanation: string;
    fineRiskDeltaSAR: number;
  }[];
}

const BREACH_STEPS: BreachStep[] = [
  {
    hourMark: 2,
    title: 'HOUR 02: Initial Leak Discovery',
    situation: 'Security alerts reveal that an unauthenticated S3 cloud bucket containing 120,000 customer payment records was accessed by an external IP address.',
    options: [
      {
        id: 'a',
        label: 'Immediately revoke bucket public permissions, change API access keys, and isolate database logs',
        isCompliant: true,
        explanation: 'Prompt containment stops exfiltration and minimizes immediate data damage under Article 13 & 14.',
        fineRiskDeltaSAR: -500000
      },
      {
        id: 'b',
        label: 'Wait until morning standup meeting to discuss with developers',
        isCompliant: false,
        explanation: 'Delaying containment allows exfiltration to continue unchecked, drastically increasing fine liability.',
        fineRiskDeltaSAR: 1000000
      }
    ]
  },
  {
    hourMark: 24,
    title: 'HOUR 24: Forensic Triage & Scope',
    situation: 'Forensics confirm that 12,000 sensitive national ID numbers and financial card tokens were exposed.',
    options: [
      {
        id: 'a',
        label: 'Draft official incident log detailing breach cause, record count, and technical remediation',
        isCompliant: true,
        explanation: 'Documenting breach scope is required for the mandatory 72-hour SDAIA notification report.',
        fineRiskDeltaSAR: -300000
      },
      {
        id: 'b',
        label: 'Instruct engineers to delete server access logs to hide the mistake',
        isCompliant: false,
        explanation: 'Log destruction is a severe criminal offense under Article 35 & 38 carrying jail time and max fines.',
        fineRiskDeltaSAR: 2500000
      }
    ]
  },
  {
    hourMark: 48,
    title: 'HOUR 48: Filing Official SDAIA Notification',
    situation: 'You are at Hour 48 of the statutory 72-hour notification clock. The incident report is finalized.',
    options: [
      {
        id: 'a',
        label: 'Submit formal electronic breach notification to SDAIA via official portal',
        isCompliant: true,
        explanation: 'Fulfills the Article 14 mandate to notify SDAIA within 72 hours of becoming aware of the breach.',
        fineRiskDeltaSAR: -1000000
      },
      {
        id: 'b',
        label: 'Delay reporting until full police investigation finishes in 3 months',
        isCompliant: false,
        explanation: 'Article 14 requires reporting within 72 hours of discovery, not after full investigation closes.',
        fineRiskDeltaSAR: 2000000
      }
    ]
  },
  {
    hourMark: 60,
    title: 'HOUR 60: Data Subject High-Risk Notification',
    situation: 'Because payment card tokens were exposed, affected consumers face potential financial fraud.',
    options: [
      {
        id: 'a',
        label: 'Issue direct breach notification emails & SMS to affected users advising immediate card freeze',
        isCompliant: true,
        explanation: 'Article 15 mandates notifying data subjects without delay when high risk to financial security exists.',
        fineRiskDeltaSAR: -200000
      },
      {
        id: 'b',
        label: 'Keep quiet to avoid customer complaints and brand damage',
        isCompliant: false,
        explanation: 'Concealing high-risk breaches from affected consumers exacerbates fraud harm and incurs heavy sanctions.',
        fineRiskDeltaSAR: 1500000
      }
    ]
  }
];

export const MiniGameBreachSimulator: React.FC<MiniGameBreachSimulatorProps> = ({ onGameComplete }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [fineRiskSAR, setFineRiskSAR] = useState(1000000);
  const [isFinished, setIsFinished] = useState(false);

  const step = BREACH_STEPS[stepIndex];

  const handleSelectOption = (optId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optId);
    setIsAnswered(true);

    const chosen = step.options.find(o => o.id === optId);
    if (chosen?.isCompliant) {
      setScore(prev => prev + 1);
    }
    if (chosen) {
      setFineRiskSAR(prev => Math.max(0, prev + chosen.fineRiskDeltaSAR));
    }
  };

  const handleNextStep = () => {
    if (stepIndex < BREACH_STEPS.length - 1) {
      setStepIndex(prev => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      const finalScore = Math.round((score / BREACH_STEPS.length) * 100);
      onGameComplete(finalScore);
    }
  };

  if (isFinished) {
    const finalScore = Math.round((score / BREACH_STEPS.length) * 100);
    return (
      <div className="app-border app-shadow-lg rounded-2xl p-6 sm:p-8 bg-rose-50 border-4 border-slate-900 text-slate-900 text-center animate-pop my-6">
        <div className="w-16 h-16 bg-rose-500 app-border text-white rounded-full flex items-center justify-center text-3xl mx-auto mb-3 app-shadow-sm rotate-[-3deg]">
          🚨
        </div>
        <h3 className="font-black text-xl sm:text-2xl text-slate-900 uppercase tracking-tight mb-2">
          72-HOUR CRISIS SIMULATOR COMPLETE!
        </h3>
        <div className="bg-white app-border rounded-xl p-4 max-w-xs mx-auto mb-4 app-shadow-sm">
          <div className="text-3xl font-black text-emerald-600 font-mono">{finalScore}%</div>
          <div className="text-xs font-extrabold text-slate-500 uppercase mt-1">
            Compliant Incident Decisions Handled
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 max-w-md mx-auto mb-5 font-medium">
          You successfully led the organization through the high-stakes 72-hour SDAIA incident response protocol under Article 14 & 15.
        </p>
      </div>
    );
  }

  return (
    <div className="app-border app-shadow-lg rounded-2xl p-5 sm:p-6 mb-6 bg-slate-950 text-white border-4 border-rose-600">
      
      {/* Crisis Clock Header */}
      <div className="flex items-center justify-between border-b-2 border-rose-900 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <span className="bg-rose-600 text-white font-black text-xs px-2.5 py-1 rounded app-border-sm uppercase flex items-center space-x-1 animate-pulse">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>CRISIS ROOM: 72H TICKING CLOCK</span>
          </span>
        </div>
        <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1 rounded-lg border border-amber-400">
          <Clock className="w-4 h-4 text-amber-400" />
          <span className="font-mono text-amber-300 font-black text-xs sm:text-sm">
            {step.hourMark} / 72 HOURS
          </span>
        </div>
      </div>

      {/* Hour Step Title */}
      <div className="bg-slate-900 text-white app-border border-rose-500 p-4 rounded-2xl mb-4">
        <h4 className="font-black text-base sm:text-lg text-rose-400 mb-2 uppercase font-mono">
          {step.title}
        </h4>
        <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
          {step.situation}
        </p>
      </div>

      {/* Decision Options */}
      <div className="space-y-3 mb-5">
        {step.options.map((opt) => {
          const isSelected = selectedOptionId === opt.id;

          let btnStyle = 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200';

          if (isAnswered) {
            if (opt.isCompliant) {
              btnStyle = 'bg-emerald-950 border-emerald-400 text-emerald-100 font-bold';
            } else if (isSelected && !opt.isCompliant) {
              btnStyle = 'bg-rose-950 border-rose-500 text-rose-100 font-bold';
            } else {
              btnStyle = 'bg-slate-900 border-slate-800 text-slate-500 opacity-50';
            }
          }

          return (
            <button
              key={opt.id}
              onClick={() => handleSelectOption(opt.id)}
              disabled={isAnswered}
              className={`w-full text-left p-4 rounded-xl app-border-sm transition-all duration-150 flex items-start justify-between gap-3 ${btnStyle}`}
            >
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 rounded-full bg-slate-800 text-white font-black text-xs flex items-center justify-center flex-shrink-0 app-border-sm mt-0.5">
                  {opt.id.toUpperCase()}
                </span>
                <span className="text-xs sm:text-sm font-semibold leading-relaxed">
                  {opt.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Explanation Box */}
      {isAnswered && (
        <div
          className={`p-4 rounded-xl app-border border-2 mb-4 animate-pop ${
            step.options.find(o => o.id === selectedOptionId)?.isCompliant
              ? 'bg-emerald-900/80 border-emerald-400 text-emerald-100'
              : 'bg-rose-900/80 border-rose-400 text-rose-100'
          }`}
        >
          <div className="font-extrabold text-xs uppercase mb-1 flex items-center space-x-1.5">
            {step.options.find(o => o.id === selectedOptionId)?.isCompliant ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            ) : (
              <ShieldAlert className="w-4 h-4 text-rose-300" />
            )}
            <span>
              {step.options.find(o => o.id === selectedOptionId)?.isCompliant
                ? 'TACTICAL CRISIS CHOICE CORRECT!'
                : 'CRISIS MISSTEEP! LEAK RISK EXACERBATED!'}
            </span>
          </div>
          <p className="text-xs sm:text-sm font-medium leading-relaxed">
            {step.options.find(o => o.id === selectedOptionId)?.explanation}
          </p>
        </div>
      )}

      {/* Next Hour Button */}
      {isAnswered && (
        <button
          onClick={handleNextStep}
          className="w-full bg-rose-500 hover:bg-rose-400 text-white font-black text-sm py-3 px-4 rounded-xl app-border app-shadow-sm flex items-center justify-center space-x-2 uppercase tracking-wide transition-transform active:translate-y-0.5"
        >
          <span>Advance Breach Timeline</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}

    </div>
  );
};
