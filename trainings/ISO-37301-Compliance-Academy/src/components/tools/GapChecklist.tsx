import React, { useState } from 'react';
import { CheckSquare, Square, CheckCircle } from 'lucide-react';

export const GapChecklist: React.FC = () => {
  const [items, setItems] = useState([
    { id: 1, clause: 'Clause 4', text: 'Internal and external issues analyzed and documented', checked: true },
    { id: 2, clause: 'Clause 5', text: 'Top management leadership commitment and compliance policy established', checked: true },
    { id: 3, clause: 'Clause 6', text: 'Compliance obligations register maintained and risk assessment completed', checked: false },
    { id: 4, clause: 'Clause 7', text: 'Competence, training, and confidential speak-up channels operational', checked: false },
    { id: 5, clause: 'Clause 8', text: 'Third-party due diligence and operational financial controls active', checked: false },
    { id: 6, clause: 'Clause 9', text: 'Internal audit program and annual management review conducted', checked: false },
    { id: 7, clause: 'Clause 10', text: 'Non-conformity root-cause corrective action process functional', checked: false }
  ]);

  const toggleItem = (id: number) => {
    setItems(items.map(i => i.id === id ? { ...i, checked: !i.checked } : i));
  };

  const completedCount = items.filter(i => i.checked).length;
  const percentage = Math.round((completedCount / items.length) * 100);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 rounded-lg text-indigo-600">
            <CheckSquare className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">ISO 37301 Audit Readiness Gap Checklist</h3>
            <p className="text-sm text-slate-600">Track implementation progress across all 7 core clauses.</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-black text-indigo-600">{percentage}%</span>
          <span className="text-xs text-slate-500 block">Ready</span>
        </div>
      </div>

      <div className="w-full bg-slate-100 h-2.5 rounded-full mb-6 overflow-hidden">
        <div className="bg-indigo-600 h-full transition-all duration-300" style={{ width: `${percentage}%` }}></div>
      </div>

      <div className="space-y-2.5">
        {items.map(item => (
          <button
            key={item.id}
            onClick={() => toggleItem(item.id)}
            className="w-full text-left p-3 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-between transition"
          >
            <div className="flex items-center gap-3">
              {item.checked ? <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" /> : <Square className="w-5 h-5 text-slate-400 flex-shrink-0" />}
              <span className={`text-sm ${item.checked ? 'line-through text-slate-400' : 'text-slate-800 font-medium'}`}>{item.text}</span>
            </div>
            <span className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-600 rounded">{item.clause}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
