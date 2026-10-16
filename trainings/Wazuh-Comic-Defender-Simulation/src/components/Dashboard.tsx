import React, { useState } from 'react';
import { DashboardTask } from '../types';
import { ShieldCheck, AlertTriangle, Info, Search, ShieldAlert } from 'lucide-react';
import { TooltipText } from './TooltipText';

interface DashboardProps {
  task: DashboardTask;
  onSuccess: () => void;
  onError?: () => void;
  difficulty?: 'easy' | 'normal' | 'hard';
}

export const Dashboard: React.FC<DashboardProps> = ({ task, onSuccess, onError, difficulty = 'normal' }) => {
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleAlertClick = (id: string) => {
    if (isSuccess) return;
    setSelectedAlert(id);
    if (id === task.targetAlertId) {
      setIsSuccess(true);
      timeoutRef.current = setTimeout(() => {
        onSuccess();
      }, 2500);
    } else {
      onError?.();
    }
  };

  const hasHighAlert = task.alerts.some(a => a.level >= 10);

  return (
    <div className={`w-full max-w-5xl mx-auto border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white flex flex-col font-sans ${hasHighAlert && !isSuccess ? 'animate-shake' : ''}`}>
      {/* Header */}
      <div className="bg-[#00D1FF] text-black p-4 border-b-4 border-black flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck size={28} />
          <span className="font-black text-xl uppercase tracking-widest">Wazuh Dashboard</span>
        </div>
        <div className="bg-white text-black font-black px-4 py-1 border-2 border-black text-sm uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          Simulated View
        </div>
      </div>

      <div className="flex flex-1 min-h-[400px]">
        {/* Sidebar */}
        <div className="w-48 md:w-64 bg-gray-100 border-r-4 border-black p-4 flex flex-col gap-4">
          <div className="bg-white font-bold p-2 border-4 border-black flex items-center gap-2 cursor-not-allowed text-gray-400">
            <Info size={18}/> Overview
          </div>
          <div className="bg-[#FFD600] font-black p-2 border-4 border-black flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] translate-x-1 translate-y-1">
            <ShieldAlert size={18}/> Security Events
          </div>
          <div className="bg-white font-bold p-2 border-4 border-black flex items-center gap-2 cursor-not-allowed text-gray-400">
            <AlertTriangle size={18}/> Vulnerabilities
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 md:p-6 bg-white overflow-x-auto">
          <div className="bg-[#FF3E3E] text-white border-4 border-black p-4 mb-6 flex items-start gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <Info size={24} className="flex-shrink-0 mt-1"/>
            <div>
              <h3 className="font-black uppercase text-lg tracking-wider">Current Task</h3>
              <p className="font-bold">
                <TooltipText text={difficulty === 'hard' ? "Analyze the security events and select the most critical or relevant alert." : task.instruction} />
              </p>
            </div>
          </div>

          <div className="mb-4 flex items-center gap-2">
            <Search size={20} className="text-gray-500" />
            <input type="text" placeholder="Search alerts..." className="border-4 border-black p-2 flex-1 bg-gray-50 font-bold" readOnly />
          </div>

          <div className="border-4 border-black overflow-hidden bg-white">
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border-b-4 border-black p-3 font-black uppercase text-sm">Level</th>
                  <th className="border-b-4 border-black p-3 font-black uppercase text-sm">Rule</th>
                  <th className="border-b-4 border-black p-3 font-black uppercase text-sm">Description</th>
                  <th className="border-b-4 border-black p-3 font-black uppercase text-sm">Agent</th>
                </tr>
              </thead>
              <tbody>
                {task.alerts.map((alert) => (
                  <tr 
                    key={alert.id} 
                    onClick={() => handleAlertClick(alert.id)}
                    className={`hover-pop cursor-pointer hover:bg-yellow-50 transition-colors ${selectedAlert === alert.id ? 'bg-[#00D1FF]' : ''}`}
                  >
                    <td className="border-b-2 border-black p-3">
                      <span className={`inline-block w-8 h-8 border-4 border-black text-center font-black ${alert.level >= 7 ? 'bg-[#FF3E3E] text-white' : 'bg-[#00FF41] text-black'} shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                        {alert.level}
                      </span>
                    </td>
                    <td className="border-b-2 border-black p-3 font-mono font-bold text-sm">{alert.rule}</td>
                    <td className="border-b-2 border-black p-3 font-bold"><TooltipText text={alert.description} /></td>
                    <td className="border-b-2 border-black p-3 text-gray-800 font-bold text-sm">{alert.agent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {isSuccess && (
            <div className="mt-6 p-4 bg-[#00FF41] border-4 border-black font-black uppercase tracking-widest text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-xl animate-pulse">
              {task.successMessage}
            </div>
          )}
          {selectedAlert && !isSuccess && selectedAlert !== task.targetAlertId && (
             <div className="mt-6 p-4 bg-[#FF3E3E] text-white border-4 border-black font-black uppercase tracking-wider text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
             Hmm, that does not look like the right alert. Keep looking!
           </div>
          )}
        </div>
      </div>
    </div>
  );
};
