import React from 'react';
import { FileText, CheckCircle, AlertCircle, Info, User } from 'lucide-react';
import { Tooltip } from './Tooltip';
import { AuditLog } from '../types';

interface AuditLogViewerProps {
  logs: AuditLog[];
}

export function AuditLogViewer({ logs }: AuditLogViewerProps) {
  return (
    <div className="flex-[1_1_300px] min-w-[300px] comic-panel overflow-hidden flex flex-col min-h-[250px] max-h-[350px]">
      <div className="bg-yellow-100 border-b-4 border-black px-5 py-4 flex items-center justify-between">
        <Tooltip content={<div className="flex flex-col max-w-[200px] whitespace-normal"><span className="font-bold mb-1 text-white">Live Audit Log</span><span className="text-slate-600">A real-time, immutable record of all system events, actions, and compliance state changes.</span></div>} position="top">
          <div className="flex items-center gap-2 cursor-help">
            <FileText className="w-4 h-4 text-gray-800" />
            <span className="text-xs font-bold text-black uppercase tracking-wider">Live Audit Log</span>
          </div>
        </Tooltip>
        <span className="text-[10px] bg-white border border-slate-200 px-2 py-1 rounded text-gray-800 font-mono">
          System Time: {new Date().toISOString().split('T')[1].split('.')[0]} UTC
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {logs.map((log) => (
          <div key={log.id} className="flex flex-col sm:flex-row sm:items-start gap-3 p-3 rounded-xl hover:bg-yellow-50 transition-colors border border-transparent hover:border-slate-100">
            <div className="mt-0.5 shrink-0">
              {log.status === 'success' && <CheckCircle className="w-4 h-4 text-emerald-500" />}
              {log.status === 'warning' && <AlertCircle className="w-4 h-4 text-amber-500" />}
              {log.status === 'error' && <AlertCircle className="w-4 h-4 text-rose-500" />}
              {log.status === 'info' && <Info className="w-4 h-4 text-blue-500" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 mb-1">
                <span className="text-xs font-bold text-black">{log.action}</span>
                <span className="text-[10px] font-mono text-slate-600">{new Date(log.timestamp).toLocaleTimeString()}</span>
              </div>
              <p className="text-xs text-gray-900 mb-1.5 leading-relaxed">{log.detail}</p>
              <div className="flex items-center gap-2 text-[10px] font-mono text-gray-800">
                <div className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  {log.actor}
                </div>
              </div>
            </div>
          </div>
        ))}
        {logs.length === 0 && (
          <div className="h-full flex items-center justify-center text-sm text-slate-600 italic">
            No audit logs available.
          </div>
        )}
      </div>
    </div>
  );
}
