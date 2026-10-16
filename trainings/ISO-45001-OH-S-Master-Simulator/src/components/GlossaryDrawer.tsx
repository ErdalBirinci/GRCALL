import React, { useState } from 'react';
import { X, Search, BookOpen, BookmarkCheck } from 'lucide-react';

interface GlossaryItem {
  term: string;
  clause: string;
  definition: string;
  example: string;
}

const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'Context of the Organization',
    clause: 'Clause 4',
    definition: 'Internal and external issues that are relevant to the organizations purpose and its strategic direction and that affect its ability to achieve the intended outcome(s) of its OH&S management system.',
    example: 'Analyzing local labor laws, contractor relationships, and worker demographics.'
  },
  {
    term: 'Worker Participation and Consultation',
    clause: 'Clause 5.4',
    definition: 'Involvement of workers in decision-making, hazard identification, risk assessment, and incident investigations, ensuring non-managerial workers have a voice.',
    example: 'Holding bi-weekly safety committee meetings and soliciting feedback on new PPE.'
  },
  {
    term: 'Hazard',
    clause: 'Clause 3.19',
    definition: 'Source with a potential to cause injury and ill health.',
    example: 'Unprotected rotating machinery shafts, slippery epoxy floors, or chemical vapors.'
  },
  {
    term: 'Risk Assessment',
    clause: 'Clause 6.1',
    definition: 'Process of evaluating risk(s) arising from hazard(s), taking into account the adequacy of any existing controls, and deciding whether or not the risk(s) is acceptable.',
    example: 'Multiplying Likelihood (1-5) by Severity (1-5) to calculate a Risk Priority Number (RPN).'
  },
  {
    term: 'Hierarchy of Controls',
    clause: 'Clause 8.1.2',
    definition: 'A system used in industry to minimize or eliminate exposure to hazards, prioritized from Elimination (most effective) down to Personal Protective Equipment (least effective).',
    example: 'Eliminating manual lifting by installing automated conveyor belts rather than relying solely on back support belts.'
  },
  {
    term: 'Legal and Other Requirements',
    clause: 'Clause 6.1.3',
    definition: 'Applicable statutory laws, regulatory frameworks, collective bargaining agreements, and industry codes of practice that the organization must subscribe to.',
    example: 'OSHA regulations, national labor safety acts, and municipal fire codes.'
  },
  {
    term: 'Competence',
    clause: 'Clause 7.2',
    definition: 'Ability to apply knowledge and skills to achieve intended results, supported by appropriate education, training, or experience.',
    example: 'Certified forklift operator training with documented practical evaluations.'
  },
  {
    term: 'Incident',
    clause: 'Clause 3.35',
    definition: 'Occurrence arising out of or in the course of work that could result or results in injury and ill health.',
    example: 'A near-miss scaffolding collapse or an actual chemical splash burn.'
  },
  {
    term: 'Nonconformity & Corrective Action',
    clause: 'Clause 10.2',
    definition: 'Non-fulfillment of a requirement and the subsequent actions taken to eliminate the root cause(s) so that it does not recur.',
    example: 'Investigating why safety harnesses were not inspected and updating the monthly logging procedure.'
  },
  {
    term: 'Internal Audit',
    clause: 'Clause 9.2',
    definition: 'Systematic, independent, and documented process for obtaining audit evidence and evaluating it objectively to determine whether the OH&S management system conforms to requirements.',
    example: 'Reviewing emergency evacuation drill logs and interviewing shop floor staff against ISO 45001 clauses.'
  },
  {
    term: 'Management Review',
    clause: 'Clause 9.3',
    definition: 'Top managements periodic review of the OH&S management system to ensure its continuing suitability, adequacy, and effectiveness.',
    example: 'Quarterly executive board meetings analyzing injury trends, audit results, and policy updates.'
  },
  {
    term: 'Emergency Preparedness and Response',
    clause: 'Clause 8.2',
    definition: 'Planned actions and mitigation strategies to prevent or reduce potential emergency situations and occupational accidents.',
    example: 'Annual fire drills, chemical spill containment training, and designated assembly points.'
  }
];

interface GlossaryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlossaryDrawer: React.FC<GlossaryDrawerProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClause, setSelectedClause] = useState<string>('all');

  if (!isOpen) return null;

  const filteredItems = GLOSSARY_ITEMS.filter(item => {
    const matchesSearch = item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.example.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClause = selectedClause === 'all' || item.clause.toLowerCase().includes(selectedClause.toLowerCase());
    return matchesSearch && matchesClause;
  });

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end animate-fade-in">
      <div className="bg-white w-full max-w-lg h-full border-l-4 border-black shadow-[-10px_0px_0px_0px_rgba(0,0,0,1)] flex flex-col p-6 overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b-3 border-black mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-400 border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-xl">
              📖
            </div>
            <div>
              <h2 className="text-xl font-black text-black">ISO 45001 Glossary</h2>
              <p className="text-xs font-bold text-gray-600">Quick Terminology & Clause Reference</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-red-500 hover:bg-red-600 text-white font-black border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center active:translate-x-0.5 active:translate-y-0.5"
          >
            <X className="w-5 h-5 stroke-[3]" />
          </button>
        </div>

        {/* Search & Filter */}
        <div className="space-y-3 mb-6">
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search terms, definitions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-amber-50 border-3 border-black rounded-xl font-bold text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {['all', 'Clause 4', 'Clause 5', 'Clause 6', 'Clause 7', 'Clause 8', 'Clause 9', 'Clause 10'].map(clause => (
              <button
                key={clause}
                onClick={() => setSelectedClause(clause)}
                className={`px-3 py-1.5 border-2 border-black rounded-lg font-black text-xs whitespace-nowrap shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all ${
                  selectedClause === clause ? 'bg-black text-amber-400' : 'bg-gray-100 hover:bg-gray-200 text-black'
                }`}
              >
                {clause === 'all' ? 'All Clauses' : clause}
              </button>
            ))}
          </div>
        </div>

        {/* Glossary List */}
        <div className="space-y-4 flex-1">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 border-3 border-dashed border-black rounded-2xl">
              <p className="font-bold text-gray-500">No matching terminology found.</p>
            </div>
          ) : (
            filteredItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-amber-50/50 border-3 border-black rounded-2xl p-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-2 hover:bg-amber-50 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-black text-base text-black">{item.term}</h3>
                  <span className="bg-black text-amber-400 px-2 py-0.5 border border-black rounded font-black text-xs shrink-0 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                    {item.clause}
                  </span>
                </div>
                <p className="text-xs font-medium text-gray-800 leading-relaxed">
                  {item.definition}
                </p>
                <div className="bg-white border-2 border-black rounded-xl p-2.5 text-xs font-bold text-amber-900 flex items-start gap-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="text-sm">💡</span>
                  <div>
                    <span className="font-black">Practical Example:</span> {item.example}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-6 pt-4 border-t-2 border-dashed border-black text-center">
          <p className="text-xs font-bold text-gray-500">
            ISO 45001:2018 Occupational Health and Safety Management Systems Reference
          </p>
        </div>
      </div>
    </div>
  );
};
