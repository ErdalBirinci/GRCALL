import React, { useState } from 'react';
import { CheckCircle2, Circle, FileText, Shield, AlertTriangle, Sparkles } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface AuditItem {
  id: string;
  clause: string;
  title: string;
  description: string;
  checked: boolean;
}

const INITIAL_ITEMS: AuditItem[] = [
  { id: 'a41', clause: 'Clause 4.1', title: 'Context & PESTLE Analysis', description: 'Internal & external issues documented and regularly reviewed.', checked: true },
  { id: 'a42', clause: 'Clause 4.2', title: 'Interested Parties Requirements', description: 'Stakeholders, regulators, and legal compliance obligations identified.', checked: true },
  { id: 'a43', clause: 'Clause 4.3', title: 'BCMS Scope & Boundaries', description: 'Scope limits defined with clear justification for any exclusions.', checked: true },
  { id: 'a51', clause: 'Clause 5.1', title: 'Top Management Leadership', description: 'Executive commitment, resource provision, and strategic alignment.', checked: false },
  { id: 'a52', clause: 'Clause 5.2', title: 'Business Continuity Policy', description: 'Approved policy containing continual improvement and compliance commitments.', checked: false },
  { id: 'a61', clause: 'Clause 6.1', title: 'Risk Assessment & Treatment', description: 'Threat scenarios evaluated with mitigation action plans.', checked: false },
  { id: 'a62', clause: 'Clause 6.2', title: 'SMART BC Objectives', description: 'Measurable recovery objectives aligned with BIA targets.', checked: false },
  { id: 'a71', clause: 'Clause 7.1-7.5', title: 'Support & Document Control', description: 'Competence records, awareness training, and secure version control.', checked: false },
  { id: 'a82', clause: 'Clause 8.2', title: 'Business Impact Analysis (BIA)', description: 'MTPD, RTO, RPO, and MBCO established for critical activities.', checked: false },
  { id: 'a83', clause: 'Clause 8.3-8.5', title: 'Strategies, BCP & Exercises', description: 'Failover strategies, documented plans, and scheduled drill tests.', checked: false },
  { id: 'a91', clause: 'Clause 9.1-9.3', title: 'Performance & Management Review', description: 'KPI monitoring, internal audits, and executive review board.', checked: false },
  { id: 'a10', clause: 'Clause 10', title: 'Corrective Action & Continual Imp.', description: 'Root cause analysis, CAPA workflows, and ongoing BCMS enhancement.', checked: false },
];

export function AuditChecklistDashboard({ onClose }: { onClose: () => void }) {
  const [items, setItems] = useState<AuditItem[]>(() => {
    try {
      const saved = localStorage.getItem('iso22301_audit_checklist');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_ITEMS;
  });

  const toggleItem = (id: string) => {
    soundFx.pop();
    setItems((prev) => {
      const next = prev.map((it) => (it.id === id ? { ...it, checked: !it.checked } : it));
      try {
        localStorage.setItem('iso22301_audit_checklist', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const completedCount = items.filter((i) => i.checked).length;
  const percent = Math.round((completedCount / items.length) * 100);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-3xl shadow-md max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-yellow-400 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-black fill-yellow-200" />
            <div>
              <h2 className="text-2xl font-bangers tracking-wide text-black">ISO 22301 Compliance Master Checklist</h2>
              <p className="text-xs font-bold text-slate-800">Live Stage 1 & 2 Audit Readiness Tracker</p>
            </div>
          </div>
          <button
            onClick={() => {
              soundFx.pop();
              onClose();
            }}
            className="w-9 h-9 bg-black text-white font-bangers rounded-xl border-2 border-black flex items-center justify-center hover:bg-slate-800 transition shadow-md text-lg"
          >
            ✕
          </button>
        </div>

        {/* Progress Bar */}
        <div className="p-4 bg-white border-b-3 border-black flex items-center gap-4">
          <div className="flex-1 bg-slate-200 h-6 rounded-xl border-2 border-black overflow-hidden relative">
            <div
              className="bg-emerald-400 h-full transition-all duration-500 border-r-2 border-black flex items-center justify-end pr-2"
              style={{ width: `${percent}%` }}
            >
              {percent > 15 && <span className="font-bangers text-xs text-black">{percent}%</span>}
            </div>
            {percent <= 15 && (
              <span className="absolute inset-0 flex items-center justify-center font-bangers text-xs text-slate-700">
                {percent}% Ready
              </span>
            )}
          </div>
          <div className="font-bangers text-lg text-black whitespace-nowrap">
            {completedCount} / {items.length} Clauses Met
          </div>
        </div>

        {/* Checklist items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`p-3.5 rounded-2xl border-3 border-black cursor-pointer transition flex items-start gap-3 shadow-md ${
                item.checked ? 'bg-emerald-100' : 'bg-white hover:bg-amber-100/50'
              }`}
            >
              <div className="mt-0.5">
                {item.checked ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 fill-emerald-200" />
                ) : (
                  <Circle className="w-6 h-6 text-slate-400" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-yellow-300 text-black font-bangers text-xs rounded-md border border-black">
                    {item.clause}
                  </span>
                  <h3 className={`font-bangers text-lg tracking-wide ${item.checked ? 'line-through text-slate-600' : 'text-black'}`}>
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-700 mt-1 font-medium">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 bg-yellow-100 border-t-3 border-black flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <Sparkles className="w-4 h-4 text-amber-500" /> Click any item to check off your internal audit validation items!
          </div>
          <button
            onClick={() => {
              soundFx.successChime();
              onClose();
            }}
            className="px-5 py-2 bg-black text-yellow-300 font-bangers rounded-xl border-2 border-black shadow-md hover:bg-slate-800 transition"
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
}
