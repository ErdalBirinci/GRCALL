import React from "react";
import { useGameContext } from "../GameContext";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

export default function StressAnalytics() {
  const { gameState } = useGameContext();

  const data = gameState.stressHistory.map((point) => ({
    time: Math.floor(point.time / 60), // Convert to hours
    stress: point.stress,
  }));

  // Ensure there's at least enough data to draw a line, if only 1 point, duplicate it.
  if (data.length === 1) {
    data.push({ ...data[0], time: data[0].time + 0.1 });
  }

  return (
    <div className="flex flex-col h-full bg-white comic-border comic-shadow overflow-hidden font-comic">
      <div className="bg-yellow-400 p-4 border-b-[3px] border-black shrink-0">
        <h3 className="text-sm font-bold text-black uppercase tracking-widest mb-1">
          Audit Stress Level
        </h3>
        <p className="text-xs text-black font-bold">
          Live monitoring of the auditee's organizational stress throughout the three-day audit.
        </p>
      </div>
      
      <div className="flex-1 p-4 min-h-[250px] bg-white" style={{ backgroundImage: 'radial-gradient(circle, #e5e7eb 2px, transparent 2px)', backgroundSize: '16px 16px' }}>
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="time" 
                stroke="#a8a29e" 
                fontSize={10} 
                tickFormatter={(value) => `${value}h`}
                type="number"
                domain={[0, 30]} // Max 30 virtual hours
              />
              <YAxis 
                stroke="#a8a29e" 
                fontSize={10} 
                domain={[0, 100]} 
                ticks={[0, 25, 50, 75, 100]}
              />
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7e5e4" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1c1917',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#f5f5f4',
                  fontSize: '12px'
                }}
                itemStyle={{ color: '#fca5a5' }}
                formatter={(value: number) => [`${value}%`, 'Stress']}
                labelFormatter={(label: number) => `Hour ${Math.floor(label)}`}
              />
              <ReferenceLine y={75} stroke="#ef4444" strokeDasharray="3 3" strokeOpacity={0.5} />
              <Area
                type="monotone"
                dataKey="stress"
                stroke="#ef4444"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorStress)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-stone-400 text-xs italic">
            Waiting for data...
          </div>
        )}
      </div>
    </div>
  );
}
