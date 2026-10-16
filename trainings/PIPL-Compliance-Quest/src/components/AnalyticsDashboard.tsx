import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { BarChart2, ShieldCheck, Award, TrendingUp, Users } from 'lucide-react';
import { UserProgress } from '../types';

interface AnalyticsDashboardProps {
  progress: UserProgress;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ progress }) => {
  const chapterCompletionData = [
    { name: 'Ch.1 Juris.', status: progress.completedChapters.includes(1) ? 100 : 20 },
    { name: 'Ch.2 Consent', status: progress.completedChapters.includes(2) ? 100 : 20 },
    { name: 'Ch.3 Sensitive', status: progress.completedChapters.includes(3) ? 100 : 20 },
    { name: 'Ch.4 Export', status: progress.completedChapters.includes(4) ? 100 : 20 },
    { name: 'Ch.5 Rights', status: progress.completedChapters.includes(5) ? 100 : 20 },
    { name: 'Ch.6 Penalties', status: progress.completedChapters.includes(6) ? 100 : 20 },
  ];

  const riskDistributionData = [
    { name: 'High Risk', value: 35, color: '#ef4444' },
    { name: 'Moderate Risk', value: 45, color: '#f59e0b' },
    { name: 'Compliant', value: 20, color: '#10b981' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="bg-white border-3 border-black rounded-2xl p-6 mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-teal-600 border-2 border-black flex items-center justify-center text-white shrink-0 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <BarChart2 className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="bg-teal-100 text-teal-900 font-black text-xs px-2.5 py-0.5 rounded border border-black uppercase">
              EXECUTIVE COMPLIANCE METRICS
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
              PIPL Compliance & Learning Analytics Dashboard
            </h1>
            <p className="text-xs sm:text-sm font-bold text-slate-600 mt-0.5">
              Real-time telemetry on chapter progress, risk index distribution, and statutory readiness.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0_0_rgba(0,0,0,1)] text-center">
          <div className="text-3xl font-black text-purple-700">{progress.xp} XP</div>
          <div className="text-xs font-black uppercase text-slate-600 mt-1">TOTAL MASTER XP</div>
        </div>
        <div className="bg-white border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0_0_rgba(0,0,0,1)] text-center">
          <div className="text-3xl font-black text-emerald-600">{progress.complianceScore}%</div>
          <div className="text-xs font-black uppercase text-slate-600 mt-1">COMPLIANCE READINESS INDEX</div>
        </div>
        <div className="bg-white border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0_0_rgba(0,0,0,1)] text-center">
          <div className="text-3xl font-black text-blue-600">{Math.floor(progress.timeSpentSeconds / 60)}m {progress.timeSpentSeconds % 60}s</div>
          <div className="text-xs font-black uppercase text-slate-600 mt-1">STUDY & TRAINING TIME</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chapter Progress Chart */}
        <div className="bg-white border-3 border-black rounded-2xl p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="font-black text-xs uppercase text-slate-900 mb-4 border-b pb-2">
            CHAPTER MASTERY PROGRESS (%)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chapterCompletionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fontWeight: 'bold' }} />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="status" fill="#6366f1" stroke="#000" strokeWidth={2} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Distribution Chart */}
        <div className="bg-white border-3 border-black rounded-2xl p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="font-black text-xs uppercase text-slate-900 mb-4 border-b pb-2">
            ENTERPRISE PIPL RISK PROFILE DISTRIBUTION
          </h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskDistributionData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {riskDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#000" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
