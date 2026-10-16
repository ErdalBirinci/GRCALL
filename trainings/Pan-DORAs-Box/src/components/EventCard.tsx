import React from "react";
import { GameEvent, Choice, GameState } from "../types";
import { evaluateConditions } from "../engine";
import { motion, AnimatePresence } from "motion/react";
import { AlertCircle, ChevronRight, RefreshCw, Zap, Sparkles } from "lucide-react";

interface EventCardProps {
  event: GameEvent;
  state: GameState;
  onChoice: (choice: Choice) => void;
  onRestart: () => void;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  state,
  onChoice,
  onRestart,
}) => {
  // Filter choices based on conditions
  const availableChoices =
    event.choices?.filter((choice) =>
      evaluateConditions(state, choice.conditions),
    ) || [];

  return (
    <motion.div
      key={event.id}
      initial={{ opacity: 0, scale: 0.98, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, y: -15 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex-1 flex flex-col"
    >
      <div className="flex-1">
        {/* Comic Panel Scene Header Tag */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <span className="px-3 py-1 rounded-lg bg-yellow-300 border-3 border-black text-black font-heading text-lg font-extrabold uppercase tracking-wider flex items-center gap-1.5 shadow-[3px_3px_0px_0px_#000]">
            <Zap className="w-4 h-4 text-black fill-current" />
            SCENE: {event.id.toUpperCase()}
          </span>
          <span className="bg-white border-2 border-black text-black font-extrabold text-xs px-3 py-1 rounded-lg uppercase tracking-wider shadow-[2px_2px_0px_0px_#000]">
            {event.isEnding ? "ISSUE FINALE" : "DECISION REQUIRED!"}
          </span>
        </div>

        {/* Main Comic Event Title */}
        <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-black mb-6 leading-none uppercase tracking-wide drop-shadow-[2.5px_2.5px_0px_#fde047]">
          {event.title}
        </h2>

        {/* Comic Speech Bubble / Narrative Box */}
        <div className="comic-bubble p-6 md:p-8 bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-2xl mb-8 relative">
          <div className="absolute -top-3.5 left-6 bg-cyan-300 border-2 border-black text-black font-heading text-xs font-extrabold px-3 py-0.5 rounded uppercase shadow-[2px_2px_0px_0px_#000]">
            SITUATION BRIEFING
          </div>
          <p className="text-base md:text-xl text-black font-semibold leading-relaxed font-sans">
            "{event.description}"
          </p>
        </div>

        {/* Choices */}
        <div className="grid grid-cols-1 gap-4 max-w-3xl">
          {!event.isEnding && availableChoices.length === 0 && (
            <div className="p-5 bg-rose-200 border-4 border-black rounded-xl text-black font-bold shadow-[6px_6px_0px_0px_#000]">
              <p className="text-base uppercase mb-3">
                CRISIS UNHANDLED! No standard actions available under current conditions!
              </p>
              <button
                onClick={() =>
                  onChoice({
                    id: "force_wait",
                    text: "Pass time and wait 1 month",
                    consequence: { monthsPassed: 1 },
                    nextEventId: event.id,
                  })
                }
                className="w-full comic-btn py-3 bg-yellow-400 text-black font-heading text-xl flex items-center justify-between px-4"
              >
                <span>FORCE WAIT 1 MONTH</span>
                <span className="bg-black text-yellow-300 text-xs px-2 py-1 rounded border border-yellow-300">
                  [DESPERATE HOLD]
                </span>
              </button>
            </div>
          )}

          <AnimatePresence>
            {availableChoices.map((choice, index) => {
              // Create a summary of consequences for the tooltip
              const cons = [];
              if (choice.consequence.boardChange)
                cons.push(
                  `${choice.consequence.boardChange > 0 ? "+" : ""}${choice.consequence.boardChange}% Board Approval`,
                );
              if (choice.consequence.complianceChange)
                cons.push(
                  `${choice.consequence.complianceChange > 0 ? "+" : ""}${choice.consequence.complianceChange}% Compliance`,
                );
              if (choice.consequence.budgetChange)
                cons.push(
                  `${choice.consequence.budgetChange > 0 ? "+" : "-"}${new Intl.NumberFormat("en-EU", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(Math.abs(choice.consequence.budgetChange))}`,
                );
              if (choice.consequence.moraleChange)
                cons.push(
                  `${choice.consequence.moraleChange > 0 ? "+" : ""}${choice.consequence.moraleChange}% Morale`,
                );
              const subtitle =
                cons.length > 0
                  ? cons.join(" | ")
                  : "No immediate numeric impact";

              const choiceBadges = ["ACTION A", "ACTION B", "ACTION C", "ACTION D"];
              const badgeColors = ["bg-yellow-300", "bg-cyan-300", "bg-emerald-300", "bg-purple-300"];

              return (
                <div key={choice.id} className="relative group">
                  <motion.button
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.1 }}
                    onClick={() => onChoice(choice)}
                    className="w-full flex items-center justify-between p-5 bg-white border-4 border-black shadow-[5px_5px_0px_0px_#000] rounded-xl hover:bg-yellow-200 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#000] transition-all text-left"
                  >
                    <div className="flex items-center gap-3 pr-4">
                      <span className={`shrink-0 border-2 border-black font-heading font-extrabold text-xs px-2.5 py-1 rounded-md text-black uppercase shadow-[2px_2px_0px_0px_#000] ${badgeColors[index % badgeColors.length]}`}>
                        {choiceBadges[index] || `OPTION ${index + 1}`}
                      </span>
                      <span className="text-base md:text-lg font-bold text-black font-sans leading-snug">
                        {choice.text}
                      </span>
                    </div>
                    <ChevronRight className="w-6 h-6 text-black shrink-0 transform group-hover:translate-x-1 transition-transform" />
                  </motion.button>

                  {/* Consequence Preview Comic Tooltip */}
                  {cons.length > 0 && (
                    <div className="absolute left-1/2 -top-11 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 px-3.5 py-1.5 bg-yellow-300 border-3 border-black text-black font-bold text-xs rounded-lg shadow-[4px_4px_0px_0px_#000] whitespace-nowrap">
                      {subtitle}
                      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-full w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-black"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

