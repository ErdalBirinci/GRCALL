import { useState, useEffect } from 'react';
import { UserAction } from '../hooks/useSimulation';

interface PostMortemReportProps {
  score: number;
  status: 'fired' | 'contained';
  actions: UserAction[];
  onClose: () => void;
}

export function PostMortemReport({ score, status, actions, onClose }: PostMortemReportProps) {
  const [hashResult, setHashResult] = useState<string>('');

  useEffect(() => {
    const generateHash = async () => {
      const encoder = new TextEncoder();
      const payload = JSON.stringify({
        gameId: 'incident-defender',
        score: score.toFixed(1),
        status,
        timestamp: Date.now(),
        salt: 's3cr3t_grc_2026'
      });
      const data = encoder.encode(payload);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      setHashResult(hashHex);
    };
    generateHash();
  }, [score, status]);

  const handleLmsSubmit = () => {
    alert(`Simulation completed and submitted to LMS!\nScore: ${score.toFixed(1)}%\nProof: ${hashResult.substring(0, 16)}...`);
    onClose();
  };

  const isoControlsChecked = actions.some(a => a.action.includes('ISO 27001'));
  const dpaControlText = isoControlsChecked 
    ? 'Pass: Reported breach to DPA within 72h window.'
    : 'Fail: Failed to meet 72h notification window.';

  return (
    <div className="absolute inset-0 z-50 bg-black/80 flex flex-col items-center justify-center p-8 overflow-y-auto">
      <div className="comic-panel p-8 max-w-4xl w-full flex flex-col max-h-[90vh]">
        
        <header className="flex justify-between items-end border-b-4 border-black pb-6 mb-6 shrink-0">
          <div>
            <h1 className="text-4xl font-['Bangers'] tracking-wide text-black">Post-Mortem Executive Report</h1>
            <p className="text-black mt-1 uppercase font-bold">Incident Node Defender / Simulation Alpha-01</p>
          </div>
          <div className="text-right">
            <span className="text-sm font-bold text-black uppercase tracking-widest block mb-1 font-['Bangers']">Final Continuity Score</span>
            <span className={`text-4xl font-['Bangers'] ${status === 'fired' ? 'text-red-600' : 'text-blue-600'}`}>
              {score.toFixed(1)}%
            </span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto pr-4 space-y-8 font-['Comic_Neue']">
          
          <section>
            <h3 className="text-xl font-['Bangers'] tracking-wide text-black uppercase mb-4">Outcome Summary</h3>
            <div className={`p-4 comic-panel ${status === 'fired' ? 'bg-red-400' : 'bg-green-400'}`}>
              <h4 className={`text-2xl font-['Bangers'] ${status === 'fired' ? 'text-white text-shadow-sm' : 'text-white'}`}>
                {status === 'fired' ? 'Simulation Terminated: Leadership Dismissal' : 'Incident Contained: Network Secured'}
              </h4>
              <p className={`text-sm mt-2 font-bold text-black`}>
                {status === 'fired' 
                  ? 'Business continuity dropped below the acceptable threshold of 30%. The board has intervened to replace incident command.'
                  : 'The ransomware lateral movement has been completely eradicated from the network boundary.'}
              </p>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-['Bangers'] text-black uppercase mb-4">ISO 27001 A.16 Control Mapping</h3>
            <div className="grid grid-cols-2 gap-4">
               <div className="p-4 comic-panel bg-white">
                 <div className="flex justify-between items-start mb-2">
                   <h5 className="font-bold text-black text-lg">A.16.1.2 - Reporting InfoSec Events</h5>
                   <span className={`text-[10px] font-bold px-2 py-1 uppercase comic-panel ${isoControlsChecked ? 'bg-green-300' : 'bg-red-300'}`}>
                     {isoControlsChecked ? 'Compliant' : 'Violation'}
                   </span>
                 </div>
                 <p className="text-sm font-bold text-black">{dpaControlText}</p>
               </div>
               <div className="p-4 comic-panel bg-white">
                 <div className="flex justify-between items-start mb-2">
                   <h5 className="font-bold text-black text-lg">A.16.1.5 - Response to Incidents</h5>
                   <span className={`text-[10px] font-bold px-2 py-1 uppercase comic-panel ${score > 50 ? 'bg-green-300' : 'bg-orange-300'}`}>
                     {score > 50 ? 'Effective' : 'Marginal'}
                   </span>
                 </div>
                 <p className="text-sm font-bold text-black">Assessed by overall preservation of business continuity.</p>
               </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-['Bangers'] tracking-wide text-black uppercase mb-4">Action Timeline</h3>
            <div className="space-y-3 bg-white p-4 comic-panel">
              {actions.length === 0 && <p className="text-sm text-black italic font-bold">No significant actions recorded.</p>}
              {actions.map((act, i) => (
                <div key={i} className="flex gap-4 items-start border-b-2 border-black pb-2 last:border-0 last:pb-0">
                  <span className="text-sm font-bold text-black mt-0.5 shrink-0 w-16">{act.time}</span>
                  <div className="flex-1">
                    <p className={`text-md font-bold ${
                      act.type === 'positive' ? 'text-green-700' : 
                      act.type === 'negative' ? 'text-red-700' : 'text-black'
                    }`}>
                      {act.action}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>

        <footer className="mt-8 pt-6 border-t-4 border-black flex justify-between items-center shrink-0">
          <div className="flex flex-col">
            <span className="text-sm font-['Bangers'] text-black uppercase mb-1">Cryptographic Proof of Completion</span>
            <code className="text-sm font-bold text-black bg-yellow-200 px-3 py-1.5 border-2 border-black">{hashResult || 'Generating...'}</code>
          </div>
          <button 
            onClick={handleLmsSubmit}
            className="px-6 py-3 comic-button comic-button-primary"
          >
            Submit to LMS Dashboard
          </button>
        </footer>

      </div>
    </div>
  );
}
