import React, { useState } from 'react';
import { BookMarked, Search } from 'lucide-react';

const GLOSSARY = [
  { term: 'Compliance', definition: 'State of being in accordance with all compliance obligations (mandatory laws and voluntary commitments).' },
  { term: 'Compliance Management System (CMS)', definition: 'Set of interrelated or interacting elements to establish compliance policy and objectives.' },
  { term: 'Governing Body', definition: 'Person or group of persons (e.g., Board of Directors) with ultimate accountability for the organization.' },
  { term: 'Top Management', definition: 'Person or group who directs and controls an organization at the highest level.' },
  { term: 'Non-Conformity', definition: 'Non-fulfillment of a compliance obligation or CMS requirement.' },
  { term: 'Corrective Action', definition: 'Action to eliminate the root cause of a non-conformity and prevent recurrence.' },
  { term: 'Whistleblowing', definition: 'Secure reporting of suspected illegal or unethical conduct by organizational members.' },
  { term: 'Politically Exposed Person (PEP)', definition: 'Individual entrusted with prominent public functions, carrying higher corruption risk.' }
];

export const ComplianceGlossary: React.FC = () => {
  const [search, setSearch] = useState('');

  const filtered = GLOSSARY.filter(item =>
    item.term.toLowerCase().includes(search.toLowerCase()) ||
    item.definition.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-indigo-50 rounded-lg text-indigo-600">
          <BookMarked className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">ISO 37301 Compliance Glossary</h3>
          <p className="text-sm text-slate-600">Search terminology and standard definitions.</p>
        </div>
      </div>

      <div className="mb-4 relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        <input
          type="text"
          placeholder="Search glossary terms..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800"
        />
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
        {filtered.map((item, idx) => (
          <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="font-bold text-slate-900 text-sm block mb-1">{item.term}</span>
            <p className="text-xs text-slate-600">{item.definition}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
