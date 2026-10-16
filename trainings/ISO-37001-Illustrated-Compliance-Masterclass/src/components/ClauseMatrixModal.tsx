import React, { useState } from 'react';
import { X, BookOpen, CheckCircle, Shield, FileText, ArrowRight } from 'lucide-react';

interface ClauseItem {
  number: string;
  title: string;
  summary: string;
  keyRequirements: string[];
}

const ISO_CLAUSES: ClauseItem[] = [
  {
    number: "Clause 4",
    title: "Context of the Organization",
    summary: "Understanding internal and external issues, stakeholder expectations, and determining the scope of the Anti-Bribery Management System (ABMS).",
    keyRequirements: [
      "Analyze external & internal corruption risks",
      "Identify expectations of stakeholders (regulators, partners, employees)",
      "Determine boundaries and applicability of the ABMS scope",
      "Assess bribery risk profile of operations"
    ]
  },
  {
    number: "Clause 5",
    title: "Leadership",
    summary: "Governing body and top management leadership commitment, anti-bribery policy, organizational roles, and responsibilities.",
    keyRequirements: [
      "Governing body demonstrates active oversight",
      "Top management establishes clear anti-bribery policy",
      "Assignment of Compliance Function authority and independence",
      "Promotion of speak-up culture without fear of retaliation"
    ]
  },
  {
    number: "Clause 6",
    title: "Planning",
    summary: "Actions to address bribery risks, anti-bribery objectives, and planning to achieve them across all high-risk divisions.",
    keyRequirements: [
      "Perform regular bribery risk assessments (BRAs)",
      "Establish measurable anti-bribery objectives",
      "Plan actions for risk treatment and mitigation"
    ]
  },
  {
    number: "Clause 7",
    title: "Support",
    summary: "Resources, competence, awareness, communication, and documented information required for the ABMS.",
    keyRequirements: [
      "Provide adequate resources and staffing for compliance",
      "Conduct mandatory anti-bribery training for personnel",
      "Internal and external communication protocols",
      "Control and retention of documented information"
    ]
  },
  {
    number: "Clause 8",
    title: "Operation",
    summary: "Operational planning and control, due diligence, financial controls, commercial controls, gifts/hospitality, and whistleblowing.",
    keyRequirements: [
      "Conduct due diligence on business associates and projects",
      "Implement robust financial controls (segregation of duties, dual approvals)",
      "Strict controls on gifts, hospitality, donations, and sponsorship",
      "Establish secure, confidential whistleblowing channels"
    ]
  },
  {
    number: "Clause 9",
    title: "Performance Evaluation",
    summary: "Monitoring, measurement, analysis, evaluation, internal audit, and management review of the ABMS.",
    keyRequirements: [
      "Monitor anti-bribery performance metrics",
      "Conduct scheduled internal audits of the ABMS",
      "Top management review of ABMS effectiveness at planned intervals"
    ]
  },
  {
    number: "Clause 10",
    title: "Improvement",
    summary: "Non-conformity, corrective action, and continual improvement of the anti-bribery management system.",
    keyRequirements: [
      "React to non-conformities and take corrective action",
      "Investigate root causes of compliance failures",
      "Continually improve ABMS adequacy, suitability, and effectiveness"
    ]
  }
];

interface ClauseMatrixModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ClauseMatrixModal: React.FC<ClauseMatrixModalProps> = ({ isOpen, onClose }) => {
  const [activeClause, setActiveClause] = useState<number>(0);

  if (!isOpen) return null;

  const clause = ISO_CLAUSES[activeClause];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white story-border rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-amber-300 p-6 border-b-4 border-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-400 p-2.5 rounded-2xl story-border-sm">
              <BookOpen className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <span className="bg-blue-600 text-white text-[10px] font-black px-2 py-0.5 rounded story-border-sm uppercase">
                ISO 37001 Standard Reference
              </span>
              <h2 className="text-xl font-black text-slate-900 mt-1">ISO 37001 Clause Matrix Explorer</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="bg-white hover:bg-slate-100 p-2 rounded-xl story-button text-slate-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Layout */}
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          
          {/* Left Sidebar: Clause list */}
          <div className="w-full md:w-72 bg-slate-50 border-r-2 border-slate-200 p-4 overflow-y-auto space-y-2">
            {ISO_CLAUSES.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveClause(idx)}
                className={`w-full text-left p-3.5 rounded-2xl story-border-sm transition-all flex items-center justify-between cursor-pointer ${
                  activeClause === idx ? 'bg-yellow-300 text-slate-900 font-black shadow-md' : 'bg-white hover:bg-amber-50 text-slate-700 font-bold'
                }`}
              >
                <div>
                  <span className="text-[10px] uppercase font-black tracking-wider block opacity-75">{item.number}</span>
                  <span className="text-sm">{item.title}</span>
                </div>
                {activeClause === idx && <ArrowRight className="w-4 h-4 text-slate-900" />}
              </button>
            ))}
          </div>

          {/* Right Content Area */}
          <div className="flex-1 p-6 md:p-8 overflow-y-auto bg-white space-y-6">
            
            <div className="bg-amber-50 story-border-sm rounded-2xl p-6">
              <span className="bg-amber-400 text-slate-900 text-xs font-black px-3 py-1 rounded-lg story-border-sm uppercase">
                {clause.number} Standard Overview
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-3 mb-2 font-serif">{clause.title}</h3>
              <p className="text-slate-700 text-base font-medium leading-relaxed">{clause.summary}</p>
            </div>

            <div>
              <h4 className="text-sm font-black text-slate-900 uppercase mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" /> Key Compliance Requirements & Controls:
              </h4>

              <div className="space-y-3">
                {clause.keyRequirements.map((req, rIdx) => (
                  <div key={rIdx} className="flex items-start gap-3 bg-slate-50 p-4 rounded-2xl story-border-sm">
                    <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 font-black flex items-center justify-center shrink-0 mt-0.5">
                      ✓
                    </div>
                    <p className="text-slate-800 font-bold text-sm leading-snug">{req}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-100 border-t-2 border-slate-200 flex justify-between items-center">
          <span className="text-xs font-bold text-slate-600">
            ISO 37001:2016 Anti-Bribery Management Systems Standard
          </span>
          <button
            onClick={onClose}
            className="bg-slate-900 text-amber-300 font-black px-6 py-2 rounded-xl story-button text-xs uppercase cursor-pointer"
          >
            Close Matrix
          </button>
        </div>

      </div>
    </div>
  );
};
