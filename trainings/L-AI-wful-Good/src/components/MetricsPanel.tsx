import React from 'react';
import { Metrics } from '../types';
import { HelpCircle } from 'lucide-react';

interface MetricsPanelProps {
  metrics: Metrics;
}

export const MetricsPanel: React.FC<MetricsPanelProps> = ({ metrics }) => {
  return (
    <div className="flex flex-col gap-4 font-comic-body">
      <div className="bg-[#FFD000] border-3 border-black p-2 shadow-[3px_3px_0px_0px_#000] text-center transform -rotate-1">
        <h3 className="font-comic text-lg text-black uppercase tracking-wider">
          ⚡ HERO STATUS METERS
        </h3>
      </div>
      
      {/* Budget */}
      <MetricBar 
        label="Budget" 
        valueText={`$${(metrics.budget / 1000).toFixed(0)}k / $20k`} 
        percent={Math.min(100, Math.max(0, (metrics.budget / 20000) * 100))}
        barBg="bg-[#00E5FF]"
        badgeBg="bg-[#00E5FF]"
      />
      
      {/* Reputation */}
      <MetricBar 
        label="Reputation" 
        valueText={`${metrics.reputation}%`} 
        percent={metrics.reputation}
        barBg="bg-[#FF2E93]"
        badgeBg="bg-[#FF2E93]"
        textColor="text-white"
      />
      
      {/* Compliance */}
      <MetricBar 
        label="Compliance Score" 
        valueText={`${metrics.compliance}%`} 
        percent={metrics.compliance}
        barBg="bg-[#FFD000]"
        badgeBg="bg-[#FFD000]"
      />
    </div>
  );
};

const MetricBar = ({ label, valueText, percent, barBg, badgeBg, textColor = "text-black" }: { label: string, valueText: string, percent: number, barBg: string, badgeBg: string, textColor?: string }) => {
  return (
    <div className="bg-white border-3 border-black p-3 shadow-[4px_4px_0px_0px_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all">
      <div className="flex justify-between items-center mb-2">
        <span className="font-comic text-base text-black uppercase tracking-wider">{label}</span>
        <span className={`font-comic text-sm px-2 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_#000] ${badgeBg} ${textColor}`}>
          {valueText}
        </span>
      </div>
      <div className="w-full bg-slate-100 h-3 border-2 border-black overflow-hidden relative">
        <div 
          className={`h-full ${barBg} border-r-2 border-black transition-all duration-700`} 
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};
