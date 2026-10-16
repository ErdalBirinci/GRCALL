import React, { useState } from "react";
import { Difficulty } from "../engine";
import { motion, AnimatePresence } from "motion/react";
import { ShieldAlert, Shield, ShieldCheck, Settings, ArrowLeft, Zap } from "lucide-react";

interface Props {
  onSelect: (
    difficulty: Difficulty,
    volatility: {
      budgetDecayMultiplier: number;
      complianceReqMultiplier: number;
    },
    isChallengeMode: boolean
  ) => void;
  onBack?: () => void;
}

export function DifficultySelector({ onSelect, onBack }: Props) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [budgetDecayMultiplier, setBudgetDecayMultiplier] = useState(1);
  const [complianceReqMultiplier, setComplianceReqMultiplier] = useState(1);
  const [isChallengeMode, setIsChallengeMode] = useState(false);

  const handleSelect = (diff: Difficulty) => {
    onSelect(
      diff,
      { budgetDecayMultiplier, complianceReqMultiplier },
      isChallengeMode
    );
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md comic-dots-bg">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white border-4 border-black rounded-2xl w-full max-w-3xl shadow-[12px_12px_0px_0px_#000] overflow-hidden flex flex-col max-h-[90vh] overflow-y-auto relative"
      >
        <div className="p-6 md:p-8 text-center border-b-4 border-black bg-yellow-300 flex-shrink-0 relative">
          {onBack && (
            <button
              onClick={onBack}
              className="absolute top-6 left-6 p-2 rounded-xl bg-white border-3 border-black text-black shadow-[3px_3px_0px_0px_#000] hover:bg-gray-100 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-black uppercase tracking-wider mb-1 mt-2 md:mt-0 drop-shadow-[2px_2px_0px_#fff]">
            CHOOSE DIFFICULTY
          </h2>
          <p className="text-black font-bold text-sm uppercase">
            Select starting conditions for your 24-month operational trial!
          </p>
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`absolute top-6 right-6 p-2.5 rounded-xl border-3 border-black shadow-[3px_3px_0px_0px_#000] transition-all ${showAdvanced ? "bg-cyan-300 text-black" : "bg-white text-black hover:bg-gray-100"}`}
            title="Custom Volatility Sliders"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 bg-yellow-100 flex-shrink-0">
          {/* Easy / Lenient Panel */}
          <button
            onClick={() => handleSelect("Easy")}
            className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:bg-emerald-100 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] transition-all group"
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-300 border-3 border-black text-black flex items-center justify-center mb-4 shadow-[3px_3px_0px_0px_#000] group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-heading font-extrabold text-black uppercase mb-1">LENIENT</h3>
            <p className="text-xs font-bold text-gray-700 mb-4">
              Well-funded war chest. Generous Board confidence. High morale.
            </p>
            <div className="mt-auto w-full text-xs font-mono font-extrabold text-black bg-emerald-100 border-2 border-black p-2 rounded-lg flex flex-col gap-1">
              <span>BUDGET: €800,000</span>
              <span>COMPLIANCE: 20%</span>
            </div>
          </button>

          {/* Normal / Realistic Panel */}
          <button
            onClick={() => handleSelect("Normal")}
            className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:bg-cyan-100 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] transition-all group relative"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cyan-400 border-2 border-black text-black text-[11px] font-heading font-extrabold px-3 py-0.5 rounded-full uppercase shadow-[2px_2px_0px_0px_#000]">
              CANONIC
            </div>
            <div className="w-16 h-16 rounded-2xl bg-cyan-300 border-3 border-black text-black flex items-center justify-center mb-4 shadow-[3px_3px_0px_0px_#000] group-hover:scale-110 transition-transform mt-2">
              <Shield className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-heading font-extrabold text-black uppercase mb-1">REALISTIC</h3>
            <p className="text-xs font-bold text-gray-700 mb-4">
              Standard corporate budget. Normal scrutiny and baseline stress.
            </p>
            <div className="mt-auto w-full text-xs font-mono font-extrabold text-black bg-cyan-100 border-2 border-black p-2 rounded-lg flex flex-col gap-1">
              <span>BUDGET: €500,000</span>
              <span>COMPLIANCE: 10%</span>
            </div>
          </button>

          {/* Hard / Critical Panel */}
          <button
            onClick={() => handleSelect("Hard")}
            className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:bg-rose-100 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] transition-all group"
          >
            <div className="w-16 h-16 rounded-2xl bg-rose-400 border-3 border-black text-white flex items-center justify-center mb-4 shadow-[3px_3px_0px_0px_#000] group-hover:scale-110 transition-transform">
              <ShieldAlert className="w-10 h-10 text-black" />
            </div>
            <h3 className="text-2xl font-heading font-extrabold text-black uppercase mb-1">CRITICAL</h3>
            <p className="text-xs font-bold text-gray-700 mb-4">
              Slashed funds. Skeptical Board. Zero compliance baseline!
            </p>
            <div className="mt-auto w-full text-xs font-mono font-extrabold text-black bg-rose-200 border-2 border-black p-2 rounded-lg flex flex-col gap-1">
              <span>BUDGET: €300,000</span>
              <span>COMPLIANCE: 0%</span>
            </div>
          </button>
        </div>

        <AnimatePresence>
          {showAdvanced && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-white border-t-4 border-black overflow-hidden"
            >
              <div className="p-6 md:p-8 space-y-6">
                <h3 className="font-heading text-xl font-extrabold uppercase text-black">
                  ADVANCED VOLATILITY LAB
                </h3>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-sm font-extrabold text-black uppercase">
                        Budget Decay Multiplier
                      </label>
                      <span className="text-xs font-mono bg-yellow-300 border-2 border-black font-extrabold px-2 py-1 rounded shadow-[2px_2px_0px_0px_#000]">
                        {budgetDecayMultiplier}x
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="3"
                      step="0.1"
                      value={budgetDecayMultiplier}
                      onChange={(e) =>
                        setBudgetDecayMultiplier(parseFloat(e.target.value))
                      }
                      className="w-full accent-black h-3 bg-gray-200 rounded-lg border-2 border-black cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-sm font-extrabold text-black uppercase">
                        Compliance Target Multiplier
                      </label>
                      <span className="text-xs font-mono bg-cyan-300 border-2 border-black font-extrabold px-2 py-1 rounded shadow-[2px_2px_0px_0px_#000]">
                        {complianceReqMultiplier}x
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="2"
                      step="0.1"
                      value={complianceReqMultiplier}
                      onChange={(e) =>
                        setComplianceReqMultiplier(parseFloat(e.target.value))
                      }
                      className="w-full accent-black h-3 bg-gray-200 rounded-lg border-2 border-black cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-yellow-100 border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_#000]">
                    <div>
                      <h4 className="text-sm font-heading font-extrabold text-black uppercase">CHALLENGE SIDE-QUESTS</h4>
                      <p className="text-xs font-bold text-gray-700">Inject random surprise events into the narrative flow.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={isChallengeMode}
                      onChange={(e) => setIsChallengeMode(e.target.checked)}
                      className="w-6 h-6 accent-yellow-400 border-2 border-black rounded cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

