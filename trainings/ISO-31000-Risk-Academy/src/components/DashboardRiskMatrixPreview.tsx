import React, { useState } from 'react';
import { Shield, AlertTriangle, Zap, Check } from 'lucide-react';
import { soundFX } from '../utils/sound';

export const DashboardRiskMatrixPreview: React.FC = () => {
  const [selectedCell, setSelectedCell] = useState<{ l: number; i: number } | null>({ l: 4, i: 5 });

  const getScoreColor = (score: number) => {
    if (score >= 15) return 'bg-rose-400 text-slate-900';
    if (score >= 8) return 'bg-amber-300 text-slate-900';
    return 'bg-emerald-300 text-slate-900';
  };

  const matrix = [
    [1, 2, 3, 4, 5],
    [2, 4, 6, 8, 10],
    [3, 6, 9, 12, 15],
    [4, 8, 12, 16, 20],
    [5, 10, 15, 20, 25]
  ];

  return (
    <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_#0f172a] space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-amber-400 rounded-xl border-3 border-slate-900 flex items-center justify-center shadow-[2px_2px_0px_0px_#0f172a]">
            <Shield className="w-5 h-5 text-slate-900" />
          </div>
          <div>
            <h3 className="font-black text-slate-900 font-mono text-base uppercase">ISO 31000 Live Risk Matrix</h3>
            <p className="text-xs text-slate-500 font-medium">Interactive 5x5 Likelihood vs Impact Matrix</p>
          </div>
        </div>
        <span className="bg-slate-900 text-amber-400 text-xs font-mono font-black px-2.5 py-1 rounded-lg">
          Clause 6.4
        </span>
      </div>

      <div className="grid grid-cols-6 gap-1 bg-slate-900 p-2 rounded-2xl border-3 border-slate-900 text-center text-xs font-mono font-black text-white">
        <div className="flex items-center justify-center text-[10px] text-amber-400">Imp\Lik</div>
        <div>1</div>
        <div>2</div>
        <div>3</div>
        <div>4</div>
        <div>5</div>

        {[1, 2, 3, 4, 5].map((impactRow) => (
          <React.Fragment key={impactRow}>
            <div className="flex items-center justify-center text-[10px] text-amber-400 font-bold">L{impactRow}</div>
            {[1, 2, 3, 4, 5].map((likelihoodCol) => {
              const score = impactRow * likelihoodCol;
              const isSelected = selectedCell?.l === likelihoodCol && selectedCell?.i === impactRow;

              return (
                <button
                  key={likelihoodCol}
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedCell({ l: likelihoodCol, i: impactRow });
                  }}
                  className={`h-10 rounded-lg flex items-center justify-center text-xs font-black transition-transform hover:scale-105 border-2 border-slate-900 ${getScoreColor(
                    score
                  )} ${isSelected ? 'ring-4 ring-white' : ''}`}
                  title={`Impact ${impactRow} x Likelihood ${likelihoodCol} = Score ${score}`}
                >
                  {score}
                </button>
              );
            })}
          </React.Fragment>
        ))}
      </div>

      {selectedCell && (
        <div className="bg-amber-50 border-2 border-slate-900 p-3 rounded-xl flex items-center justify-between text-xs font-mono">
          <div>
            <span className="font-black text-slate-900">Selected Risk Level:</span>{' '}
            <span className="text-amber-800 font-bold">
              Score {selectedCell.l * selectedCell.i} ({selectedCell.l * selectedCell.i >= 15 ? 'Critical Risk' : selectedCell.l * selectedCell.i >= 8 ? 'Moderate Risk' : 'Low Risk'})
            </span>
          </div>
          <span className="text-[10px] font-bold text-slate-600">Clause 6.5 Treatment Required</span>
        </div>
      )}
    </div>
  );
};
