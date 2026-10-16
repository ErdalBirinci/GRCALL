import React from "react";
import { X, History, ChevronRight, Download } from "lucide-react";
import { events } from "../events";
import { sideQuests } from "../sideQuests";
import { generatedDailyEvents } from "../dailyOperations";
import { HistoryEntry } from "../types";

interface Props {
  history: HistoryEntry[];
  onClose: () => void;
}

export function DecisionLogModal({ history, onClose }: Props) {
  const handleExport = () => {
    let content = "--- DORA LEAD MANAGER AUDIT TRAIL ---\n\n";
    history.forEach((entry, idx) => {
      const event =
        events[entry.eventId] ||
        sideQuests[entry.eventId] ||
        generatedDailyEvents[entry.eventId];
      if (!event) return;
      const choice = event.choices?.find((c) => c.id === entry.choiceId) || {
        text: "Wait 1 month (Forced)",
      };

      const dateStr = entry.timestamp
        ? new Date(entry.timestamp).toISOString()
        : new Date().toISOString();

      content += `[${dateStr}] DECISION ${idx + 1}\n`;
      content += `Event: ${event.title}\n`;
      content += `Action Taken: ${choice.text}\n`;
      content += `-------------------------------------------\n\n`;
    });

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dora_audit_trail_${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
      <div className="bg-white border border-gray-200 rounded-xl w-full max-w-3xl max-h-[80vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div className="flex items-center gap-3">
            <History className="w-6 h-6 text-teal-500" />
            <h2 className="text-xl font-heading font-extrabold text-gray-900 tracking-widest uppercase">
              Decision Log
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handleExport}
              disabled={history.length === 0}
              className="flex items-center gap-2 px-3 py-1.5 bg-gray-900 hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-xs font-bold rounded uppercase tracking-wider transition-colors"
            >
              <Download className="w-4 h-4" /> Export Trail
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-700 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1 bg-white space-y-4 min-h-[300px]">
          {history.length === 0 ? (
            <div className="text-center text-gray-500 py-10 font-mono">
              No decisions logged in current simulation.
            </div>
          ) : (
            history.map((entry, index) => {
              const event =
                events[entry.eventId] ||
                sideQuests[entry.eventId] ||
                generatedDailyEvents[entry.eventId];
              // choiceId could be 'force_wait' for some special cases
              const choice = event?.choices?.find(
                (c) => c.id === entry.choiceId,
              ) || {
                text: "Wait 1 month (Forced)",
                consequence: { monthsPassed: 1 },
              };

              if (!event) return null;

              const cons = [];
              const consequence = choice.consequence as any;
              if (consequence?.boardChange)
                cons.push(
                  `${consequence.boardChange > 0 ? "+" : ""}${consequence.boardChange}% Board`,
                );
              if (consequence?.complianceChange)
                cons.push(
                  `${consequence.complianceChange > 0 ? "+" : ""}${consequence.complianceChange}% Compliance`,
                );
              if (consequence?.budgetChange)
                cons.push(
                  `${consequence.budgetChange > 0 ? "+" : "-"}${new Intl.NumberFormat("en-EU", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(Math.abs(consequence.budgetChange))}`,
                );
              if (consequence?.moraleChange)
                cons.push(
                  `${consequence.moraleChange > 0 ? "+" : ""}${consequence.moraleChange}% Morale`,
                );
              const impactStr =
                cons.length > 0
                  ? cons.join(" | ")
                  : "No immediate numeric impact";

              const dateStr = entry.timestamp
                ? new Date(entry.timestamp).toLocaleString()
                : "";

              return (
                <div
                  key={index}
                  className="p-4 bg-gray-50 border border-gray-200 rounded-lg flex flex-col gap-2 relative"
                >
                  <div className="flex items-center justify-between border-b border-gray-200 pb-2 mb-1">
                    <span className="text-xs text-teal-600 font-bold tracking-wider uppercase">
                      Decision {index + 1}
                    </span>
                    <span className="text-xs text-gray-500 font-bold tracking-wider uppercase">
                      {event.title}
                    </span>
                  </div>
                  {dateStr && (
                    <div className="absolute top-4 right-4 text-[10px] text-gray-400 font-mono">
                      {dateStr}
                    </div>
                  )}
                  <div className="text-sm text-gray-800 flex gap-2 items-start font-semibold">
                    <ChevronRight className="w-4 h-4 mt-0.5 text-teal-500 shrink-0" />
                    <span>{choice.text}</span>
                  </div>
                  <div className="text-[11px] font-medium text-gray-500 mt-2 p-2 bg-white rounded border border-gray-200 shadow-sm">
                    Impact:{" "}
                    <span className="text-gray-700 font-bold">{impactStr}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
