import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface ReadinessGaugeProps {
  percentage: number;
}

export const ReadinessGauge = ({ percentage }: ReadinessGaugeProps) => {
  const data = [
    { name: 'Completed', value: percentage },
    { name: 'Remaining', value: 100 - percentage },
  ];
  const COLORS = ['#06b6d4', '#e2e8f0'];

  return (
    <div className="h-[200px] w-full relative flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="80%"
            startAngle={180}
            endAngle={0}
            innerRadius={75}
            outerRadius={95}
            paddingAngle={0}
            dataKey="value"
            stroke="#0f172a"
            strokeWidth={3}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute top-[72%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
        <h3 className="text-4xl font-bold font-heading text-[#0f172a] drop-shadow-[2px_2px_0px_#facc15]">{percentage}%</h3>
        <p className="text-xs font-bold font-heading text-[#0f172a] uppercase tracking-wider bg-[#facc15] px-2 py-0.5 border border-[#0f172a] rounded mt-0.5 shadow-[1px_1px_0px_#0f172a]">READINESS</p>
      </div>
    </div>
  );
};

