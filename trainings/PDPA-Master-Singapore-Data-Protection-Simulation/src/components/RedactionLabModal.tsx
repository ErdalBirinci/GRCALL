import React, { useState } from 'react';
import {
  X,
  FileSpreadsheet,
  Eye,
  EyeOff,
  CheckCircle,
  AlertTriangle,
  Sparkles,
  ShieldAlert,
  RotateCcw
} from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface RedactionLabModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface DocumentToken {
  id: string;
  text: string;
  type: 'plain' | 'nric' | 'name' | 'phone' | 'email' | 'salary';
  isRedacted: boolean;
  requiredRedaction: boolean;
}

export const RedactionLabModal: React.FC<RedactionLabModalProps> = ({
  isOpen,
  onClose,
}) => {
  const initialTokens: DocumentToken[] = [
    { id: 't1', text: 'CUSTOMER CONFIDENTIAL RECORD - LION CITY BANK', type: 'plain', isRedacted: false, requiredRedaction: false },
    { id: 't2', text: 'Full Legal Name:', type: 'plain', isRedacted: false, requiredRedaction: false },
    { id: 't3', text: 'TAN AH KOW', type: 'name', isRedacted: false, requiredRedaction: true },
    { id: 't4', text: 'National Registration ID (NRIC):', type: 'plain', isRedacted: false, requiredRedaction: false },
    { id: 't5', text: 'S1234567A', type: 'nric', isRedacted: false, requiredRedaction: true },
    { id: 't6', text: 'Contact Telephone:', type: 'plain', isRedacted: false, requiredRedaction: false },
    { id: 't7', text: '+65 9182 7364', type: 'phone', isRedacted: false, requiredRedaction: true },
    { id: 't8', text: 'Registered Residential Address:', type: 'plain', isRedacted: false, requiredRedaction: false },
    { id: 't9', text: 'Blk 123 Toa Payoh Lor 1 #08-99 Singapore 310123', type: 'plain', isRedacted: false, requiredRedaction: false },
    { id: 't10', text: 'Monthly Salary Deposit:', type: 'plain', isRedacted: false, requiredRedaction: false },
    { id: 't11', text: 'S$ 12,500.00', type: 'salary', isRedacted: false, requiredRedaction: true },
    { id: 't12', text: 'Purpose: Credit Card Limit Upgrade Application', type: 'plain', isRedacted: false, requiredRedaction: false },
  ];

  const [tokens, setTokens] = useState<DocumentToken[]>(initialTokens);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const toggleRedact = (id: string) => {
    if (submitted) return;
    soundManager.playPop();
    setTokens((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isRedacted: !t.isRedacted } : t))
    );
  };

  const handleEvaluate = () => {
    soundManager.playPop();
    setSubmitted(true);

    const isPerfect = tokens.every(
      (t) => t.isRedacted === t.requiredRedaction
    );

    if (isPerfect) {
      soundManager.playFanfare();
    } else {
      soundManager.playWrong();
    }
  };

  const handleReset = () => {
    soundManager.playPop();
    setSubmitted(false);
    setTokens(initialTokens);
  };

  const correctRedactionCount = tokens.filter((t) => t.isRedacted === t.requiredRedaction).length;
  const scorePercent = Math.round((correctRedactionCount / tokens.length) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl max-w-3xl w-full p-4 sm:p-6 shadow-[10px_10px_0_#000] relative space-y-6 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b-4 border-black pb-3 bg-cyan-300 -mx-4 sm:-mx-6 -mt-4 sm:-mt-6 p-4 rounded-t-2xl">
          <div className="flex items-center gap-2.5">
            <div className="bg-black text-cyan-300 p-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]">
              <EyeOff className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-mono font-black text-base sm:text-lg text-black uppercase leading-tight">
                PDPA ANONYMIZATION & NRIC REDACTION LAB
              </h3>
              <p className="font-sans text-xs font-bold text-slate-800">
                Click sensitive data tokens to sanitize document prior to vendor upload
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

        {/* Instructions */}
        <div className="bg-amber-100 border-2 border-black p-3 rounded-2xl shadow-[2px_2px_0_#000] text-xs font-sans font-bold text-black flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-700 shrink-0" />
          <span>
            INSTRUCTION: Under PDPC NRIC Guidelines & Advisory Guidelines, full NRICs, full names, phone numbers, and financial data must be masked (e.g. S****567A) before sharing with third-party vendors or public AI tools. Click tokens to toggle redaction!
          </span>
        </div>

        {/* Interactive Document Paper */}
        <div className="bg-amber-50 border-4 border-black p-5 rounded-2xl shadow-[6px_6px_0_#000] space-y-3 font-mono">
          <div className="flex items-center justify-between border-b-2 border-black pb-2 text-xs font-extrabold text-black">
            <span>UNSANITIZED CUSTOMER APPLICATION FILE.TXT</span>
            <span className="bg-amber-300 px-2 py-0.5 rounded border border-black text-[10px]">
              CONFIDENTIAL DRAFT
            </span>
          </div>

          <div className="flex flex-wrap gap-2 text-xs sm:text-sm py-2">
            {tokens.map((token) => {
              const isWrongSelection =
                submitted && token.isRedacted !== token.requiredRedaction;

              return (
                <button
                  key={token.id}
                  disabled={submitted}
                  onClick={() => toggleRedact(token.id)}
                  className={`px-2.5 py-1 rounded-lg border-2 border-black font-extrabold transition-all shadow-[2px_2px_0_#000] ${
                    token.isRedacted
                      ? 'bg-slate-900 text-amber-400 border-slate-900'
                      : isWrongSelection
                      ? 'bg-rose-300 text-rose-950 border-rose-950'
                      : 'bg-white hover:bg-yellow-200 text-black'
                  }`}
                  title={
                    token.isRedacted
                      ? 'REDACTED TOKEN (Click to unmask)'
                      : 'UNMASKED TOKEN (Click to redact)'
                  }
                >
                  {token.isRedacted ? '[REDACTED ★★★]' : token.text}
                </button>
              );
            })}
          </div>
        </div>

        {/* Submission & Score Summary */}
        {submitted ? (
          <div
            className={`p-4 rounded-2xl border-4 border-black shadow-[6px_6px_0_#000] space-y-2 ${
              scorePercent === 100
                ? 'bg-emerald-100 text-emerald-950 border-emerald-950'
                : 'bg-rose-100 text-rose-950 border-rose-950'
            }`}
          >
            <div className="flex items-center justify-between font-mono font-black text-xs sm:text-sm uppercase">
              <span className="flex items-center gap-1.5">
                {scorePercent === 100 ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-emerald-700" />
                    <span>PERFECT ANONYMIZATION AUDIT (100% SCORE)</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-5 h-5 text-rose-700" />
                    <span>ANONYMIZATION AUDIT DEFICIENT ({scorePercent}% SCORE)</span>
                  </>
                )}
              </span>
            </div>

            <p className="font-sans font-bold text-xs leading-relaxed">
              {scorePercent === 100
                ? 'Excellent work! All direct and indirect personal identifiers have been properly sanitized under PDPC Anonymization Guidelines.'
                : 'Review needed! Make sure all full NRICs, full customer names, phone numbers, and financial details are redacted before cloud export.'}
            </p>

            <button
              onClick={handleReset}
              className="mt-2 flex items-center gap-1.5 bg-black text-white font-mono font-extrabold text-xs px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>RE-TRY REDACTION PRACTICE</span>
            </button>
          </div>
        ) : (
          <div className="flex justify-between items-center">
            <span className="font-mono text-xs font-bold text-slate-700">
              {tokens.filter((t) => t.isRedacted).length} items redacted
            </span>

            <button
              onClick={handleEvaluate}
              className="bg-emerald-400 hover:bg-emerald-300 text-black font-mono font-extrabold text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              <span>AUDIT SANITIZED DOCUMENT</span>
            </button>
          </div>
        )}

        {/* Action Close */}
        <div className="text-right">
          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="bg-black hover:bg-slate-800 text-white font-mono font-extrabold text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]"
          >
            CLOSE REDACTION LAB
          </button>
        </div>
      </div>
    </div>
  );
};
