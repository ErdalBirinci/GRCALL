import React, { useState } from 'react';
import { INVENTORY_ITEMS } from '../data/simulationData';
import { InventoryItem } from '../types';
import { BarChart2, CheckCircle2, AlertTriangle, RefreshCw, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface InventoryMiniGameProps {
  onPassGame: () => void;
  onBackToDashboard: () => void;
}

export const InventoryMiniGame: React.FC<InventoryMiniGameProps> = ({
  onPassGame,
  onBackToDashboard
}) => {
  const [userCategorizations, setUserCategorizations] = useState<Record<string, 'Scope 1' | 'Scope 2' | 'Scope 3' | 'Excluded'>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelectCategory = (itemId: string, cat: 'Scope 1' | 'Scope 2' | 'Scope 3' | 'Excluded') => {
    if (submitted) return;
    setUserCategorizations(prev => ({ ...prev, [itemId]: cat }));
  };

  const allAssigned = INVENTORY_ITEMS.every(item => userCategorizations[item.id]);

  const handleSubmit = () => {
    setSubmitted(true);
    const correctCount = INVENTORY_ITEMS.filter(item => userCategorizations[item.id] === item.correctCategory).length;
    if (correctCount >= INVENTORY_ITEMS.length - 1) {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      onPassGame();
    }
  };

  const handleReset = () => {
    setUserCategorizations({});
    setSubmitted(false);
  };

  const correctCount = INVENTORY_ITEMS.filter(item => userCategorizations[item.id] === item.correctCategory).length;
  const isPassed = correctCount >= INVENTORY_ITEMS.length - 1;

  // Calculate total tCO2e of correctly categorized items
  const totalAssignedFootprint = INVENTORY_ITEMS.reduce((sum, item) => {
    if (userCategorizations[item.id] === item.correctCategory) {
      return sum + item.tCo2e;
    }
    return sum;
  }, 0);

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 font-sans">
      <div className="bg-amber-50 border-4 border-black rounded-2xl shadow-[8px_8px_0_0_#000] p-6 sm:p-8 relative">
        
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-3 border-black pb-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-emerald-600 text-white border-2 border-black px-3 py-0.5 text-xs font-black uppercase">
                ISO 14064-1 Practical Lab
              </span>
              <span className="bg-yellow-400 text-black border-2 border-black px-3 py-0.5 text-xs font-black uppercase">
                Inventory Builder
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-black">
              EcoCorp Carbon Footprint Classifier
            </h2>
          </div>
          <button
            onClick={onBackToDashboard}
            className="bg-white hover:bg-gray-100 text-black font-black px-4 py-2 border-2 border-black rounded-lg shadow-[3px_3px_0_0_#000] text-sm uppercase"
          >
            ← Back to Curriculum
          </button>
        </div>

        <p className="text-gray-800 font-bold mb-6 text-base">
          🕵️‍♀️ <strong>Mission:</strong> EcoCorp needs to report its annual greenhouse gas inventory under ISO 14064-1. Read each emission source description below and classify it correctly into <strong>Scope 1</strong>, <strong>Scope 2</strong>, <strong>Scope 3</strong>, or <strong>Excluded</strong>.
        </p>

        {/* Inventory Items List */}
        <div className="space-y-6 mb-8">
          {INVENTORY_ITEMS.map((item, idx) => {
            const currentChoice = userCategorizations[item.id];
            const isCorrect = submitted && currentChoice === item.correctCategory;
            const isWrong = submitted && currentChoice && currentChoice !== item.correctCategory;

            return (
              <div 
                key={item.id} 
                className={`p-5 border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] bg-white transition-all ${
                  isCorrect ? 'border-l-8 border-l-emerald-600 bg-emerald-50/50' : isWrong ? 'border-l-8 border-l-rose-600 bg-rose-50/50' : ''
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                  <div>
                    <span className="text-xs font-black bg-black text-yellow-300 px-2 py-0.5 rounded uppercase">
                      Source #{idx + 1} • {item.tCo2e} tCO2e
                    </span>
                    <h3 className="text-lg font-black text-black mt-1">{item.sourceName}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold bg-amber-200 border border-black px-2.5 py-1 rounded">
                      Impact: {item.tCo2e} tCO2e
                    </span>
                  </div>
                </div>

                <p className="text-sm font-semibold text-gray-700 mb-4">
                  {item.description}
                </p>

                {/* Category Selection Buttons */}
                <div className="flex flex-wrap gap-2">
                  {(['Scope 1', 'Scope 2', 'Scope 3', 'Excluded'] as const).map(cat => {
                    const isSelected = currentChoice === cat;
                    return (
                      <button
                        key={cat}
                        disabled={submitted}
                        onClick={() => handleSelectCategory(item.id, cat)}
                        className={`px-4 py-2 border-2 border-black rounded-lg font-black text-xs uppercase shadow-[2px_2px_0_0_#000] transition-all ${
                          isSelected 
                            ? 'bg-yellow-400 text-black translate-x-[-1px] translate-y-[-1px] shadow-[3px_3px_0_0_#000]' 
                            : 'bg-white hover:bg-gray-100 text-gray-800'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-4 p-3 bg-white border-2 border-black rounded-lg text-xs font-semibold">
                    {isCorrect ? (
                      <div className="text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Correct! {item.explanation}
                      </div>
                    ) : (
                      <div className="text-rose-700 font-bold flex items-center gap-1">
                        <AlertTriangle className="w-4 h-4" /> Incorrect. Correct category is <span className="underline">{item.correctCategory}</span>. {item.explanation}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-3 border-black">
          <div className="font-black text-sm">
            Assigned: {Object.keys(userCategorizations).length} / {INVENTORY_ITEMS.length} sources
          </div>

          <div className="flex items-center gap-3">
            {submitted && (
              <button
                onClick={handleReset}
                className="bg-gray-200 hover:bg-gray-300 text-black font-black px-5 py-3 border-3 border-black rounded-xl shadow-[3px_3px_0_0_#000] flex items-center gap-2 uppercase text-sm"
              >
                <RefreshCw className="w-4 h-4" /> Reset Lab
              </button>
            )}

            {!submitted ? (
              <button
                disabled={!allAssigned}
                onClick={handleSubmit}
                className={`font-black px-8 py-3 border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] uppercase tracking-wider text-sm flex items-center gap-2 ${
                  allAssigned 
                    ? 'bg-yellow-400 hover:bg-yellow-500 cursor-pointer hover:translate-x-[-2px] hover:translate-y-[-2px]' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Verify Inventory Lab <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className={`p-4 border-3 border-black rounded-xl font-black text-sm ${
                isPassed ? 'bg-emerald-200 text-emerald-900' : 'bg-rose-200 text-rose-900'
              }`}>
                {isPassed ? `🏆 Lab Passed! Score: ${correctCount}/${INVENTORY_ITEMS.length} (${totalAssignedFootprint} tCO2e accounted)` : `❌ Score: ${correctCount}/${INVENTORY_ITEMS.length}. Try again to master the inventory!`}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
