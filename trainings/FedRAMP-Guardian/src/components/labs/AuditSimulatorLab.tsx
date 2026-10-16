import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { Search, CheckCircle2, XCircle, AlertTriangle, ArrowRight } from 'lucide-react';

interface AuditEvidence {
  id: string;
  title: string;
  filename: string;
  snippet: string;
  correctDecision: 'approve' | 'reject' | 'false_positive';
  userDecision: 'approve' | 'reject' | 'false_positive' | '';
  explanation: string;
}

const INITIAL_EVIDENCE: AuditEvidence[] = [
  {
    id: 'ev-1',
    title: 'Monthly Authenticated OS Scan Output',
    filename: 'Nessus_Scan_Report_Host_04.txt',
    snippet: 'CVE-2023-38606 (Kernel Memory Leak) - SEVERITY: HIGH. Found on 10 production worker nodes. Scanning account used: root (authenticated).',
    correctDecision: 'reject',
    userDecision: '',
    explanation: 'High findings present in raw scan files without an active 30-day POA&M or approved mitigation must be REJECTED during audit.'
  },
  {
    id: 'ev-2',
    title: 'FIPS 140-3 Cryptographic Module Certificate',
    filename: 'NIST_CMVP_Certificate_4210.pdf',
    snippet: 'Vendor: OpenSSL FIPS Provider v3.0. Module status: ACTIVE. Validated algorithms: AES-GCM 256, SHA-256, RSA-2048. Enforced across all TLS ingress endpoints.',
    correctDecision: 'approve',
    userDecision: '',
    explanation: 'Valid, active CMVP FIPS 140-3 certificate confirming cryptographic compliance across boundary endpoints.'
  },
  {
    id: 'ev-3',
    title: 'Web Application Vulnerability Scan Flag',
    filename: 'OWASP_ZAP_Scan_Results.json',
    snippet: 'Flagged: "Missing X-Frame-Options Header" on static asset server /assets/images/logo.png. Asset server contains no user inputs or session cookies.',
    correctDecision: 'false_positive',
    userDecision: '',
    explanation: 'Static image assets without forms/cookies flagged by automated scanners represent operational false positives. Requires 3PAO validation.'
  }
];

interface Props {
  onComplete: () => void;
  soundMuted: boolean;
}

export const AuditSimulatorLab: React.FC<Props> = ({ onComplete, soundMuted }) => {
  const [evidence, setEvidence] = useState<AuditEvidence[]>(INITIAL_EVIDENCE);
  const [evaluated, setEvaluated] = useState(false);
  const [passed, setPassed] = useState(false);

  const handleDecision = (id: string, decision: 'approve' | 'reject' | 'false_positive') => {
    playSound('click', soundMuted);
    setEvidence(prev => prev.map(e => (e.id === id ? { ...e, userDecision: decision } : e)));
    setEvaluated(false);
  };

  const handleAuditFinish = () => {
    const allCorrect = evidence.every(e => e.userDecision === e.correctDecision);
    setEvaluated(true);
    if (allCorrect) {
      setPassed(true);
      playSound('fanfare', soundMuted);
    } else {
      setPassed(false);
      playSound('error', soundMuted);
    }
  };

  return (
    <div className="bg-white rounded-xl border-3 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 space-y-6 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-black pb-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-emerald-300 text-black px-3 py-1 rounded-full border-2 border-black font-display font-bold text-sm">
            <Search className="w-4 h-4" /> 3PAO AUDIT EVIDENCE INSPECTOR
          </div>
          <h3 className="font-comic text-2xl text-slate-900 mt-2">
            INSPECT RAW EVIDENCE AS DR. CYBER
          </h3>
          <p className="text-sm text-slate-600">
            Analyze raw audit logs and certificates. Determine whether to Approve, Reject as Finding, or Document as Validated False Positive.
          </p>
        </div>
        <button
          onClick={handleAuditFinish}
          className="comic-btn bg-emerald-400 hover:bg-emerald-300 text-black px-6 py-3 rounded-lg text-lg flex items-center gap-2"
        >
          SUBMIT 3PAO AUDIT DECISION
        </button>
      </div>

      <div className="space-y-4">
        {evidence.map(item => {
          const isDecisionCorrect = item.userDecision === item.correctDecision;
          return (
            <div
              key={item.id}
              className={`p-4 rounded-xl border-2 border-black space-y-3 ${
                evaluated
                  ? isDecisionCorrect
                    ? 'bg-emerald-50 border-emerald-700'
                    : 'bg-rose-50 border-rose-700'
                  : 'bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-comic text-lg text-slate-900">{item.title}</span>
                <span className="font-mono text-xs bg-slate-200 text-slate-800 px-2 py-1 rounded border border-black">
                  {item.filename}
                </span>
              </div>

              {/* Snippet Viewer */}
              <div className="bg-slate-900 text-emerald-400 p-3 rounded font-mono text-xs overflow-x-auto border border-black">
                {item.snippet}
              </div>

              {/* Inspector Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
                <span className="text-xs font-bold text-slate-800">3PAO Assessment Decision:</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDecision(item.id, 'approve')}
                    className={`px-3 py-1.5 rounded text-xs font-bold border border-black flex items-center gap-1 ${
                      item.userDecision === 'approve'
                        ? 'bg-emerald-400 text-black'
                        : 'bg-white hover:bg-emerald-100 text-slate-800'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> APPROVE EVIDENCE
                  </button>
                  <button
                    onClick={() => handleDecision(item.id, 'false_positive')}
                    className={`px-3 py-1.5 rounded text-xs font-bold border border-black flex items-center gap-1 ${
                      item.userDecision === 'false_positive'
                        ? 'bg-amber-400 text-black'
                        : 'bg-white hover:bg-amber-100 text-slate-800'
                    }`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5" /> FALSE POSITIVE
                  </button>
                  <button
                    onClick={() => handleDecision(item.id, 'reject')}
                    className={`px-3 py-1.5 rounded text-xs font-bold border border-black flex items-center gap-1 ${
                      item.userDecision === 'reject'
                        ? 'bg-rose-500 text-white'
                        : 'bg-white hover:bg-rose-100 text-slate-800'
                    }`}
                  >
                    <XCircle className="w-3.5 h-3.5" /> REJECT (FINDING)
                  </button>
                </div>
              </div>

              {evaluated && !isDecisionCorrect && (
                <div className="p-2 bg-rose-100 border border-rose-300 rounded text-xs text-rose-900 font-medium">
                  <strong>Expected: {item.correctDecision.toUpperCase()}</strong> — {item.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {evaluated && (
        <div
          className={`p-4 rounded-xl border-3 border-black font-sans space-y-2 ${
            passed ? 'bg-emerald-200 text-emerald-950' : 'bg-rose-200 text-rose-950'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {passed ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-800" />
              ) : (
                <AlertTriangle className="w-8 h-8 text-rose-800" />
              )}
              <div>
                <h4 className="font-comic text-xl font-bold">
                  {passed ? '3PAO AUDIT COMPLETE!' : 'AUDIT DECISIONS INACCURATE!'}
                </h4>
                <p className="text-sm font-semibold">
                  {passed
                    ? 'Dr. Cyber commends your audit rigor! You properly separated valid FIPS credentials from scan findings.'
                    : 'Review the evidence snippets and adjust your decisions.'}
                </p>
              </div>
            </div>
            {passed && (
              <button
                onClick={onComplete}
                className="comic-btn bg-yellow-400 hover:bg-yellow-300 text-black px-4 py-2 rounded-lg font-bold flex items-center gap-1"
              >
                CLAIM BADGE & CONTINUE <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
