import React, { useState } from 'react';
import { HelpCircle, ArrowRight, CheckCircle, AlertTriangle, RotateCcw } from 'lucide-react';

interface RootCauseSandboxModalProps {
  onClose: () => void;
}

export const RootCauseSandboxModal: React.FC<RootCauseSandboxModalProps> = ({ onClose }) => {
  const [problem, setProblem] = useState("Chemical discharge foaming in Blue River coolant pipe.");
  const [whys, setWhys] = useState<string[]>([
    "Coolant rinse water contained high detergent residue.",
    "Operators washed parts using unapproved industrial degreaser.",
    "Standard Operating Procedure (SOP #42) was missing from the parts cleaning station.",
    "Procurement updated cleaning solvents without notifying the environmental management team.",
    "No formal Management of Change (MOC) process existed for chemical substitutions."
  ]);
  const [newWhy, setNewWhy] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);

  const handleAddWhy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWhy.trim()) return;
    if (whys.length < 5) {
      setWhys([...whys, newWhy.trim()]);
      setNewWhy("");
      if (whys.length + 1 === 5) {
        setIsCompleted(true);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-[10px_10px_0_0_#000] space-y-6 relative my-8 animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between border-b-2 border-black pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-300 border-2 border-black rounded-2xl flex items-center justify-center text-2xl shadow-[2px_2px_0_0_#000]">
              🕵️‍♂️
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-black text-neutral-900">
                5 Whys Root Cause Detective Sandbox
              </h2>
              <p className="text-xs text-neutral-600">
                Practice ISO 14001 Clause 10 Corrective Action root cause analysis.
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

        {/* Problem Statement */}
        <div className="bg-rose-50 border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0_0_#000]">
          <div className="text-xs font-black uppercase text-rose-800 mb-1">Target Incident / Non-Conformity</div>
          <div className="text-sm font-black text-neutral-900">{problem}</div>
        </div>

        {/* Whys chain */}
        <div className="space-y-3">
          <div className="text-xs font-black uppercase text-neutral-500">Root Cause Chain ({whys.length}/5 Whys)</div>
          {whys.map((w, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-neutral-50 border-2 border-black rounded-xl p-3 shadow-[2px_2px_0_0_#000]">
              <div className="w-8 h-8 bg-yellow-300 border border-black rounded-lg flex items-center justify-center font-black text-xs shrink-0">
                Why {idx + 1}
              </div>
              <div className="text-xs md:text-sm font-bold text-neutral-800 mt-1">
                {w}
              </div>
            </div>
          ))}
        </div>

        {/* Add Why Form */}
        {whys.length < 5 && (
          <form onSubmit={handleAddWhy} className="space-y-3 pt-2">
            <label className="block text-xs font-black uppercase text-neutral-700">
              Add Why #{whys.length + 1} (What caused the previous step?):
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newWhy}
                onChange={(e) => setNewWhy(e.target.value)}
                placeholder="e.g. Because training records were outdated..."
                className="flex-1 bg-white border-2 border-black rounded-xl px-4 py-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-black hover:bg-neutral-800 text-yellow-300 font-black border-2 border-black rounded-xl shadow-[3px_3px_0_0_#eab308] active:translate-x-0.5 active:translate-y-0.5 transition-all"
              >
                Add Why
              </button>
            </div>
          </form>
        )}

        {isCompleted && (
          <div className="bg-emerald-100 border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0_0_#000] space-y-2">
            <div className="flex items-center gap-2 text-emerald-900 font-black text-sm">
              <CheckCircle className="w-5 h-5 text-emerald-700" /> Root Cause Uncovered Successfully!
            </div>
            <p className="text-xs text-emerald-800">
              By asking 'Why' 5 times, you traced the surface discharge incident down to a systemic Management of Change (MOC) failure. Now you can implement an effective corrective action under Clause 10!
            </p>
          </div>
        )}

        <div className="pt-2 flex justify-between">
          <button
            onClick={() => {
              setWhys([
                "Coolant rinse water contained high detergent residue.",
                "Operators washed parts using unapproved industrial degreaser.",
                "Standard Operating Procedure (SOP #42) was missing from the parts cleaning station."
              ]);
              setIsCompleted(false);
            }}
            className="px-4 py-2 bg-neutral-200 hover:bg-neutral-300 border-2 border-black rounded-xl font-bold text-xs shadow-[2px_2px_0_0_#000] flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Exercise
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-black hover:bg-neutral-800 text-yellow-300 font-black border-2 border-black rounded-xl shadow-[3px_3px_0_0_#eab308] transition-all"
          >
            Close Sandbox
          </button>
        </div>
      </div>
    </div>
  );
};
