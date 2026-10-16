import React, { useMemo, useState } from "react";
import { GameEvent, GameState, HistoryEntry } from "../types";
import { RiskAssessmentChart } from "./RiskAssessmentChart";
import { TerminalHistory } from "./TerminalHistory";
import { Code, Activity, Terminal, Shield } from "lucide-react";

export function SchemaInspector({
  event,
  state,
  history,
}: {
  event: GameEvent;
  state: GameState;
  history: HistoryEntry[];
}) {
  const [activeTab, setActiveTab] = useState<"schema" | "risk" | "terminal">(
    "terminal",
  );

  const highlightedJSON = useMemo(() => {
    const jsonString = JSON.stringify(event, null, 2);
    return jsonString
      .replace(
        /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
        function (match) {
          let cls = "text-red-600 font-bold"; // number
          if (/^"/.test(match)) {
            if (/:$/.test(match)) {
              cls = "text-black font-extrabold"; // key
            } else {
              cls = "text-blue-700 font-bold"; // string
            }
          } else if (/true|false/.test(match)) {
            cls = "text-emerald-700 font-bold"; // boolean
          } else if (/null/.test(match)) {
            cls = "text-purple-700 font-bold"; // null
          }
          return `<span class="${cls}">${match}</span>`;
        },
      )
      .replace(/([{}\[\]])/g, '<span class="text-black font-extrabold">$1</span>');
  }, [event]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 shrink-0 flex-wrap gap-2">
        <h3 className="font-heading font-extrabold text-lg uppercase tracking-wider text-black">
          FIELD DOSSIER
        </h3>
        <div className="flex bg-white rounded-xl p-1 border-3 border-black shadow-[3px_3px_0px_0px_#000]">
          <button
            onClick={() => setActiveTab("terminal")}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-heading font-extrabold uppercase transition-all ${activeTab === "terminal" ? "bg-yellow-300 border-2 border-black text-black shadow-[2px_2px_0px_0px_#000]" : "text-black hover:bg-gray-100"}`}
          >
            <Terminal className="w-3.5 h-3.5" /> LOG
          </button>
          <button
            onClick={() => setActiveTab("schema")}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-heading font-extrabold uppercase transition-all ${activeTab === "schema" ? "bg-cyan-300 border-2 border-black text-black shadow-[2px_2px_0px_0px_#000]" : "text-black hover:bg-gray-100"}`}
          >
            <Code className="w-3.5 h-3.5" /> SCHEMA
          </button>
          <button
            onClick={() => setActiveTab("risk")}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-heading font-extrabold uppercase transition-all ${activeTab === "risk" ? "bg-rose-300 border-2 border-black text-black shadow-[2px_2px_0px_0px_#000]" : "text-black hover:bg-gray-100"}`}
          >
            <Activity className="w-3.5 h-3.5" /> RISK
          </button>
        </div>
      </div>

      {activeTab === "schema" && (
        <>
          <div className="flex-1 bg-white rounded-xl p-4 font-mono text-[11px] leading-normal border-3 border-black overflow-y-auto overflow-x-hidden shadow-[4px_4px_0px_0px_#000]">
            <pre
              className="whitespace-pre-wrap break-all text-black"
              dangerouslySetInnerHTML={{ __html: highlightedJSON }}
            />
          </div>

          <div className="mt-4 p-4 border-3 border-black bg-yellow-200 rounded-xl shrink-0 shadow-[4px_4px_0px_0px_#000]">
            <h4 className="font-heading font-extrabold text-sm uppercase text-black mb-1">
              FIELD COMMAND MEMO
            </h4>
            <p className="text-xs text-black font-semibold leading-relaxed">
              Every choice directly modulates board confidence, compliance score, and operational treasury! Choose carefully, Commander!
            </p>
          </div>
        </>
      )}

      {activeTab === "risk" && (
        <div className="flex-1 flex flex-col min-h-0 bg-white border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_#000]">
          <RiskAssessmentChart state={state} />
        </div>
      )}

      {activeTab === "terminal" && (
        <div className="flex-1 flex flex-col min-h-0 bg-white border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_#000]">
          <TerminalHistory history={history} />
        </div>
      )}
    </div>
  );
}

