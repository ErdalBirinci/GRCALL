import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { Shield, ShieldAlert, CheckCircle2, Lock, AlertTriangle, ArrowRight } from 'lucide-react';

interface ComponentItem {
  id: string;
  name: string;
  category: string;
  defaultInBoundary: boolean;
  correctInBoundary: boolean;
  fipsCompliant: boolean;
  description: string;
}

const INITIAL_COMPONENTS: ComponentItem[] = [
  {
    id: 'saas-app',
    name: 'SaaS Web Application Frontend',
    category: 'Application',
    defaultInBoundary: true,
    correctInBoundary: true,
    fipsCompliant: true,
    description: 'Hosts customer dashboard and federal user portal.'
  },
  {
    id: 'db-cluster',
    name: 'Primary Database Cluster',
    category: 'Storage',
    defaultInBoundary: true,
    correctInBoundary: true,
    fipsCompliant: true,
    description: 'Stores federal agency records encrypted with FIPS 140-3 modules.'
  },
  {
    id: 'corp-hr',
    name: 'Corporate HR & Billing Portal',
    category: 'Corporate Network',
    defaultInBoundary: true, // Flaw! Should be OUTSIDE
    correctInBoundary: false,
    fipsCompliant: false,
    description: 'Internal employee payroll system. Storing corporate HR inside production boundary contaminates FedRAMP scope!'
  },
  {
    id: 'fed-idp',
    name: 'FedRAMP Authorized Okta (Moderate)',
    category: 'Identity',
    defaultInBoundary: false,
    correctInBoundary: false, // External interconnect
    fipsCompliant: true,
    description: 'External FedRAMP Authorized Identity Provider for agency SSO.'
  },
  {
    id: 'third-party-api',
    name: 'Unaccredited Commercial Analytics API',
    category: 'External Service',
    defaultInBoundary: true, // Flaw! Should be removed/isolated
    correctInBoundary: false,
    fipsCompliant: false,
    description: 'Processes user clickstream data. Passing federal data to unaccredited third-party APIs violates boundary rules!'
  },
  {
    id: 'central-siem',
    name: 'FedRAMP GovCloud Log SIEM',
    category: 'Monitoring',
    defaultInBoundary: true,
    correctInBoundary: true,
    fipsCompliant: true,
    description: 'Centralized audit logging forwarding logs off-instance in real time.'
  }
];

interface Props {
  onComplete: () => void;
  soundMuted: boolean;
}

export const BoundaryCanvasLab: React.FC<Props> = ({ onComplete, soundMuted }) => {
  const [components, setComponents] = useState<ComponentItem[]>(INITIAL_COMPONENTS);
  const [evaluated, setEvaluated] = useState(false);
  const [passed, setPassed] = useState(false);
  const [score, setScore] = useState(0);

  const toggleLocation = (id: string) => {
    playSound('click', soundMuted);
    setComponents(prev =>
      prev.map(c => (c.id === id ? { ...c, defaultInBoundary: !c.defaultInBoundary } : c))
    );
    setEvaluated(false);
  };

  const toggleFips = (id: string) => {
    playSound('click', soundMuted);
    setComponents(prev =>
      prev.map(c => (c.id === id ? { ...c, fipsCompliant: !c.fipsCompliant } : c))
    );
    setEvaluated(false);
  };

  const handleEvaluate = () => {
    let correctCount = 0;
    let totalChecks = components.length;

    components.forEach(c => {
      const isBoundaryCorrect = c.defaultInBoundary === c.correctInBoundary;
      const isFipsCorrect = c.defaultInBoundary ? c.fipsCompliant : true;
      if (isBoundaryCorrect && isFipsCorrect) {
        correctCount++;
      }
    });

    const finalScore = Math.round((correctCount / totalChecks) * 100);
    setScore(finalScore);
    setEvaluated(true);

    if (finalScore >= 80) {
      setPassed(true);
      playSound('fanfare', soundMuted);
    } else {
      setPassed(false);
      playSound('error', soundMuted);
    }
  };

  return (
    <div className="bg-white rounded-xl border-3 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-black pb-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-yellow-300 text-black px-3 py-1 rounded-full border-2 border-black font-display font-bold text-sm">
            <Shield className="w-4 h-4" /> INTERACTIVE BOUNDARY LAB
          </div>
          <h3 className="font-comic text-2xl text-slate-900 mt-2">
            DESIGN THE CLOUD SHIELD AUTHORIZATION BOUNDARY
          </h3>
          <p className="text-sm text-slate-600 font-sans">
            Categorize components inside vs outside the boundary. Ensure corporate systems are isolated and all internal components enforce FIPS 140-3 cryptography!
          </p>
        </div>
        <button
          onClick={handleEvaluate}
          className="comic-btn bg-cyan-400 hover:bg-cyan-300 text-black px-6 py-3 rounded-lg text-lg flex items-center gap-2"
        >
          <Lock className="w-5 h-5" /> TEST BOUNDARY FOR LEAKS
        </button>
      </div>

      {/* Main Drag/Toggle Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
        {/* INSIDE FEDRAMP BOUNDARY BOX */}
        <div className="bg-sky-50 rounded-xl border-3 border-black p-4 space-y-3">
          <div className="flex items-center justify-between bg-sky-200 border-2 border-black px-3 py-2 rounded-lg font-display text-lg font-bold text-slate-900">
            <span className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-sky-700" /> INSIDE FEDRAMP BOUNDARY
            </span>
            <span className="text-xs bg-sky-600 text-white px-2 py-0.5 rounded font-sans">Protected Zone</span>
          </div>

          <div className="space-y-3 min-h-[220px]">
            {components.filter(c => c.defaultInBoundary).map(c => {
              const isCorrect = c.defaultInBoundary === c.correctInBoundary && c.fipsCompliant;
              return (
                <div
                  key={c.id}
                  className={`p-3 rounded-lg border-2 border-black space-y-2 transition-all ${
                    evaluated
                      ? isCorrect
                        ? 'bg-emerald-100 border-emerald-800'
                        : 'bg-rose-100 border-rose-800'
                      : 'bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{c.name}</h4>
                      <p className="text-xs text-slate-600">{c.description}</p>
                    </div>
                    <button
                      onClick={() => toggleLocation(c.id)}
                      className="text-xs font-bold bg-slate-200 hover:bg-slate-300 border border-black px-2 py-1 rounded"
                    >
                      Move Outside
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-200 text-xs">
                    <span className="font-semibold text-slate-700">FIPS Cryptography:</span>
                    <button
                      onClick={() => toggleFips(c.id)}
                      className={`px-2 py-0.5 rounded font-bold border border-black ${
                        c.fipsCompliant ? 'bg-emerald-300 text-black' : 'bg-rose-300 text-black'
                      }`}
                    >
                      {c.fipsCompliant ? 'FIPS 140-3 Enabled' : 'Unvalidated SSL (Flaw)'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* OUTSIDE FEDRAMP BOUNDARY BOX */}
        <div className="bg-slate-100 rounded-xl border-3 border-black p-4 space-y-3">
          <div className="flex items-center justify-between bg-slate-300 border-2 border-black px-3 py-2 rounded-lg font-display text-lg font-bold text-slate-900">
            <span className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-slate-700" /> OUTSIDE BOUNDARY (EXTERNAL/CORP)
            </span>
            <span className="text-xs bg-slate-700 text-white px-2 py-0.5 rounded font-sans">Untrusted / Corporate</span>
          </div>

          <div className="space-y-3 min-h-[220px]">
            {components.filter(c => !c.defaultInBoundary).map(c => {
              const isCorrect = c.defaultInBoundary === c.correctInBoundary;
              return (
                <div
                  key={c.id}
                  className={`p-3 rounded-lg border-2 border-black space-y-2 transition-all ${
                    evaluated
                      ? isCorrect
                        ? 'bg-emerald-100 border-emerald-800'
                        : 'bg-rose-100 border-rose-800'
                      : 'bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{c.name}</h4>
                      <p className="text-xs text-slate-600">{c.description}</p>
                    </div>
                    <button
                      onClick={() => toggleLocation(c.id)}
                      className="text-xs font-bold bg-sky-200 hover:bg-sky-300 border border-black px-2 py-1 rounded"
                    >
                      Move Inside
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Evaluation Feedback Banner */}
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
                  {passed ? 'BOUNDARY SECURED! AUDIT PASSED!' : 'SECURITY LEAKS DETECTED!'}
                </h4>
                <p className="text-sm font-semibold">
                  Boundary Integrity Score: {score}%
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

          {!passed && (
            <p className="text-xs leading-relaxed font-medium mt-2">
              Key Rules Reminders:
              <br />
              1. Corporate HR/Payroll systems must stay OUTSIDE the production boundary.
              <br />
              2. Unaccredited commercial analytics APIs storing clickstreams MUST NOT cross into the FedRAMP boundary!
              <br />
              3. All internal servers inside the boundary MUST enforce FIPS 140-3 cryptography.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
