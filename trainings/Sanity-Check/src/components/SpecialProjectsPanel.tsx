import React from "react";
import { useGame } from "../context/GameContext";
import {
  Rocket,
  ShieldAlert,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
} from "lucide-react";
import { motion } from "motion/react";

export default function SpecialProjectsPanel() {
  const { state, dispatch } = useGame();
  const project = state.saasProject;

  const handleCompleteItem = (id: string) => {
    dispatch({ type: "COMPLETE_SAAS_CHECKLIST_ITEM", payload: { id } });
  };

  const handleLaunch = () => {
    dispatch({ type: "LAUNCH_SAAS" });
  };

  const allCompleted = project.checklist.every((i) => i.completed);

  return (
    <div className="bg-[#f8fafc] border-[6px] border-black flex flex-col h-full overflow-hidden shadow-[8px_8px_0_0_#000] rounded-none">
      <div className="p-6 border-b-[6px] border-black bg-[#e0e7ff] z-10 shrink-0">
        <h2 className="text-3xl font-[Bangers] text-black flex items-center gap-2 mb-2 uppercase tracking-wide">
          <Rocket className="w-6 h-6 text-indigo-600 drop-shadow-[1px_1px_0_#fff]" />
          Special Project: Aether365
        </h2>
        <p className="text-sm font-sans font-bold text-black/80">
          Develop and launch a new multi-tenant cloud security SaaS product.
          Launching it permanently increases budget regeneration by{" "}
          <span className="text-emerald-700 bg-white px-1 border border-emerald-700">+$150k/turn</span>.
        </p>
      </div>

      <div className="p-6 overflow-y-auto flex-1 space-y-6 custom-scrollbar bg-slate-50">
        {project.launched ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-6 border-[4px] border-black text-center shadow-[4px_4px_0_0_#000] ${project.launchedEarly ? "bg-rose-100" : "bg-emerald-100"}`}
          >
            {project.launchedEarly ? (
              <>
                <ShieldAlert className="w-16 h-16 text-rose-600 mx-auto mb-4 stroke-[2.5]" />
                <h3 className="text-2xl font-[Bangers] text-black mb-2 uppercase tracking-wide">
                  Launched with Critical Vulnerabilities
                </h3>
                <p className="text-black font-sans font-bold text-sm">
                  You skipped essential compliance and security checks. The
                  product is generating revenue, but a massive data breach is
                  imminent.
                </p>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto mb-4 stroke-[2.5]" />
                <h3 className="text-2xl font-[Bangers] text-black mb-2 uppercase tracking-wide">
                  Secure Launch Successful
                </h3>
                <p className="text-black font-sans font-bold text-sm">
                  The SaaS product is live, secure, and fully compliant. Revenue
                  is flowing steadily.
                </p>
              </>
            )}
          </motion.div>
        ) : (
          <>
            <div className="space-y-4">
              <h3 className="text-xl font-[Bangers] text-black uppercase tracking-wider bg-[#fef08a] border-[3px] border-black px-3 py-1 inline-block shadow-[2px_2px_0_0_#000]">
                Compliance & Security Checklist
              </h3>

              {project.checklist.map((item) => {
                const canAfford =
                  state.resources.budget >= item.cost &&
                  state.resources.manpower >= item.manpowerCost;

                return (
                  <div
                    key={item.id}
                    className="bg-white p-4 border-[4px] border-black flex items-center justify-between gap-4 shadow-[4px_4px_0_0_#000]"
                  >
                    <div className="flex items-center gap-3">
                      {item.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 stroke-[3]" />
                      ) : (
                        <CircleDashed className="w-6 h-6 text-slate-400 shrink-0 stroke-[3]" />
                      )}
                      <div>
                        <div
                          className={`font-[Bangers] text-xl tracking-wide ${item.completed ? "text-slate-400 line-through decoration-black" : "text-black"}`}
                        >
                          {item.name}
                        </div>
                        {!item.completed && (
                          <div className="flex gap-3 mt-1 font-[Bangers] text-lg tracking-wide">
                            <span
                              className={
                                state.resources.budget < item.cost
                                  ? "text-rose-600 border-2 border-black bg-white px-1"
                                  : "text-black border-2 border-black bg-white px-1"
                              }
                            >
                              Cost: ${item.cost.toLocaleString()}
                            </span>
                            <span
                              className={
                                state.resources.manpower < item.manpowerCost
                                  ? "text-rose-600 border-2 border-black bg-white px-1"
                                  : "text-black border-2 border-black bg-white px-1"
                              }
                            >
                              Manpower: {item.manpowerCost}h
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {!item.completed && (
                      <button
                        disabled={!canAfford}
                        onClick={() => handleCompleteItem(item.id)}
                        className="px-6 py-2 bg-[#bae6fd] hover:bg-blue-300 disabled:opacity-50 disabled:cursor-not-allowed border-[3px] border-black shadow-[4px_4px_0_0_#000] active:translate-y-1 active:shadow-none text-xl font-[Bangers] text-black uppercase tracking-wide transition-all"
                      >
                        Fund
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-6 border-t-[6px] border-[#000]">
              <div className="bg-white p-6 border-[4px] border-black text-center shadow-[6px_6px_0_0_#000]">
                <Rocket className="w-10 h-10 text-indigo-600 mx-auto mb-3 drop-shadow-[2px_2px_0_#000]" />
                <h3 className="text-3xl font-[Bangers] text-black mb-2 uppercase tracking-wide">
                  Launch Product
                </h3>
                <p className="text-sm font-sans font-bold text-black/80 mb-6">
                  Begin generating revenue immediately.
                  {!allCompleted && (
                    <span className="text-rose-600 bg-rose-100 border-2 border-black block mt-4 px-2 py-1">
                      Warning: Launching before completing the checklist is
                      highly dangerous.
                    </span>
                  )}
                </p>

                <button
                  onClick={handleLaunch}
                  className={`w-full py-4 px-4 font-[Bangers] text-2xl uppercase tracking-wider flex items-center justify-center gap-2 transition-all border-[4px] border-black shadow-[6px_6px_0_0_#000] active:translate-y-1 active:shadow-none ${
                    allCompleted
                      ? "bg-indigo-500 hover:bg-indigo-400 text-white"
                      : "bg-rose-500 hover:bg-rose-400 text-black"
                  }`}
                >
                  {allCompleted
                    ? "Execute Secure Launch"
                    : "Launch Prematurely (High Risk)"}
                  <ChevronRight className="w-6 h-6 stroke-[3]" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
