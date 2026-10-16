import React, { useState } from 'react';
import { X, Wrench, CheckCircle, AlertTriangle } from 'lucide-react';

interface IncidentModalProps {
  onClose: () => void;
}

export const IncidentInvestigationModal: React.FC<IncidentModalProps> = ({ onClose }) => {
  const [incident, setIncident] = useState('Forklift clipped pallet racking in warehouse aisle 3');
  const [why1, setWhy1] = useState('Driver took corner too fast to meet shift quota');
  const [why2, setWhy2] = useState('Blind spot mirror was missing at aisle intersection');
  const [why3, setWhy3] = useState('Safety inspection checklist did not mandate mirror checks');
  const [why4, setWhy4] = useState('Facility maintenance schedule lacked Clause 8 operational walkthroughs');
  const [rootCause, setRootCause] = useState('Lack of proactive Clause 8 operational control and mirror maintenance protocol');
  const [correctiveAction, setCorrectiveAction] = useState('Install convex mirrors, enforce 5mph speed limiters, update inspection checklist');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] max-w-2xl w-full p-6 md:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-500 text-white font-black w-10 h-10 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center hover:bg-red-600"
        >
          <X className="w-6 h-6 stroke-[3]" />
        </button>

        <div className="flex items-center gap-3 mb-6 border-b-2 border-black pb-4">
          <div className="w-12 h-12 bg-amber-400 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-2xl">
            🔍
          </div>
          <div>
            <h3 className="text-2xl font-black text-black">Clause 10: 5 Whys Root Cause Analyzer</h3>
            <p className="text-xs font-bold text-gray-600">Incident Investigation & Corrective Action Simulator</p>
          </div>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-black text-xs uppercase mb-1">Reported Workplace Incident / Near Miss</label>
              <input
                type="text"
                value={incident}
                onChange={(e) => setIncident(e.target.value)}
                className="w-full p-3 border-3 border-black rounded-xl font-bold bg-amber-50"
              />
            </div>

            <div className="space-y-3 p-4 bg-amber-50 border-3 border-black rounded-2xl">
              <h4 className="font-black text-xs uppercase text-amber-900">The 5 Whys Investigation Methodology</h4>
              
              <div>
                <label className="block font-black text-xs text-gray-700 mb-1">Why #1 (Immediate Symptom)</label>
                <input
                  type="text"
                  value={why1}
                  onChange={(e) => setWhy1(e.target.value)}
                  className="w-full p-2.5 border-2 border-black rounded-lg font-bold bg-white text-sm"
                />
              </div>

              <div>
                <label className="block font-black text-xs text-gray-700 mb-1">Why #2 (Operational Factor)</label>
                <input
                  type="text"
                  value={why2}
                  onChange={(e) => setWhy2(e.target.value)}
                  className="w-full p-2.5 border-2 border-black rounded-lg font-bold bg-white text-sm"
                />
              </div>

              <div>
                <label className="block font-black text-xs text-gray-700 mb-1">Why #3 (Systemic Process Failure)</label>
                <input
                  type="text"
                  value={why3}
                  onChange={(e) => setWhy3(e.target.value)}
                  className="w-full p-2.5 border-2 border-black rounded-lg font-bold bg-white text-sm"
                />
              </div>

              <div>
                <label className="block font-black text-xs text-gray-700 mb-1">Why #4 (Management System Gap)</label>
                <input
                  type="text"
                  value={why4}
                  onChange={(e) => setWhy4(e.target.value)}
                  className="w-full p-2.5 border-2 border-black rounded-lg font-bold bg-white text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block font-black text-xs uppercase mb-1">Identified Root Cause (Clause 10.2)</label>
              <input
                type="text"
                value={rootCause}
                onChange={(e) => setRootCause(e.target.value)}
                className="w-full p-3 border-3 border-black rounded-xl font-bold bg-emerald-50"
              />
            </div>

            <div>
              <label className="block font-black text-xs uppercase mb-1">Corrective Action Plan (CAPA)</label>
              <textarea
                rows={2}
                value={correctiveAction}
                onChange={(e) => setCorrectiveAction(e.target.value)}
                className="w-full p-3 border-3 border-black rounded-xl font-bold bg-emerald-50"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-amber-400 hover:bg-amber-500 font-black text-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mt-2 active:translate-x-1 active:translate-y-1"
            >
              Submit CAPA & Verify Root Cause 🚀
            </button>
          </form>
        ) : (
          <div className="space-y-6 text-center py-6">
            <div className="w-20 h-20 bg-emerald-400 border-4 border-black rounded-2xl shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-4xl mx-auto">
              🏆
            </div>
            <h4 className="text-2xl font-black text-black">Corrective Action (CAPA) Successfully Logged!</h4>
            <div className="bg-amber-50 border-3 border-black p-4 rounded-xl text-left font-bold text-sm space-y-2">
              <p>📌 <strong>Incident:</strong> {incident}</p>
              <p>🎯 <strong>Root Cause:</strong> {rootCause}</p>
              <p>🛠️ <strong>Action Plan:</strong> {correctiveAction}</p>
            </div>
            <button
              onClick={() => setSubmitted(false)}
              className="px-6 py-3 bg-black text-amber-400 font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              Analyze Another Incident
            </button>
          </div>
        )}

        <div className="mt-8 text-right">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gray-200 text-black font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-300"
          >
            Close Analyzer
          </button>
        </div>
      </div>
    </div>
  );
};
