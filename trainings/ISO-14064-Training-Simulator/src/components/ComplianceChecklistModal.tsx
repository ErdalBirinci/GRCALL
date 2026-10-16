import React, { useState } from 'react';
import { X, CheckSquare, CheckCircle2, Square } from 'lucide-react';

interface ComplianceChecklistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChecklistItem {
  id: string;
  clause: string;
  task: string;
  done: boolean;
}

export const ComplianceChecklistModal: React.FC<ComplianceChecklistModalProps> = ({ isOpen, onClose }) => {
  const [items, setItems] = useState<ChecklistItem[]>([
    { id: '1', clause: 'Clause 5.1', task: 'Define organizational boundary (Operational / Financial / Equity)', done: true },
    { id: '2', clause: 'Clause 5.2', task: 'Set representative Base Year and document recalculation policy', done: true },
    { id: '3', clause: 'Clause 6.1', task: 'Quantify Direct Scope 1 emissions with verified activity data and emission factors', done: false },
    { id: '4', clause: 'Clause 6.2', task: 'Quantify Energy Indirect Scope 2 emissions (location-based and market-based)', done: false },
    { id: '5', clause: 'Clause 6.3', task: 'Evaluate and quantify mandatory Scope 3 indirect emissions categories', done: false },
    { id: '6', clause: 'Clause 7.0', task: 'Perform GHG inventory uncertainty and data quality assessment', done: false },
    { id: '7', clause: 'Clause 9.0', task: 'Draft ISO 14064-1 compliant Greenhouse Gas Report (Assertion)', done: false },
    { id: '8', clause: 'ISO 14064-3', task: 'Engage independent verifier and prepare audit trail documentation', done: false }
  ]);

  if (!isOpen) return null;

  const toggleItem = (id: string) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, done: !i.done } : i));
  };

  const completedCount = items.filter(i => i.done).length;
  const progressPct = Math.round((completedCount / items.length) * 100);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-2xl max-w-2xl w-full p-6 shadow-[8px_8px_0_0_#000] relative max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-3 border-black mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-400 border-2 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#000]">
              <CheckSquare className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-black">ISO 14064 Master Compliance Checklist</h2>
              <p className="text-xs font-bold text-gray-700">{completedCount} of {items.length} requirements completed ({progressPct}%)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 bg-rose-300 hover:bg-rose-400 border-2 border-black rounded-lg flex items-center justify-center font-black shadow-[2px_2px_0_0_#000]"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="mb-6 bg-white border-3 border-black p-3 rounded-xl shadow-[3px_3px_0_0_#000]">
          <div className="flex justify-between text-xs font-black uppercase mb-1">
            <span>Progress</span>
            <span>{progressPct}%</span>
          </div>
          <div className="w-full bg-gray-200 border-2 border-black h-4 rounded-lg overflow-hidden">
            <div className="bg-emerald-400 h-full transition-all" style={{ width: `${progressPct}%` }}></div>
          </div>
        </div>

        {/* Checklist items */}
        <div className="space-y-3">
          {items.map(item => (
            <div
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`p-4 border-3 border-black rounded-xl flex items-center gap-3 cursor-pointer transition-all shadow-[3px_3px_0_0_#000] ${
                item.done ? 'bg-emerald-100' : 'bg-white hover:bg-amber-100'
              }`}
            >
              <div className="text-black">
                {item.done ? <CheckCircle2 className="w-6 h-6 text-emerald-700 fill-emerald-300" /> : <Square className="w-6 h-6 text-gray-400" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="bg-black text-yellow-300 text-[10px] font-black px-2 py-0.5 uppercase rounded">{item.clause}</span>
                </div>
                <p className={`text-sm font-black mt-1 ${item.done ? 'line-through text-gray-600' : 'text-black'}`}>{item.task}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-yellow-300 font-black px-6 py-3 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#555] hover:bg-gray-800 transition-all uppercase text-sm"
          >
            Close Checklist
          </button>
        </div>

      </div>
    </div>
  );
};
