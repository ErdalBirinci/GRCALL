import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { Trophy, Award, Sparkles } from 'lucide-react';

interface OverallProgressRadialChartProps {
  completedChaptersCount: number;
  totalChaptersCount: number;
  totalXp: number;
  examCompleted: boolean;
}

export const OverallProgressRadialChart: React.FC<OverallProgressRadialChartProps> = ({
  completedChaptersCount,
  totalChaptersCount,
  totalXp,
  examCompleted,
}) => {
  const percentage = Math.round((completedChaptersCount / totalChaptersCount) * 100);

  const data = [
    {
      name: 'Progress',
      value: percentage,
      fill: percentage === 100 ? '#10b981' : percentage > 50 ? '#f59e0b' : '#06b6d4',
    },
  ];

  return (
    <div className="bg-white border-3 border-black p-5 rounded-2xl shadow-[6px_6px_0_0_rgba(0,0,0,1)] flex flex-col justify-between space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b-2 border-black pb-3">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-cyan-400 border-2 border-black flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <Sparkles className="w-5 h-5 text-black fill-current animate-pulse" />
          </div>
          <div>
            <h3 className="font-black text-lg text-black uppercase tracking-tight">
              Overall Completion
            </h3>
            <p className="text-[11px] font-bold text-slate-600">
              6 Episode Simulation Progress
            </p>
          </div>
        </div>
        <span className="bg-yellow-300 text-black font-black text-xs px-2.5 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
          {completedChaptersCount}/{totalChaptersCount} EPISODES
        </span>
      </div>

      {/* Radial Chart View */}
      <div className="relative h-44 w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="65%"
            outerRadius="95%"
            barSize={18}
            data={data}
            startAngle={180}
            endAngle={-180}
          >
            <PolarAngleAxis
              type="number"
              domain={[0, 100]}
              angleAxisId={0}
              tick={false}
            />
            <RadialBar
              background={{ fill: '#e2e8f0' }}
              dataKey="value"
              cornerRadius={10}
            />
          </RadialBarChart>
        </ResponsiveContainer>

        {/* Center Text Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-3xl md:text-4xl font-black text-black tracking-tight">
            {percentage}%
          </span>
          <span className="text-[10px] font-extrabold uppercase text-slate-900 bg-amber-200 border border-black px-2 py-0.5 rounded shadow-[1px_1px_0_0_rgba(0,0,0,1)] mt-0.5">
            {percentage === 100 ? '100% COMPLETE 🎉' : `${completedChaptersCount} OF 6 FINISHED`}
          </span>
        </div>
      </div>

      {/* Footer Metrics */}
      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 text-xs font-black">
        <div className="bg-amber-100 p-2.5 rounded-xl border-2 border-black flex items-center gap-2">
          <Trophy className="w-4.5 h-4.5 text-amber-900" />
          <div>
            <div className="text-[10px] font-extrabold text-slate-600 uppercase">Earned XP</div>
            <div className="text-black font-black">{totalXp} XP</div>
          </div>
        </div>

        <div className="bg-purple-100 p-2.5 rounded-xl border-2 border-black flex items-center gap-2">
          <Award className="w-4.5 h-4.5 text-purple-900" />
          <div>
            <div className="text-[10px] font-extrabold text-slate-600 uppercase">Statutory Exam</div>
            <div className="text-black font-black">{examCompleted ? 'Passed ✅' : 'Pending ⏳'}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
