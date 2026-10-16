import React from "react";
import { useGame } from "../context/GameContext";
import { Leaf, Zap, Cloud, Car, CheckCircle2, Factory } from "lucide-react";
import { motion } from "motion/react";

interface EsgUpgradeDef {
  id: string;
  name: string;
  description: string;
  cost: number;
  manpowerCost: number;
  scoreBoost: number;
  icon: React.ElementType;
}

const ESG_UPGRADES: EsgUpgradeDef[] = [
  {
    id: "phev_ev_fleet",
    name: "Transition to PHEV/EV Corporate Fleet",
    description:
      "Replace aging combustion engine vehicles with hybrids and full EVs globally.",
    cost: 150000,
    manpowerCost: 200,
    scoreBoost: 25,
    icon: Car,
  },
  {
    id: "hv_charging",
    name: "Deploy High-Voltage Charging Infrastructure at HQ",
    description:
      "Install Level 3 DC fast chargers powered by renewable microgrids.",
    cost: 80000,
    manpowerCost: 150,
    scoreBoost: 15,
    icon: Zap,
  },
  {
    id: "green_cloud",
    name: "Green Cloud Hosting",
    description:
      "Migrate legacy data centers to 100% renewable energy-powered cloud zones.",
    cost: 200000,
    manpowerCost: 300,
    scoreBoost: 30,
    icon: Cloud,
  },
  {
    id: "supply_chain_audit",
    name: "Supplier ESG Auditing",
    description:
      "Enforce strict environmental standards for all third-party vendors and partners.",
    cost: 100000,
    manpowerCost: 250,
    scoreBoost: 20,
    icon: Factory,
  },
];

export default function EsgPanel() {
  const { state, dispatch } = useGame();

  const handlePurchase = (upgrade: EsgUpgradeDef) => {
    dispatch({
      type: "PURCHASE_ESG_UPGRADE",
      payload: {
        id: upgrade.id,
        cost: upgrade.cost,
        manpowerCost: upgrade.manpowerCost,
        scoreBoost: upgrade.scoreBoost,
      },
    });
  };

  return (
    <div className="bg-[#f8fafc] border-[6px] border-black flex flex-col h-full overflow-hidden shadow-[8px_8px_0_0_#000] rounded-none">
      <div className="p-6 border-b-[6px] border-black bg-[#d1fae5] z-10 shrink-0">
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-3xl font-[Bangers] text-black flex items-center gap-2 uppercase tracking-wide">
            <Leaf className="w-6 h-6 text-emerald-600 drop-shadow-[1px_1px_0_#fff]" />
            Corporate Fleet
          </h2>
          <div className="flex flex-col items-end">
            <div className="text-[12px] uppercase text-black font-[Bangers] tracking-widest mb-1 bg-white border-2 border-black px-1">
              Current ESG Score
            </div>
            <div
              className={`text-2xl font-bold font-[Bangers] border-2 border-black px-2 ${state.esgScore < 50 ? "bg-rose-100 text-rose-600" : "bg-emerald-100 text-emerald-700"}`}
            >
              {state.esgScore}/100
            </div>
          </div>
        </div>
        <p className="text-sm font-sans font-bold text-black/80 mt-2">
          Reduce the company's carbon footprint.{" "}
          <span className="text-rose-600 bg-rose-100 border-2 border-black px-1 uppercase tracking-wider text-[10px]">Warning:</span> A low ESG score by
          Turn 10 will trigger severe regulatory penalties and reputational
          damage.
        </p>

        {/* Progress bar */}
        <div className="mt-6 border-[3px] border-black p-2 bg-white shadow-[4px_4px_0_0_#000]">
          <div className="flex justify-between text-[10px] uppercase font-[Bangers] tracking-widest text-black mb-1">
            <span>Critical Danger (0-49)</span>
            <span>Compliant (50+)</span>
          </div>
          <div className="h-4 w-full bg-slate-200 border-2 border-black overflow-hidden relative">
            <motion.div
              className={`h-full border-r-2 border-black ${state.esgScore < 50 ? "bg-rose-500" : "bg-emerald-500"}`}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, state.esgScore)}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>

      <div className="p-6 overflow-y-auto flex-1 space-y-4 custom-scrollbar bg-slate-50">
        {ESG_UPGRADES.map((upgrade) => {
          const isPurchased = state.esgUpgrades.includes(upgrade.id);
          const canAfford =
            state.resources.budget >= upgrade.cost &&
            state.resources.manpower >= upgrade.manpowerCost;

          return (
            <div
              key={upgrade.id}
              className="bg-white p-4 border-[4px] border-black shadow-[4px_4px_0_0_#000] flex gap-4 transition-all"
            >
              <div
                className={`p-3 border-2 border-black flex shrink-0 self-start shadow-[2px_2px_0_0_#000] ${isPurchased ? "bg-emerald-300 text-black" : "bg-[#f1f5f9] text-black"}`}
              >
                <upgrade.icon className="w-6 h-6 stroke-[2.5]" />
              </div>

              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3
                    className={`font-[Bangers] text-2xl uppercase tracking-wide ${isPurchased ? "text-slate-500 line-through decoration-black decoration-2" : "text-black"}`}
                  >
                    {upgrade.name}
                  </h3>
                  {isPurchased ? (
                    <span className="flex items-center gap-1 text-black text-xs font-[Bangers] uppercase tracking-widest bg-emerald-300 border-2 border-black px-2 py-1">
                      <CheckCircle2 className="w-3 h-3 stroke-[3]" /> Deployed
                    </span>
                  ) : (
                    <span className="text-black text-xs font-[Bangers] uppercase tracking-widest bg-emerald-100 border-2 border-black px-2 py-1">
                      +{upgrade.scoreBoost} ESG Score
                    </span>
                  )}
                </div>

                <p className="text-sm font-sans font-bold text-black/80 mt-1 mb-3 pr-8">
                  {upgrade.description}
                </p>

                {!isPurchased && (
                  <div className="flex justify-between items-center">
                    <div className="flex gap-4 font-[Bangers] text-lg tracking-wide">
                      <span
                        className={
                          state.resources.budget < upgrade.cost
                            ? "text-rose-600 border-2 border-black bg-white px-1"
                            : "text-black border-2 border-black bg-white px-1"
                        }
                      >
                        Cost: ${upgrade.cost.toLocaleString()}
                      </span>
                      <span
                        className={
                          state.resources.manpower < upgrade.manpowerCost
                            ? "text-rose-600 border-2 border-black bg-white px-1"
                            : "text-black border-2 border-black bg-white px-1"
                        }
                      >
                        Labor: {upgrade.manpowerCost}h
                      </span>
                    </div>

                    <button
                      disabled={!canAfford}
                      onClick={() => handlePurchase(upgrade)}
                      className="px-6 py-2 bg-[#bae6fd] hover:bg-blue-300 disabled:opacity-50 disabled:cursor-not-allowed border-[3px] border-black shadow-[4px_4px_0_0_#000] active:translate-y-1 active:shadow-none font-[Bangers] text-xl text-black uppercase tracking-wide transition-all"
                    >
                      Implement
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
