import React, { useState } from 'react';
import { X, Layers, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck } from 'lucide-react';
import { playComicPop } from '../utils/audio';

interface ClauseMatrixModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectClausePreset?: (clause: string) => void;
}

interface ClauseDetail {
  number: string;
  title: string;
  pdcaPhase: 'PLAN' | 'DO' | 'CHECK' | 'ACT';
  pdcaColor: string;
  subClauses: string[];
  description: string;
  mandatoryRecords: string[];
  keyRisk: string;
  auditorQuestion: string;
}

const CLAUSE_DATA: ClauseDetail[] = [
  {
    number: '4',
    title: 'Context of the Organization',
    pdcaPhase: 'PLAN',
    pdcaColor: 'bg-blue-500 text-white',
    subClauses: ['4.1 External/Internal Issues', '4.2 Interested Parties', '4.3 QMS Scope', '4.4 Process Approach'],
    description: 'Establish internal & external organizational factors, stakeholder requirements, and boundaries of the Quality Management System.',
    mandatoryRecords: ['Documented Scope (4.3)', 'Process interaction maps / turtle diagrams (4.4)'],
    keyRisk: 'Unidentified trade tariffs or supplier disruptions halting delivery capability.',
    auditorQuestion: 'How does Top Management track changes in regulatory or market issues impacting strategy?',
  },
  {
    number: '5',
    title: 'Leadership & Commitment',
    pdcaPhase: 'PLAN',
    pdcaColor: 'bg-blue-500 text-white',
    subClauses: ['5.1 Leadership & Customer Focus', '5.2 Quality Policy', '5.3 Organizational Roles & Authorities'],
    description: 'Top Management must demonstrate direct accountability, establish customer focus, issue the Quality Policy, and assign responsibilities.',
    mandatoryRecords: ['Documented Quality Policy (5.2)', 'Organizational roles & authorities (5.3)'],
    keyRisk: 'Delegating quality management entirely to a single manager without executive engagement.',
    auditorQuestion: 'Do shop floor operators understand how their daily tasks contribute to Quality Policy commitments?',
  },
  {
    number: '6',
    title: 'Planning for the QMS',
    pdcaPhase: 'PLAN',
    pdcaColor: 'bg-blue-500 text-white',
    subClauses: ['6.1 Actions to Address Risks', '6.2 Quality Objectives', '6.3 Planning of Changes'],
    description: 'Integrate proactive risk-based thinking, establish measurable quality objectives, and manage systemic changes cleanly.',
    mandatoryRecords: ['Risk & Opportunity registers (6.1)', 'Measurable Quality Objectives & plans (6.2)'],
    keyRisk: 'Setting unmeasurable goals like "improve quality" without clear KPIs or target dates.',
    auditorQuestion: 'What specific metrics and resources are assigned to achieve your annual Quality Objectives?',
  },
  {
    number: '7',
    title: 'Support & Resources',
    pdcaPhase: 'PLAN',
    pdcaColor: 'bg-blue-500 text-white',
    subClauses: ['7.1 People & Infrastructure', '7.2 Competence', '7.3 Awareness', '7.4 Communication', '7.5 Documented Info'],
    description: 'Provide resources, maintain calibrated equipment, capture organizational knowledge, and manage version-controlled documentation.',
    mandatoryRecords: ['Equipment calibration logs (7.1.5)', 'Competence & training records (7.2)', 'Document revision history (7.5)'],
    keyRisk: 'Using expired/uncalibrated gauges or assigning uncertified operators to high-risk processes.',
    auditorQuestion: 'If a measuring tool drops out of calibration, how do you evaluate past product validity?',
  },
  {
    number: '8',
    title: 'Operation',
    pdcaPhase: 'DO',
    pdcaColor: 'bg-emerald-500 text-white',
    subClauses: ['8.1 Operational Control', '8.2 Customer Requirements', '8.3 Design & Dev', '8.4 External Providers', '8.5 Production & Service', '8.6 Release', '8.7 Nonconforming Outputs'],
    description: 'Execute product design, supplier control, manufacturing, identification & traceability, product release gates, and nonconforming output containment.',
    mandatoryRecords: ['Contract reviews (8.2)', 'Design verification/validation (8.3)', 'Approved Supplier List (8.4)', 'Product release sign-off (8.6)', 'Nonconformity dispositions (8.7)'],
    keyRisk: 'Shipping unverified design outputs or un-tagged nonconforming crates to customers.',
    auditorQuestion: 'Where is the documented evidence of final inspection sign-off and authorizer traceability?',
  },
  {
    number: '9',
    title: 'Performance Evaluation',
    pdcaPhase: 'CHECK',
    pdcaColor: 'bg-amber-500 text-black',
    subClauses: ['9.1 Monitoring & CSAT', '9.2 Internal Audit', '9.3 Management Review'],
    description: 'Evaluate customer perception, conduct independent internal audits, and hold formal executive Management Reviews.',
    mandatoryRecords: ['Customer satisfaction feedback (9.1.2)', 'Internal audit programme & findings (9.2)', 'Management review meeting minutes (9.3)'],
    keyRisk: 'Assuming zero complaint letters equals happy customers, or allowing managers to audit their own departments.',
    auditorQuestion: 'How does your audit programme ensure strict auditor objectivity and impartiality under 9.2.2?',
  },
  {
    number: '10',
    title: 'Improvement',
    pdcaPhase: 'ACT',
    pdcaColor: 'bg-purple-500 text-white',
    subClauses: ['10.1 General Improvement', '10.2 Nonconformity & CAPA', '10.3 Continual Improvement'],
    description: 'Address nonconformities using root cause analysis (5-Whys, Fishbone), execute CAPA, and drive continual system improvement.',
    mandatoryRecords: ['Nonconformity & Corrective Action logs (10.2.2)', 'Effectiveness review evidence (10.2.1)'],
    keyRisk: 'Treating symptom replacement as corrective action without eliminating systemic root causes.',
    auditorQuestion: 'Can you show me a recent CAPA effectiveness review confirming zero defect recurrence?',
  },
];

export const ClauseMatrixModal: React.FC<ClauseMatrixModalProps> = ({ isOpen, onClose, onSelectClausePreset }) => {
  const [activeClause, setActiveClause] = useState<string>('4');

  if (!isOpen) return null;

  const current = CLAUSE_DATA.find((c) => c.number === activeClause) || CLAUSE_DATA[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-amber-100 border-4 border-black rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        {/* Modal Header */}
        <div className="bg-amber-300 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black text-yellow-300 border-2 border-black flex items-center justify-center font-black">
              <Layers className="w-6 h-6 text-yellow-300" />
            </div>
            <div>
              <h2 className="text-xl font-black text-black tracking-tight uppercase">
                ISO 9001:2015 CLAUSE MAP & MATRIX
              </h2>
              <p className="text-xs font-bold text-gray-800">
                PDCA Engine • Mandatory Records • Audit Focus • Risk Warnings
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              playComicPop();
              onClose();
            }}
            className="w-10 h-10 rounded-xl bg-rose-400 hover:bg-rose-300 border-2 border-black flex items-center justify-center font-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {/* PDCA Visual Selector Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
            {CLAUSE_DATA.map((item) => {
              const isActive = item.number === activeClause;
              return (
                <button
                  key={item.number}
                  onClick={() => {
                    playComicPop();
                    setActiveClause(item.number);
                  }}
                  className={`p-3 rounded-xl border-3 border-black text-left flex flex-col justify-between transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                    isActive
                      ? 'bg-yellow-300 scale-105 ring-4 ring-black z-10'
                      : 'bg-white hover:bg-amber-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-black text-xs uppercase px-1.5 py-0.5 rounded border border-black font-mono bg-black text-white">
                      C{item.number}
                    </span>
                    <span className={`text-[10px] font-black px-1.5 py-0.5 rounded border border-black ${item.pdcaColor}`}>
                      {item.pdcaPhase}
                    </span>
                  </div>
                  <h4 className="font-black text-xs text-black mt-2 leading-tight line-clamp-2">
                    {item.title}
                  </h4>
                </button>
              );
            })}
          </div>

          {/* Active Clause Detail Card */}
          <div className="bg-white border-4 border-black rounded-2xl p-5 md:p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-3 border-black pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-black text-yellow-300 font-mono font-black text-sm px-2.5 py-0.5 rounded-lg border border-black">
                    CLAUSE {current.number}
                  </span>
                  <span className={`font-black text-xs px-2.5 py-0.5 rounded-lg border-2 border-black ${current.pdcaColor}`}>
                    PDCA: {current.pdcaPhase} PHASE
                  </span>
                </div>
                <h3 className="text-2xl font-black text-black tracking-tight uppercase">
                  {current.title}
                </h3>
              </div>

              {onSelectClausePreset && (
                <button
                  onClick={() => {
                    playComicPop();
                    onSelectClausePreset(current.number);
                    onClose();
                  }}
                  className="px-4 py-2.5 bg-yellow-400 hover:bg-yellow-300 rounded-xl border-3 border-black font-black text-xs md:text-sm text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 self-start transition-transform hover:scale-105"
                >
                  <span>Explore Clause {current.number} Comics</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </button>
              )}
            </div>

            <p className="text-sm font-bold text-gray-800 leading-relaxed bg-amber-50 p-3 rounded-xl border-2 border-black">
              {current.description}
            </p>

            {/* Grid Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Sub-clauses */}
              <div className="bg-cyan-50 border-3 border-black rounded-xl p-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <h4 className="font-black text-xs text-black uppercase tracking-wider mb-2 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-cyan-600" /> Key Sub-Clauses & Elements
                </h4>
                <ul className="space-y-1.5">
                  {current.subClauses.map((sub, i) => (
                    <li key={i} className="text-xs font-bold text-black flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyan-600 border border-black" />
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mandatory Records */}
              <div className="bg-emerald-50 border-3 border-black rounded-xl p-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <h4 className="font-black text-xs text-black uppercase tracking-wider mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Mandatory Documented Evidence
                </h4>
                <ul className="space-y-1.5">
                  {current.mandatoryRecords.map((rec, i) => (
                    <li key={i} className="text-xs font-bold text-black flex items-start gap-2">
                      <span className="text-emerald-700 font-black">✓</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Major Risk Warning */}
              <div className="bg-rose-50 border-3 border-black rounded-xl p-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <h4 className="font-black text-xs text-black uppercase tracking-wider mb-2 flex items-center gap-2 text-rose-800">
                  <AlertTriangle className="w-4 h-4 text-rose-600" /> Critical Audit Trap / Risk
                </h4>
                <p className="text-xs font-bold text-rose-950 leading-snug">
                  {current.keyRisk}
                </p>
              </div>

              {/* Lead Auditor Question */}
              <div className="bg-yellow-50 border-3 border-black rounded-xl p-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <h4 className="font-black text-xs text-black uppercase tracking-wider mb-2 flex items-center gap-2 text-amber-900">
                  🔍 Inspector Nova’s Audit Probe
                </h4>
                <p className="text-xs font-bold text-amber-950 italic">
                  "{current.auditorQuestion}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
