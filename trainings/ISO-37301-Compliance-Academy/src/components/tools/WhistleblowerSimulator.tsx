import React, { useState } from 'react';
import { PhoneCall, ShieldCheck, Lock, CheckCircle2 } from 'lucide-react';

export const WhistleblowerSimulator: React.FC = () => {
  const [step, setStep] = useState(1);
  const [log, setLog] = useState<string[]>([]);

  const handleAction = (action: string, nextStep: number) => {
    setLog([...log, action]);
    setStep(nextStep);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-emerald-50 rounded-lg text-emerald-600">
          <PhoneCall className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">Whistleblower Intake & Investigation Simulator (ISO 37301 Clause 7.3)</h3>
          <p className="text-sm text-slate-600">Experience secure report intake, confidentiality protection, and retaliation prevention.</p>
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-sm text-slate-700">
            <p className="font-semibold mb-1">Incoming Hotline Report #WH-2026-089:</p>
            <p>"An anonymous employee alleges that regional sales supervisors are inflating expense reports to cover client entertainment bribes."</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => handleAction('Secured anonymity and opened confidential investigation file.', 2)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-sm transition"
            >
              Protect Anonymity & Open Investigation
            </button>
            <button
              onClick={() => handleAction('Dismissed report without investigation.', 3)}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-lg text-sm transition"
            >
              Ignore Report (Violation)
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl text-sm">
            <div className="flex items-center gap-2 font-bold mb-1">
              <ShieldCheck className="w-5 h-5 text-emerald-600" /> Investigation Successfully Executed
            </div>
            <p>Independent investigators found evidence of policy breach. Corrective actions applied, and reporter protected against retaliation.</p>
          </div>
          <button
            onClick={() => { setStep(1); setLog([]); }}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold rounded-lg"
          >
            Reset Simulator
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div className="p-4 bg-rose-50 border border-rose-300 text-rose-900 rounded-xl text-sm">
            <div className="flex items-center gap-2 font-bold mb-1">
              <Lock className="w-5 h-5 text-rose-600" /> Non-Conformity & Audit Failure
            </div>
            <p>Ignoring whistleblower reports violates ISO 37301 Clauses 7.3 and 8.5, destroying speak-up trust and inviting severe regulatory fines.</p>
          </div>
          <button
            onClick={() => { setStep(1); setLog([]); }}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold rounded-lg"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};
