import React, { useState } from 'react';
import { Wrench, CheckCircle2, RefreshCw } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface CapaMiniGameProps {
  onSuccess: () => void;
}

export const CapaMiniGame: React.FC<CapaMiniGameProps> = ({ onSuccess }) => {
  const [selectedCause, setSelectedCause] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(false);

  const options = [
    { id: 'opt1', text: 'Blame the night shift operator and give them a written warning.', isCorrect: false },
    { id: 'opt2', text: 'Investigate root cause: lubrication oil supplier changed viscosity grade without updating maintenance schedule.', isCorrect: true },
    { id: 'opt3', text: 'Buy a new factory building across town.', isCorrect: false },
    { id: 'opt4', text: 'Turn off the turbine alarm so nobody is bothered by the noise.', isCorrect: false }
  ];

  const handleSubmit = (id: string, isCorr: boolean) => {
    soundManager.playClick();
    setSelectedCause(id);
    setSubmitted(true);
    setCorrect(isCorr);

    if (isCorr) {
      soundManager.playSuccess();
      onSuccess();
    } else {
      soundManager.playError();
    }
  };

  return (
    <div className="bg-purple-50 border-3 border-black p-6 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-purple-400 border-2 border-black rounded-lg flex items-center justify-center text-white font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <Wrench className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-black text-lg text-black font-mono">ISO 55001 Clause 10.1: Root Cause & CAPA Analysis</h3>
          <p className="text-xs font-bold text-gray-700">Turbine #3 seized up due to bearing friction. What is the correct ISO 55001 Corrective Action approach?</p>
        </div>
      </div>

      <div className="space-y-3">
        {options.map((opt) => {
          const isSelected = selectedCause === opt.id;
          let btnStyle = 'bg-white hover:bg-gray-50 border-black';
          if (submitted) {
            if (opt.isCorrect) {
              btnStyle = 'bg-emerald-100 border-emerald-600 ring-2 ring-emerald-500';
            } else if (isSelected) {
              btnStyle = 'bg-red-100 border-red-600 ring-2 ring-red-500';
            } else {
              btnStyle = 'opacity-50 bg-gray-100 border-gray-400';
            }
          }

          return (
            <button
              key={opt.id}
              onClick={() => !submitted && handleSubmit(opt.id, opt.isCorrect)}
              disabled={submitted}
              className={`w-full text-left p-4 rounded-xl border-3 font-bold text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-between gap-3 cursor-pointer ${btnStyle}`}
            >
              <span>{opt.text}</span>
              {submitted && opt.isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />}
            </button>
          );
        })}
      </div>

      {submitted && (
        <div className={`p-4 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
          correct ? 'bg-emerald-100 text-emerald-900' : 'bg-red-100 text-red-900'
        }`}>
          <h4 className="font-black text-sm font-mono uppercase mb-1">
            {correct ? 'Correct Root Cause Analysis!' : 'Ineffective Corrective Action'}
          </h4>
          <p className="text-xs font-medium">
            {correct 
              ? 'Excellent! Clause 10.1 mandates identifying the true root cause and taking corrective action to eliminate the underlying source, preventing recurrence.' 
              : 'Blaming individuals or hiding symptoms does not fix the systemic root cause. Try again!'}
          </p>
          {!correct && (
            <button
              onClick={() => {
                setSubmitted(false);
                setSelectedCause(null);
              }}
              className="mt-3 bg-black text-white px-4 py-1.5 rounded-lg font-black text-xs border-2 border-black cursor-pointer flex items-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry CAPA</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
