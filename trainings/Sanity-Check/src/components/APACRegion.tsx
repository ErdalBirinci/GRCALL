import React from "react";
import { useGame, RegionName } from "../context/GameContext";
import { CheckCircle2 } from "lucide-react";

export default function APACRegion() {
  const { state } = useGame();
  const region: RegionName = "APAC";
  const rState = state.regions[region];
  const isCritical = rState.complianceScore < 50;

  return (
    <div
      className={`relative bg-[#ffffff] p-6 border-[4px] border-black transition-all rounded-none ${
        isCritical
          ? "shadow-[6px_6px_0_0_#e11d48]"
          : "shadow-[6px_6px_0_0_#000]"
      }`}
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-4xl font-[Bangers] text-black tracking-widest uppercase flex items-center gap-3">
            {region}
            {isCritical && (
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
              </span>
            )}
          </h3>
          <p className="text-xs text-black font-[Bangers] mt-1 bg-white border-2 border-black px-1 inline-block uppercase tracking-widest">
            {isCritical ? "Audit Risk High" : "Status Nominal"}
          </p>
        </div>
        <div
          className={`px-4 py-2 text-3xl font-[Bangers] border-4 border-black shadow-[4px_4px_0_0_#000] ${
            isCritical
              ? "bg-rose-200 text-rose-700"
              : "bg-slate-950 text-slate-300 shadow-[6px_6px_0_0_#000]"
          }`}
        >
          {rState.complianceScore}/100
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="font-sans font-bold text-black">Compliance Progress</span>
        </div>
        <div className="h-3 w-full bg-slate-950 rounded-full overflow-hidden border shadow-[6px_6px_0_0_#000]">
          <div
            className={`h-full transition-all border-r-2 border-black duration-1000 relative overflow-hidden ${
              isCritical
                ? "bg-rose-500"
                : rState.complianceScore < 80
                  ? "bg-amber-500"
                  : "bg-emerald-500"
            }`}
            style={{ width: `${rState.complianceScore}%` }}
          >
            <div className="absolute inset-0 bg-white/20 -skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h4 className="text-lg font-[Bangers] text-black uppercase tracking-widest mb-3">
          Active Policies & Controls
        </h4>
        {rState.upgrades.length === 0 ? (
          <div className="text-black/50 font-[Bangers] text-lg tracking-wide py-2">
            No capabilities deployed.
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {rState.upgrades.map((u, i) => (
              <span
                key={i}
                className="text-xs bg-[#fef08a] font-[Bangers] text-black tracking-widest uppercase px-3 py-1 border-2 border-black flex items-center gap-2 shadow-[2px_2px_0_0_#000]"
              >
                <CheckCircle2 className="w-3 h-3 text-black stroke-[3]" />
                {u}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
