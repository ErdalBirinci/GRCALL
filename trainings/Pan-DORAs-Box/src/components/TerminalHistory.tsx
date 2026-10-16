import React, { useState, useMemo, useRef, useEffect } from "react";
import { HistoryEntry, GameState } from "../types";
import { events } from "../events";
import { sideQuests } from "../sideQuests";
import { generatedDailyEvents } from "../dailyOperations";
import { Search, Terminal, ChevronRight } from "lucide-react";

interface Props {
  history: HistoryEntry[];
}

export function TerminalHistory({ history }: Props) {
  const [searchTerm, setSearchTerm] = useState("");
  const logEndRef = useRef<HTMLDivElement>(null);

  const allEvents = { ...events, ...sideQuests, ...generatedDailyEvents };

  const logEntries = useMemo(() => {
    return history
      .map((entry, index) => {
        const event = allEvents[entry.eventId];
        if (!event) return null;

        const choice = event.choices?.find((c) => c.id === entry.choiceId) || {
          text: "Wait 1 month (Forced)",
          consequence: { monthsPassed: 1 } as any,
        };

        const date = new Date(entry.timestamp).toLocaleTimeString([], {
          hour12: false,
        });

        const impactText = [];
        if (choice.consequence) {
          if (choice.consequence.budgetChange)
            impactText.push(
              `Budget: ${choice.consequence.budgetChange > 0 ? "+" : ""}${choice.consequence.budgetChange}`,
            );
          if (choice.consequence.complianceChange)
            impactText.push(
              `Compliance: ${choice.consequence.complianceChange > 0 ? "+" : ""}${choice.consequence.complianceChange}%`,
            );
          if (choice.consequence.boardChange)
            impactText.push(
              `Board: ${choice.consequence.boardChange > 0 ? "+" : ""}${choice.consequence.boardChange}%`,
            );
          if (choice.consequence.moraleChange)
            impactText.push(
              `Morale: ${choice.consequence.moraleChange > 0 ? "+" : ""}${choice.consequence.moraleChange}%`,
            );
        }

        return {
          id: `${entry.eventId}-${entry.timestamp}-${index}`,
          timestamp: date,
          eventTitle: event.title,
          eventDescription: event.description,
          choiceText: choice.text,
          impact: impactText.join(" | ") || "No immediate numeric impact",
          rawText:
            `${date} ${event.title} ${event.description} ${choice.text} ${impactText.join(" ")}`.toLowerCase(),
        };
      })
      .filter(Boolean) as any[];
  }, [history, allEvents]);

  const filteredEntries = useMemo(() => {
    if (!searchTerm.trim()) return logEntries;
    const term = searchTerm.toLowerCase();
    return logEntries.filter((entry) => entry.rawText.includes(term));
  }, [logEntries, searchTerm]);

  useEffect(() => {
    if (logEndRef.current && !searchTerm) {
      logEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [filteredEntries, searchTerm]);

  return (
    <div className="flex flex-col h-full bg-gray-900 rounded-lg overflow-hidden border border-gray-800 shadow-inner font-mono scanlines relative">
      <div className="bg-gray-950 p-3 border-b border-gray-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-teal-500" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-300">
            Terminal Log
          </h3>
        </div>
        <div className="relative">
          <Search className="w-3 h-3 text-gray-500 absolute left-2 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search log..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-gray-900 text-gray-300 text-[10px] rounded pl-7 pr-2 py-1 w-32 focus:outline-none focus:ring-1 focus:ring-teal-500 border border-gray-700 transition-all placeholder:text-gray-600"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-[11px] leading-relaxed">
        {filteredEntries.length === 0 ? (
          <div className="text-gray-600 text-center mt-10">
            {searchTerm
              ? "No entries match your search."
              : "Awaiting system input..."}
          </div>
        ) : (
          filteredEntries.map((entry, i) => (
            <div
              key={entry.id}
              className="border-l-2 border-teal-500/30 pl-3 py-1 group hover:border-teal-500 transition-colors"
            >
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-teal-600 font-bold">
                  [{entry.timestamp}]
                </span>
                <span className="text-gray-300 font-semibold">
                  {entry.eventTitle}
                </span>
              </div>
              <div className="text-gray-500 mb-2 line-clamp-2 group-hover:line-clamp-none transition-all">
                {entry.eventDescription}
              </div>
              <div className="bg-gray-800/50 p-2 rounded border border-gray-800">
                <div className="flex items-start gap-1 mb-1">
                  <ChevronRight className="w-3 h-3 text-teal-500 mt-0.5 shrink-0" />
                  <span className="text-gray-300 font-medium">
                    {entry.choiceText}
                  </span>
                </div>
                <div className="text-[10px] text-teal-600/80 pl-4 font-bold tracking-wider uppercase">
                  {entry.impact}
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={logEndRef} />
      </div>
    </div>
  );
}
