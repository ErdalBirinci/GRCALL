import React from 'react';
import { Network, FileWarning, ArrowDown, MapPin, AlertTriangle, ShieldAlert } from 'lucide-react';
import { entraLogs, purviewLogs } from '../data';
import { EntraIDLog, PurviewDLPLog } from '../types';

type TimelineEvent = 
  | { type: 'entra'; data: EntraIDLog; timestamp: string }
  | { type: 'purview'; data: PurviewDLPLog; timestamp: string };

export default function ThreatTimeline() {
  const events: TimelineEvent[] = [
    ...entraLogs.map(log => ({ type: 'entra' as const, data: log, timestamp: log.timestamp })),
    ...purviewLogs.map(log => ({ type: 'purview' as const, data: log, timestamp: log.timestamp }))
  ].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="bg-yellow-300 border-4 border-black rounded-3xl shadow-[6px_6px_0px_0px_#000] p-6 w-full font-comic">
      <div className="flex items-center justify-between mb-6 border-b-3 border-black pb-4">
        <div>
          <h3 className="text-2xl font-black font-bangers text-black uppercase tracking-wide">THREAT SEQUENCE TIMELINE</h3>
          <p className="text-xs font-bold text-slate-900 mt-0.5">Chronological log analysis of the "Midnight Data Leak" scenario</p>
        </div>
      </div>

      <div className="relative border-l-4 border-black ml-4 space-y-6 pb-2">
        {events.map((event, index) => {
          const isEntra = event.type === 'entra';
          
          return (
            <div key={index} className="relative pl-8">
              {/* Timeline dot */}
              <div className={`absolute -left-[12px] top-1 w-5 h-5 rounded-full border-3 border-black ${isEntra ? 'bg-cyan-400' : 'bg-purple-400'} shadow-[2px_2px_0_0_#000]`} />
              
              <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center mb-2">
                <span className="text-xs font-mono font-black text-black bg-white border-2 border-black px-2.5 py-0.5 rounded-xl shadow-[2px_2px_0_0_#000]">
                  {formatDate(event.timestamp)} {formatTime(event.timestamp)}
                </span>
                {isEntra ? (
                  <span className="text-xs uppercase font-black font-bangers text-black bg-cyan-300 px-2.5 py-0.5 rounded-xl border-2 border-black shadow-[2px_2px_0_0_#000]">
                    Entra ID Sign-in
                  </span>
                ) : (
                  <span className="text-xs uppercase font-black font-bangers text-black bg-purple-300 px-2.5 py-0.5 rounded-xl border-2 border-black shadow-[2px_2px_0_0_#000]">
                    Purview DLP Alert
                  </span>
                )}
              </div>

              <div className={`p-4 rounded-2xl border-3 border-black shadow-[4px_4px_0_0_#000] ${isEntra ? 'bg-cyan-100' : 'bg-purple-100'}`}>
                {isEntra ? (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-cyan-300 border-2 border-black text-black rounded-xl mt-0.5 shadow-[2px_2px_0_0_#000]">
                      <Network className="w-5 h-5 stroke-[3]" />
                    </div>
                    <div>
                      <h4 className="font-black font-bangers text-lg text-black mb-1">{event.data.event}</h4>
                      <div className="flex flex-wrap gap-x-4 gap-y-2 mt-1">
                        <div className="flex items-center gap-1 text-xs font-bold text-black">
                          <span className="font-black text-slate-700">User:</span> {event.data.user}
                        </div>
                        <div className="flex items-center gap-1 text-xs font-bold text-black">
                          <span className="font-black text-slate-700">IP:</span> {event.data.ipAddress}
                        </div>
                        <div className="flex items-center gap-1 text-xs font-bold text-black">
                          <MapPin className="w-3.5 h-3.5 text-black stroke-[3]" /> {event.data.location}
                        </div>
                        {event.data.riskLevel === 'High' && (
                          <div className="flex items-center gap-1 text-xs text-white font-black font-bangers bg-red-500 border border-black px-2 py-0.5 rounded-lg shadow-[1px_1px_0_0_#000]">
                            <AlertTriangle className="w-3.5 h-3.5 stroke-[3]" /> HIGH RISK
                          </div>
                        )}
                        <div className="flex items-center gap-1 text-xs font-bold text-black">
                          <span className="font-black text-slate-700">MFA:</span> 
                          <span className={event.data.mfaStatus === 'Bypassed' ? 'text-red-600 font-black' : ''}>
                            {event.data.mfaStatus}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-300 border-2 border-black text-black rounded-xl mt-0.5 shadow-[2px_2px_0_0_#000]">
                      <FileWarning className="w-5 h-5 stroke-[3]" />
                    </div>
                    <div>
                      <h4 className="font-black font-bangers text-lg text-black mb-1">{event.data.action}: {event.data.fileName}</h4>
                      <div className="flex flex-wrap gap-x-4 gap-y-2 mt-1">
                        <div className="flex items-center gap-1 text-xs font-bold text-black">
                          <span className="font-black text-slate-700">User:</span> {event.data.user}
                        </div>
                        <div className="flex items-center gap-1 text-xs font-bold text-black">
                          <span className="font-black text-slate-700">Size:</span> {event.data.fileSizeMB} MB
                        </div>
                        <div className="flex items-center gap-1 text-xs text-black font-black font-bangers bg-purple-300 border border-black px-2 py-0.5 rounded-lg shadow-[1px_1px_0_0_#000]">
                          <ShieldAlert className="w-3.5 h-3.5 stroke-[3]" /> {event.data.sensitivityLabel}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
