import React from 'react';
import { GameStats } from '../types';
import { ShieldCheck, Zap, Euro, Check } from 'lucide-react';
import { soundManager } from './SoundEffects';

interface ResourceShopBarProps {
  stats: GameStats;
  onUpdateStats: (newStats: Partial<GameStats>) => void;
}

export const ResourceShopBar: React.FC<ResourceShopBarProps> = ({ stats, onUpdateStats }) => {
  const upgrades = [
    {
      id: 'legal_counsel',
      name: 'Hire EU Legal Counsel',
      cost: 2.0,
      complianceBonus: +15,
      speedBonus: -5,
      desc: 'Expert Brussels regulatory lawyers review all pipeline systems.',
    },
    {
      id: 'automated_audit',
      name: 'Automated Bias Audit Suite',
      cost: 1.5,
      complianceBonus: +10,
      speedBonus: +10,
      desc: 'Deploy automated AI fairness toolkits across datasets.',
    },
  ];

  const handleBuy = (upgrade: typeof upgrades[0]) => {
    if (stats.purchasedUpgrades.includes(upgrade.id)) return;
    if (stats.budget < upgrade.cost) {
      alert('Insufficient Budget Reserve! You cannot afford this compliance upgrade.');
      soundManager.playError();
      return;
    }

    soundManager.playSuccess();
    const newBudget = stats.budget - upgrade.cost;
    const newCompliance = Math.min(100, stats.complianceRating + upgrade.complianceBonus);
    const newSpeed = Math.max(0, Math.min(100, stats.deploymentSpeed + upgrade.speedBonus));
    const newUpgrades = [...stats.purchasedUpgrades, upgrade.id];

    onUpdateStats({
      budget: newBudget,
      complianceRating: newCompliance,
      deploymentSpeed: newSpeed,
      purchasedUpgrades: newUpgrades,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 mb-8">
      <div className="bg-white border-4 border-black rounded-2xl p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="font-mono font-black text-sm uppercase tracking-wider text-black">
              🏢 OmnisCorp Resource & Compliance Strategy Shop
            </h3>
            <p className="text-xs font-bold text-slate-600">
              Invest budget reserves to boost compliance ratings and deployment velocity before auditor reviews.
            </p>
          </div>
          <div className="bg-amber-100 border-2 border-black px-3 py-1.5 rounded-xl font-mono text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
            <Euro className="w-4 h-4 text-blue-700" />
            <span>Available: €{stats.budget.toFixed(1)}M</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {upgrades.map((upg) => {
            const isPurchased = stats.purchasedUpgrades.includes(upg.id);
            return (
              <div
                key={upg.id}
                className={`border-3 border-black rounded-xl p-4 flex flex-col justify-between shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                  isPurchased ? 'bg-emerald-50' : 'bg-slate-50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-black text-sm uppercase font-mono text-black">
                      {upg.name}
                    </h4>
                    <span className="font-mono text-xs font-black text-blue-700 bg-blue-100 px-2 py-0.5 rounded border border-black">
                      €{upg.cost}M
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-700 mb-3">
                    {upg.desc}
                  </p>
                  <div className="flex items-center gap-3 text-xs font-black mb-3">
                    <span className="text-emerald-700">Compliance: {upg.complianceBonus}%</span>
                    <span className="text-amber-600">Velocity: {upg.speedBonus}%</span>
                  </div>
                </div>

                <button
                  disabled={isPurchased}
                  onClick={() => handleBuy(upg)}
                  className={`w-full py-2 rounded-lg border-2 border-black font-black text-xs uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-1.5 transition-all ${
                    isPurchased
                      ? 'bg-emerald-300 text-black cursor-default'
                      : 'bg-yellow-300 hover:bg-yellow-400 text-black active:translate-x-0.5 active:translate-y-0.5'
                  }`}
                >
                  {isPurchased ? (
                    <>
                      <Check className="w-4 h-4" /> Purchased & Active
                    </>
                  ) : (
                    'Invest Budget'
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
