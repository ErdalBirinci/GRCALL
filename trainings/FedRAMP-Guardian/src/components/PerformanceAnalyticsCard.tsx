import React, { useState } from 'react';
import { UserProgress } from '../types';
import { EPISODES } from '../data/episodes';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { ShieldAlert, Award, TrendingUp, Info, Sparkles, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';

interface Props {
  progress: UserProgress;
  onSelectEpisode?: (episodeId: number) => void;
}

export interface DomainScore {
  domainKey: string;
  domainName: string;
  code: string;
  score: number;
  fullMark: number;
  episodes: number[];
  recommendation: string;
}

export function calculateNistDomainScores(quizScores: Record<number, number>, completedEpisodes: number[]): DomainScore[] {
  // Helper to get score for episode or 0
  const getEpScore = (epId: number): number => {
    if (quizScores[epId] !== undefined) return quizScores[epId];
    if (completedEpisodes.includes(epId)) return 100;
    return 0;
  };

  const domain1 = Math.round((getEpScore(3) + getEpScore(5)) / 2); // Access & Auth (AC/IA)
  const domain2 = Math.round((getEpScore(3) + getEpScore(5)) / 2); // Crypto & Boundary (SC)
  const domain3 = Math.round((getEpScore(2) + getEpScore(4) + getEpScore(8)) / 3); // Assmt & Auth (CA)
  const domain4 = Math.round((getEpScore(1) + getEpScore(4)) / 2); // Config & Inventory (CM/RA)
  const domain5 = Math.round(getEpScore(7)); // Audit & Integrity (AU/SI)
  const domain6 = Math.round((getEpScore(6) + getEpScore(8)) / 2); // Incident & Supply (IR/SR)

  return [
    {
      domainKey: 'ac_ia',
      domainName: 'Access & MFA',
      code: 'AC / IA',
      score: domain1,
      fullMark: 100,
      episodes: [3, 5],
      recommendation: domain1 < 80 ? 'Review Chapter 5 FIPS & MFA controls' : 'Strong Access & MFA stance!'
    },
    {
      domainKey: 'sc_crypto',
      domainName: 'Crypto & Boundary',
      code: 'SC / FIPS',
      score: domain2,
      fullMark: 100,
      episodes: [3, 5],
      recommendation: domain2 < 80 ? 'Re-audit Chapter 3 TIC 3.0 & FIPS boundary' : 'Boundary encryption validated!'
    },
    {
      domainKey: 'ca_assmt',
      domainName: 'Authorization (ATO)',
      code: 'CA / SSP',
      score: domain3,
      fullMark: 100,
      episodes: [2, 4, 8],
      recommendation: domain3 < 80 ? 'Study Chapter 4 SSP & Chapter 8 Board quiz' : 'Authorization package audit ready!'
    },
    {
      domainKey: 'cm_inventory',
      domainName: 'Config & Assets',
      code: 'CM / RA',
      score: domain4,
      fullMark: 100,
      episodes: [1, 4],
      recommendation: domain4 < 80 ? 'Review Chapter 1 Categorization & Asset inventory' : 'Excellent asset baseline!'
    },
    {
      domainKey: 'au_siem',
      domainName: 'Audit & SIEM',
      code: 'AU / SI',
      score: domain5,
      fullMark: 100,
      episodes: [7],
      recommendation: domain5 < 80 ? 'Re-take Chapter 7 Continuous Monitoring quiz' : 'SIEM logging & flaw remediation master!'
    },
    {
      domainKey: 'ir_incident',
      domainName: 'Incident & Risk',
      code: 'IR / SR',
      score: domain6,
      fullMark: 100,
      episodes: [6, 8],
      recommendation: domain6 < 80 ? 'Review Chapter 6 3PAO SAR findings & US-CERT timelines' : 'Incident response readiness high!'
    }
  ];
}

export const PerformanceAnalyticsCard: React.FC<Props> = ({ progress, onSelectEpisode }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [selectedDomain, setSelectedDomain] = useState<DomainScore | null>(null);

  const domainScores = calculateNistDomainScores(progress.quizScores || {}, progress.completedEpisodes || []);

  const totalScore = Math.round(
    domainScores.reduce((acc, d) => acc + d.score, 0) / domainScores.length
  );

  const chartData = domainScores.map(d => ({
    subject: d.code,
    fullName: d.domainName,
    Proficiency: d.score,
    Target: 100
  }));

  // Find lowest domain to suggest re-audit
  const lowestDomain = [...domainScores].sort((a, b) => a.score - b.score)[0];

  const getComplianceGrade = (score: number) => {
    if (score >= 90) return { label: 'A+ ATO APPROVED', color: 'bg-emerald-400 text-black' };
    if (score >= 75) return { label: 'B+ AUDIT READY', color: 'bg-yellow-300 text-black' };
    if (score >= 50) return { label: 'C PRE-AUDIT PHASE', color: 'bg-amber-400 text-black' };
    return { label: 'INCOMPLETE STANCE', color: 'bg-rose-400 text-black' };
  };

  const grade = getComplianceGrade(totalScore);

  return (
    <div className="bg-white rounded-xl border-3 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3 font-sans">
      {/* HEADER ROW */}
      <div className="flex items-center justify-between border-b-2 border-black pb-2">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-600" />
          <h3 className="font-comic text-xl text-slate-900 leading-none">
            NIST PERFORMANCE ANALYTICS
          </h3>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1 hover:bg-slate-100 rounded border border-black font-bold text-xs flex items-center gap-1"
        >
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {isExpanded && (
        <div className="space-y-3">
          {/* OVERALL RATING BADGE */}
          <div className="flex items-center justify-between bg-amber-50 p-2.5 rounded-lg border-2 border-black">
            <div>
              <span className="text-[10px] font-mono font-bold text-slate-600 uppercase block">
                NIST SP 800-53 COMPLIANCE PROFICIENCY
              </span>
              <span className="font-display font-extrabold text-xl text-slate-900">
                {totalScore}% OVERALL
              </span>
            </div>

            <span className={`px-2.5 py-1 rounded-md border border-black font-mono text-xs font-extrabold shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${grade.color}`}>
              {grade.label}
            </span>
          </div>

          {/* RADAR CHART CONTAINER */}
          <div className="bg-slate-900 rounded-xl p-2 border-2 border-black shadow-[ inset_0_2px_4px_rgba(0,0,0,0.6)] relative">
            <div className="w-full h-56">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="65%" data={chartData}>
                  <PolarGrid stroke="#475569" strokeDasharray="3 3" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: '#fde047', fontSize: 11, fontWeight: 'bold' }}
                  />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 9 }} />
                  <Radar
                    name="Current Proficiency"
                    dataKey="Proficiency"
                    stroke="#f43f5e"
                    fill="#fb7185"
                    fillOpacity={0.65}
                    strokeWidth={2}
                  />
                  <Radar
                    name="Target Baseline"
                    dataKey="Target"
                    stroke="#38bdf8"
                    fill="#38bdf8"
                    fillOpacity={0.08}
                    strokeWidth={1}
                    strokeDasharray="2 2"
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-black border-2 border-yellow-300 p-2 rounded text-xs text-white font-mono space-y-0.5 shadow-lg">
                            <p className="text-yellow-300 font-extrabold">{data.fullName} ({data.subject})</p>
                            <p>Proficiency: <span className="text-emerald-400 font-bold">{data.Proficiency}%</span></p>
                            <p className="text-slate-400 text-[10px]">Target: 100%</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-center gap-4 text-[10px] font-mono text-slate-300 pt-1 border-t border-slate-800">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-rose-500 rounded-full inline-block"></span> Your Score
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-sky-400/40 border border-sky-400 rounded-full inline-block"></span> 100% Baseline
              </span>
            </div>
          </div>

          {/* DOMAIN BREAKDOWN LIST */}
          <div className="space-y-1.5 pt-1">
            <span className="text-xs font-extrabold text-slate-900 font-display uppercase tracking-wide block">
              CONTROL FAMILY BREAKDOWN
            </span>

            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1 text-xs">
              {domainScores.map(d => (
                <div
                  key={d.domainKey}
                  onClick={() => setSelectedDomain(d)}
                  className={`p-2 rounded-lg border border-black flex items-center justify-between cursor-pointer transition-colors ${
                    selectedDomain?.domainKey === d.domainKey
                      ? 'bg-yellow-200 font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-slate-50 hover:bg-yellow-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] bg-black text-yellow-300 px-1.5 py-0.5 rounded font-bold">
                      {d.code}
                    </span>
                    <span className="font-medium text-slate-900 text-xs">
                      {d.domainName}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-slate-200 h-2 rounded-full overflow-hidden border border-black">
                      <div
                        className="bg-rose-500 h-full rounded-full"
                        style={{ width: `${d.score}%` }}
                      />
                    </div>
                    <span className="font-mono font-bold text-xs text-slate-900 w-8 text-right">
                      {d.score}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RECOMMENDATION / RE-AUDIT ACTION */}
          {lowestDomain && lowestDomain.score < 100 && (
            <div className="bg-rose-50 border-2 border-rose-600 rounded-lg p-2.5 space-y-1">
              <div className="flex items-center gap-1.5 text-rose-700 font-bold text-xs font-display">
                <TrendingUp className="w-4 h-4" /> FOCUS RECOMMENDATION
              </div>
              <p className="text-xs text-slate-800 font-medium leading-tight">
                {lowestDomain.recommendation}
              </p>
              {onSelectEpisode && lowestDomain.episodes[0] && (
                <button
                  onClick={() => onSelectEpisode(lowestDomain.episodes[0])}
                  className="mt-1 text-xs bg-rose-600 hover:bg-rose-700 text-white font-bold px-2.5 py-1 rounded border border-black flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> Re-audit Chapter {lowestDomain.episodes[0]}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
