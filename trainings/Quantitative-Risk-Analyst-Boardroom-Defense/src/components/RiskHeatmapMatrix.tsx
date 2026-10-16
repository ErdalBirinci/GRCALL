import React, { useState } from 'react';
import { GameState } from '../types';
import { soundManager } from '../utils/sound';
import { AlertTriangle, Info } from 'lucide-react';

interface RiskHeatmapMatrixProps {
  gameState: GameState;
}

export const RiskHeatmapMatrix: React.FC<RiskHeatmapMatrixProps> = ({ gameState }) => {
  const [selectedCell, setSelectedCell] = useState<{ impact: number; likelihood: number; label: string; count: number } | null>({
    impact: 4,
    likelihood: 4,
    label: 'High (Red) Zone - Conflates Frequency & Magnitude',
    count: 12
  });

  const matrixData = [
    [
      { level: 'Medium', color: 'bg-amber-300', count: 2, label: 'Low Impact, Low Freq' },
      { level: 'Medium', color: 'bg-amber-300', count: 3, label: 'Medium Impact, Low Freq' },
      { level: 'High', color: 'bg-red-400', count: 4, label: 'High Impact, Low Freq (Tail Risk)' },
    ],
    [
      { level: 'Low', color: 'bg-emerald-300', count: 4, label: 'Low Impact, Med Freq' },
      { level: 'Medium', color: 'bg-amber-300', count: 6, label: 'Medium Impact, Med Freq' },
      { level: 'High', color: 'bg-red-400', count: 7, label: 'High Impact, Med Freq' },
    ],
    [
      { level: 'Low', color: 'bg-emerald-300', count: 8, label: 'Low Impact, High Freq' },
      { level: 'Medium', color: 'bg-amber-300', count: 5, label: 'Medium Impact, High Freq' },
      { level: 'High', color: 'bg-red-400', count: 12, label: 'Traditional 5x5 Conflation Trap (12 Risks Here!)' },
    ],
  ];

  const handleCellClick = (rowIdx: number, colIdx: number, cell: typeof matrixData[0][0]) => {
    soundManager.playClick(gameState.soundEnabled);
    setSelectedCell({ impact: colIdx + 1, likelihood: rowIdx + 1, label: cell.label, count: cell.count });
  };

  return (
    <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-4 p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4`}>
      <div className="flex items-center justify-between border-b-2 border-black pb-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          <h3 className="font-black text-base uppercase">Interactive 5x5 Qualitative Heatmap Analysis</h3>
        </div>
        <span className="bg-yellow-200 text-black px-2 py-0.5 text-xs font-black border border-black">
          Why Heatmaps Fail
        </span>
      </div>

      <p className="text-xs font-semibold opacity-90">
        Click any cell in the traditional 5x5 matrix to inspect why ordinal guesswork groups disparate risks into identical 'Red' buckets without financial context.
      </p>

      <div className="grid grid-cols-4 gap-2 text-center text-xs font-black">
        <div className="p-2 bg-black text-yellow-300 border border-black">Likelihood \ Impact</div>
        <div className="p-2 bg-gray-200 text-black border border-black">Low Impact</div>
        <div className="p-2 bg-gray-200 text-black border border-black">Medium Impact</div>
        <div className="p-2 bg-gray-200 text-black border border-black">High Impact</div>

        {matrixData.map((row, rIdx) => (
          <React.Fragment key={rIdx}>
            <div className="p-2 bg-gray-200 text-black border border-black font-bold flex items-center justify-center">
              {rIdx === 0 ? 'Low Freq' : rIdx === 1 ? 'Med Freq' : 'High Freq'}
            </div>
            {row.map((cell, cIdx) => (
              <button
                key={cIdx}
                onClick={() => handleCellClick(rIdx, cIdx, cell)}
                className={`${cell.color} border-2 border-black p-4 font-black cursor-pointer hover:scale-105 transition-transform flex flex-col items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)]`}
              >
                <span className="text-lg">{cell.count}</span>
                <span className="text-[10px] uppercase opacity-90">{cell.level}</span>
              </button>
            ))}
          </React.Fragment>
        ))}
      </div>

      {selectedCell && (
        <div className="bg-yellow-100 text-black border-3 border-black p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-black uppercase text-gray-900">Cell Inspection Report:</div>
            <div className="text-xs font-bold text-black mt-1">
              {selectedCell.label} ({selectedCell.count} risks assigned to this exact box).
            </div>
            <p className="text-[11px] font-semibold text-gray-800 mt-1">
              Flaw: Ordinal numbers (1-5) cannot be added or multiplied mathematically. Treating 12 risks as identical 'High' prevents CFO capital prioritization.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
