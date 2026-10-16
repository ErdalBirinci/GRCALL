import React from 'react';
import { Alert, Severity } from '../types';
import { ShieldAlert, Fingerprint, Database, Smartphone, Flame } from 'lucide-react';

interface TriageInboxProps {
  alerts: Alert[];
  selectedAlertId: string | null;
  zeroDayTimers: Record<string, number>;
  onSelectAlert: (id: string) => void;
}

const severityComicStyles: Record<Severity, { bg: string; text: string; border: string; badge: string }> = {
  Low: { bg: 'bg-slate-100', text: 'text-slate-800', border: 'border-black', badge: 'bg-slate-200 text-slate-800' },
  Medium: { bg: 'bg-sky-100', text: 'text-sky-900', border: 'border-black', badge: 'bg-sky-300 text-black' },
  High: { bg: 'bg-amber-100', text: 'text-amber-900', border: 'border-black', badge: 'bg-amber-400 text-black' },
  Critical: { bg: 'bg-red-100', text: 'text-red-900', border: 'border-black', badge: 'bg-red-500 text-white' },
};

const sourceIcons: Record<string, React.ReactNode> = {
  'Entra ID': <Fingerprint className="w-4 h-4" />,
  'Intune': <Smartphone className="w-4 h-4" />,
  'Purview': <Database className="w-4 h-4" />,
  'Defender': <ShieldAlert className="w-4 h-4" />
};

export default function TriageInbox({ alerts, selectedAlertId, zeroDayTimers, onSelectAlert }: TriageInboxProps) {
  return (
    <aside className="w-80 flex flex-col bg-[#FFFBEB] border-r-4 border-black shrink-0 h-full overflow-hidden relative z-10">
      {/* Header Panel */}
      <div className="p-3 border-b-4 border-black flex justify-between items-center bg-[#FFDE59] shrink-0 shadow-comic-sm">
        <div className="flex items-center gap-1.5">
          <ShieldAlert className="w-5 h-5 text-black" />
          <span className="font-comic text-lg uppercase text-black tracking-wider">THREAT DOSSIER</span>
        </div>
        <span className="px-2.5 py-0.5 bg-black text-yellow-300 font-comic text-xs rounded border border-black shadow-comic-sm">
          {alerts.length} INCOMING
        </span>
      </div>
      
      {/* Alerts List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-comic-dots">
        {alerts.length === 0 ? (
          <div className="p-6 text-center text-slate-800 bg-white border-3 border-black rounded-xl shadow-comic h-full flex items-center justify-center">
            <div className="flex flex-col items-center">
              <ShieldAlert className="w-12 h-12 mb-2 text-emerald-500" />
              <span className="font-comic text-xl text-black">INBOX ZERO!</span>
              <span className="font-comic-body text-xs font-bold text-slate-600 mt-1">All threat files contained!</span>
            </div>
          </div>
        ) : (
          alerts.map((alert, idx) => {
            const styles = severityComicStyles[alert.severity];
            const isSelected = selectedAlertId === alert.id;
            const animationDelay = Math.min(idx * 80, 400);

            return (
              <button
                key={alert.id}
                onClick={() => onSelectAlert(alert.id)}
                className={`w-full text-left p-3.5 rounded-xl border-3 border-black cursor-pointer transition-all ${
                  isSelected 
                    ? 'bg-yellow-300 shadow-comic translate-x-1 -translate-y-0.5' 
                    : `${styles.bg} hover:bg-yellow-100 shadow-comic-sm`
                }`}
                style={{ animationDelay: `${animationDelay}ms`, animationFillMode: 'both' }}
              >
                <div className="flex justify-between items-center mb-1.5">
                  <span className={`text-[10px] font-comic uppercase px-2 py-0.5 rounded border border-black ${styles.badge}`}>
                    {alert.severity}
                  </span>
                  
                  <div className="flex gap-1.5 items-center">
                    {alert.isZeroDay && zeroDayTimers[alert.id] !== undefined && (
                      <span className="text-[10px] font-comic bg-red-600 text-white px-2 py-0.5 rounded border border-black animate-pulse flex items-center gap-1 shadow-comic-sm">
                        <Flame className="w-3 h-3" /> 0-DAY: {zeroDayTimers[alert.id]}s
                      </span>
                    )}
                    <span className="text-[10px] font-mono font-bold text-slate-700">
                      {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>

                <div className="font-comic text-lg text-black leading-tight mt-1">
                  {alert.title}
                </div>

                <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-black/20">
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-800">
                    {sourceIcons[alert.source]}
                    <span className="font-comic-body text-xs">{alert.source}</span>
                  </div>
                  {alert.department && (
                    <span className="text-[10px] font-comic uppercase text-black bg-white border border-black px-1.5 py-0.5 rounded shadow-comic-sm">
                      {alert.department}
                    </span>
                  )}
                </div>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}
