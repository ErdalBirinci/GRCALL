import React, { useState } from 'react';
import { X, Network, ArrowRight } from 'lucide-react';

interface CrossReferenceModalProps {
  onClose: () => void;
}

export const CrossReferenceMatrixModal: React.FC<CrossReferenceModalProps> = ({ onClose }) => {
  const [selectedClause, setSelectedClause] = useState<string>('Clause 4');

  const matrixData: Record<string, { title: string; inputs: string; outputs: string; pdca: string }> = {
    'Clause 4': {
      title: 'Context of the Organization',
      inputs: 'Strategic goals, legal regulations, stakeholder feedback',
      outputs: 'Scope statement, internal/external issues log, stakeholder register',
      pdca: 'PLAN'
    },
    'Clause 5': {
      title: 'Leadership & Worker Participation',
      inputs: 'Company mission, worker union input, safety policy goals',
      outputs: 'Approved OH&S Policy, safety committee charters, whistleblower protection',
      pdca: 'PLAN'
    },
    'Clause 6': {
      title: 'Planning & Risk Assessment',
      inputs: 'Context data (Clause 4), legal register, worker hazard reports',
      outputs: 'Risk assessment matrix, legal compliance obligations, measurable objectives',
      pdca: 'PLAN'
    },
    'Clause 7': {
      title: 'Support & Competence',
      inputs: 'Resource budget, training needs analysis, operational documents',
      outputs: 'Competency records, awareness inductions, controlled documented info',
      pdca: 'DO'
    },
    'Clause 8': {
      title: 'Operation & Controls',
      inputs: 'Risk registers, procurement specs, emergency scenarios',
      outputs: 'Hierarchy of controls applied, MoC approvals, emergency drill logs',
      pdca: 'DO'
    },
    'Clause 9': {
      title: 'Performance Evaluation',
      inputs: 'Inspection checklists, audit schedules, incident metrics',
      outputs: 'Internal audit reports, legal compliance evaluations, management review minutes',
      pdca: 'CHECK'
    },
    'Clause 10': {
      title: 'Improvement & Corrective Actions',
      inputs: 'Incident reports, audit findings, worker near-miss feedback',
      outputs: 'Corrective action plans, root cause analysis records, continual improvement logs',
      pdca: 'ACT'
    }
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
            🔗
          </div>
          <div>
            <h3 className="text-2xl font-black text-black">Clause Cross-Reference Matrix</h3>
            <p className="text-xs font-bold text-gray-600">ISO 45001 PDCA Interconnection Map</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-6">
          {Object.keys(matrixData).map((clause) => (
            <button
              key={clause}
              onClick={() => setSelectedClause(clause)}
              className={`p-3 font-black text-xs border-3 border-black rounded-xl transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                selectedClause === clause
                  ? 'bg-amber-400 text-black translate-x-0.5 translate-y-0.5 shadow-none'
                  : 'bg-white hover:bg-gray-100'
              }`}
            >
              {clause}
            </button>
          ))}
        </div>

        <div className="bg-amber-50 border-4 border-black rounded-2xl p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-black uppercase px-3 py-1 bg-black text-amber-400 rounded-lg">
              {matrixData[selectedClause].pdca} Phase
            </span>
            <span className="font-black text-sm text-gray-600">{selectedClause}</span>
          </div>

          <h4 className="text-xl font-black text-black mb-4">{matrixData[selectedClause].title}</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <h5 className="font-black text-xs uppercase text-amber-700 mb-2 flex items-center gap-1">
                📥 Required Inputs
              </h5>
              <p className="text-sm font-bold text-gray-800">{matrixData[selectedClause].inputs}</p>
            </div>

            <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <h5 className="font-black text-xs uppercase text-emerald-700 mb-2 flex items-center gap-1">
                📤 Expected Outputs
              </h5>
              <p className="text-sm font-bold text-gray-800">{matrixData[selectedClause].outputs}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-right">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-black text-amber-400 font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:bg-gray-800"
          >
            Close Matrix
          </button>
        </div>
      </div>
    </div>
  );
};
