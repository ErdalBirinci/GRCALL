import React from 'react';

interface MaturityRoadmapProps {
  percentage: number;
}

const levels = [
  { label: 'Initial', range: [0, 20] },
  { label: 'Managed', range: [21, 40] },
  { label: 'Defined', range: [41, 60] },
  { label: 'Quantitatively Managed', range: [61, 80] },
  { label: 'Optimizing', range: [81, 100] },
];

export const MaturityRoadmap = ({ percentage }: MaturityRoadmapProps) => {
  const currentLevelIndex = levels.findIndex(lvl => percentage >= lvl.range[0] && percentage <= lvl.range[1]);
  const activeLevel = currentLevelIndex === -1 ? 0 : currentLevelIndex;

  return (
    <div className="bg-white p-6 rounded-xl border-[3px] border-[#0f172a] shadow-[5px_5px_0px_#0f172a]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <span className="text-[10px] font-bold font-heading text-white bg-[#ef4444] border border-[#0f172a] px-2 py-0.5 rounded uppercase">
            PROGRESSION MAP
          </span>
          <h3 className="text-xl font-bold font-heading text-[#0f172a] mt-1">ISO 42001 MATURITY LEVEL</h3>
        </div>
        <span className="text-xs font-bold font-heading text-[#0f172a] bg-[#facc15] border-[2px] border-[#0f172a] px-3 py-1 rounded-lg shadow-[2px_2px_0px_#0f172a] uppercase">
          LEVEL: {levels[activeLevel].label}
        </span>
      </div>
      <div className="flex justify-between items-center relative py-2">
        <div className="absolute top-1/2 left-0 right-0 h-3 bg-slate-200 border-[2px] border-[#0f172a] -translate-y-1/2 z-0 rounded-full" />
        <div 
          className="absolute top-1/2 left-0 h-3 bg-[#06b6d4] border-[2px] border-[#0f172a] -translate-y-1/2 z-0 transition-all duration-500 rounded-full" 
          style={{ width: `${(Math.max(0, activeLevel) / (levels.length - 1)) * 100}%` }}
        />
        {levels.map((lvl, index) => (
          <div key={lvl.label} className="relative z-10 flex flex-col items-center gap-2">
            <div className={`w-8 h-8 rounded-xl border-[2px] border-[#0f172a] flex items-center justify-center font-bold font-heading shadow-[2px_2px_0px_#0f172a] transition-all ${index <= activeLevel ? 'bg-[#facc15] text-[#0f172a] scale-110' : 'bg-slate-100 text-slate-400'}`}>
              {index + 1}
            </div>
            <span className={`text-xs font-bold text-center max-w-[80px] ${index <= activeLevel ? 'text-[#0f172a]' : 'text-slate-400'}`}>{lvl.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

