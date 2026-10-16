import React, { useRef, useEffect } from "react";
import { useGame } from "../context/GameContext";
import { ScrollText, ChevronRight } from "lucide-react";

export default function GameLog() {
  const { state } = useGame();
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [state.events]);

  return (
    <div className="bg-[#f8fafc] border-[6px] border-black flex flex-col flex-1 overflow-hidden h-full shadow-[8px_8px_0_0_#000] rounded-none">
      <div className="p-6 border-b-[6px] border-black bg-[#fef08a] z-10 shrink-0">
        <h2 className="text-3xl font-[Bangers] text-black flex items-center gap-2 uppercase tracking-wide mb-1">
          <ScrollText className="w-6 h-6 text-black stroke-[2.5]" />
          Action Log
        </h2>
        <p className="font-sans font-bold text-black/80">History of events and decisions.</p>
      </div>
      <div className="p-6 overflow-y-auto flex-1 space-y-4 custom-scrollbar bg-white">
        {state.events.length === 0 ? (
          <div className="text-black/50 font-[Bangers] tracking-widest text-xl text-center py-8">
            No events logged yet.
          </div>
        ) : (
          state.events.map((event, index) => (
            <div key={index} className="flex gap-3">
              <div className="mt-1 shrink-0">
                <ChevronRight className="w-6 h-6 text-black stroke-[3]" />
              </div>
              <div className="text-sm font-sans font-bold text-black bg-[#f1f5f9] p-3 border-[3px] border-black shadow-[4px_4px_0_0_#000] flex-1 leading-relaxed">
                {event}
              </div>
            </div>
          ))
        )}
        <div ref={logEndRef} />
      </div>
    </div>
  );
}
