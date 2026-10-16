import React, { useState, useEffect } from 'react';
import { soundManager } from '../../utils/audioUtils';

export const IncidentSimulator: React.FC<{ onComplete: (score: number) => void }> = ({ onComplete }) => {
  const [stage, setStage] = useState<number>(1);
  const [timeLeftHours, setTimeLeftHours] = useState<number>(72);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(100);

  // Live regulatory timer simulation
  useEffect(() => {
    if (finished) return;
    const interval = setInterval(() => {
      setTimeLeftHours((prev) => (prev > 1 ? prev - 1 : 1));
    }, 1500); // clock ticks
    return () => clearInterval(interval);
  }, [finished]);

  const handleSelectAnswer = (stageNum: number, choiceId: string, penalty: number) => {
    soundManager.playPop();
    setAnswers(prev => ({ ...prev, [stageNum]: choiceId }));
    if (penalty > 0) {
      soundManager.playAlert();
      setScore(prev => Math.max(0, prev - penalty));
      setTimeLeftHours(prev => Math.max(1, prev - 12)); // time loss penalty
    } else {
      soundManager.playSuccess();
    }

    if (stageNum < 4) {
      setStage(stageNum + 1);
    } else {
      setFinished(true);
      soundManager.playFanfare();
    }
  };

  return (
    <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_#000]">
      {/* Timer Bar */}
      <div className="bg-red-500 text-white border-2 border-black rounded-xl p-3 mb-6 flex items-center justify-between shadow-[3px_3px_0px_0px_#000]">
        <div className="flex items-center gap-2">
          <span className="animate-ping w-3 h-3 bg-yellow-300 rounded-full inline-block"></span>
          <span className="font-black text-sm uppercase tracking-wide">STATUTORY BREACH TIMELINE</span>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-red-100">72-Hour Regulatory Window</span>
          <p className="text-xl font-black text-yellow-300">{timeLeftHours} HOURS REMAINING</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="bg-red-400 text-black text-xs font-black px-2.5 py-1 rounded border border-black uppercase">
            ISO 29151 Crisis Simulator
          </span>
          <h3 className="text-xl font-black mt-1 text-black">Live Breach Response Stage {stage} of 4</h3>
        </div>
        <span className="text-sm font-black text-purple-700">Crisis Score: {score}/100</span>
      </div>

      {/* STAGE 1: Containment */}
      {stage === 1 && (
        <div className="space-y-4">
          <div className="bg-gray-100 p-4 rounded-xl border-2 border-black">
            <h4 className="font-black text-base text-black">STAGE 1: Technical Containment</h4>
            <p className="text-sm font-bold text-gray-700 mt-1">
              A coffee shop thief stole a laptop containing 50,000 unencrypted customer PII files. The local drive was unlocked. What is your immediate technical containment priority?
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => handleSelectAnswer(1, 'opt-a', 0)}
              className="w-full text-left p-4 rounded-xl border-2 border-black bg-emerald-50 hover:bg-emerald-100 font-bold text-sm shadow-[3px_3px_0px_0px_#000] cursor-pointer"
            >
              <span className="font-black text-emerald-800">RECOMMENDED:</span> Immediately trigger remote device wipe via MDM, revoke all active OAuth/session tokens, and lock associated active database credentials.
            </button>

            <button
              onClick={() => handleSelectAnswer(1, 'opt-b', 30)}
              className="w-full text-left p-4 rounded-xl border-2 border-black bg-red-50 hover:bg-red-100 font-bold text-sm shadow-[3px_3px_0px_0px_#000] cursor-pointer"
            >
              <span className="font-black text-red-800">FLAWED CHOICE:</span> Wait 48 hours to see if someone returns the laptop to lost-and-found before taking technical steps. [-30 pts, -12 Hours]
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2: Risk Severity Assessment */}
      {stage === 2 && (
        <div className="space-y-4">
          <div className="bg-gray-100 p-4 rounded-xl border-2 border-black">
            <h4 className="font-black text-base text-black">STAGE 2: Privacy Severity & Impact Analysis</h4>
            <p className="text-sm font-bold text-gray-700 mt-1">
              The lost dataset contains SSNs, full names, medical prescription histories, and home addresses in plaintext. How do you evaluate risk severity to the affected PII principals under Clause 14.1?
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => handleSelectAnswer(2, 'opt-a', 0)}
              className="w-full text-left p-4 rounded-xl border-2 border-black bg-emerald-50 hover:bg-emerald-100 font-bold text-sm shadow-[3px_3px_0px_0px_#000] cursor-pointer"
            >
              <span className="font-black text-emerald-800">HIGH RISK:</span> Unencrypted SSNs and medical PII pose severe identity theft and reputational harm risk to individuals; mandates direct individual notification.
            </button>

            <button
              onClick={() => handleSelectAnswer(2, 'opt-b', 25)}
              className="w-full text-left p-4 rounded-xl border-2 border-black bg-red-50 hover:bg-red-100 font-bold text-sm shadow-[3px_3px_0px_0px_#000] cursor-pointer"
            >
              <span className="font-black text-red-800">LOW RISK ASSESSMENT:</span> Classify as low risk because thieves usually sell laptops for hardware and don’t look at hard drive files. [-25 pts]
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: Regulatory & Principal Notification */}
      {stage === 3 && (
        <div className="space-y-4">
          <div className="bg-gray-100 p-4 rounded-xl border-2 border-black">
            <h4 className="font-black text-base text-black">STAGE 3: Regulatory & Principal Notification</h4>
            <p className="text-sm font-bold text-gray-700 mt-1">
              36 hours have elapsed since breach discovery. What is Nova Corp’s legal and ISO 29151 notification procedure?
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => handleSelectAnswer(3, 'opt-a', 0)}
              className="w-full text-left p-4 rounded-xl border-2 border-black bg-emerald-50 hover:bg-emerald-100 font-bold text-sm shadow-[3px_3px_0px_0px_#000] cursor-pointer"
            >
              <span className="font-black text-emerald-800">COMPLIANT NOTIFICATION:</span> Submit formal breach notice to data protection supervisory authorities within the 72-hour window and issue direct individual warnings with credit monitoring offers.
            </button>

            <button
              onClick={() => handleSelectAnswer(3, 'opt-b', 30)}
              className="w-full text-left p-4 rounded-xl border-2 border-black bg-red-50 hover:bg-red-100 font-bold text-sm shadow-[3px_3px_0px_0px_#000] cursor-pointer"
            >
              <span className="font-black text-red-800">CONCEALMENT:</span> Post a quiet social media story after 6 months to avoid press coverage. [-30 pts]
            </button>
          </div>
        </div>
      )}

      {/* STAGE 4: Root Cause CAP */}
      {stage === 4 && (
        <div className="space-y-4">
          <div className="bg-gray-100 p-4 rounded-xl border-2 border-black">
            <h4 className="font-black text-base text-black">STAGE 4: Preventive Root Cause Corrective Action Plan</h4>
            <p className="text-sm font-bold text-gray-700 mt-1">
              What long-term preventive control policy must be enforced to prevent repeat laptop loss breaches?
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => handleSelectAnswer(4, 'opt-a', 0)}
              className="w-full text-left p-4 rounded-xl border-2 border-black bg-emerald-50 hover:bg-emerald-100 font-bold text-sm shadow-[3px_3px_0px_0px_#000] cursor-pointer"
            >
              <span className="font-black text-emerald-800">PREVENTIVE CONTROLS:</span> Mandate full BitLocker/FileVault disk encryption on all endpoint devices, ban unencrypted USB/CSV exports of PII, and enforce DLP controls.
            </button>

            <button
              onClick={() => handleSelectAnswer(4, 'opt-b', 20)}
              className="w-full text-left p-4 rounded-xl border-2 border-black bg-red-50 hover:bg-red-100 font-bold text-sm shadow-[3px_3px_0px_0px_#000] cursor-pointer"
            >
              <span className="font-black text-red-800">WEAK FIX:</span> Tell employees to hold onto their coffee cups tightly when sitting in cafes. [-20 pts]
            </button>
          </div>
        </div>
      )}

      {finished && (
        <div className="mt-6 bg-yellow-100 p-5 rounded-xl border-3 border-black space-y-3">
          <h4 className="font-black text-xl text-black">Crisis Response Completed! Score: {score}%</h4>
          <p className="text-xs font-bold text-gray-800">
            {score >= 80 ? 'Outstanding emergency leadership! You successfully contained the breach and protected PII principals within statutory windows.' : 'Incident managed! Review the correct procedures and proceed.'}
          </p>
          <button
            onClick={() => onComplete(score)}
            className="w-full bg-black text-white hover:bg-gray-800 font-black py-3.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#FFE600] cursor-pointer"
          >
            CONTINUE CHAPTER →
          </button>
        </div>
      )}
    </div>
  );
};
