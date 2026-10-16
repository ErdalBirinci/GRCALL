import React from "react";
import { motion } from "motion/react";
import { GameState } from "../types";
import { events } from "../events";
import {
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Target,
  Clock,
  Banknote,
  ShieldCheck,
  Briefcase,
  Users,
  Zap,
  Award
} from "lucide-react";

interface Props {
  state: GameState;
  onRestart: () => void;
}

export function GameOverOverlay({ state, onRestart }: Props) {
  const event = events[state.currentEventId];
  if (!event) return null;

  const isSuccess =
    state.currentEventId === "ending_success" ||
    state.currentEventId === "ending_partial_success";
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-EU", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const elapsed =
    state.endTime && state.startTime ? state.endTime - state.startTime : 0;
  const totalSeconds = Math.floor(elapsed / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const timeStr = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md comic-dots-bg">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white border-4 border-black rounded-2xl w-full max-w-2xl shadow-[12px_12px_0px_0px_#000] overflow-hidden flex flex-col"
      >
        {/* Banner */}
        <div
          className={`p-6 md:p-8 text-center border-b-4 border-black relative ${
            isSuccess ? "bg-emerald-300" : "bg-rose-400 text-white"
          }`}
        >
          <div className="inline-block mb-3 px-4 py-1 bg-black text-yellow-300 font-heading font-extrabold text-lg uppercase tracking-widest rounded-lg border-2 border-white shadow-[3px_3px_0px_0px_#000]">
            {isSuccess ? "EPIC VICTORY! — ISSUE FINALE" : "MISSION FAILED! — ISSUE FINALE"}
          </div>

          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-black uppercase tracking-wide leading-none mb-3 drop-shadow-[2px_2px_0px_#fff]">
            {event.title}
          </h2>

          <div className="comic-bubble bg-white p-5 border-3 border-black text-black font-semibold text-sm md:text-base shadow-[5px_5px_0px_0px_#000] max-w-lg mx-auto rounded-xl">
            "{event.description}"
          </div>
        </div>

        {/* Stats Grid */}
        <div className="p-6 md:p-8 bg-yellow-100 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-white border-3 border-black rounded-xl flex flex-col items-center text-center shadow-[4px_4px_0px_0px_#000]">
            <Banknote className="w-6 h-6 text-black mb-1" />
            <span className="text-[10px] font-heading font-extrabold uppercase text-black mb-1">
              Final Treasury
            </span>
            <span
              className={`text-base font-mono font-extrabold ${state.budget < 0 ? "text-red-600" : "text-black"}`}
            >
              {formatCurrency(state.budget)}
            </span>
          </div>

          <div className="p-4 bg-white border-3 border-black rounded-xl flex flex-col items-center text-center shadow-[4px_4px_0px_0px_#000]">
            <ShieldCheck className="w-6 h-6 text-black mb-1" />
            <span className="text-[10px] font-heading font-extrabold uppercase text-black mb-1">
              Compliance
            </span>
            <span className="text-base font-mono font-extrabold text-black">
              {state.complianceScore}%
            </span>
          </div>

          <div className="p-4 bg-white border-3 border-black rounded-xl flex flex-col items-center text-center shadow-[4px_4px_0px_0px_#000]">
            <Briefcase className="w-6 h-6 text-black mb-1" />
            <span className="text-[10px] font-heading font-extrabold uppercase text-black mb-1">
              Board Trust
            </span>
            <span className="text-base font-mono font-extrabold text-black">
              {state.boardApproval}%
            </span>
          </div>

          <div className="p-4 bg-white border-3 border-black rounded-xl flex flex-col items-center text-center shadow-[4px_4px_0px_0px_#000]">
            <Users className="w-6 h-6 text-black mb-1" />
            <span className="text-[10px] font-heading font-extrabold uppercase text-black mb-1">
              Staff Morale
            </span>
            <span className="text-base font-mono font-extrabold text-black">
              {state.staffMorale}%
            </span>
          </div>
        </div>

        {/* Footer buttons */}
        <div className="p-6 md:p-8 bg-white border-t-4 border-black flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-black bg-cyan-200 px-4 py-2 rounded-xl border-3 border-black font-extrabold text-xs shadow-[3px_3px_0px_0px_#000]">
            <Clock className="w-4 h-4" />
            <span>PLAY TIME: {timeStr}</span>
          </div>

          <button
            onClick={onRestart}
            className="w-full sm:w-auto comic-btn bg-yellow-400 hover:bg-yellow-300 text-black font-heading text-xl py-3 px-8 uppercase flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            PLAY AGAIN (ISSUE #2)
          </button>
        </div>
      </motion.div>
    </div>
  );
}

