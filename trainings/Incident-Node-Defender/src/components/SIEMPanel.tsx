import { useState, useEffect } from 'react';
import { Alert } from '../hooks/useSimulation';

interface SIEMPanelProps {
  alerts: Alert[];
  gamePhase: string;
  resourcePoints: number;
}

function ThreatIntelFeed() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [intelSnippets, setIntelSnippets] = useState<string[]>([
    "CISA Advisory: New ransomware strain 'LockBit-X' exploiting zero-day vulnerabilities.",
    "Dark Web Monitor: Access brokers selling credentials for Enterprise VPNs.",
    "FS-ISAC Alert: Lateral movement observed using obfuscated PowerShell."
  ]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchIntel = async () => {
      try {
        const response = await fetch('/api/threat-intel', { method: 'POST' });
        const data = await response.json();
        if (data.snippets && data.snippets.length > 0) {
          setIntelSnippets(data.snippets);
        }
      } catch (error) {
        console.error("Failed to fetch threat intel", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchIntel();
  }, []);

  useEffect(() => {
    if (isLoading) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % intelSnippets.length);
    }, 12000);
    return () => clearInterval(interval);
  }, [intelSnippets.length, isLoading]);

  return (
    <div className="p-4 bg-black border-t-4 border-black shrink-0">
      <h3 className="text-sm font-bold text-yellow-400 uppercase font-['Bangers'] tracking-wider mb-2 flex items-center gap-2">
        <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse border border-black"></span>
        Global Threat Intel
      </h3>
      <p className="text-xs font-bold text-white leading-relaxed min-h-[40px]">
        {isLoading ? (
          <span className="animate-pulse">Loading intel feed...</span>
        ) : (
          <>&gt; {intelSnippets[currentIndex]}</>
        )}
      </p>
    </div>
  );
}

export function SIEMPanel({ alerts, gamePhase, resourcePoints }: SIEMPanelProps) {
  return (
    <aside className="w-80 border-l-4 border-black bg-white flex flex-col shrink-0 z-20">
      <div className="p-4 border-b-4 border-black flex justify-between items-center bg-blue-100 shrink-0">
        <h2 className="text-lg font-['Bangers'] tracking-wide">SIEM Alerts</h2>
        <span className={`text-xs font-bold px-2 py-1 uppercase comic-panel ${gamePhase === 'detection' ? 'bg-orange-300' : gamePhase === 'containment' ? 'bg-blue-300' : 'bg-green-300'}`}>
          PHASE: {gamePhase}
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {alerts.length === 0 && (
           <div className="text-xs font-bold text-center mt-10">Listening for telemetry...</div>
        )}
        {alerts.map(alert => {
          let bgClass = 'bg-white';
          
          if (alert.type === 'CRITICAL') {
             bgClass = 'bg-red-400';
          } else if (alert.type === 'WARNING') {
             bgClass = 'bg-orange-300';
          } else if (alert.type === 'INFO') {
             bgClass = 'bg-blue-300';
          }

          return (
            <div key={alert.id} className={`p-3 flex flex-col gap-1 comic-panel ${bgClass}`}>
              <div className="flex justify-between items-center">
                <span className={`text-sm font-['Bangers'] tracking-wider`}>{alert.type}</span>
                <span className="text-[10px] font-bold">{alert.time}</span>
              </div>
              <p className={`text-xs font-bold`}>{alert.message}</p>
            </div>
          );
        })}
      </div>

      <div className="p-4 bg-yellow-100 border-t-4 border-black shrink-0">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-['Bangers'] tracking-wide">Recovery Actions</h2>
          {gamePhase === 'eradication' && (
            <span className="text-[10px] font-bold text-white comic-panel bg-blue-500 px-2 py-1">RP: {resourcePoints}</span>
          )}
        </div>
        <div className="grid gap-2">
          <button className="w-full py-2 comic-button comic-button-primary">ISOLATE COMPROMISED SEGMENT</button>
          <button className="w-full py-2 comic-button bg-white text-black">ROTATE ACCESS TOKENS</button>
          <button className="w-full py-2 comic-button bg-slate-300 text-slate-500 cursor-not-allowed border-dashed" disabled>RESTORE FROM COLD BACKUP</button>
        </div>
        
        {gamePhase === 'eradication' && (
          <div className="mt-4 pt-4 border-t-4 border-black">
            <p className="text-sm font-['Bangers'] tracking-wider mb-2">ERADICATION PROTOCOLS ACTIVE</p>
            <p className="text-xs font-bold">Click an infected node with <span className="text-blue-700 bg-yellow-300 px-1 border border-black">10 RP</span> to Patch & Decrypt.</p>
          </div>
        )}
      </div>

      <ThreatIntelFeed />
    </aside>
  );
}
