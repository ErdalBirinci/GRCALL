import React from 'react';
import { Activity, Clock, ShieldAlert, Cpu, Network, FileWarning } from 'lucide-react';

interface Metric {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  status?: 'normal' | 'warning' | 'critical';
}

interface Props {
  scenarioId: string;
}

export default function ScenarioDetailCard({ scenarioId }: Props) {
  // Mock data fetching based on scenarioId
  const metrics: Metric[] = [
    {
      label: 'Packet Loss',
      value: '2.4%',
      icon: <Network className="w-6 h-6 stroke-[3]" />,
      status: 'warning',
    },
    {
      label: 'Active Threads',
      value: 1284,
      icon: <Cpu className="w-6 h-6 stroke-[3]" />,
      status: 'critical',
    },
    {
      label: 'Last Log Entry',
      value: new Date().toLocaleTimeString('tr-TR'),
      icon: <Clock className="w-6 h-6 stroke-[3]" />,
      status: 'normal',
    },
    {
      label: 'Threat Signature',
      value: 'EXP-889.B',
      icon: <ShieldAlert className="w-6 h-6 stroke-[3]" />,
      status: 'critical',
    },
    {
      label: 'Impacted Nodes',
      value: 14,
      icon: <Activity className="w-6 h-6 stroke-[3]" />,
      status: 'warning',
    },
    {
      label: 'DLP Alerts',
      value: 3,
      icon: <FileWarning className="w-6 h-6 stroke-[3]" />,
      status: 'critical',
    }
  ];

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'critical': return 'bg-red-400 text-black border-3 border-black shadow-[3px_3px_0_0_#000]';
      case 'warning': return 'bg-orange-300 text-black border-3 border-black shadow-[3px_3px_0_0_#000]';
      default: return 'bg-emerald-300 text-black border-3 border-black shadow-[3px_3px_0_0_#000]';
    }
  };

  return (
    <div className="bg-yellow-300 border-4 border-black rounded-3xl shadow-[5px_5px_0px_0px_#000] p-6 w-full font-comic">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-black font-bangers text-black uppercase tracking-wide">TECHNICAL TELEMETRY GAUGES</h3>
        <span className="px-3 py-1 bg-red-500 text-white text-xs font-black font-bangers uppercase border-2 border-black rounded-xl shadow-[2px_2px_0_0_#000] flex items-center gap-1.5 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-white"></span> LIVE SYNC
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {metrics.map((metric, idx) => (
          <div key={idx} className={`p-4 rounded-2xl flex flex-col gap-2 ${getStatusColor(metric.status)}`}>
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-xl bg-white border-2 border-black text-black shadow-[2px_2px_0_0_#000]">
                {metric.icon}
              </div>
            </div>
            <div>
              <div className="text-xs font-black font-bangers uppercase text-black mb-0.5">{metric.label}</div>
              <div className="text-2xl font-black font-bangers text-black tracking-wide">{metric.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
