import React from "react";
import { GameEventData, EventOption, UPGRADES } from "../data/gameData";
import { useGame } from "../context/GameContext";
import { AlertTriangle, Lock } from "lucide-react";

interface EventModalProps {
  event: GameEventData;
  onResolve: (option: EventOption) => void;
}

export default function EventModal({ event, onResolve }: EventModalProps) {
  const { state } = useGame();

  const allActiveUpgrades = new Set(
    (Object.values(state.regions) as any[]).flatMap((r) => r.upgrades),
  );

  const mitigatedControl = event.mitigatedBy
    ? state.techStack[event.mitigatedBy]
    : null;
  const isMitigated = mitigatedControl?.active;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#f8fafc] border-[6px] border-[#000] rounded-none max-w-2xl w-full shadow-[12px_12px_0_0_#000] overflow-hidden flex flex-col">
        {isMitigated ? (
          <div className="bg-[#34d399] border-b-[6px] border-[#000] p-6 flex items-center gap-4">
            <div className="p-3 bg-white rounded-full text-black border-2 border-black shadow-[2px_2px_0_0_#000]">
              <Lock className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-black tracking-wide uppercase font-[Bangers] text-shadow-[2px_2px_0_#fff]">
                BAM! {event.title}
              </h2>
              <p className="text-black text-sm font-bold mt-1 uppercase border-2 border-black bg-white inline-block px-2">
                THREAT MITIGATED AUTOMATICALLY
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-[#fb7185] border-b-[6px] border-[#000] p-6 flex items-center gap-4">
            <div className="p-3 bg-white rounded-full text-black border-2 border-black shadow-[2px_2px_0_0_#000]">
              <AlertTriangle className="w-8 h-8 text-rose-500" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-black tracking-wide uppercase font-[Bangers] text-shadow-[2px_2px_0_#fff]">
                POW! {event.title}
              </h2>
              <p className="text-black text-sm font-bold mt-1 uppercase border-2 border-black bg-white inline-block px-2">
                INCIDENT PROTOCOL INITIATED
              </p>
            </div>
          </div>
        )}

        <div className="p-6">
          <p className="text-black font-bold text-lg leading-relaxed mb-8 font-sans">
            {event.description}
          </p>

          <div className="space-y-4">
            {isMitigated ? (
              <button
                onClick={() =>
                  onResolve({
                    id: "mitigated",
                    text: `Mitigated by ${mitigatedControl.name}`,
                    consequences: {},
                  })
                }
                className="w-full text-left p-4 rounded border transition-all duration-200 flex items-start gap-4 bg-white border-[3px] border-black hover:bg-emerald-100 shadow-[4px_4px_0_0_#000] active:translate-y-1 active:shadow-none cursor-pointer group"
              >
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-emerald-400 group-hover:text-emerald-300">
                      Disarm Threat Automatically
                    </span>
                    <span className="text-[10px] font-mono px-2 py-1 bg-emerald-200 text-black border-2 border-black font-[Bangers] tracking-widest flex items-center gap-1 uppercase">
                      <Lock className="w-3 h-3" />
                      Protected by {mitigatedControl.name}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-2 font-mono text-xs text-slate-400">
                    Zero Impact
                  </div>
                </div>
              </button>
            ) : (
              event.options.map((opt) => {
                const requiredUpgrade = opt.requiredUpgradeId
                  ? UPGRADES.find((u) => u.id === opt.requiredUpgradeId)
                  : null;

                const isLocked =
                  requiredUpgrade &&
                  !allActiveUpgrades.has(requiredUpgrade.name);

                return (
                  <button
                    key={opt.id}
                    disabled={isLocked ?? false}
                    onClick={() => onResolve(opt)}
                    className={`w-full text-left p-4 rounded-none border-[3px] border-[#000] shadow-[4px_4px_0_0_#000] transition-all duration-100 flex items-start gap-4 mb-3
                      ${
                        isLocked
                          ? "bg-slate-300 opacity-50 cursor-not-allowed"
                          : "bg-[#f1f5f9] hover:bg-[#fef08a] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#000] cursor-pointer group active:translate-y-1 active:shadow-none"
                      }`}
                  >
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span
                          className={`font-bold font-sans text-xl uppercase ${isLocked ? "text-slate-500" : "text-black group-hover:text-blue-600"}`}
                        >
                          {opt.text}
                        </span>
                        {requiredUpgrade && (
                          <span className="text-[12px] font-[Bangers] px-2 py-1 bg-yellow-300 text-black border-2 border-black flex items-center gap-1 uppercase">
                            {isLocked ? (
                              <>
                                <Lock className="w-4 h-4" />
                                Requires: {requiredUpgrade.name}
                              </>
                            ) : (
                              "CAPABILITY UNLOCKED"
                            )}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-3 mt-2 font-[Bangers] text-lg tracking-wider">
                        {opt.consequences.budget !== undefined && (
                          <span
                            className={
                              opt.consequences.budget < 0
                                ? "text-rose-600 bg-rose-100 px-2 border-2 border-black"
                                : "text-emerald-600 bg-emerald-100 px-2 border-2 border-black"
                            }
                          >
                            Budget: {opt.consequences.budget > 0 ? "+" : ""}
                            {opt.consequences.budget.toLocaleString()}
                          </span>
                        )}
                        {opt.consequences.manpower !== undefined && (
                          <span
                            className={
                              opt.consequences.manpower < 0
                                ? "text-rose-600 bg-rose-100 px-2 border-2 border-black"
                                : "text-emerald-600 bg-emerald-100 px-2 border-2 border-black"
                            }
                          >
                            Manpower: {opt.consequences.manpower > 0 ? "+" : ""}
                            {opt.consequences.manpower.toLocaleString()}h
                          </span>
                        )}
                        {opt.consequences.reputation !== undefined && (
                          <span
                            className={
                              opt.consequences.reputation < 0
                                ? "text-rose-600 bg-rose-100 px-2 border-2 border-black"
                                : "text-emerald-600 bg-emerald-100 px-2 border-2 border-black"
                            }
                          >
                            Reputation:{" "}
                            {opt.consequences.reputation > 0 ? "+" : ""}
                            {opt.consequences.reputation}%
                          </span>
                        )}
                        {opt.consequences.complianceEffects &&
                          Object.entries(
                            opt.consequences.complianceEffects,
                          ).map(([reg, val]) => (
                            <span
                              key={reg}
                              className={
                                val < 0 
                                  ? "text-rose-600 bg-rose-100 px-2 border-2 border-black" 
                                  : "text-emerald-600 bg-emerald-100 px-2 border-2 border-black"
                              }
                            >
                              {reg} Comp: {val > 0 ? "+" : ""}
                              {val}
                            </span>
                          ))}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
