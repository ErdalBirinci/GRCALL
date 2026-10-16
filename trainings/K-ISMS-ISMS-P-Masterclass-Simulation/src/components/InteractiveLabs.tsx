import React, { useState } from 'react';
import { PseudonymizationLab } from './labs/PseudonymizationLab';
import { RiskMatrixLab } from './labs/RiskMatrixLab';
import { IncidentSimulator } from './labs/IncidentSimulator';
import { Terminal, Shield, Sliders, Clock } from 'lucide-react';

interface InteractiveLabsProps {
  onLabComplete: (labName: string) => void;
}

export const InteractiveLabs: React.FC<InteractiveLabsProps> = ({ onLabComplete }) => {
  const [activeLab, setActiveLab] = useState<1 | 2 | 3>(1);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-2">
        <span className="bg-yellow-300 text-zinc-900 font-black px-3 py-1 text-xs uppercase tracking-widest border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] rounded">
          Interactive Compliance Sandboxes
        </span>
        <h2 className="text-2xl md:text-3xl font-black text-zinc-900 dark:text-zinc-100">
          K-ISMS-P Practical Engineering Labs
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Gain hands-on experience with real regulatory workflows: Pseudonymization under Data 3 Acts, Risk Matrix scoring, and the 72-hour PIPC breach reporting protocol.
        </p>

        {/* Lab Switcher Buttons */}
        <div className="flex items-center justify-center gap-3 pt-4 flex-wrap">
          <button
            onClick={() => setActiveLab(1)}
            className={`px-4 py-2 rounded-xl font-bold text-xs border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] transition-all flex items-center gap-2 ${
              activeLab === 1 ? 'bg-yellow-300 text-zinc-900 translate-y-0.5 shadow-none' : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200'
            }`}
          >
            <Shield className="w-4 h-4 text-emerald-600" /> Lab 1: Pseudonymization
          </button>
          <button
            onClick={() => setActiveLab(2)}
            className={`px-4 py-2 rounded-xl font-bold text-xs border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] transition-all flex items-center gap-2 ${
              activeLab === 2 ? 'bg-yellow-300 text-zinc-900 translate-y-0.5 shadow-none' : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200'
            }`}
          >
            <Sliders className="w-4 h-4 text-indigo-600" /> Lab 2: Risk Assessment Matrix
          </button>
          <button
            onClick={() => setActiveLab(3)}
            className={`px-4 py-2 rounded-xl font-bold text-xs border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] transition-all flex items-center gap-2 ${
              activeLab === 3 ? 'bg-yellow-300 text-zinc-900 translate-y-0.5 shadow-none' : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200'
            }`}
          >
            <Clock className="w-4 h-4 text-rose-600" /> Lab 3: 72h Breach Timer
          </button>
        </div>
      </div>

      <div className="pt-4">
        {activeLab === 1 && <PseudonymizationLab onComplete={() => onLabComplete('lab_1')} />}
        {activeLab === 2 && <RiskMatrixLab onComplete={() => onLabComplete('lab_2')} />}
        {activeLab === 3 && <IncidentSimulator onComplete={() => onLabComplete('lab_3')} />}
      </div>
    </div>
  );
};
