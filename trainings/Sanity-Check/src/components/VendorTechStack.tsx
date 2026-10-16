import React from "react";
import { useGame, TechControlId, TechControl } from "../context/GameContext";
import { Shield, Power, Server, Cpu } from "lucide-react";

export default function VendorTechStack() {
  const { state, dispatch } = useGame();

  const handleToggle = (id: TechControlId) => {
    dispatch({ type: "TOGGLE_TECH_CONTROL", payload: { id } });
  };

  const getIcon = (id: TechControlId) => {
    switch (id) {
      case "entra_id":
        return <Shield className="w-8 h-8 text-indigo-600 stroke-[2.5]" />;
      case "intune_mdm":
        return <Cpu className="w-8 h-8 text-emerald-600 stroke-[2.5]" />;
      case "purview_dlp":
        return <Server className="w-8 h-8 text-rose-600 stroke-[2.5]" />;
      case "defender_xdr":
        return <Shield className="w-8 h-8 text-blue-600 stroke-[2.5]" />;
      default:
        return <Server className="w-8 h-8 text-slate-600 stroke-[2.5]" />;
    }
  };

  return (
    <div className="bg-[#f8fafc] border-[6px] border-black flex flex-col h-full overflow-hidden shadow-[8px_8px_0_0_#000] rounded-none">
      <div className="p-6 border-b-[6px] border-black bg-[#cffafe] z-10 shrink-0">
        <h2 className="text-3xl font-[Bangers] text-black flex items-center gap-2 mb-2 uppercase tracking-wide">
          <Server className="w-6 h-6 text-blue-600 drop-shadow-[1px_1px_0_#fff]" />
          Cloud Security Tech Stack
        </h2>
        <p className="text-sm font-sans font-bold text-black/80">
          Deploy Microsoft 365 enterprise controls to mitigate devastating
          events automatically. Note: active controls consume manpower each
          turn.
        </p>
      </div>

      <div className="p-4 overflow-y-auto flex-1 space-y-4 custom-scrollbar bg-slate-50">
        {(Object.values(state.techStack) as TechControl[]).map((control) => {
          const canAfford =
            control.purchased || state.resources.budget >= control.initialCost;

          return (
            <div
              key={control.id}
              className="bg-white p-4 border-[4px] border-black shadow-[4px_4px_0_0_#000] transition-all"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-4">
                  <div
                    className={`p-2 bg-[#f1f5f9] border-[3px] border-black shadow-[2px_2px_0_0_#000]`}
                  >
                    {getIcon(control.id)}
                  </div>
                  <div>
                    <h4 className="font-[Bangers] text-2xl text-black uppercase tracking-wide">
                      {control.name}
                    </h4>
                    <span
                      className={`text-[12px] font-[Bangers] px-2 py-0.5 uppercase border-2 border-black tracking-wider ${
                        control.active
                          ? "bg-emerald-400 text-black"
                          : "bg-slate-200 text-black"
                      }`}
                    >
                      {control.active ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>

                <button
                  disabled={!canAfford}
                  onClick={() => handleToggle(control.id)}
                  className={`relative inline-flex h-8 w-14 items-center border-[3px] border-black shadow-[2px_2px_0_0_#000] transition-colors ${
                    !canAfford
                      ? "opacity-50 cursor-not-allowed bg-slate-300"
                      : control.active
                        ? "bg-indigo-500"
                        : "bg-slate-200 hover:bg-slate-300"
                  }`}
                >
                  <span className="sr-only">Toggle {control.name}</span>
                  <span
                    className={`inline-block h-6 w-6 transform border-2 border-black bg-white transition-transform ${
                      control.active ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              <p className="text-sm font-sans font-bold text-black/80 mb-4 ml-16">
                {control.description}
              </p>

              <div className="ml-16 grid grid-cols-2 gap-4">
                <div className="text-sm bg-[#f1f5f9] p-2 flex justify-between items-center border-[3px] border-black shadow-[2px_2px_0_0_#000]">
                  <span className="font-[Bangers] text-black tracking-wide uppercase">Deploy</span>
                  <span
                    className={`font-[Bangers] text-lg tracking-widest ${!control.purchased && state.resources.budget < control.initialCost ? "text-rose-600" : "text-black"}`}
                  >
                    {control.purchased
                      ? "Owned"
                      : `$${control.initialCost.toLocaleString()}`}
                  </span>
                </div>
                <div className="text-sm bg-[#f1f5f9] p-2 flex justify-between items-center border-[3px] border-black shadow-[2px_2px_0_0_#000]">
                  <span className="font-[Bangers] text-black tracking-wide uppercase">Maint</span>
                  <span className="font-[Bangers] text-lg tracking-widest text-black">
                    {control.maintenanceCost}h
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
