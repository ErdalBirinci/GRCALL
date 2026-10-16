import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { FileText, AlertCircle, CheckCircle2, Clock, Calendar, ArrowRight } from 'lucide-react';

interface CRMControl {
  id: string;
  code: string;
  title: string;
  description: string;
  userSelection: 'csp' | 'shared' | 'agency' | '';
  correctSelection: 'csp' | 'shared' | 'agency';
}

interface POAMTicket {
  id: string;
  title: string;
  component: string;
  severity: 'High' | 'Moderate' | 'Low';
  cvss: number;
  daysAllowed: number;
  userDaysChosen: number;
  remediationPlan: string;
}

const INITIAL_CRM: CRMControl[] = [
  {
    id: 'pe-2',
    code: 'PE-2',
    title: 'Physical Access Authorization',
    description: 'Securing datacenter doors, biometric badge locks, and physical security guards.',
    userSelection: '',
    correctSelection: 'csp'
  },
  {
    id: 'ia-2',
    code: 'IA-2',
    title: 'Multi-Factor Authentication (MFA)',
    description: 'Enforcing MFA for platform administrators and end-user agency logins.',
    userSelection: '',
    correctSelection: 'shared'
  },
  {
    id: 'ac-2-agency',
    code: 'AC-2(1)',
    title: 'Agency User Account Offboarding',
    description: 'Revoking individual federal worker user accounts when employees leave government service.',
    userSelection: '',
    correctSelection: 'agency'
  }
];

const INITIAL_POAM_TICKETS: POAMTicket[] = [
  {
    id: 'poam-1',
    title: 'Apache Log4j Remote Code Execution (RCE)',
    component: 'Backend API Servers',
    severity: 'High',
    cvss: 9.8,
    daysAllowed: 30,
    userDaysChosen: 90, // Wrong default
    remediationPlan: 'Upgrade Log4j to patched version v2.17+ across all production containers.'
  },
  {
    id: 'poam-2',
    title: 'Outdated SSL Cipher Suites on Load Balancer',
    component: 'Ingress Router',
    severity: 'Moderate',
    cvss: 5.3,
    daysAllowed: 90,
    userDaysChosen: 180, // Wrong default
    remediationPlan: 'Update NGINX config to disable TLS 1.0/1.1 and enforce FIPS 140-3 ciphers.'
  }
];

interface Props {
  onComplete: () => void;
  soundMuted: boolean;
}

export const SSPAndPOAMLab: React.FC<Props> = ({ onComplete, soundMuted }) => {
  const [crm, setCrm] = useState<CRMControl[]>(INITIAL_CRM);
  const [poam, setPoam] = useState<POAMTicket[]>(INITIAL_POAM_TICKETS);
  const [evaluated, setEvaluated] = useState(false);
  const [passed, setPassed] = useState(false);

  const handleCRMChange = (id: string, selection: 'csp' | 'shared' | 'agency') => {
    playSound('click', soundMuted);
    setCrm(prev => prev.map(c => (c.id === id ? { ...c, userSelection: selection } : c)));
    setEvaluated(false);
  };

  const handlePoamDaysChange = (id: string, days: number) => {
    playSound('click', soundMuted);
    setPoam(prev => prev.map(p => (p.id === id ? { ...p, userDaysChosen: days } : p)));
    setEvaluated(false);
  };

  const handleVerifyPackage = () => {
    const crmCorrect = crm.every(c => c.userSelection === c.correctSelection);
    const poamCorrect = poam.every(p => p.userDaysChosen === p.daysAllowed);

    setEvaluated(true);
    if (crmCorrect && poamCorrect) {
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
          <div className="inline-flex items-center gap-2 bg-amber-300 text-black px-3 py-1 rounded-full border-2 border-black font-display font-bold text-sm">
            <FileText className="w-4 h-4" /> INTERACTIVE DOCUMENTATION & POA&M LAB
          </div>
          <h3 className="font-comic text-2xl text-slate-900 mt-2">
            BUILD THE CRM & FIX VULNERABILITY TIMELINES
          </h3>
          <p className="text-sm text-slate-600">
            Define control responsibility in the Customer Responsibility Matrix (CRM) and enforce strict FedRAMP POA&M remediation deadlines (30 days for High, 90 days for Moderate).
          </p>
        </div>
        <button
          onClick={handleVerifyPackage}
          className="comic-btn bg-amber-400 hover:bg-amber-300 text-black px-6 py-3 rounded-lg text-lg flex items-center gap-2"
        >
          <Clock className="w-5 h-5" /> VERIFY DOCUMENTATION PACKAGE
        </button>
      </div>

      {/* SECTION 1: CUSTOMER RESPONSIBILITY MATRIX */}
      <div className="space-y-3">
        <h4 className="font-comic text-xl text-slate-900 flex items-center gap-2">
          PART 1: CUSTOMER RESPONSIBILITY MATRIX (CRM) ASSIGNMENTS
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {crm.map(c => {
            const isSelectionCorrect = c.userSelection === c.correctSelection;
            return (
              <div
                key={c.id}
                className={`p-4 rounded-xl border-2 border-black space-y-3 ${
                  evaluated
                    ? isSelectionCorrect
                      ? 'bg-emerald-50 border-emerald-700'
                      : 'bg-rose-50 border-rose-700'
                    : 'bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold bg-black text-yellow-300 px-2 py-0.5 rounded">
                    {c.code}
                  </span>
                  <span className="text-xs text-slate-500 font-semibold">{c.title}</span>
                </div>
                <p className="text-xs text-slate-700 leading-snug">{c.description}</p>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-800">Assign Responsibility:</label>
                  <select
                    value={c.userSelection}
                    onChange={e =>
                      handleCRMChange(c.id, e.target.value as 'csp' | 'shared' | 'agency')
                    }
                    className="w-full text-xs font-bold p-2 bg-white border-2 border-black rounded"
                  >
                    <option value="">-- Select Responsibility --</option>
                    <option value="csp">CSP Provided (Cloud Provider Only)</option>
                    <option value="shared">Shared Responsibility (CSP + Agency)</option>
                    <option value="agency">Agency Responsible (Customer Only)</option>
                  </select>
                </div>

                {evaluated && !isSelectionCorrect && (
                  <p className="text-xs text-rose-800 font-bold">
                    Correct Answer: {c.correctSelection.toUpperCase()}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: POA&M REMEDIATION TIMELINE CALCULATOR */}
      <div className="space-y-3 pt-4 border-t-2 border-slate-200">
        <h4 className="font-comic text-xl text-slate-900 flex items-center gap-2">
          PART 2: PLAN OF ACTION AND MILESTONES (POA&M) SLA TIMELINES
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {poam.map(p => {
            const isDeadlineCorrect = p.userDaysChosen === p.daysAllowed;
            return (
              <div
                key={p.id}
                className={`p-4 rounded-xl border-2 border-black space-y-3 ${
                  evaluated
                    ? isDeadlineCorrect
                      ? 'bg-emerald-50 border-emerald-700'
                      : 'bg-rose-50 border-rose-700'
                    : 'bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded border border-black ${
                      p.severity === 'High'
                        ? 'bg-rose-500 text-white'
                        : 'bg-amber-400 text-black'
                    }`}
                  >
                    {p.severity} Severity (CVSS {p.cvss})
                  </span>
                  <span className="text-xs text-slate-600 font-mono">{p.component}</span>
                </div>

                <h5 className="font-bold text-sm text-slate-900">{p.title}</h5>
                <p className="text-xs text-slate-600">{p.remediationPlan}</p>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Mandated Remediation Days:
                  </span>

                  <div className="flex gap-2">
                    {[30, 90, 180].map(days => (
                      <button
                        key={days}
                        onClick={() => handlePoamDaysChange(p.id, days)}
                        className={`px-3 py-1 rounded text-xs font-bold border border-black transition ${
                          p.userDaysChosen === days
                            ? 'bg-black text-yellow-300'
                            : 'bg-slate-100 text-black hover:bg-slate-200'
                        }`}
                      >
                        {days} Days
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* EVALUATION BANNER */}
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
                <AlertCircle className="w-8 h-8 text-rose-800" />
              )}
              <div>
                <h4 className="font-comic text-xl font-bold">
                  {passed ? 'DOCUMENTATION & POA&M VERIFIED!' : 'PACKAGE REJECTED BY AUDITOR!'}
                </h4>
                <p className="text-sm font-semibold">
                  {passed
                    ? 'All CRM assignments match NIST standards and POA&M timelines satisfy FedRAMP SLAs!'
                    : 'Check your CRM responsibilities and ensure High vulnerabilities are scheduled for 30-day remediation!'}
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
