import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from 'recharts';
import { ScenarioHistoryEntry, ComplianceScores } from '../types';
import { Activity } from 'lucide-react';
import { Tooltip } from './Tooltip';

interface Props {
  history: ScenarioHistoryEntry[];
  currentScores: ComplianceScores;
}

export function ComplianceHeatmap({ history, currentScores }: Props) {
  // We want to show the progression from the beginning to now.
  // We will map history entries to data points, and append the current state as the final point.
  
  const data = history.slice().reverse().map((entry, index) => ({
    name: `Scenario ${index + 1}`,
    SOC2: entry.finalScores.soc2,
    HIPAA: entry.finalScores.hipaa,
    ISO27001: entry.finalScores.iso27001,
  }));

  data.push({
    name: 'Current',
    SOC2: currentScores.soc2,
    HIPAA: currentScores.hipaa,
    ISO27001: currentScores.iso27001,
  });

  return (
    <div className="flex-[1_1_300px] min-w-[300px] bg-white border border-slate-200 rounded-2xl p-5 flex flex-col shadow-sm w-full min-h-[300px]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xs font-bold text-slate-600 uppercase tracking-widest">Compliance Heatmap</h3>
          <p className="text-[11px] text-gray-800 mt-1">Score fluctuations over session</p>
        </div>
        <Tooltip content={<div className="flex flex-col max-w-[200px] whitespace-normal text-left"><span className="font-bold mb-1 text-white">Heatmap Trend</span><span className="text-slate-600">Tracks historical score fluctuations across all scenarios played in this session.</span></div>} position="top">
          <Activity className="h-5 w-5 text-slate-600 cursor-help" />
        </Tooltip>
      </div>
      
      <div className="flex-1 w-full min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 20, left: -20, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#64748b' }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#64748b' }}
              domain={[0, 100]}
            />
            <RechartsTooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              labelStyle={{ fontWeight: 'bold', color: '#1e293b', marginBottom: '4px' }}
              itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
            />
            <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            <Line 
              type="monotone" 
              dataKey="SOC2" 
              stroke="#3b82f6" 
              strokeWidth={3} 
              dot={{ r: 4, strokeWidth: 2 }} 
              activeDot={{ r: 6 }} 
            />
            <Line 
              type="monotone" 
              dataKey="HIPAA" 
              stroke="#10b981" 
              strokeWidth={3} 
              dot={{ r: 4, strokeWidth: 2 }} 
              activeDot={{ r: 6 }} 
            />
            <Line 
              type="monotone" 
              dataKey="ISO27001" 
              stroke="#8b5cf6" 
              strokeWidth={3} 
              dot={{ r: 4, strokeWidth: 2 }} 
              activeDot={{ r: 6 }} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
