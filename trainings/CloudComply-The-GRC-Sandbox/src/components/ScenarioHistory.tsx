import React from 'react';
import { GameState, ComplianceScores } from '../types';
import { History, Target, Clock, Trophy, Shield, ShieldAlert, ShieldCheck } from 'lucide-react';
import { Tooltip } from './Tooltip';

interface ScenarioHistoryProps {
  history: GameState['scenarioHistory'];
}

export function ScenarioHistory({ history }: ScenarioHistoryProps) {
  if (!history || history.length === 0) {
    return null;
  }

  const formatTime = (ms: number) => {
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    return `${mins}m ${secs}s`;
  };

  const getAverageScore = (scores: ComplianceScores) => {
    if (!scores) return 0;
    const { soc2 = 0, hipaa = 0, iso27001 = 0 } = scores;
    return Math.round((soc2 + hipaa + iso27001) / 3);
  };

  return (
    <div className="px-4 py-2">
      <div className="flex items-center gap-2 mb-3 px-2">
        <History className="w-4 h-4 text-slate-600" />
        <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">Session History</span>
      </div>
      <div className="space-y-2">
        {history.map((entry, idx) => {
          const avgScore = getAverageScore(entry.finalScores);
          return (
            <Tooltip key={entry.id || idx} content={`Played on ${new Date(entry.startTime).toLocaleTimeString()}`} position="right" className="w-full">
              <div className="bg-yellow-50 border border-slate-200 rounded-lg p-3 w-full text-left transition-colors hover:bg-slate-100 group">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-xs font-bold text-black truncate pr-2 group-hover:text-blue-600 transition-colors">{entry.scenarioName}</h4>
                  <div className="flex items-center gap-1 shrink-0 bg-blue-50 px-1.5 py-0.5 rounded text-[10px] font-bold text-blue-700">
                    <Trophy className="w-3 h-3" />
                    +{entry.pointsEarned}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-[11px] text-gray-800 font-medium">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatTime(entry.durationMs)}
                    </div>
                    <div className="flex items-center gap-1 font-bold font-display tracking-wide text-black">
                      <Target className="w-3 h-3 text-blue-500" />
                      {avgScore}% Overall
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-600 font-medium pt-2 border-t border-slate-200/50">
                    <div className="flex items-center gap-1" title="SOC 2">
                      <ShieldCheck className="w-3 h-3 text-blue-500" />
                      {entry.finalScores?.soc2 || 0}%
                    </div>
                    <div className="flex items-center gap-1" title="GDPR">
                      <ShieldAlert className="w-3 h-3 text-emerald-500" />
                      {entry.finalScores?.hipaa || 0}%
                    </div>
                    <div className="flex items-center gap-1" title="ISO 27001">
                      <Shield className="w-3 h-3 text-violet-500" />
                      {entry.finalScores?.iso27001 || 0}%
                    </div>
                  </div>
                </div>
              </div>
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
}
