import React from 'react';
import { X, BookOpen, Download } from 'lucide-react';

interface PocketHandbookModalProps {
  onClose: () => void;
}

export const PocketHandbookModal: React.FC<PocketHandbookModalProps> = ({ onClose }) => {
  const handbookClauses = [
    { num: 'Clause 4', name: 'Context & Scope', summary: 'Understand internal/external issues, interested parties, and set OH&S physical boundaries.' },
    { num: 'Clause 5', name: 'Leadership & Workers', summary: 'Top management accountability, OH&S policy commitments, and worker consultation & participation.' },
    { num: 'Clause 6', name: 'Planning & Risks', summary: 'Proactive hazard identification, risk evaluation (Likelihood x Severity), and legal requirements.' },
    { num: 'Clause 7', name: 'Support', summary: 'Adequate resources, worker competence, awareness training, communication, and documented info control.' },
    { num: 'Clause 8', name: 'Operation', summary: 'Hierarchy of controls (Elimination to PPE), Management of Change (MoC), contractors, and emergency drills.' },
    { num: 'Clause 9', name: 'Evaluation', summary: 'Leading/lagging indicators, legal compliance checks, internal audits, and top management reviews.' },
    { num: 'Clause 10', name: 'Improvement', summary: 'Incident response, root cause analysis (5 Whys), corrective actions, and continual improvement.' }
  ];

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
            📖
          </div>
          <div>
            <h3 className="text-2xl font-black text-black">ISO 45001 Pocket Handbook</h3>
            <p className="text-xs font-bold text-gray-600">Comprehensive Summary of All 7 Core Clauses (4 to 10)</p>
          </div>
        </div>

        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          {handbookClauses.map((c, i) => (
            <div key={i} className="bg-amber-50 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex justify-between items-center mb-1">
                <span className="bg-black text-amber-400 px-3 py-0.5 rounded font-black text-xs">
                  {c.num}
                </span>
                <span className="font-black text-sm text-gray-900">{c.name}</span>
              </div>
              <p className="text-xs md:text-sm font-bold text-gray-800 mt-2">{c.summary}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-between items-center">
          <button
            onClick={() => alert('Pocket handbook downloaded successfully as a printable PDF guide!')}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-400 hover:bg-emerald-500 text-black font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1"
          >
            <Download className="w-5 h-5" /> Download Handbook PDF
          </button>

          <button
            onClick={onClose}
            className="px-6 py-3 bg-black text-amber-400 font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:bg-gray-800"
          >
            Close Handbook
          </button>
        </div>
      </div>
    </div>
  );
};
