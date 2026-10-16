import React, { useState } from 'react';
import { EssentialEightControl, MaturityLevel } from '../types';
import { Activity, ShieldCheck, AlertCircle, Zap, ChevronRight } from 'lucide-react';

const E8_CONTROLS_LIST: EssentialEightControl[] = [
  'Application Control',
  'Patch Applications',
  'Configure Microsoft Office Macro Settings',
  'User Application Hardening',
  'Restrict Administrative Privileges',
  'Patch Operating Systems',
  'Multi-Factor Authentication',
  'Regular Backups'
];

export const E8Calculator: React.FC = () => {
  const [e8Levels, setE8Levels] = useState<Record<EssentialEightControl, MaturityLevel>>({
    'Application Control': 'ML1',
    'Patch Applications': 'ML2',
    'Configure Microsoft Office Macro Settings': 'ML2',
    'User Application Hardening': 'ML1',
    'Restrict Administrative Privileges': 'ML2',
    'Patch Operating Systems': 'ML2',
    'Multi-Factor Authentication': 'ML2',
    'Regular Backups': 'ML3'
  });

  const handleLevelChange = (control: EssentialEightControl, level: MaturityLevel) => {
    setE8Levels(prev => ({ ...prev, [control]: level }));
  };

  // The overall Essential Eight Maturity Level is determined by the LOWEST maturity level across all 8 controls (per ACSC methodology)
  const getOverallMaturity = (): MaturityLevel => {
    const levels = Object.values(e8Levels);
    if (levels.includes('ML0')) return 'ML0';
    if (levels.includes('ML1')) return 'ML1';
    if (levels.includes('ML2')) return 'ML2';
    return 'ML3';
  };

  const overallML = getOverallMaturity();

  return (
    <div className="max-w-5xl mx-auto py-6 px-4">
      {/* Title Header */}
      <div className="bg-slate-900 text-white comic-border-lg rounded-2xl p-6 mb-6 shadow-xl bg-halftone-yellow">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black comic-border">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-amber-400">
              ACSC Essential Eight Maturity Level Evaluator
            </h2>
            <p className="text-slate-300 text-xs md:text-sm font-medium">
              Assess an Australian organization across the 8 mitigation strategies. Remember ACSC Rule: Overall system maturity equals the LOWEST maturity level achieved!
            </p>
          </div>
        </div>
      </div>

      {/* Overall Score Badge Banner */}
      <div className={`p-6 rounded-2xl comic-border-lg mb-8 shadow-xl text-slate-950 ${
        overallML === 'ML3'
          ? 'bg-emerald-400 border-slate-900'
          : overallML === 'ML2'
          ? 'bg-amber-400 border-slate-900'
          : overallML === 'ML1'
          ? 'bg-cyan-400 border-slate-900'
          : 'bg-rose-400 border-slate-900'
      }`}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-slate-900 mb-1">
              Overall Calculated ACSC System Maturity Rating:
            </div>
            <div className="text-3xl md:text-4xl font-black tracking-tight">
              {overallML === 'ML3' && '🌟 MATURITY LEVEL 3 (Gold Standard - Defends Against Advanced Threats)'}
              {overallML === 'ML2' && '⚡ MATURITY LEVEL 2 (Solid Protection - Defends Against Higher Tradecraft)'}
              {overallML === 'ML1' && '🛡️ MATURITY LEVEL 1 (Basic Baseline - Defends Against Cybercriminals)'}
              {overallML === 'ML0' && '⚠️ MATURITY LEVEL 0 (Critical Vulnerabilities Found - High Risk)'}
            </div>
          </div>
          <div className="bg-white px-5 py-3 rounded-xl border-3 border-slate-900 font-black text-2xl comic-border">
            {overallML}
          </div>
        </div>
      </div>

      {/* Controls Evaluator Grid */}
      <div className="bg-white comic-border-lg rounded-2xl p-6 shadow-xl mb-6">
        <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider mb-4">
          Evaluate Individual Essential Eight Strategies:
        </h3>

        <div className="space-y-4">
          {E8_CONTROLS_LIST.map((control) => {
            const currentLevel = e8Levels[control];

            return (
              <div
                key={control}
                className="p-4 rounded-xl border-2 border-slate-900 bg-slate-50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm"
              >
                <div>
                  <h4 className="font-black text-slate-900 text-base">{control}</h4>
                  <p className="text-xs text-slate-600 font-medium mt-0.5">
                    Target ACSC maturity controls for {control}
                  </p>
                </div>

                {/* Level Toggle Buttons */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {(['ML0', 'ML1', 'ML2', 'ML3'] as MaturityLevel[]).map((level) => (
                    <button
                      key={level}
                      onClick={() => handleLevelChange(control, level)}
                      className={`px-3 py-1.5 rounded-lg border-2 text-xs font-black transition-all cursor-pointer ${
                        currentLevel === level
                          ? level === 'ML3'
                            ? 'bg-emerald-500 text-slate-950 border-slate-900 shadow-[2px_2px_0px_#0f172a]'
                            : level === 'ML2'
                            ? 'bg-amber-400 text-slate-950 border-slate-900 shadow-[2px_2px_0px_#0f172a]'
                            : level === 'ML1'
                            ? 'bg-cyan-400 text-slate-950 border-slate-900 shadow-[2px_2px_0px_#0f172a]'
                            : 'bg-rose-500 text-white border-slate-900 shadow-[2px_2px_0px_#0f172a]'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
