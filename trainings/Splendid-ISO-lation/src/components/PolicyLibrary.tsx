import React, { useMemo } from "react";
import { useGameContext } from "../GameContext";
import isoClauses from "../data/isoClauses.json";
import { BookOpen, Lock } from "lucide-react";

export default function PolicyLibrary() {
  const { gameState } = useGameContext();

  const encounteredClauses = useMemo(() => {
    const clauses = new Set<string>();
    gameState.collectedEvidence.forEach((ev) => {
      if (ev.correctClause) {
        clauses.add(ev.correctClause);
      }
    });
    gameState.recordedFindings.forEach((finding) => {
      if (finding.clause) {
        clauses.add(finding.clause);
      }
    });
    return clauses;
  }, [gameState.collectedEvidence, gameState.recordedFindings]);

  return (
    <div className="space-y-4 font-comic">
      <div className="flex items-center gap-2 mb-2 bg-yellow-400 inline-flex px-2 py-1 comic-border">
        <BookOpen className="w-5 h-5 text-black" />
        <h3 className="text-lg font-bold text-black uppercase tracking-widest">ISO 27001 Library</h3>
      </div>
      <p className="text-black text-sm bg-white inline-block px-2 border-2 border-black">
        Clauses are unlocked as you encounter them during the audit.
      </p>

      <div className="space-y-3">
        {isoClauses.map((clauseItem) => {
          const isUnlocked = encounteredClauses.has(clauseItem.clause);

          return (
            <div
              key={clauseItem.clause}
              className={`p-3 comic-border ${
                isUnlocked
                  ? "bg-cyan-100 comic-shadow-sm"
                  : "bg-gray-100 opacity-80"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className={`font-bold text-lg uppercase tracking-widest ${isUnlocked ? "text-black bg-white px-1 border-2 border-black" : "text-gray-500"}`}>
                  Clause {clauseItem.clause}
                </div>
                {!isUnlocked && <Lock className="w-3 h-3 text-stone-400 mt-0.5" />}
              </div>
              
              {isUnlocked ? (
                <>
                  <div className="text-sm font-bold text-black mt-2 mb-1 uppercase">
                    {clauseItem.title}
                  </div>
                  <div className="text-sm text-black bg-white p-2 comic-border mt-2">
                    {clauseItem.description}
                  </div>
                </>
              ) : (
                <div className="text-sm text-gray-500 mt-2 italic">
                  Locked. Discover evidence related to this clause to read its contents.
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
