import React, { useState } from 'react';
import { GameState } from '../types';
import { MITIGATION_CATALOG } from '../data/gameData';
import { ShieldCheck, Award, CheckCircle2, RotateCcw, Trophy, Printer, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { soundManager } from '../utils/sound';
import { BadgeShowcase } from './BadgeShowcase';
import { ExportReportModal } from './ExportReportModal';

interface Module5Props {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
  onReset: () => void;
}

export const Module5Verification: React.FC<Module5Props> = ({ gameState, setGameState, onReset }) => {
  const [selectedMitigations, setSelectedMitigations] = useState<string[]>(['m1', 'm2']);
  const [verificationSubmitted, setVerificationSubmitted] = useState(gameState.gameCompleted);
  const [isExportOpen, setIsExportOpen] = useState(false);

  const totalSpent = selectedMitigations.reduce((acc, id) => {
    const item = MITIGATION_CATALOG.find(m => m.id === id);
    return acc + (item ? item.cost : 0);
  }, 0);

  const budgetRemaining = 100000 - totalSpent;

  const inherentALE = 1420000;
  const totalRiskReductionPct = selectedMitigations.reduce((acc, id) => {
    const item = MITIGATION_CATALOG.find(m => m.id === id);
    return acc + (item ? item.riskReductionPct : 0);
  }, 0);

  const cappedReduction = Math.min(92, totalRiskReductionPct);
  const residualALE = Math.round(inherentALE * (1 - cappedReduction / 100));

  const comparisonData = [
    { metric: 'Inherent Risk (Before)', ALE: inherentALE },
    { metric: 'Residual Risk (After)', ALE: residualALE },
  ];

  const handleToggleMitigation = (id: string) => {
    if (verificationSubmitted) return;
    soundManager.playClick(gameState.soundEnabled);
    const item = MITIGATION_CATALOG.find(m => m.id === id);
    if (!item) return;

    if (selectedMitigations.includes(id)) {
      setSelectedMitigations(selectedMitigations.filter(i => i !== id));
    } else {
      if (totalSpent + item.cost <= 100000) {
        setSelectedMitigations([...selectedMitigations, id]);
      }
    }
  };

  const handleVerify = () => {
    soundManager.playSuccess(gameState.soundEnabled);
    setVerificationSubmitted(true);
    setGameState(prev => ({
      ...prev,
      budgetRemaining: budgetRemaining,
      spentBudget: totalSpent,
      inventory: { ...prev.inventory, mitigationsPurchased: selectedMitigations },
      riskAccuracy: Math.min(100, prev.riskAccuracy + 20),
      credibility: Math.min(100, prev.credibility + 20),
      completedModules: prev.completedModules.includes(5) ? prev.completedModules : [...prev.completedModules, 5],
      gameCompleted: true
    }));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-4 p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] relative overflow-hidden transition-colors`}>
        <div className="absolute top-0 right-0 bg-emerald-600 text-white font-black px-4 py-1 text-xs border-l-2 border-b-2 border-black">
          MODULE 5 OF 5
        </div>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-green-300 border-2 border-black flex items-center justify-center font-black text-2xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-black">
            🛡️
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight">
              Risk Reduction Verification & Board Report
            </h2>
            <p className="text-sm font-bold opacity-80">
              Deploy your €100,000 budget across optimal mitigations and verify post-investment Annual Loss Expectancy reduction.
            </p>
          </div>
        </div>
      </div>

      {!gameState.gameCompleted ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-yellow-50 text-black border-black'} border-4 p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4 transition-colors`}>
            <div className="flex justify-between items-center border-b-2 border-black pb-2">
              <h3 className="font-black text-base uppercase">Select Mitigations (€100k Budget)</h3>
              <span className="bg-black text-yellow-300 px-3 py-1 text-xs font-black border border-black">
                Remaining: €{budgetRemaining.toLocaleString()}
              </span>
            </div>

            <div className="space-y-3">
              {MITIGATION_CATALOG.map((mit) => {
                const isSelected = selectedMitigations.includes(mit.id);
                return (
                  <div
                    key={mit.id}
                    onClick={() => handleToggleMitigation(mit.id)}
                    className={`border-3 border-black p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)] cursor-pointer transition-all ${
                      isSelected ? 'bg-emerald-200 text-black' : gameState.theme === 'dark' ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-white text-black hover:bg-yellow-50'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="font-black text-sm">{mit.name}</div>
                      <div className="bg-yellow-200 text-black border border-black px-2 py-0.5 text-xs font-black">
                        €{mit.cost.toLocaleString()}
                      </div>
                    </div>
                    <p className="text-xs font-semibold opacity-85 mt-1">{mit.description}</p>
                    <div className="mt-2 flex items-center gap-2 text-xs font-black text-blue-500">
                      <span>Risk Reduction: ~{mit.riskReductionPct}% ALE</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleVerify}
              disabled={selectedMitigations.length === 0}
              className="w-full bg-black text-yellow-300 py-3 border-2 border-black font-black uppercase text-sm shadow-[4px_4px_0_0_rgba(255,255,0,1)] hover:bg-gray-800 cursor-pointer flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-5 h-5 text-yellow-300" /> Verify Post-Investment Risk Posture
            </button>
          </div>

          <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-4 p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] flex flex-col justify-between transition-colors`}>
            <div className="space-y-4">
              <h3 className="font-black text-base uppercase border-b-2 border-black pb-2">
                ALE Reduction Forecast
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-red-100 text-black border-2 border-black p-3">
                  <div className="text-xs font-black uppercase text-gray-700">Inherent ALE</div>
                  <div className="text-xl font-black text-red-700">€{inherentALE.toLocaleString()}</div>
                </div>
                <div className="bg-emerald-100 text-black border-2 border-black p-3">
                  <div className="text-xs font-black uppercase text-gray-700">Residual ALE</div>
                  <div className="text-xl font-black text-emerald-700">€{residualALE.toLocaleString()}</div>
                </div>
              </div>

              <div className="h-56 w-full bg-white text-black border-2 border-black p-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonData}>
                    <XAxis dataKey="metric" tick={{ fontSize: 10, fontWeight: 'bold' }} />
                    <YAxis tick={{ fontSize: 10, fontWeight: 'bold' }} />
                    <Tooltip />
                    <Bar dataKey="ALE" fill="#10b981" stroke="#000" strokeWidth={2} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Certificate & Final Report Card */
        <div className="bg-white text-black border-4 border-black p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)] space-y-6">
          <div className="text-center border-b-4 border-black pb-6 space-y-2">
            <div className="inline-block bg-yellow-300 text-black border-2 border-black px-4 py-1 font-black uppercase text-xs shadow-[2px_2px_0_0_rgba(0,0,0,1)] rotate-[-1deg]">
              OFFICIAL GRC DIPLOMA & BOARD REPORT
            </div>
            <h3 className="text-3xl font-black uppercase tracking-tight text-black">
              Quantitative Risk Management Mastery
            </h3>
            <p className="text-xs font-bold text-gray-700">
              Certified Quantitative Risk Analyst (CQRA) • FAIR & NIST SP 800-30 Standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-emerald-100 border-3 border-black p-5 shadow-[4px_4px_0_0_rgba(0,0,0,1)] text-center">
              <Trophy className="w-10 h-10 text-amber-600 mx-auto mb-2" />
              <div className="text-xs font-black uppercase text-gray-700">Boardroom Credibility</div>
              <div className="text-3xl font-black text-emerald-900 mt-1">{gameState.credibility}%</div>
            </div>

            <div className="bg-blue-100 border-3 border-black p-5 shadow-[4px_4px_0_0_rgba(0,0,0,1)] text-center">
              <Award className="w-10 h-10 text-blue-600 mx-auto mb-2" />
              <div className="text-xs font-black uppercase text-gray-700">Risk Accuracy</div>
              <div className="text-3xl font-black text-blue-900 mt-1">{gameState.riskAccuracy}%</div>
            </div>

            <div className="bg-yellow-100 border-3 border-black p-5 shadow-[4px_4px_0_0_rgba(0,0,0,1)] text-center">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
              <div className="text-xs font-black uppercase text-gray-700">Residual ALE Reduced</div>
              <div className="text-2xl font-black text-black mt-1">€{(inherentALE - residualALE).toLocaleString()} Saved</div>
            </div>
          </div>

          <BadgeShowcase gameState={gameState} />

          <div className="bg-gray-50 border-3 border-black p-5">
            <h4 className="font-black text-sm uppercase text-black mb-3">Executive Deployment Summary:</h4>
            <ul className="list-disc list-inside text-xs font-bold text-gray-800 space-y-1">
              <li>Successfully abandoned subjective 5x5 red/yellow/green heatmaps for Open FAIR probability modeling.</li>
              <li>Calculated Loss Event Frequency (LEF) and Probable Loss Magnitude (PLM) with Monte Carlo percentiles.</li>
              <li>Successfully defended €100,000 budget against CFO insurance arguments and CEO skepticism in Boardroom.</li>
              <li>Allocated capital to optimal mitigations, achieving a verifiable residual risk reduction of €{(inherentALE - residualALE).toLocaleString()}.</li>
            </ul>
          </div>

          <div className="flex flex-wrap justify-end gap-4 pt-4 border-t-2 border-black">
            <button
              onClick={() => {
                soundManager.playClick(gameState.soundEnabled);
                setIsExportOpen(true);
              }}
              className="bg-purple-300 text-black px-6 py-3 border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-purple-400 cursor-pointer flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> Export Report (JSON/CSV)
            </button>
            <button
              onClick={() => {
                soundManager.playClick(gameState.soundEnabled);
                window.print();
              }}
              className="bg-blue-400 text-black px-6 py-3 border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-blue-500 cursor-pointer flex items-center gap-2"
            >
              <Printer className="w-4 h-4" /> Print / Save PDF Report
            </button>
            <button
              onClick={() => {
                soundManager.playClick(gameState.soundEnabled);
                onReset();
              }}
              className="bg-yellow-300 text-black px-6 py-3 border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-yellow-400 cursor-pointer flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" /> Restart Simulation
            </button>
          </div>
        </div>
      )}

      <ExportReportModal isOpen={isExportOpen} onClose={() => setIsExportOpen(false)} gameState={gameState} />
    </div>
  );
};
