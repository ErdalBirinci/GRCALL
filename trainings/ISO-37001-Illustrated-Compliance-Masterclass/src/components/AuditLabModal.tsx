import React, { useState } from 'react';
import { X, AlertTriangle, CheckCircle2, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';

interface AuditCase {
  id: string;
  title: string;
  vendorName: string;
  amount: string;
  description: string;
  redFlags: { id: string; text: string; isRedFlag: boolean; explanation: string }[];
}

const AUDIT_CASES: AuditCase[] = [
  {
    id: 'case_1',
    title: 'Port Customs Expediting Agreement',
    vendorName: 'SwiftLogistics Corp (Valoria)',
    amount: '$25,000 USD',
    description: 'Contract for "administrative expediting services" to release detained heavy equipment at the port of Valoria without official customs inspection.',
    redFlags: [
      { id: 'rf1', text: 'Payment requested in bearer cash or unverified offshore bank account', isRedFlag: true, explanation: 'Offshore accounts and cash payments are primary conduits for concealed bribery under ISO 37001 Clause 8.5.' },
      { id: 'rf2', text: 'Vague scope of work ("expediting services" bypassing standard queues)', isRedFlag: true, explanation: 'Vague services without deliverables often disguise facilitation payments or corrupt kickbacks.' },
      { id: 'rf3', text: 'Standard corporate indemnity and anti-bribery covenants attached', isRedFlag: false, explanation: 'Standard anti-bribery covenants are good compliance controls, not red flags.' },
      { id: 'rf4', text: 'Ultimate beneficial owner is cousin of Minister of Public Works (PEP)', isRedFlag: true, explanation: 'Politically Exposed Person (PEP) relationships create severe conflict of interest and bribery risks under ISO 37001 Clause 8.2.' }
    ]
  },
  {
    id: 'case_2',
    title: 'Municipal Zoning & Permit Consulting',
    vendorName: 'Apex Advisory & Urban Planning',
    amount: '$12,000 USD',
    description: 'Quarterly retainer for legal zoning advice and municipal permit filings in a high-risk capital district.',
    redFlags: [
      { id: 'rf2_1', text: 'Detailed hourly rate sheet with itemized legal deliverables', isRedFlag: false, explanation: 'Itemized billing and clear deliverables reflect legitimate professional services.' },
      { id: 'rf2_2', text: 'Success fee of 40% payable only if zoning permit is approved within 48 hours', isRedFlag: true, explanation: 'Exorbitant success fees tied directly to regulatory approvals are classic bribery red flags.' },
      { id: 'rf2_3', text: 'Vendor refuses to complete ISO 37001 due diligence questionnaire', isRedFlag: true, explanation: 'Refusal to undergo due diligence screening violates Clause 8.2 supplier controls.' }
    ]
  }
];

interface AuditLabModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddScore: (points: number) => void;
}

export const AuditLabModal: React.FC<AuditLabModalProps> = ({ isOpen, onClose, onAddScore }) => {
  const [currentCaseIndex, setCurrentCaseIndex] = useState(0);
  const [selectedFlags, setSelectedFlags] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [caseScore, setCaseScore] = useState(0);

  if (!isOpen) return null;

  const currentCase = AUDIT_CASES[currentCaseIndex];

  const handleToggleFlag = (flagId: string) => {
    if (submitted) return;
    setSelectedFlags(prev => ({
      ...prev,
      [flagId]: !prev[flagId]
    }));
  };

  const handleSubmitAudit = () => {
    let correctCount = 0;
    let totalExpected = 0;

    currentCase.redFlags.forEach(rf => {
      if (rf.isRedFlag) {
        totalExpected++;
        if (selectedFlags[rf.id]) correctCount++;
      } else {
        if (!selectedFlags[rf.id]) correctCount++;
      }
    });

    const scoreEarned = Math.round((correctCount / currentCase.redFlags.length) * 50);
    setCaseScore(scoreEarned);
    setSubmitted(true);
    onAddScore(scoreEarned);
  };

  const handleNextCase = () => {
    if (currentCaseIndex < AUDIT_CASES.length - 1) {
      setCurrentCaseIndex(prev => prev + 1);
      setSelectedFlags({});
      setSubmitted(false);
      setCaseScore(0);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white story-border rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-amber-300 p-6 border-b-4 border-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-400 p-2.5 rounded-2xl story-border-sm">
              <ShieldAlert className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded story-border-sm uppercase">
                Interactive Module
              </span>
              <h2 className="text-xl font-black text-slate-900 mt-1">Compliance Audit Lab: Red Flag Inspector</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="bg-white hover:bg-slate-100 p-2 rounded-xl story-button text-slate-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 overflow-y-auto flex-1 space-y-6">
          
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl story-border-sm">
            <div>
              <span className="text-xs font-black text-indigo-700 uppercase">Case Study {currentCaseIndex + 1} of {AUDIT_CASES.length}</span>
              <h3 className="text-lg font-black text-slate-900">{currentCase.title}</h3>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-slate-500 block">Vendor Contract Value</span>
              <span className="text-sm font-black text-slate-900 bg-yellow-100 px-3 py-1 rounded-lg story-border-sm">{currentCase.amount}</span>
            </div>
          </div>

          <div className="bg-blue-50/70 story-border-sm rounded-2xl p-5">
            <h4 className="text-xs font-black text-blue-900 uppercase tracking-wide mb-1">Vendor & Description</h4>
            <p className="text-slate-900 font-bold mb-2">{currentCase.vendorName}</p>
            <p className="text-slate-700 text-sm font-medium leading-relaxed">{currentCase.description}</p>
          </div>

          <div>
            <h4 className="text-sm font-black text-slate-900 uppercase mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" /> Select all items that represent ISO 37001 Bribery Red Flags:
            </h4>
            
            <div className="space-y-3">
              {currentCase.redFlags.map(rf => {
                const isSelected = selectedFlags[rf.id] || false;
                let itemStyle = "bg-white hover:bg-amber-50 cursor-pointer";
                
                if (submitted) {
                  if (rf.isRedFlag) {
                    itemStyle = isSelected ? "bg-emerald-100 border-emerald-900 font-black" : "bg-rose-100 border-rose-900";
                  } else {
                    itemStyle = isSelected ? "bg-rose-100 border-rose-900" : "bg-slate-100";
                  }
                } else if (isSelected) {
                  itemStyle = "bg-yellow-100 border-slate-900 font-black";
                }

                return (
                  <div
                    key={rf.id}
                    onClick={() => handleToggleFlag(rf.id)}
                    className={`p-4 rounded-2xl story-border-sm transition-all ${itemStyle}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-6 h-6 rounded-lg story-border-sm flex items-center justify-center shrink-0 mt-0.5 ${isSelected ? 'bg-slate-900 text-yellow-300 font-black' : 'bg-white'}`}>
                        {isSelected ? '✓' : ''}
                      </div>
                      <div className="flex-1">
                        <p className="text-slate-900 text-sm font-bold">{rf.text}</p>
                        {submitted && (
                          <p className={`text-xs mt-1 font-medium ${rf.isRedFlag ? 'text-emerald-800' : 'text-slate-600'}`}>
                            {rf.isRedFlag ? '🚨 Red Flag Detected: ' : '🟢 Safe Element: '} {rf.explanation}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {submitted && (
            <div className="bg-emerald-50 story-border-sm rounded-2xl p-5 text-center animate-bounce-slow">
              <Sparkles className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <h4 className="text-lg font-black text-slate-900">Audit Completed! Score Earned: +{caseScore} pts</h4>
              <p className="text-xs text-slate-700 mt-1">You successfully audited vendor risk factors under ISO 37001 Clause 8.2.</p>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-100 border-t-2 border-slate-200 flex justify-between items-center">
          <button
            onClick={onClose}
            className="text-xs font-black text-slate-600 hover:text-slate-900 uppercase"
          >
            Exit Audit Lab
          </button>

          {!submitted ? (
            <button
              onClick={handleSubmitAudit}
              className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black px-6 py-3 rounded-xl story-button text-sm uppercase tracking-wider cursor-pointer"
            >
              Verify Audit Findings
            </button>
          ) : (
            <button
              onClick={handleNextCase}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-black px-6 py-3 rounded-xl story-button text-sm uppercase tracking-wider flex items-center gap-2 cursor-pointer"
            >
              {currentCaseIndex < AUDIT_CASES.length - 1 ? 'Next Audit Case' : 'Finish Audit Lab'} <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
