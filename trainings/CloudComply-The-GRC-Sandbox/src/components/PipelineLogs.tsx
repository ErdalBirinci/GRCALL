import React, { useState, useEffect } from 'react';
import { TerminalSquare, RefreshCw, AlertTriangle, Play, ShieldAlert } from 'lucide-react';
import { mockApiEngine } from '../lib/mockApiEngine';

interface PipelineLogsProps {
  onRemediate?: (vulnId: string) => void;
}

export function PipelineLogs({ onRemediate }: PipelineLogsProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchLogs = async () => {
      setLoading(true);
      const res = await mockApiEngine.getCicdLogs();
      if (mounted && res.status === 200) {
        setLogs(res.data.logs);
      }
      if (mounted) {
        setLoading(false);
      }
    };
    fetchLogs();
    return () => { mounted = false; };
  }, []);

  return (
    <div className="h-full flex flex-col bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 font-mono text-sm shadow-xl">
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <TerminalSquare className="w-5 h-5 text-indigo-400" />
          <span className="text-slate-600 font-bold tracking-wider">CI/CD PIPELINE LOGS</span>
          <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 text-[10px] font-bold rounded-sm border border-amber-500/30 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" />
            ISSUES DETECTED
          </span>
        </div>
        <button 
          className="p-1.5 hover:bg-slate-800 rounded transition-colors text-slate-600 hover:text-slate-600"
          onClick={() => {
            setLoading(true);
            setLogs([]);
            mockApiEngine.getCicdLogs().then(res => {
              if (res.status === 200) setLogs(res.data.logs);
              setLoading(false);
            });
          }}
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="flex-1 p-4 overflow-y-auto custom-scrollbar">
        {loading ? (
          <div className="text-gray-800 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 animate-spin" />
            Fetching logs from build runner...
          </div>
        ) : (
          <div className="space-y-1.5 pb-8">
            {logs.map((log, index) => {
              let colorClass = 'text-slate-600';
              let icon = null;
              
              if (log.includes('DONE') || log.includes('SUCCESSFUL')) {
                colorClass = 'text-emerald-400';
              } else if (log.includes('WARNING') || log.includes('Medium')) {
                colorClass = 'text-amber-400';
                icon = <AlertTriangle className="w-3.5 h-3.5 inline mr-1" />;
              } else if (log.includes('Critical') || log.includes('secret') || log.includes('PROD_API_KEY')) {
                colorClass = 'text-rose-400 font-bold';
                icon = <ShieldAlert className="w-3.5 h-3.5 inline mr-1" />;
              } else if (log.includes('Starting') || log.includes('Deploying')) {
                colorClass = 'text-blue-400';
                icon = <Play className="w-3.5 h-3.5 inline mr-1" />;
              }

              return (
                <div key={index} className={`flex ${colorClass} hover:bg-slate-900/50 px-2 py-0.5 rounded -mx-2 transition-colors`}>
                  <div className="flex-1 whitespace-pre-wrap font-mono tracking-tight leading-relaxed">
                    {icon}
                    {log}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.5);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(51, 65, 85, 0.5);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(71, 85, 105, 0.8);
        }
      `}</style>
    </div>
  );
}
