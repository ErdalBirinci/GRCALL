import React from 'react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Cell 
} from 'recharts';
import { UserProgress } from '../types';
import { Award, CheckCircle2, Target, TrendingUp, Clock } from 'lucide-react';

interface ProgressChartProps {
  progress?: UserProgress;
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ progress }) => {
  // Construct chart data for all 7 steps
  const chartData = [
    {
      step: 'Mod 1',
      title: 'PIMS Fundamentals',
      score: progress?.quizScores?.[1] ?? 0,
      completed: progress?.completedModules?.includes(1) ?? false,
    },
    {
      step: 'Mod 2',
      title: 'Clause 5 Requirements',
      score: progress?.quizScores?.[2] ?? 0,
      completed: progress?.completedModules?.includes(2) ?? false,
    },
    {
      step: 'Mod 3',
      title: 'Clause 6 Control Guidance',
      score: progress?.quizScores?.[3] ?? 0,
      completed: progress?.completedModules?.includes(3) ?? false,
    },
    {
      step: 'Mod 4',
      title: 'Clause 7 Controllers',
      score: progress?.quizScores?.[4] ?? 0,
      completed: progress?.completedModules?.includes(4) ?? false,
    },
    {
      step: 'Mod 5',
      title: 'Clause 8 Processors',
      score: progress?.quizScores?.[5] ?? 0,
      completed: progress?.completedModules?.includes(5) ?? false,
    },
    {
      step: 'Mod 6',
      title: 'Audit Simulator',
      score: progress?.auditScore ?? 0,
      completed: progress?.auditCompleted ?? false,
    },
    {
      step: 'Mod 7',
      title: 'Certification Exam',
      score: progress?.examScore ?? 0,
      completed: progress?.examCompleted ?? false,
    },
  ];

  // Calculate stats
  const completedCount = (progress?.completedModules?.length || 0) + 
    (progress?.auditCompleted ? 1 : 0) + 
    (progress?.examCompleted ? 1 : 0);

  const scoresList: number[] = Object.values(progress?.quizScores || {});
  if (progress?.auditCompleted) scoresList.push(progress.auditScore);
  if (progress?.examCompleted) scoresList.push(progress.examScore);

  const avgScore = scoresList.length > 0 
    ? Math.round(scoresList.reduce((a: number, b: number) => a + b, 0) / scoresList.length) 
    : 0;

  // Custom tooltip for Recharts
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white p-3 rounded-xl border-2 border-yellow-400 shadow-[4px_4px_0_0_#0f172a] text-xs space-y-1 z-50">
          <p className="font-black text-yellow-400">{data.step}: {data.title}</p>
          <p className="font-bold">
            Score Accuracy: <span className="text-emerald-300 font-black">{data.score}%</span>
          </p>
          <p className="text-[10px] text-slate-300">
            Status: {data.completed ? '✅ Completed' : '⏳ In Progress / Locked'}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-3 border-slate-900 pb-3">
        <div>
          <span className="bg-yellow-400 text-slate-900 text-[10px] font-black px-2 py-0.5 rounded border border-slate-900 uppercase">
            RECHARTS POWERED ANALYTICS
          </span>
          <h3 className="font-black text-slate-900 text-lg mt-0.5">
            Module Completion & Quiz Score Tracker
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-black bg-emerald-100 text-emerald-900 px-2.5 py-1 rounded-lg border border-emerald-300">
            {completedCount} / 7 Modules Finished
          </span>
        </div>
      </div>

      {/* Top Stat Highlights Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-yellow-50 border-2 border-slate-900 p-3 rounded-xl shadow-[2px_2px_0_0_#0f172a]">
          <div className="flex items-center gap-1.5 text-slate-700 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Modules Done</span>
          </div>
          <p className="text-xl font-black text-slate-900 mt-1">{completedCount} <span className="text-xs font-normal text-slate-600">/ 7</span></p>
        </div>

        <div className="bg-purple-50 border-2 border-slate-900 p-3 rounded-xl shadow-[2px_2px_0_0_#0f172a]">
          <div className="flex items-center gap-1.5 text-slate-700 text-xs font-bold">
            <Target className="w-4 h-4 text-purple-600" />
            <span>Avg Quiz Score</span>
          </div>
          <p className="text-xl font-black text-slate-900 mt-1">{avgScore}%</p>
        </div>

        <div className="bg-cyan-50 border-2 border-slate-900 p-3 rounded-xl shadow-[2px_2px_0_0_#0f172a]">
          <div className="flex items-center gap-1.5 text-slate-700 text-xs font-bold">
            <TrendingUp className="w-4 h-4 text-cyan-600" />
            <span>Audit Simulator</span>
          </div>
          <p className="text-sm font-black text-slate-900 mt-1">
            {progress?.auditCompleted ? `Passed (${progress.auditScore}%)` : 'Not Finished'}
          </p>
        </div>

        <div className="bg-amber-50 border-2 border-slate-900 p-3 rounded-xl shadow-[2px_2px_0_0_#0f172a]">
          <div className="flex items-center gap-1.5 text-slate-700 text-xs font-bold">
            <Award className="w-4 h-4 text-amber-600" />
            <span>ISO Exam Status</span>
          </div>
          <p className="text-sm font-black text-slate-900 mt-1">
            {progress?.examCompleted ? `Certified (${progress.examScore}%)` : 'Incomplete'}
          </p>
        </div>
      </div>

      {/* Main Bar Chart Container */}
      <div className="bg-slate-50 border-3 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0_0_#0f172a]">
        <h4 className="font-black text-xs uppercase text-slate-700 mb-3 flex items-center justify-between">
          <span>Quiz Accuracy Score per Module (%)</span>
          <span className="text-[10px] text-slate-500 font-bold">0% to 100% Scale</span>
        </h4>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" vertical={false} />
              <XAxis 
                dataKey="step" 
                tick={{ fontSize: 11, fontWeight: 'bold', fill: '#0f172a' }}
                axisLine={{ stroke: '#0f172a', strokeWidth: 2 }}
              />
              <YAxis 
                domain={[0, 100]} 
                tick={{ fontSize: 11, fontWeight: 'bold', fill: '#0f172a' }}
                axisLine={{ stroke: '#0f172a', strokeWidth: 2 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={
                      entry.completed 
                        ? '#10b981' // emerald for completed
                        : entry.score > 0 
                        ? '#facc15' // yellow for attempted
                        : '#94a3b8' // slate for unattempted
                    } 
                    stroke="#0f172a"
                    strokeWidth={2}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Legend / Color Explanation */}
        <div className="flex items-center justify-center gap-6 mt-3 pt-2 border-t border-slate-200 text-xs font-bold text-slate-700">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 bg-emerald-500 rounded border border-slate-900 inline-block"></span>
            <span>Completed Step</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 bg-yellow-400 rounded border border-slate-900 inline-block"></span>
            <span>Attempted</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 bg-slate-400 rounded border border-slate-900 inline-block"></span>
            <span>Not Started</span>
          </div>
        </div>
      </div>
    </div>
  );
};
