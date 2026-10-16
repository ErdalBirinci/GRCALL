import React, { useState, useEffect, useCallback } from 'react';
import { VIOLATIONS, POLICIES } from './data';
import OfficeMap from './components/OfficeMap';
import { AlertTriangle, ShieldCheck, CheckCircle2, XCircle, Clock, FileSearch, BookOpen, Play } from 'lucide-react';
import { Zone } from './types';
import { DialogueManager } from './lib/DialogueManager';

const START_TIME = 8 * 60 + 30; // 08:30 (510 minutes)
const END_TIME = 18 * 60;       // 18:00 (1080 minutes)

export default function App() {
  const [virtualTime, setVirtualTime] = useState(START_TIME);
  const [activeZone, setActiveZone] = useState<Zone>('All');
  const [isActive, setIsActive] = useState(true);
  const [isIntroActive, setIsIntroActive] = useState(true);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [baggedIds, setBaggedIds] = useState<string[]>([]);
  const [completedDialogs, setCompletedDialogs] = useState<string[]>([]);
  const [activeDialogId, setActiveDialogId] = useState<string | null>(null);
  const [isRulebookOpen, setIsRulebookOpen] = useState(false);
  const [draggedEvidence, setDraggedEvidence] = useState<string | null>(null);
  const [recentFinding, setRecentFinding] = useState<string | null>(null);
  const [isFlashing, setIsFlashing] = useState(false);
  const [proofOfCompletion, setProofOfCompletion] = useState<string | null>(null);
  const [finalScore, setFinalScore] = useState(0);

  const [reportPhase, setReportPhase] = useState(false);
  const [reportState, setReportState] = useState<{
    unassigned: string[];
    Observation: string[];
    'Minor Non-Conformity': string[];
    'Major Non-Conformity': string[];
  }>({ unassigned: [], Observation: [], 'Minor Non-Conformity': [], 'Major Non-Conformity': [] });
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [draggedReportItem, setDraggedReportItem] = useState<string | null>(null);

  useEffect(() => {
    new DialogueManager([
      { 
        speakerName: 'Marcus (Lead Auditor)', 
        side: 'right', 
        text: 'Welcome to the site, auditor. We are conducting a full ISO 27001 physical security sweep of this facility.',
        avatarImage: 'https://api.dicebear.com/9.x/micah/svg?seed=Marcus',
        badgeColor: '#1e3a8a'
      },
      { 
        speakerName: 'You (Junior Auditor)', 
        side: 'left', 
        text: 'The office looks pretty quiet right now. Where should I start?',
        avatarImage: 'https://api.dicebear.com/9.x/micah/svg?seed=Felix',
        badgeColor: '#047857'
      },
      { 
        speakerName: 'Marcus (Lead Auditor)', 
        side: 'right', 
        text: 'Do not let the quiet fool you. This audit lasts the entire virtual workday. People will move, shifts will change, and violations will appear over time. Click on any physical vulnerabilities you spot to add them to your Evidence Bag.',
        avatarImage: 'https://api.dicebear.com/9.x/micah/svg?seed=Marcus',
        badgeColor: '#1e3a8a'
      },
      { 
        speakerName: 'Marcus (Lead Auditor)', 
        side: 'right', 
        text: 'And remember, do not just write them up. Interview the staff and link the evidence to the correct policy clause. Find the root cause.',
        avatarImage: 'https://api.dicebear.com/9.x/micah/svg?seed=Marcus',
        badgeColor: '#1e3a8a'
      },
      { 
        speakerName: 'You (Junior Auditor)', 
        side: 'left', 
        text: 'Got it. Clocking in for the morning sweep now.',
        avatarImage: 'https://api.dicebear.com/9.x/micah/svg?seed=Felix',
        badgeColor: '#047857'
      }
    ], () => {
      setIsIntroActive(false);
    });
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && !isIntroActive && virtualTime < END_TIME) {
      interval = setInterval(() => {
        setVirtualTime((time) => {
          const nextTime = time + 0.1;
          if (nextTime >= END_TIME) {
            return END_TIME;
          }
          return nextTime;
        });
      }, 600); // 600ms = 0.1 virtual minutes. 6 seconds = 1 virtual minute.
    } else if (virtualTime >= END_TIME) {
      setIsActive(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, virtualTime, isIntroActive]);

  useEffect(() => {
    if (!isActive && !reportPhase && !reportSubmitted) {
      setReportPhase(true);
      setReportState(prev => ({ ...prev, unassigned: Array.from(new Set([...foundIds, ...baggedIds])) }));
    }
  }, [isActive, reportPhase, reportSubmitted, foundIds, baggedIds]);



  const playSuccessBeep = useCallback(() => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.1);
      
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.05);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.1);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {
      // Ignore audio errors if not supported or user hasn't interacted
    }
  }, []);

  const playErrorBeep = useCallback(() => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, ctx.currentTime); 
      osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.2); 
      
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.05);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } catch (e) {
      // Ignore audio errors
    }
  }, []);

  const formatTime = (totalMinutes: number) => {
    const m = Math.floor(totalMinutes);
    const hours = Math.floor(m / 60);
    const mins = m % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  };

  const handleFind = (id: string) => {
    if (!isActive || isIntroActive || foundIds.includes(id) || baggedIds.includes(id)) return;
    
    playSuccessBeep();
    setBaggedIds([...baggedIds, id]);
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedEvidence(id);
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, policyId: string) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    if (!id || !baggedIds.includes(id)) return;
    
    const violation = VIOLATIONS.find(v => v.id === id);
    if (violation && violation.policyId === policyId) {
      setBaggedIds(prev => prev.filter(bId => bId !== id));
      setFoundIds(prev => [...prev, id]);
      playSuccessBeep();
      setRecentFinding(`Linked: ${violation.name} to ${POLICIES.find(p => p.id === policyId)?.name}`);
      setTimeout(() => setRecentFinding(null), 5000);
      
      if (foundIds.length + 1 === VIOLATIONS.length) {
        setTimeout(() => {
          setIsActive(false);
          setIsRulebookOpen(false);
        }, 500);
      }
    } else {
      handleFalsePositive();
      setRecentFinding(`Mismatch Penalty: Evidence does not match policy.`);
      setTimeout(() => setRecentFinding(null), 5000);
    }
    setDraggedEvidence(null);
  };

  const handleFalsePositive = useCallback(() => {
    if (!isActive) return;
    playErrorBeep();
    setVirtualTime((prev) => Math.min(END_TIME, prev + 10)); // 10 virtual minutes penalty
    setIsFlashing(true);
    setTimeout(() => setIsFlashing(false), 300);
  }, [isActive, playErrorBeep]);

  const handleEmployeeClick = (id: string) => {
    setActiveDialogId(id);
  };

  const handleDialogOptionClick = (outcomeStatus: string, rootCauseFound?: string) => {
    if (!activeDialogId) return;
    
    if (outcomeStatus === 'success') {
      setRecentFinding(`Success! Root cause: ${rootCauseFound}`);
      playSuccessBeep();
      setFinalScore(prev => prev + 50); // Bonus points for good root cause analysis
    } else {
      setRecentFinding(`Interview Failed: Did not identify the root cause.`);
      playErrorBeep();
    }
    
    setTimeout(() => setRecentFinding(null), 8000);
    
    setCompletedDialogs(prev => [...prev, activeDialogId]);
    setActiveDialogId(null);
  };

  const handleReportDragStart = (e: React.DragEvent, id: string, sourceCol: string) => {
    setDraggedReportItem(id);
    e.dataTransfer.setData('text/plain', JSON.stringify({ id, sourceCol }));
  };

  const handleReportDrop = (e: React.DragEvent, targetCol: keyof typeof reportState) => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text/plain');
    if (!data) return;
    try {
      const { id, sourceCol } = JSON.parse(data);
      if (sourceCol === targetCol || !draggedReportItem) return;

      setReportState(prev => {
        const newState = { ...prev };
        newState[sourceCol as keyof typeof reportState] = newState[sourceCol as keyof typeof reportState].filter(x => x !== id);
        newState[targetCol] = [...newState[targetCol], id];
        return newState;
      });
      playSuccessBeep();
    } catch(err) {}
    setDraggedReportItem(null);
  };

  const submitReport = () => {
    // Validate if all are placed correctly
    let hasErrors = false;
    for (const col of ['Observation', 'Minor Non-Conformity', 'Major Non-Conformity'] as const) {
      for (const id of reportState[col]) {
        const v = VIOLATIONS.find(x => x.id === id);
        if (v && v.severity !== col) {
          hasErrors = true;
          break;
        }
      }
    }
    
    if (reportState.unassigned.length > 0) {
      setRecentFinding("Please assign all findings before submitting.");
      playErrorBeep();
      return;
    }

    if (hasErrors) {
      setRecentFinding("Report contains misclassifications. Review and try again.");
      playErrorBeep();
      return;
    }

    let baseScore = 0;
    for (const col of ['Observation', 'Minor Non-Conformity', 'Major Non-Conformity'] as const) {
      for (const id of reportState[col]) {
        const v = VIOLATIONS.find(x => x.id === id);
        if (v) baseScore += v.points;
      }
    }
    
    const totalFound = reportState['Observation'].length + reportState['Minor Non-Conformity'].length + reportState['Major Non-Conformity'].length;
    const timeBonus = totalFound === VIOLATIONS.length ? Math.floor(END_TIME - virtualTime) * 2 : 0;
    const computedScore = baseScore + timeBonus;
    
    setFinalScore(prev => {
      const newTotal = prev + computedScore;
      
      const payload = JSON.stringify({
        gameId: 'clean-desk',
        score: newTotal,
        timestamp: new Date().toISOString()
      });
      const encoder = new TextEncoder();
      const data = encoder.encode(payload);
      crypto.subtle.digest('SHA-256', data).then(hashBuffer => {
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        setProofOfCompletion(hashHex);
      });

      return newTotal;
    });

    setReportPhase(false);
    setReportSubmitted(true);
    playSuccessBeep();
  };

  const quitAudit = () => {
    setIsActive(false);
    setVirtualTime(END_TIME);
  };

  return (
    <div className={`flex flex-col min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans overflow-hidden transition-colors duration-300 ${isFlashing ? 'ring-8 ring-inset ring-red-500 bg-red-50' : ''}`}>
      {/* Top Header */}
      <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-20 shadow-sm shrink-0">
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Audit Progress</span>
            <div className="flex items-center gap-3 mt-1">
              <div className="w-48 h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <div 
                  className="bg-blue-600 h-full shadow-[0_0_8px_rgba(37,99,235,0.4)] transition-all duration-300"
                  style={{ width: `${((foundIds.length + baggedIds.length) / VIOLATIONS.length) * 100}%` }}
                ></div>
              </div>
              <span className="text-sm font-bold font-mono">{foundIds.length + baggedIds.length} / {VIOLATIONS.length} FOUND</span>
            </div>
          </div>
          <div className="h-10 w-[1px] bg-slate-200 mx-2"></div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Current Time</span>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-500" />
              <span className={`text-2xl font-mono font-bold text-blue-600`}>
                {formatTime(virtualTime)}
              </span>
            </div>
            <div className="w-full h-1 bg-slate-100 rounded-full mt-1 overflow-hidden border border-slate-200">
              <div 
                className="h-full bg-blue-500 transition-all duration-300 ease-linear" 
                style={{ width: `${((virtualTime - START_TIME) / (END_TIME - START_TIME)) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end mr-4">
            <span className="text-xs font-semibold">G.R.C. PHYSICAL AUDIT</span>
            <span className="text-[10px] text-slate-400">Environment: Workspace A-12</span>
          </div>
          <button 
            onClick={quitAudit}
            disabled={!isActive}
            className="px-5 py-2.5 bg-white border border-red-200 text-red-600 text-sm font-semibold rounded-lg hover:bg-red-50 active:scale-95 transition-colors disabled:opacity-50"
          >
            Quit Audit
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow relative bg-slate-200 flex flex-col p-6 items-center overflow-hidden">
        
        {reportPhase && !reportSubmitted && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl max-w-6xl w-full flex flex-col max-h-[90vh] h-[85vh] overflow-hidden border border-slate-200">
               <div className="text-center mb-6 shrink-0">
                 <h2 className="text-2xl font-bold text-slate-800">Final Report Drafting</h2>
                 <p className="text-slate-500 mt-2">Drag your findings into the correct severity column. Strict GRC rules apply.</p>
               </div>
               
               {recentFinding && (
                  <div className="mx-auto mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-semibold animate-in fade-in slide-in-from-top-2">
                    {recentFinding}
                  </div>
               )}

               <div className="flex gap-6 flex-grow min-h-0 overflow-hidden">
                 {/* Unassigned Findings */}
                 <div 
                   className={`w-72 flex flex-col rounded-xl border-2 transition-all p-3 bg-slate-50 ${draggedReportItem ? 'border-dashed border-slate-300' : 'border-slate-200'}`}
                   onDragOver={handleDragOver}
                   onDrop={(e) => handleReportDrop(e, 'unassigned')}
                 >
                   <h3 className="font-bold text-slate-700 mb-3 border-b border-slate-200 pb-2">Findings to Classify ({reportState.unassigned.length})</h3>
                   <div className="flex-grow overflow-y-auto space-y-2 pr-1">
                     {reportState.unassigned.map(id => {
                       const v = VIOLATIONS.find(v => v.id === id);
                       if (!v) return null;
                       return (
                         <div 
                           key={id} draggable onDragStart={(e) => handleReportDragStart(e, id, 'unassigned')}
                           className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm cursor-grab active:cursor-grabbing hover:border-blue-400"
                         >
                           <span className="text-xs font-semibold text-slate-700">{v.name}</span>
                         </div>
                       );
                     })}
                   </div>
                 </div>

                 {/* Matrix */}
                 <div className="flex-grow grid grid-cols-3 gap-4 h-full">
                   {(['Observation', 'Minor Non-Conformity', 'Major Non-Conformity'] as const).map(col => (
                     <div 
                       key={col}
                       className={`flex flex-col rounded-xl border-2 transition-all p-3 ${draggedReportItem ? 'border-dashed border-blue-300 bg-blue-50/30' : 'border-slate-200 bg-white'}`}
                       onDragOver={handleDragOver}
                       onDrop={(e) => handleReportDrop(e, col)}
                     >
                       <div className="mb-3 border-b border-slate-100 pb-2">
                         <h3 className="font-bold text-slate-700 flex items-center gap-2">
                           {col === 'Observation' && <span className="w-3 h-3 rounded-full bg-blue-400"></span>}
                           {col === 'Minor Non-Conformity' && <span className="w-3 h-3 rounded-full bg-amber-400"></span>}
                           {col === 'Major Non-Conformity' && <span className="w-3 h-3 rounded-full bg-red-500"></span>}
                           {col}
                         </h3>
                         <p className="text-[10px] text-slate-500 mt-1 line-clamp-2" title={
                           col === 'Observation' ? 'Low risk. Minor deviation from best practice but no direct policy breach.' :
                           col === 'Minor Non-Conformity' ? 'Isolated incident. Failure to fulfill a requirement, but no systemic breakdown.' :
                           'High risk. Systemic failure or significant risk to the organization (e.g., unauthorized physical access).'
                         }>
                           {col === 'Observation' ? 'Low risk. Minor deviation from best practice.' :
                            col === 'Minor Non-Conformity' ? 'Isolated failure to fulfill a requirement.' :
                            'Systemic failure or significant organizational risk.'}
                         </p>
                       </div>
                       
                       <div className="flex-grow overflow-y-auto space-y-2 pr-1">
                         {reportState[col].map(id => {
                           const v = VIOLATIONS.find(v => v.id === id);
                           if (!v) return null;
                           
                           const isCorrect = v.severity === col;
                           const borderClass = isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50';
                           const textClass = isCorrect ? 'text-green-800' : 'text-red-800';
                           
                           return (
                             <div 
                               key={id} draggable onDragStart={(e) => handleReportDragStart(e, id, col)}
                               className={`p-3 border rounded-lg shadow-sm cursor-grab active:cursor-grabbing hover:opacity-80 transition-colors ${borderClass}`}
                             >
                               <span className={`text-xs font-semibold ${textClass}`}>{v.name}</span>
                             </div>
                           );
                         })}
                       </div>
                     </div>
                   ))}
                 </div>
               </div>

               <div className="pt-6 shrink-0 flex justify-end">
                 <button onClick={submitReport} className="px-8 py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-lg transition-colors shadow-sm">
                   Submit Final Report
                 </button>
               </div>
            </div>
          </div>
        )}

        {reportSubmitted && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl max-w-3xl w-full flex flex-col max-h-[90vh] overflow-hidden border border-slate-200">
              <div className="text-center mb-6 shrink-0">
                 {foundIds.length + baggedIds.length === VIOLATIONS.length ? (
                   <ShieldCheck className="w-16 h-16 text-green-500 mx-auto mb-2" />
                 ) : (
                   <AlertTriangle className="w-16 h-16 text-amber-500 mx-auto mb-2" />
                 )}
                 <h2 className="text-2xl font-bold text-slate-800">Audit Complete</h2>
                 <p className="text-slate-500">You identified {foundIds.length + baggedIds.length} out of {VIOLATIONS.length} physical security risks.</p>
              </div>

              <div className="flex-grow overflow-y-auto mb-6 pr-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3 border-b border-slate-200 pb-2">Remediation Report</h3>
                <div className="space-y-3">
                  {VIOLATIONS.map(v => {
                    const collected = foundIds.includes(v.id) || baggedIds.includes(v.id);
                    const isCorrectSeverity = reportState[v.severity as keyof typeof reportState]?.includes(v.id);
                    const found = collected && isCorrectSeverity;
                    
                    return (
                      <div key={v.id} className={`flex items-start p-3 rounded-lg border ${found ? 'bg-green-50/50 border-green-100' : 'bg-red-50/50 border-red-100'}`}>
                        <div className="mt-0.5 mr-3 shrink-0">
                          {found ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <XCircle className="w-5 h-5 text-red-500" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-800">{v.name}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${found ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                              {found ? `+${v.points} PTS` : (collected ? 'WRONG SEVERITY' : 'MISSED')}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 mt-1">{v.description}</p>
                          <p className="text-xs font-mono text-slate-500 mt-1.5">{v.isoControl}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-6 shrink-0 shadow-inner">
                 <div className="flex justify-between items-center mb-3">
                   <span className="text-sm font-semibold text-slate-600 uppercase tracking-wider">Final Score</span>
                   <span className="text-2xl font-bold text-blue-600">{finalScore}</span>
                 </div>
                 <div className="flex flex-col gap-1">
                   <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Proof of Completion</span>
                   <code className="text-[10px] sm:text-xs font-mono bg-white border border-slate-200 p-2 rounded text-slate-600 break-all select-all">
                     {proofOfCompletion || 'Generating cryptographic hash...'}
                   </code>
                 </div>
              </div>

              <button onClick={() => {
                 console.log('logSession() simulated: payload sent to LMS', {
                   gameId: 'clean-desk',
                   score: finalScore,
                   hash: proofOfCompletion
                 });
                 window.location.reload();
              }} className="w-full py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 shrink-0">
                 Return to Dashboard
              </button>
            </div>
          </div>
        )}

        {/* Rulebook Modal */}
        {isRulebookOpen && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-40 flex items-center justify-center p-6">
            <div className="bg-white rounded-xl shadow-2xl max-w-5xl w-full flex max-h-[90vh] overflow-hidden border border-slate-200">
              
              {/* Modal Content */}
              <div className="flex flex-col flex-grow min-w-0">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between shrink-0 bg-slate-50">
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-6 h-6 text-indigo-600" />
                    <h2 className="text-xl font-bold text-slate-800">Corporate Policy Rulebook</h2>
                  </div>
                  <button 
                    onClick={() => setIsRulebookOpen(false)}
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200 text-slate-500 transition-colors"
                  >
                    ✕
                  </button>
                </div>
                
                {recentFinding && (
                  <div className="mx-6 mt-4 p-3 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-semibold flex items-center justify-center animate-in fade-in slide-in-from-top-2">
                    {recentFinding}
                  </div>
                )}
                
                <div className="p-6 overflow-y-auto flex-grow bg-slate-50/50">
                  <p className="text-sm text-slate-500 mb-6">Drag evidence from your bag (on the right) and drop it onto the correct policy clause below to officially register the audit finding.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {POLICIES.map(policy => (
                      <div 
                        key={policy.id}
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, policy.id)}
                        className={`p-4 rounded-xl border-2 transition-all duration-300 flex flex-col gap-2 ${
                          draggedEvidence ? 'border-dashed border-indigo-300 bg-indigo-50/30' : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="p-1.5 bg-indigo-100 text-indigo-700 rounded-md">
                            <ShieldCheck className="w-4 h-4" />
                          </span>
                          <h4 className="font-bold text-slate-700 leading-tight">{policy.name}</h4>
                        </div>
                        <p className="text-xs text-slate-500 pl-8">{policy.description}</p>
                        {draggedEvidence && (
                          <div className="mt-2 ml-8 text-[10px] font-bold text-indigo-400 uppercase tracking-widest border border-indigo-200 bg-indigo-50 py-1 px-2 rounded w-max animate-pulse">
                            Drop Evidence Here
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Mini Evidence Bag inside Rulebook */}
              <div className="w-72 bg-white border-l border-slate-200 flex flex-col shrink-0">
                <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                  <FileSearch className="w-4 h-4 text-indigo-500" />
                  <h3 className="font-bold text-slate-700 text-sm">Evidence Bag</h3>
                </div>
                <div className="p-4 flex-grow overflow-y-auto bg-slate-50/50 space-y-3">
                   {baggedIds.length === 0 ? (
                     <div className="text-xs text-slate-400 text-center mt-10">No evidence collected.<br/>Close rulebook and scan the office.</div>
                   ) : (
                     baggedIds.map(id => {
                       const v = VIOLATIONS.find(v => v.id === id);
                       return v && (
                         <div 
                           key={id}
                           draggable
                           onDragStart={(e) => handleDragStart(e, id)}
                           onDragEnd={() => setDraggedEvidence(null)}
                           className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm cursor-grab active:cursor-grabbing hover:border-indigo-300 transition-all flex flex-col gap-1"
                         >
                           <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">{v.zone}</span>
                           <span className="text-xs font-semibold text-slate-700 leading-tight">{v.name}</span>
                         </div>
                       );
                     })
                   )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex w-full h-full max-w-[1400px] gap-6 flex-grow min-h-0">
          <div className="flex flex-col flex-grow min-w-0">
            {/* Zone Navigation */}
            <div className="flex flex-wrap gap-2 mb-4 shrink-0 w-full justify-center">
              {(['All', 'Reception', 'Open Office', 'Server Room', 'Executive Suite'] as Zone[]).map(zone => (
                <button
                  key={zone}
                  onClick={() => setActiveZone(zone)}
                  className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                    activeZone === zone 
                      ? 'bg-blue-600 text-white shadow-md transform scale-105' 
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:shadow-sm'
                  }`}
                >
                  {zone}
                </button>
              ))}
            </div>

            <div className="w-full flex-grow bg-white rounded-xl shadow-inner border border-slate-300 relative overflow-hidden flex items-center justify-center min-h-0">
              <OfficeMap 
                violations={VIOLATIONS} 
                foundIds={[...foundIds, ...baggedIds]} 
                onFind={handleFind} 
                onFalsePositive={handleFalsePositive}
                activeZone={activeZone}
                virtualTime={virtualTime}
                onEmployeeClick={handleEmployeeClick}
                completedDialogs={completedDialogs}
              />
            </div>
          </div>

          {/* Dialog Modal */}
          {activeDialogId && (
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-6">
              <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
                {(() => {
                  const activeViolation = VIOLATIONS.find(v => v.id === activeDialogId);
                  const dialog = activeViolation?.dialog;
                  if (!dialog) return null;

                  return (
                    <>
                      <div className="p-6 border-b border-slate-100 bg-indigo-50 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-indigo-200 flex items-center justify-center shrink-0 border-2 border-indigo-300">
                           <span className="text-xl">🧑‍💼</span>
                        </div>
                        <div>
                          <h2 className="text-lg font-bold text-slate-800">{dialog.name}</h2>
                          <p className="text-sm text-indigo-600 font-medium">{dialog.role}</p>
                        </div>
                      </div>
                      
                      <div className="p-6 bg-slate-50 border-b border-slate-200">
                        <p className="text-slate-700 text-lg leading-relaxed italic">
                          "{dialog.initialStatement}"
                        </p>
                      </div>

                      <div className="p-6 bg-white space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Select your response:</h4>
                        {dialog.options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleDialogOptionClick(option.outcomeStatus, option.rootCauseFound)}
                            className="w-full text-left p-4 rounded-lg border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 transition-all group flex gap-3 items-start"
                          >
                            <span className="shrink-0 w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-bold group-hover:bg-indigo-200 group-hover:text-indigo-700">
                              {idx + 1}
                            </span>
                            <span className="text-slate-700 font-medium group-hover:text-indigo-900 leading-snug">
                              {option.text}
                            </span>
                          </button>
                        ))}
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          )}

          {/* Evidence Bag Sidebar */}
          <div className="w-80 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col shrink-0 overflow-hidden relative z-10">
             <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
               <div className="flex items-center gap-2">
                 <FileSearch className="w-5 h-5 text-indigo-500" />
                 <h3 className="font-bold text-slate-700">Evidence Bag</h3>
               </div>
               <span className="text-xs font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">{baggedIds.length}</span>
             </div>
             
             {recentFinding && !isRulebookOpen && (
               <div className="m-3 p-2 rounded text-[10px] font-bold text-center bg-indigo-50 text-indigo-600 border border-indigo-100 animate-in fade-in">
                 {recentFinding}
               </div>
             )}

             <div className="p-4 flex-grow overflow-y-auto bg-slate-50/50">
               {baggedIds.length === 0 ? (
                 <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-3 px-4">
                   <FileSearch className="w-10 h-10 opacity-20" />
                   <p className="text-sm text-center leading-relaxed">Click violations in the office environment to collect evidence.</p>
                 </div>
               ) : (
                 <div className="space-y-3">
                   {baggedIds.map(id => {
                     const v = VIOLATIONS.find(v => v.id === id);
                     return v && (
                       <div 
                         key={id}
                         className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm flex flex-col gap-1 relative overflow-hidden group"
                       >
                         <div className="absolute top-0 right-0 w-8 h-8 bg-indigo-50 rounded-bl-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <FileSearch className="w-3 h-3 text-indigo-400" />
                         </div>
                         <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">{v.zone}</span>
                         <span className="text-sm font-semibold text-slate-700 leading-tight pr-6">{v.name}</span>
                         <p className="text-xs text-slate-500 line-clamp-2 mt-1">{v.description}</p>
                       </div>
                     );
                   })}
                 </div>
               )}
             </div>
              <div className="p-4 border-t border-slate-100 bg-white flex flex-col gap-2">
                {baggedIds.length > 0 && (
                  <p className="text-[10px] font-bold text-indigo-600 text-center animate-pulse">
                    Link {baggedIds.length} item(s) to policies!
                  </p>
                )}
                <button 
                  onClick={() => setIsRulebookOpen(true)}
                  className={`w-full py-2.5 font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 text-sm shadow-sm ${
                    baggedIds.length > 0 ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  {baggedIds.length > 0 ? 'Open Rulebook to Link' : 'Open Policy Rulebook'}
                </button>
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}
