import React from "react";
import { GameState } from "../types";
import { MAX_MONTHS } from "../engine";
import {
  Banknote,
  ShieldCheck,
  Users,
  Briefcase,
  CalendarDays,
  Zap
} from "lucide-react";

export function StatsBar({ state }: { state: GameState }) {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-EU", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const monthsRemaining = Math.max(0, MAX_MONTHS - state.month);

  let actNumber = 1;
  if (
    state.currentEventId.startsWith("act3_") ||
    state.currentEventId.startsWith("end")
  ) {
    actNumber = 3;
  } else if (state.currentEventId.startsWith("act2_")) {
    actNumber = 2;
  }

  return (
    <header className="flex flex-wrap items-center justify-between px-4 md:px-8 py-3 border-b-4 border-black bg-yellow-300 shrink-0 gap-3">
      {/* Title & Act Badge */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-white border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_#000]">
          <Zap className="w-6 h-6 text-black fill-yellow-400" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl md:text-2xl font-heading font-extrabold text-black tracking-wider uppercase leading-none drop-shadow-[1.5px_1.5px_0px_#fff]">
            PAN-DORA'S BOX
          </h1>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-xs font-heading font-extrabold uppercase bg-black text-yellow-300 px-2 py-0.5 rounded shadow-[1px_1px_0px_0px_#fff]">
              ACT {actNumber} OF 3
            </span>
            <div className="flex gap-1">
              <div
                className={`h-2.5 w-5 rounded-sm border border-black ${actNumber >= 1 ? "bg-red-500" : "bg-white"}`}
              />
              <div
                className={`h-2.5 w-5 rounded-sm border border-black ${actNumber >= 2 ? "bg-cyan-400" : "bg-white"}`}
              />
              <div
                className={`h-2.5 w-5 rounded-sm border border-black ${actNumber >= 3 ? "bg-yellow-400" : "bg-white"}`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Comic Metric Panels */}
      <div className="flex items-center gap-2 md:gap-4 overflow-x-auto py-1">
        {/* Budget */}
        <div className="flex flex-col items-center bg-white border-2 border-black px-3 py-1 rounded-xl shadow-[3px_3px_0px_0px_#000]">
          <span className="text-[10px] font-heading font-extrabold uppercase text-black">
            TREASURY
          </span>
          <span className="font-mono font-extrabold text-sm text-black">
            {formatCurrency(state.budget)}
          </span>
        </div>

        {/* Compliance */}
        <div className="flex flex-col items-center bg-cyan-300 border-2 border-black px-3 py-1 rounded-xl shadow-[3px_3px_0px_0px_#000]">
          <span className="text-[10px] font-heading font-extrabold uppercase text-black">
            COMPLIANCE
          </span>
          <span className="font-mono font-extrabold text-sm text-black">
            {state.complianceScore}%
          </span>
        </div>

        {/* Board */}
        <div className="flex flex-col items-center bg-yellow-200 border-2 border-black px-3 py-1 rounded-xl shadow-[3px_3px_0px_0px_#000]">
          <span className="text-[10px] font-heading font-extrabold uppercase text-black">
            BOARD TRUST
          </span>
          <span className="font-mono font-extrabold text-sm text-black">
            {state.boardApproval}%
          </span>
        </div>

        {/* Morale */}
        <div className="flex flex-col items-center bg-emerald-200 border-2 border-black px-3 py-1 rounded-xl shadow-[3px_3px_0px_0px_#000] hidden sm:flex">
          <span className="text-[10px] font-heading font-extrabold uppercase text-black">
            MORALE
          </span>
          <span className="font-mono font-extrabold text-sm text-black">
            {state.staffMorale}%
          </span>
        </div>

        {/* Deadline */}
        <div className="flex flex-col items-center bg-rose-400 border-2 border-black px-3 py-1 rounded-xl shadow-[3px_3px_0px_0px_#000]">
          <span className="text-[10px] font-heading font-extrabold uppercase text-white drop-shadow-[1px_1px_0px_#000]">
            DEADLINE
          </span>
          <span className="font-mono font-extrabold text-sm text-white drop-shadow-[1px_1px_0px_0px_#000]">
            {monthsRemaining} MO
          </span>
        </div>
      </div>
    </header>
  );
}

