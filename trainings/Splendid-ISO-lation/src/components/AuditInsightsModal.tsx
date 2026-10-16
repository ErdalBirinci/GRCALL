import React from "react";
import { useGameContext } from "../GameContext";
import { Activity, X, TrendingUp, TrendingDown, Target, AlertTriangle } from "lucide-react";

interface Props {
  onClose: () => void;
}

export default function AuditInsightsModal({ onClose }: Props) {
  const { gameState } = useGameContext();

  const timeUsedPercentage = (gameState.elapsedTimeMinutes / gameState.maxTimeMinutes) * 100;
  
  let performanceRating = "Satisfactory";
  if (gameState.score.majorNCs === 0 && gameState.score.minorNCs < 2) {
    performanceRating = "Excellent";
  } else if (gameState.score.majorNCs > 2) {
    performanceRating = "Needs Improvement";
  }

  const stressLevel = Math.min(
    100,
    gameState.score.minorNCs * 15 + gameState.score.majorNCs * 30,
  );

  return (
    <div className="fixed inset-0 bg-yellow-400/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-2xl comic-border comic-shadow overflow-hidden flex flex-col font-comic transform -rotate-1">
        <div className="bg-cyan-400 p-6 border-b-[3px] border-black flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white comic-border shadow-[2px_2px_0_0_#000]">
              <Activity className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-black uppercase tracking-widest">Audit Insights</h2>
              <p className="text-sm font-bold uppercase tracking-widest text-black bg-white inline-block px-2 border-2 border-black mt-1">
                Live Performance Summary
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 bg-white comic-border shadow-[2px_2px_0_0_#000] hover:bg-red-400 transition-colors text-black"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 bg-white" style={{ backgroundImage: 'radial-gradient(circle, #e5e7eb 2px, transparent 2px)', backgroundSize: '16px 16px' }}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white comic-border p-4 comic-shadow-sm text-center">
              <div className="text-sm font-bold text-black uppercase tracking-widest mb-2 bg-yellow-400 inline-block px-2 border-2 border-black">
                Overall Rating
              </div>
              <div className={`text-2xl font-bold uppercase mt-2 ${
                performanceRating === "Excellent" ? "text-cyan-600" :
                performanceRating === "Needs Improvement" ? "text-red-600" :
                "text-yellow-600"
              }`}>
                {performanceRating}
              </div>
            </div>
            
            <div className="bg-white comic-border p-4 comic-shadow-sm text-center">
              <div className="text-sm font-bold text-black uppercase tracking-widest mb-2 bg-yellow-400 inline-block px-2 border-2 border-black">
                Time Utilization
              </div>
              <div className="text-2xl font-bold text-black uppercase mt-2">
                {timeUsedPercentage.toFixed(0)}%
              </div>
            </div>

            <div className="bg-white comic-border p-4 comic-shadow-sm text-center">
              <div className="text-sm font-bold text-black uppercase tracking-widest mb-2 bg-yellow-400 inline-block px-2 border-2 border-black">
                Auditee Stress
              </div>
              <div className={`text-2xl font-bold uppercase mt-2 ${
                stressLevel > 75 ? "text-red-600" : stressLevel > 40 ? "text-yellow-600" : "text-cyan-600"
              }`}>
                {stressLevel}%
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-comic">
            <div className="bg-cyan-100 comic-border p-5 comic-shadow-sm">
              <h3 className="text-lg font-bold text-black uppercase tracking-widest flex items-center gap-2 mb-4 bg-white inline-block px-2 comic-border shadow-[2px_2px_0_0_#000]">
                <TrendingUp className="w-5 h-5" /> Key Strengths
              </h3>
              <ul className="space-y-4">
                {gameState.score.conformities > 0 ? (
                  <li className="flex gap-3 text-lg text-black bg-white p-2 comic-border">
                    <Target className="w-6 h-6 shrink-0 mt-0.5" />
                    <span>Identified {gameState.score.conformities} positive conformities.</span>
                  </li>
                ) : null}
                {gameState.auditeePatience > 60 ? (
                  <li className="flex gap-3 text-lg text-black bg-white p-2 comic-border">
                    <Target className="w-6 h-6 shrink-0 mt-0.5" />
                    <span>Maintained excellent rapport with the auditee.</span>
                  </li>
                ) : null}
                {gameState.collectedEvidence.length > 3 ? (
                  <li className="flex gap-3 text-lg text-black bg-white p-2 comic-border">
                    <Target className="w-6 h-6 shrink-0 mt-0.5" />
                    <span>Strong evidence gathering ({gameState.collectedEvidence.length} items collected).</span>
                  </li>
                ) : null}
                
                {gameState.score.conformities === 0 && gameState.auditeePatience <= 60 && gameState.collectedEvidence.length <= 3 && (
                  <li className="text-lg text-black italic bg-white p-2 comic-border">Keep investigating to build your strengths.</li>
                )}
              </ul>
            </div>

            <div className="bg-yellow-100 comic-border p-5 comic-shadow-sm">
              <h3 className="text-lg font-bold text-black uppercase tracking-widest flex items-center gap-2 mb-4 bg-white inline-block px-2 comic-border shadow-[2px_2px_0_0_#000]">
                <TrendingDown className="w-5 h-5" /> Areas for Improvement
              </h3>
              <ul className="space-y-4">
                {gameState.score.majorNCs > 0 ? (
                  <li className="flex gap-3 text-lg text-black bg-white p-2 comic-border">
                    <AlertTriangle className="w-6 h-6 shrink-0 mt-0.5 text-red-500" />
                    <span>Found {gameState.score.majorNCs} Major Non-Conformities indicating significant risks.</span>
                  </li>
                ) : null}
                {gameState.auditeePatience < 40 ? (
                  <li className="flex gap-3 text-lg text-black bg-white p-2 comic-border">
                    <AlertTriangle className="w-6 h-6 shrink-0 mt-0.5 text-red-500" />
                    <span>Auditee patience is low. Consider a gentler approach.</span>
                  </li>
                ) : null}
                {timeUsedPercentage > 80 && gameState.collectedEvidence.length < 5 ? (
                  <li className="flex gap-3 text-lg text-black bg-white p-2 comic-border">
                    <AlertTriangle className="w-6 h-6 shrink-0 mt-0.5 text-red-500" />
                    <span>Time is running short but evidence collection is low.</span>
                  </li>
                ) : null}

                {gameState.score.majorNCs === 0 && gameState.auditeePatience >= 40 && (timeUsedPercentage <= 80 || gameState.collectedEvidence.length >= 5) && (
                  <li className="text-lg text-black italic bg-white p-2 comic-border">No major concerns at the moment. Keep up the good work.</li>
                )}
              </ul>
            </div>
          </div>
        </div>
        
        <div className="bg-yellow-400 p-6 border-t-[3px] border-black flex justify-end">
          <button
            onClick={onClose}
            className="px-8 py-3 comic-button bg-white text-black font-comic font-bold text-xl uppercase tracking-widest transition-colors"
          >
            Close Insights
          </button>
        </div>
      </div>
    </div>
  );
}
