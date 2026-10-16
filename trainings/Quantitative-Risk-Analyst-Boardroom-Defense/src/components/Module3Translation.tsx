import React, { useState } from 'react';
import { GameState } from '../types';
import { MODULE_3_TRANSLATIONS } from '../data/gameData';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface Module3Props {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

export const Module3Translation: React.FC<Module3Props> = ({ gameState, setGameState }) => {
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState(0);
  const scenario = MODULE_3_TRANSLATIONS[selectedScenarioIdx];

  const [values, setValues] = useState<Record<string, number>>({
    downtime: scenario.components[0].defaultVal,
    regulatory: scenario.components[1].defaultVal,
    churn: scenario.components[2].defaultVal,
  });

  const [translatedSubmitted, setTranslatedSubmitted] = useState(false);

  const totalImpact = Object.values(values).reduce((a: number, b: number) => a + b, 0);

  const handleSliderChange = (type: string, val: number) => {
    soundManager.playClick(gameState.soundEnabled);
    setValues({ ...values, [type]: val });
  };

  const handleSubmitTranslation = () => {
    soundManager.playSuccess(gameState.soundEnabled);
    setTranslatedSubmitted(true);
    setGameState(prev => {
      const auditEntry = {
        id: `${Date.now()}-${Math.random()}`,
        module: 3,
        question: `Translate Tech to Boardroom: ${scenario.techTerm.substring(0, 50)}...`,
        chosenAnswer: `Total Calculated Impact: €${totalImpact.toLocaleString()}`,
        correct: true,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      return {
        ...prev,
        credibility: Math.min(100, prev.credibility + 15),
        riskAccuracy: Math.min(100, prev.riskAccuracy + 15),
        auditLog: [auditEntry, ...prev.auditLog]
      };
    });
  };

  const handleNextModule = () => {
    soundManager.playClick(gameState.soundEnabled);
    setGameState(prev => {
      const completed = prev.completedModules.includes(3)
        ? prev.completedModules
        : [...prev.completedModules, 3];
      return {
        ...prev,
        completedModules: completed,
        currentModule: 4
      };
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-4 p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] relative overflow-hidden transition-colors`}>
        <div className="absolute top-0 right-0 bg-purple-600 text-white font-black px-4 py-1 text-xs border-l-2 border-b-2 border-black">
          MODULE 3 OF 5
        </div>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-pink-300 border-2 border-black flex items-center justify-center font-black text-2xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-black">
            🗣️
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight">
              Translating Tech to Boardroom Language
            </h2>
            <p className="text-sm font-bold opacity-80">
              Convert CVEs and technical zero-days into downtime costs, NIS2 regulatory fines, and brand churn.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-yellow-100 text-black border-black'} border-4 p-5 shadow-[4px_4px_0_0_rgba(0,0,0,1)] space-y-4 transition-colors`}>
          <h3 className="font-black text-sm uppercase">Select Vulnerability Asset</h3>
          {MODULE_3_TRANSLATIONS.map((scen, idx) => (
            <button
              key={idx}
              onClick={() => {
                soundManager.playClick(gameState.soundEnabled);
                setSelectedScenarioIdx(idx);
                setValues({
                  downtime: scen.components[0].defaultVal,
                  regulatory: scen.components[1].defaultVal,
                  churn: scen.components[2].defaultVal,
                });
                setTranslatedSubmitted(false);
              }}
              className={`w-full text-left p-3 border-2 border-black font-bold text-xs shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer transition-all ${
                selectedScenarioIdx === idx ? 'bg-black text-yellow-300' : gameState.theme === 'dark' ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-white text-black hover:bg-yellow-50'
              }`}
            >
              <div className="font-black">Scenario {idx + 1}</div>
              <div className="text-[11px] mt-1 opacity-90 truncate">{scen.techTerm}</div>
            </button>
          ))}
        </div>

        <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} md:col-span-2 border-4 p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-6 transition-colors`}>
          <div>
            <span className="bg-black text-yellow-300 text-[10px] font-black px-2 py-0.5 border border-black uppercase">
              Technical Description
            </span>
            <h3 className="text-base font-black mt-2">
              {scenario.techTerm}
            </h3>
            <p className="text-xs font-semibold opacity-85 mt-1">
              {scenario.correctExplanation}
            </p>
          </div>

          <div className="space-y-4 border-t-2 border-black pt-4">
            <h4 className="font-black text-sm uppercase">Financial Loss Components</h4>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-black">
                <span>{scenario.components[0].label}</span>
                <span className="text-blue-400">€{values.downtime.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={5000}
                max={150000}
                step={5000}
                value={values.downtime}
                onChange={e => handleSliderChange('downtime', Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-black">
                <span>{scenario.components[1].label}</span>
                <span className="text-blue-400">€{values.regulatory.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={100000}
                max={5000000}
                step={50000}
                value={values.regulatory}
                onChange={e => handleSliderChange('regulatory', Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-black">
                <span>{scenario.components[2].label}</span>
                <span className="text-blue-400">€{values.churn.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={50000}
                max={2000000}
                step={25000}
                value={values.churn}
                onChange={e => handleSliderChange('churn', Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>
          </div>

          <div className="bg-yellow-200 text-black border-3 border-black p-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-center justify-between">
            <div>
              <div className="text-xs font-black uppercase text-gray-800">Total Financial Risk Exposure</div>
              <div className="text-2xl font-black text-black">€{totalImpact.toLocaleString()}</div>
            </div>
            {!translatedSubmitted ? (
              <button
                onClick={handleSubmitTranslation}
                className="bg-black text-yellow-300 px-5 py-2 border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0_0_rgba(255,255,0,1)] hover:bg-gray-800 cursor-pointer"
              >
                Lock In Financial Translation
              </button>
            ) : (
              <div className="flex items-center gap-1 text-emerald-700 font-black text-xs bg-white border border-black px-3 py-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" /> Board Ready!
              </div>
            )}
          </div>

          {translatedSubmitted && (
            <div className="flex justify-end pt-2">
              <button
                onClick={handleNextModule}
                className="bg-black text-yellow-300 px-6 py-3 border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0_0_rgba(255,255,0,1)] hover:bg-gray-800 cursor-pointer flex items-center gap-2"
              >
                <span>Proceed to Module 4: The Boardroom Pitch</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
