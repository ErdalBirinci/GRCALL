import React, { useState } from 'react';
import { Target, HelpCircle, CheckCircle } from 'lucide-react';

export const RootCauseAnalyzer: React.FC = () => {
  const [problem, setProblem] = useState('Missing supplier due diligence records prior to contract signing.');
  const [why1, setWhy1] = useState('Sales team bypassed procurement compliance portal.');
  const [why2, setWhy2] = useState('No automated block on ERP for unapproved vendors.');
  const [why3, setWhy3] = useState('IT and Compliance systems were not integrated during onboarding workflow.');
  const [correctiveAction, setCorrectiveAction] = useState('Integrate ERP onboarding with mandatory automated compliance gating.');

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-amber-50 rounded-lg text-amber-600">
          <Target className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">5 Whys Root-Cause Corrective Action Tool (ISO 37301 Clause 10.1)</h3>
          <p className="text-sm text-slate-600">Analyze audit non-conformities down to systemic root causes.</p>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Non-Conformity Problem</label>
          <input
            type="text"
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Why 1? (Direct Cause)</label>
          <input
            type="text"
            value={why1}
            onChange={(e) => setWhy1(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Why 2? (Process Failure)</label>
          <input
            type="text"
            value={why2}
            onChange={(e) => setWhy2(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Why 3? (Systemic Root Cause)</label>
          <input
            type="text"
            value={why3}
            onChange={(e) => setWhy3(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800"
          />
        </div>
      </div>

      <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-900">
        <div className="flex items-center gap-2 font-bold text-sm mb-1">
          <CheckCircle className="w-4 h-4 text-emerald-600" /> Mandatory Corrective Action Plan (Clause 10.1)
        </div>
        <p className="text-sm">{correctiveAction}</p>
      </div>
    </div>
  );
};
