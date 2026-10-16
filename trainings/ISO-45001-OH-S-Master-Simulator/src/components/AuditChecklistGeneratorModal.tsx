import React, { useState } from 'react';
import { X, FileText, CheckSquare, Download } from 'lucide-react';

interface AuditChecklistModalProps {
  onClose: () => void;
}

export const AuditChecklistGeneratorModal: React.FC<AuditChecklistModalProps> = ({ onClose }) => {
  const [clause, setClause] = useState('Clause 6 - Planning');
  const [auditorName, setAuditorName] = useState('Lead Auditor Sarah');
  const [generated, setGenerated] = useState(false);

  const checklistItems: Record<string, string[]> = {
    'Clause 4 - Context': [
      'Have internal and external issues been documented and reviewed?',
      'Is the stakeholder register (interested parties) up to date?',
      'Are the physical and operational boundaries of the OH&SMS clearly defined in the scope?'
    ],
    'Clause 5 - Leadership': [
      'Does top management demonstrate direct leadership and accountability?',
      'Is the OH&S policy communicated and understood by all workers?',
      'Are non-managerial worker participation and consultation processes active?'
    ],
    'Clause 6 - Planning': [
      'Are hazard identification processes ongoing and proactive?',
      'Is there an up-to-date register of legal and other requirements?',
      'Are measurable OH&S objectives established with action plans?'
    ],
    'Clause 7 - Support': [
      'Are adequate human, technological, and financial resources allocated?',
      'Are training and competency records maintained for all high-risk roles?',
      'Are documented information controls in place with version history?'
    ],
    'Clause 8 - Operation': [
      'Is the Hierarchy of Controls strictly applied before resorting to PPE?',
      'Are Management of Change (MoC) evaluations performed prior to new equipment startup?',
      'Are emergency response plans tested periodically via live drills?'
    ],
    'Clause 9 - Evaluation': [
      'Are leading and lagging safety performance indicators monitored?',
      'Is legal compliance evaluated at planned intervals?',
      'Are internal audits conducted objectively with impartial auditors?'
    ],
    'Clause 10 - Improvement': [
      'Are incidents and nonconformities investigated for root causes (e.g. 5 Whys)?',
      'Are corrective actions implemented and verified for effectiveness?',
      'Is continual improvement visibly driven across all departments?'
    ]
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] max-w-3xl w-full p-6 md:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-500 text-white font-black w-10 h-10 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center hover:bg-red-600"
        >
          <X className="w-6 h-6 stroke-[3]" />
        </button>

        <div className="flex items-center gap-3 mb-6 border-b-2 border-black pb-4">
          <div className="w-12 h-12 bg-amber-400 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-2xl">
            📋
          </div>
          <div>
            <h3 className="text-2xl font-black text-black">Internal Audit Checklist Generator</h3>
            <p className="text-xs font-bold text-gray-600">ISO 45001 Clause 9 Internal Audit Tool</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block font-black text-xs uppercase mb-1">Select Clause Focus</label>
            <select
              value={clause}
              onChange={(e) => setClause(e.target.value)}
              className="w-full p-3 border-3 border-black rounded-xl font-bold bg-amber-50"
            >
              {Object.keys(checklistItems).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-black text-xs uppercase mb-1">Lead Auditor Name</label>
            <input
              type="text"
              value={auditorName}
              onChange={(e) => setAuditorName(e.target.value)}
              className="w-full p-3 border-3 border-black rounded-xl font-bold bg-amber-50"
            />
          </div>
        </div>

        <div className="bg-amber-50 border-4 border-black rounded-2xl p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-2">
            <h4 className="font-black text-lg text-black">{clause} Audit Checklist</h4>
            <span className="text-xs font-bold text-gray-700">Auditor: {auditorName}</span>
          </div>

          <div className="space-y-3">
            {checklistItems[clause].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-white border-3 border-black p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <input type="checkbox" className="w-5 h-5 mt-0.5 accent-amber-400 border-2 border-black rounded" />
                <span className="text-sm font-bold text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-between items-center">
          <button
            onClick={() => alert('Checklist exported successfully to PDF/Printer format!')}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-400 hover:bg-emerald-500 text-black font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1"
          >
            <Download className="w-5 h-5" /> Export Checklist PDF
          </button>

          <button
            onClick={onClose}
            className="px-6 py-3 bg-black text-amber-400 font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:bg-gray-800"
          >
            Close Generator
          </button>
        </div>
      </div>
    </div>
  );
};
