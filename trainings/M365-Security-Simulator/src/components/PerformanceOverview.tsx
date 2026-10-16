import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { CourseData } from '../types';
import { Activity } from 'lucide-react';

interface PerformanceOverviewProps {
  data: CourseData;
  moduleStats: Record<string, { correct: number, total: number }>;
}

export const PerformanceOverview: React.FC<PerformanceOverviewProps> = ({ data, moduleStats }) => {
  const chartData = useMemo(() => {
    return data.modules.map(mod => {
      const stats = moduleStats[mod.id];
      let percentage = 0;
      if (stats && stats.total > 0) {
        percentage = Math.round((stats.correct / stats.total) * 100);
      }
      return {
        name: mod.title,
        domain: mod.id,
        score: percentage,
        total: stats?.total || 0,
      };
    }).filter(item => item.total > 0); // Only show modules with some activity
  }, [data, moduleStats]);

  if (chartData.length === 0) return null;

  return (
    <section className="bg-white border-[4px] border-black p-4 md:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mt-6">
      <div className="flex items-center gap-3 border-b-[3px] border-black pb-3 mb-6">
        <Activity size={24} className="text-[#00A4EF]" />
        <h2 className="text-xl md:text-2xl font-black uppercase italic tracking-wide">Performance Overview</h2>
      </div>

      <div className="h-64 md:h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{
              top: 20,
              right: 30,
              left: 0,
              bottom: 25,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
            <XAxis 
              dataKey="name" 
              tick={{ fill: '#374151', fontSize: 12, fontWeight: 'bold' }}
              tickLine={false}
              axisLine={{ stroke: '#000', strokeWidth: 2 }}
              interval={0}
              angle={-25}
              textAnchor="end"
              height={60}
            />
            <YAxis 
              tick={{ fill: '#374151', fontSize: 12, fontWeight: 'bold' }}
              tickLine={false}
              axisLine={{ stroke: '#000', strokeWidth: 2 }}
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(0,0,0,0.05)' }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-white border-[3px] border-black p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                      <p className="font-black uppercase text-sm mb-1">{data.name}</p>
                      <p className="font-bold text-[#00A4EF]">{`Accuracy: ${data.score}%`}</p>
                      <p className="text-xs text-gray-600 font-bold mt-1">{`Questions Answered: ${data.total}`}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <ReferenceLine y={70} stroke="#F25022" strokeDasharray="3 3" label={{ position: 'top', value: 'Passing', fill: '#F25022', fontSize: 10, fontWeight: 'bold' }} />
            <Bar dataKey="score" radius={[4, 4, 0, 0]} maxBarSize={60}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.score >= 70 ? '#7FBA00' : '#F25022'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};
