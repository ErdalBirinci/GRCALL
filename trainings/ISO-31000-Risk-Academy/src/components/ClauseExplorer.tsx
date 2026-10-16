import React, { useState } from 'react';
import { BookOpen, X, Shield, ChevronRight, Search } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface ClauseExplorerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ISOClauseDetail {
  clauseNumber: string;
  title: string;
  summary: string;
  keyPoints: string[];
}

const ISO_CLAUSES: ISOClauseDetail[] = [
  {
    clauseNumber: "Clause 1",
    title: "Scope",
    summary: "Defines the applicability of ISO 31000:2018 to any enterprise, association, group, or individual, regardless of size or sector.",
    keyPoints: [
      "Applies to any organization regardless of type, size, or sector.",
      "Provides principles and guidelines that can be applied across the entire lifecycle.",
      "Can be customized to any operational context."
    ]
  },
  {
    clauseNumber: "Clause 2",
    title: "Normative References",
    summary: "ISO 31000:2018 has no normative references; it stands completely self-contained as a premier management systems guide.",
    keyPoints: [
      "No external normative references are required for implementation.",
      "Autonomous standard designed for universal application."
    ]
  },
  {
    clauseNumber: "Clause 3",
    title: "Terms and Definitions",
    summary: "Establishes authoritative ISO lexicon including Risk, Risk Management, Stakeholder, Risk Appetite, and Residual Risk.",
    keyPoints: [
      "Risk: Effect of uncertainty on objectives (positive or negative deviation).",
      "Risk Management: Coordinated activities to direct and control organization regarding risk.",
      "Stakeholder: Person/organization that can affect or be affected by a decision."
    ]
  },
  {
    clauseNumber: "Clause 4",
    title: "Principles",
    summary: "The 8 foundational tenets that create and protect value: Integrated, Structured, Customized, Inclusive, Dynamic, Best information, Human factors, Continual improvement.",
    keyPoints: [
      "Value Creation & Protection: Ultimate purpose of risk management.",
      "Dynamic & Tailored: Adapting to real-time changes and specific organizational contexts.",
      "Inclusive & Cultural: Respecting human and cultural behaviors."
    ]
  },
  {
    clauseNumber: "Clause 5",
    title: "Framework",
    summary: "Governance architecture ensuring risk management is integrated across all activities: Leadership & Commitment, Design, Implementation, Evaluation, and Improvement.",
    keyPoints: [
      "Leadership & Commitment: Top management drives the risk governance culture.",
      "Design: Allocating resources, authorities, and role accountability.",
      "Evaluation & Improvement: Continually auditing framework efficacy."
    ]
  },
  {
    clauseNumber: "Clause 6",
    title: "Process",
    summary: "The operational engine: Scope/Context/Criteria, Risk Assessment (Identification, Analysis, Evaluation), Risk Treatment, Monitoring & Review, and Recording & Reporting.",
    keyPoints: [
      "Scope, Context, Criteria: Establishing boundaries and risk appetite thresholds.",
      "Risk Assessment: Finding hazards, evaluating likelihood and impact.",
      "Risk Treatment: Modifying, sharing, avoiding, or retaining risks."
    ]
  },
  {
    clauseNumber: "Clause 7",
    title: "Monitoring, Review & Reporting",
    summary: "Ensuring continuous vigilance, institutional memory, and transparent stakeholder communication.",
    keyPoints: [
      "Continuous Monitoring: Adapting to shifting black swan events and market volatility.",
      "Recording & Reporting: Maintaining living risk registers and executive transparency."
    ]
  }
];

export const ClauseExplorer: React.FC<ClauseExplorerProps> = ({ isOpen, onClose }) => {
  const [selectedClause, setSelectedClause] = useState<ISOClauseDetail>(ISO_CLAUSES[3]); // Default to Principles
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filteredClauses = ISO_CLAUSES.filter(c =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.clauseNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-slate-900 rounded-3xl max-w-5xl w-full max-h-[85vh] flex flex-col shadow-[8px_8px_0px_0px_#0f172a] overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-amber-400 p-4 px-6 flex items-center justify-between border-b-4 border-slate-900">
          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-black uppercase font-mono tracking-wider">ISO 31000:2018 Clause Explorer</h2>
          </div>
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="p-1 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#0f172a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 bg-amber-100 border-b-3 border-slate-900 flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-600 ml-2" />
          <input
            type="text"
            placeholder="Search ISO clauses, definitions, or principles..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-white border-2 border-slate-900 rounded-xl px-4 py-2 text-sm font-bold shadow-[2px_2px_0px_0px_#0f172a]"
          />
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 flex-1 overflow-hidden">
          {/* Sidebar list */}
          <div className="md:col-span-5 bg-white border-r-3 border-slate-900 p-4 overflow-y-auto space-y-2">
            {filteredClauses.map((clause) => {
              const isSelected = selectedClause.clauseNumber === clause.clauseNumber;
              return (
                <button
                  key={clause.clauseNumber}
                  onClick={() => { soundFX.playClick(); setSelectedClause(clause); }}
                  className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-amber-300 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a] font-black'
                      : 'bg-amber-50/50 hover:bg-amber-100 border-slate-900 font-bold'
                  }`}
                >
                  <div>
                    <span className="text-xs uppercase font-mono text-amber-800 bg-white px-2 py-0.5 rounded border border-slate-900">
                      {clause.clauseNumber}
                    </span>
                    <h4 className="font-black text-slate-900 text-sm mt-1">{clause.title}</h4>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-slate-900' : 'text-slate-400'}`} />
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          <div className="md:col-span-7 p-6 overflow-y-auto space-y-6 bg-amber-50">
            <div className="bg-white border-3 border-slate-900 p-6 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a] space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-slate-900 text-amber-400 font-mono font-black text-xs px-3 py-1 rounded-lg uppercase">
                  {selectedClause.clauseNumber} Standard Reference
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 font-mono">{selectedClause.title}</h3>
              <p className="text-slate-700 text-base font-medium leading-relaxed bg-amber-50 p-4 rounded-xl border-2 border-slate-900">
                {selectedClause.summary}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="font-black text-slate-900 font-mono uppercase text-xs flex items-center gap-2">
                  <Shield className="w-4 h-4 text-amber-600" /> Key Compliance Requirements
                </h4>
                <ul className="space-y-2">
                  {selectedClause.keyPoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm font-bold text-slate-800 bg-amber-100/60 p-3 rounded-xl border-2 border-slate-900">
                      <span className="bg-slate-900 text-amber-400 w-5 h-5 rounded-full flex items-center justify-center text-xs font-mono shrink-0">
                        {idx + 1}
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white p-4 px-6 border-t-4 border-slate-900 flex justify-end">
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-black rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#f59e0b] text-xs uppercase"
          >
            Close Explorer
          </button>
        </div>
      </div>
    </div>
  );
};
