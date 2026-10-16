import React, { useState } from 'react';
import { CheckSquare, Square, Download, Sparkles, X, ShieldCheck } from 'lucide-react';

interface ChecklistModalProps {
  onClose: () => void;
}

export const ChecklistModal: React.FC<ChecklistModalProps> = ({ onClose }) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('iso_checklist');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleItem = (id: string) => {
    const next = { ...checkedItems, [id]: !checkedItems[id] };
    setCheckedItems(next);
    localStorage.setItem('iso_checklist', JSON.stringify(next));
  };

  const checklistSections = [
    {
      title: "Clause 4: Context & Scope",
      items: [
        { id: 'c4_1', text: 'Determine external and internal issues (PESTLE/SWOT)' },
        { id: 'c4_2', text: 'Identify relevant interested parties (regulators, neighbors, employees)' },
        { id: 'c4_3', text: 'Define boundaries and applicability of the EMS Scope' }
      ]
    },
    {
      title: "Clause 5: Leadership & Policy",
      items: [
        { id: 'c5_1', text: 'Top management commitment and accountability assigned' },
        { id: 'c5_2', text: 'Environmental Policy approved, documented, and communicated' },
        { id: 'c5_3', text: 'Organizational roles, responsibilities, and authorities assigned' }
      ]
    },
    {
      title: "Clause 6: Planning & Aspects",
      items: [
        { id: 'c6_1', text: 'Identify Environmental Aspects and associated Impacts (life cycle perspective)' },
        { id: 'c6_2', text: 'Establish register of Compliance Obligations (laws, permits, regulations)' },
        { id: 'c6_3', text: 'Set Environmental Objectives and action plans to achieve them' }
      ]
    },
    {
      title: "Clause 7: Support & Training",
      items: [
        { id: 'c7_1', text: 'Determine and provide necessary resources for EMS' },
        { id: 'c7_2', text: 'Ensure employee competence and retain training records' },
        { id: 'c7_3', text: 'Control documented information (versions, approval, security)' }
      ]
    },
    {
      title: "Clause 8: Operation & Emergency",
      items: [
        { id: 'c8_1', text: 'Establish operational planning and control procedures' },
        { id: 'c8_2', text: 'Implement life cycle perspective controls for procurement and suppliers' },
        { id: 'c8_3', text: 'Maintain emergency preparedness and conduct periodic drills' }
      ]
    },
    {
      title: "Clause 9 & 10: Evaluation & Improvement",
      items: [
        { id: 'c9_1', text: 'Monitor, measure, analyze, and evaluate environmental performance' },
        { id: 'c9_2', text: 'Conduct internal audit program at planned intervals' },
        { id: 'c9_3', text: 'Execute Management Review by top leadership' },
        { id: 'c10_1', text: 'Handle non-conformities, root cause analysis (5 Whys), and corrective actions' }
      ]
    }
  ];

  const totalTasks = checklistSections.reduce((acc, sec) => acc + sec.items.length, 0);
  const completedTasks = Object.values(checkedItems).filter(Boolean).length;
  const progressPercent = Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-[10px_10px_0_0_#000] space-y-6 relative my-8 animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between border-b-2 border-black pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-300 border-2 border-black rounded-2xl flex items-center justify-center text-2xl shadow-[2px_2px_0_0_#000]">
              📋
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-black text-neutral-900">
                ISO 14001 Actionable Checklist
              </h2>
              <p className="text-xs text-neutral-600">
                Step-by-step implementation guide for your organization.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-neutral-100 hover:bg-rose-200 border-2 border-black rounded-lg font-black flex items-center justify-center transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Progress header */}
        <div className="bg-emerald-50 border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0_0_#000] flex items-center justify-between">
          <div>
            <div className="text-xs font-black uppercase text-emerald-800">Implementation Readiness</div>
            <div className="text-lg font-black text-neutral-900">{completedTasks} of {totalTasks} Completed ({progressPercent}%)</div>
          </div>
          <div className="w-24 bg-neutral-200 h-4 border-2 border-black rounded-full overflow-hidden p-0.5">
            <div className="bg-emerald-500 h-full rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        {/* Checklist Sections */}
        <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2">
          {checklistSections.map((sec, idx) => (
            <div key={idx} className="bg-neutral-50 border-2 border-black rounded-2xl p-4 shadow-[3px_3px_0_0_#000] space-y-3">
              <h3 className="font-black text-sm text-neutral-900 flex items-center gap-2">
                <span className="w-6 h-6 bg-yellow-300 border border-black rounded-md flex items-center justify-center text-xs">
                  {idx + 1}
                </span>
                {sec.title}
              </h3>
              <div className="space-y-2">
                {sec.items.map((item) => {
                  const isChecked = !!checkedItems[item.id];
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleItem(item.id)}
                      className={`w-full text-left p-3 rounded-xl border-2 border-black flex items-start gap-3 transition-all ${
                        isChecked ? 'bg-emerald-100 line-through text-neutral-600' : 'bg-white hover:bg-neutral-100 text-neutral-900'
                      }`}
                    >
                      <span className="text-lg mt-0.5">
                        {isChecked ? '✅' : '⬜'}
                      </span>
                      <span className="text-xs md:text-sm font-bold leading-snug">
                        {item.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 flex justify-end gap-3">
          <button
            onClick={() => {
              if (window.confirm("Reset all checklist progress?")) {
                setCheckedItems({});
                localStorage.removeItem('iso_checklist');
              }
            }}
            className="px-4 py-2.5 bg-rose-200 hover:bg-rose-300 border-2 border-black rounded-xl font-black text-xs shadow-[3px_3px_0_0_#000] transition-all"
          >
            Reset Checklist
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-black hover:bg-neutral-800 text-yellow-300 font-black border-2 border-black rounded-xl shadow-[3px_3px_0_0_#eab308] transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
