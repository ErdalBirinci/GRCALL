import React from 'react';
import { AlertOctagon, Zap } from 'lucide-react';

interface CrisisModalProps {
  crisis: {
    title: string;
    description: string;
    impact: string;
    solution: string;
  } | null;
  onResolve: () => void;
}

export const CrisisModal: React.FC<CrisisModalProps> = ({ crisis, onResolve }) => {
  if (!crisis) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-red-100 border-4 border-black max-w-xl w-full p-6 shadow-[10px_10px_0_0_rgba(0,0,0,1)] space-y-4 relative animate-bounce-short">
        <div className="absolute -top-4 -left-4 bg-red-600 text-white font-black px-4 py-1.5 border-2 border-black uppercase text-xs rotate-[-3deg] shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-center gap-1">
          <AlertOctagon className="w-4 h-4" /> FLASH CRISIS ALERT!
        </div>

        <div className="pt-2">
          <h3 className="text-2xl font-black uppercase text-red-900">{crisis.title}</h3>
          <p className="text-sm font-bold text-gray-900 mt-2 bg-white border-2 border-black p-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
            {crisis.description}
          </p>
        </div>

        <div className="space-y-2 text-xs font-bold text-gray-800">
          <div className="bg-amber-200 border-2 border-black p-3 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <span className="font-black text-red-800 uppercase block mb-1">Impact:</span>
            {crisis.impact}
          </div>
          <div className="bg-emerald-200 border-2 border-black p-3 shadow-[2px_2px_0_0_rgba(255,255,0,1)]">
            <span className="font-black text-emerald-950 uppercase block mb-1">Recommended GRC Response:</span>
            {crisis.solution}
          </div>
        </div>

        <button
          onClick={onResolve}
          className="w-full bg-black text-yellow-300 py-3 border-2 border-black font-black uppercase text-sm shadow-[4px_4px_0_0_rgba(255,255,0,1)] hover:bg-gray-800 cursor-pointer flex items-center justify-center gap-2"
        >
          <Zap className="w-5 h-5 text-yellow-300" /> Acknowledge & Implement Response
        </button>
      </div>
    </div>
  );
};
