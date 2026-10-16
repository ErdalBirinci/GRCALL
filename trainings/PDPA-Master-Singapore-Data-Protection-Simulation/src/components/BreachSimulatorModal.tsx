import React, { useState } from 'react';
import {
  X,
  AlertOctagon,
  Clock,
  ShieldCheck,
  FileText,
  AlertTriangle,
  Copy,
  CheckCircle2,
  ChevronRight,
  RotateCcw
} from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface BreachSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BreachSimulatorModal: React.FC<BreachSimulatorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [step, setStep] = useState<number>(1);
  const [answers, setAnswers] = useState({
    isPersonalData: true,
    hasSensitiveData: false,
    affectedCount: 200,
    isEncrypted: false,
    isContained: true,
  });
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Determine Assessment Verdict
  // Under PDPA mandatory breach notification (Section 26B):
  // Breach is NOTIFIABLE to PDPC if it:
  // 1. Affects 500 or more individuals OR
  // 2. Involves sensitive personal data (NRIC, Financial, Passwords, Health)
  // AND data was NOT effectively encrypted/anonymized.

  const isNotifiable =
    answers.isPersonalData &&
    !answers.isEncrypted &&
    (answers.affectedCount >= 500 || answers.hasSensitiveData);

  const notificationDeadline = '72 Hours from moment of assessment confirmation';

  const templateText = `FORMAL PDPC DATA BREACH NOTIFICATION DRAFT
Date: ${new Date().toLocaleDateString('en-SG')}
To: Personal Data Protection Commission (PDPC) Singapore

1. INCIDENT OVERVIEW:
   - Nature of Incident: Potential Data Exfiltration / Unauthorized Access
   - Estimated Affected Individuals: ${answers.affectedCount}
   - Data Categories Leaked: ${answers.hasSensitiveData ? 'Sensitive Data (NRIC/Financial/Health/Credentials)' : 'General Personal Data'}
   - Encryption Status: ${answers.isEncrypted ? 'Encrypted with Key Management' : 'Unencrypted / Plain Text'}

2. CONTAINMENT & REMEDIAL MEASURES:
   - Immediate Containment Status: ${answers.isContained ? 'Contained' : 'Ongoing Containment'}
   - Systems Affected Isolated: Yes
   - Affected Individuals Notified: In progress (Target completion: 72 hrs)

3. DESIGNATED DATA PROTECTION OFFICER (DPO):
   - Contact Person: Lead DPO Office
   - Emergency Contact: dpo-office@company.com.sg`;

  const handleCopyTemplate = () => {
    navigator.clipboard.writeText(templateText);
    soundManager.playCorrect();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    soundManager.playPop();
    setStep(1);
    setAnswers({
      isPersonalData: true,
      hasSensitiveData: false,
      affectedCount: 200,
      isEncrypted: false,
      isContained: true,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl max-w-3xl w-full p-4 sm:p-6 shadow-[10px_10px_0_#000] relative space-y-6 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b-4 border-black pb-3 bg-rose-400 -mx-4 sm:-mx-6 -mt-4 sm:-mt-6 p-4 rounded-t-2xl">
          <div className="flex items-center gap-2.5">
            <div className="bg-black text-rose-400 p-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]">
              <AlertOctagon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-mono font-black text-base sm:text-lg text-black uppercase leading-tight">
                MANDATORY DATA BREACH ASSESSMENT SIMULATOR
              </h3>
              <p className="font-sans text-xs font-bold text-black">
                PDPA Section 26B Notification Decision Matrix (72-Hour Rule)
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="p-1.5 bg-white hover:bg-slate-100 border-2 border-black rounded-xl shadow-[2px_2px_0_#000] transition-all"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Questionnaire Form */}
        <div className="space-y-4">
          <div className="bg-amber-50 border-2 border-black p-4 rounded-2xl shadow-[3px_3px_0_#000] space-y-3">
            <h4 className="font-mono font-extrabold text-xs uppercase text-black border-b border-black/20 pb-1">
              STEP {step} / 4: INCIDENT SCOPE QUESTIONS
            </h4>

            {step === 1 && (
              <div className="space-y-3">
                <label className="font-sans font-extrabold text-sm text-black block">
                  1. Does the breached dataset contain "Personal Data" of identifiable individuals in Singapore?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setAnswers((prev) => ({ ...prev, isPersonalData: true }));
                      setStep(2);
                      soundManager.playPop();
                    }}
                    className={`p-3 rounded-xl border-2 border-black font-mono font-bold text-xs uppercase shadow-[2px_2px_0_#000] ${
                      answers.isPersonalData ? 'bg-red-400 text-black' : 'bg-white'
                    }`}
                  >
                    YES (Personal Data Involved)
                  </button>
                  <button
                    onClick={() => {
                      setAnswers((prev) => ({ ...prev, isPersonalData: false }));
                      setStep(4);
                      soundManager.playPop();
                    }}
                    className={`p-3 rounded-xl border-2 border-black font-mono font-bold text-xs uppercase shadow-[2px_2px_0_#000] ${
                      !answers.isPersonalData ? 'bg-emerald-300 text-black' : 'bg-white'
                    }`}
                  >
                    NO (Anonymized / Pure Corporate Data)
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3">
                <label className="font-sans font-extrabold text-sm text-black block">
                  2. Does the breach involve sensitive data categories (NRIC/FIN, passwords, financial accounts, health records)?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setAnswers((prev) => ({ ...prev, hasSensitiveData: true }));
                      setStep(3);
                      soundManager.playPop();
                    }}
                    className="p-3 bg-red-400 text-black rounded-xl border-2 border-black font-mono font-bold text-xs uppercase shadow-[2px_2px_0_#000]"
                  >
                    YES (Includes NRIC / Financial / Passwords)
                  </button>
                  <button
                    onClick={() => {
                      setAnswers((prev) => ({ ...prev, hasSensitiveData: false }));
                      setStep(3);
                      soundManager.playPop();
                    }}
                    className="p-3 bg-yellow-200 text-black rounded-xl border-2 border-black font-mono font-bold text-xs uppercase shadow-[2px_2px_0_#000]"
                  >
                    NO (Standard Contact Info Only)
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3">
                <label className="font-sans font-extrabold text-sm text-black block">
                  3. How many individuals are affected, and was robust encryption applied?
                </label>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono font-bold">
                    <span>AFFECTED COUNT: {answers.affectedCount} individuals</span>
                    <span className="text-red-700">{answers.affectedCount >= 500 ? '>= 500 THRESHOLD REACHED' : '< 500'}</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={5000}
                    step={50}
                    value={answers.affectedCount}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, affectedCount: Number(e.target.value) }))}
                    className="w-full accent-black cursor-pointer"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={answers.isEncrypted}
                      onChange={(e) => setAnswers((prev) => ({ ...prev, isEncrypted: e.target.checked }))}
                      className="w-4 h-4 accent-black"
                    />
                    <span className="font-sans font-bold text-xs text-black">
                      Data was encrypted with AES-256 (Encryption Exemption under PDPA guidelines)
                    </span>
                  </label>
                </div>

                <button
                  onClick={() => {
                    setStep(4);
                    soundManager.playPop();
                  }}
                  className="mt-2 w-full bg-black text-white p-2.5 rounded-xl border-2 border-black font-mono font-extrabold text-xs uppercase shadow-[2px_2px_0_#000] flex items-center justify-center gap-2"
                >
                  <span>GENERATE FINAL PDPC ASSESSMENT VERDICT</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                {/* Final Verdict Card */}
                <div
                  className={`p-4 rounded-2xl border-4 border-black shadow-[6px_6px_0_#000] space-y-3 ${
                    isNotifiable
                      ? 'bg-rose-100 text-rose-950 border-rose-950'
                      : 'bg-emerald-100 text-emerald-950 border-emerald-950'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono font-black text-xs sm:text-sm uppercase border-b border-black/20 pb-2">
                    <span className="flex items-center gap-2">
                      {isNotifiable ? (
                        <>
                          <AlertOctagon className="w-5 h-5 text-rose-700 animate-pulse" />
                          <span>MANDATORY BREACH NOTIFICATION REQUIRED</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="w-5 h-5 text-emerald-700" />
                          <span>NON-NOTIFIABLE BREACH (INTERNAL RECORDING ONLY)</span>
                        </>
                      )}
                    </span>
                  </div>

                  <p className="font-sans font-bold text-xs sm:text-sm leading-relaxed">
                    {isNotifiable
                      ? 'STATUTORY OBLIGATION: You MUST notify the PDPC and affected individuals as soon as practicable, but NO LATER THAN 72 HOURS after confirming the breach.'
                      : 'Under Section 26B guidelines, this incident does not meet the mandatory notification threshold. Document all internal remedial actions in your corporate DPO incident log.'}
                  </p>

                  {isNotifiable && (
                    <div className="flex items-center gap-2 bg-rose-200 border-2 border-black p-2.5 rounded-xl text-xs font-mono font-black text-black">
                      <Clock className="w-4 h-4 text-rose-800" />
                      <span>72-HOUR COUNTDOWN DEADLINE: ACT IMMEDIATELY</span>
                    </div>
                  )}
                </div>

                {/* Ready-to-use Template */}
                {isNotifiable && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono font-extrabold text-xs text-black">
                      <span className="flex items-center gap-1">
                        <FileText className="w-4 h-4 text-blue-700" />
                        PRE-FILLED PDPC DRAFT NOTIFICATION
                      </span>
                      <button
                        onClick={handleCopyTemplate}
                        className="flex items-center gap-1 bg-yellow-300 hover:bg-yellow-400 text-black px-2.5 py-1 rounded-lg border-2 border-black font-mono font-bold text-xs shadow-[2px_2px_0_#000]"
                      >
                        {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-800" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY DRAFT'}</span>
                      </button>
                    </div>

                    <pre className="bg-slate-900 text-emerald-400 p-3 rounded-xl border-2 border-black font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre-wrap max-h-48">
                      {templateText}
                    </pre>
                  </div>
                )}

                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 bg-slate-200 hover:bg-slate-300 text-black font-mono font-bold text-xs px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>RE-SIMULATE NEW INCIDENT</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Action Close */}
        <div className="text-right">
          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="bg-black hover:bg-slate-800 text-white font-mono font-extrabold text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]"
          >
            CLOSE ASSESSMENT TOOL
          </button>
        </div>
      </div>
    </div>
  );
};
