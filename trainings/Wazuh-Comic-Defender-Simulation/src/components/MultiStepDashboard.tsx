import React, { useState, useEffect } from 'react';
import { MultiStepDashboardTask } from '../types';
import { ShieldCheck, AlertTriangle, Info, Search, ShieldAlert, Terminal as TerminalIcon, CheckCircle2 } from 'lucide-react';
import { TooltipText } from './TooltipText';

interface MultiStepDashboardProps {
  task: MultiStepDashboardTask;
  onSuccess: () => void;
  onError?: () => void;
  difficulty?: 'easy' | 'normal' | 'hard';
}

export const MultiStepDashboard: React.FC<MultiStepDashboardProps> = ({ task, onSuccess, onError, difficulty = 'normal' }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);
  const [isAlertIdentified, setIsAlertIdentified] = useState(false);
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState<string[]>(['Identify the threat first, then enter the remediation command here.']);
  const [stepSuccess, setStepSuccess] = useState(false);

  const currentStep = task.steps[currentStepIndex];

  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Reset state when step changes
    setSelectedAlert(null);
    setIsAlertIdentified(false);
    setTerminalInput('');
    setTerminalHistory(['Identify the threat first, then enter the remediation command here.']);
    setStepSuccess(false);
  }, [currentStepIndex]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleAlertClick = (id: string) => {
    if (isAlertIdentified || stepSuccess) return;
    
    setSelectedAlert(id);
    if (id === currentStep.targetAlertId) {
      setIsAlertIdentified(true);
      setTerminalHistory(prev => [...prev, `[SUCCESS] Threat identified! Awaiting remediation command: ${currentStep.remediationCommand.replace(/./g, '*')}`]);
    } else {
      onError?.();
    }
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAlertIdentified || stepSuccess) return;

    const trimmedInput = terminalInput.trim();
    const newHistory = [...terminalHistory, `> ${trimmedInput}`];
    
    if (trimmedInput === currentStep.remediationCommand) {
      newHistory.push(`[SUCCESS] Threat neutralized!`);
      setTerminalHistory(newHistory);
      setStepSuccess(true);
      setTerminalInput('');
      
      timeoutRef.current = setTimeout(() => {
        if (currentStepIndex < task.steps.length - 1) {
          setCurrentStepIndex(currentStepIndex + 1);
        } else {
          onSuccess();
        }
      }, 3000);
    } else {
      newHistory.push(`[ERROR] Incorrect command. Try again.`);
      setTerminalHistory(newHistory);
      setTerminalInput('');
      onError?.();
    }
  };

  const hasHighAlert = currentStep.alerts.some(a => a.level >= 10);

  return (
    <div className={`w-full max-w-5xl mx-auto border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white flex flex-col font-sans h-full min-h-[600px] ${hasHighAlert && !stepSuccess ? 'animate-shake' : ''}`}>
      {/* Header */}
      <div className="bg-[#FF3E3E] text-white p-4 border-b-4 border-black flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldAlert size={28} />
          <span className="font-black text-xl uppercase tracking-widest">Final Boss: Threat Mitigation</span>
        </div>
        <div className="bg-black text-white font-black px-4 py-1 border-2 border-white text-sm uppercase shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
          Stage {currentStepIndex + 1} of {task.steps.length}
        </div>
      </div>

      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {/* Main Content (Dashboard) */}
        <div className="flex-1 p-4 md:p-6 bg-white overflow-y-auto border-b-4 md:border-b-0 md:border-r-4 border-black">
          <div className="bg-[#FFD600] text-black border-4 border-black p-4 mb-6 flex items-start gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <Info size={24} className="flex-shrink-0 mt-1"/>
            <div>
              <h3 className="font-black uppercase text-lg tracking-wider">Mission Objective</h3>
              <p className="font-bold">
                <TooltipText text={difficulty === 'hard' ? "Investigate alerts and mitigate the most severe threat." : currentStep.instruction} />
              </p>
            </div>
          </div>

          <div className="border-4 border-black overflow-hidden bg-white mb-6">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[500px]">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="border-b-4 border-black p-3 font-black uppercase text-sm">Level</th>
                    <th className="border-b-4 border-black p-3 font-black uppercase text-sm">Description</th>
                    <th className="border-b-4 border-black p-3 font-black uppercase text-sm">Agent</th>
                  </tr>
                </thead>
                <tbody>
                  {currentStep.alerts.map((alert) => (
                    <tr 
                      key={alert.id} 
                      onClick={() => handleAlertClick(alert.id)}
                      className={`hover-pop cursor-pointer hover:bg-yellow-50 transition-colors 
                        ${selectedAlert === alert.id ? (isAlertIdentified ? 'bg-[#00FF41]' : 'bg-[#FF3E3E] text-white') : ''}
                        ${stepSuccess && selectedAlert === alert.id ? 'opacity-50 line-through' : ''}
                      `}
                    >
                      <td className="border-b-2 border-black p-3">
                        <span className={`inline-block w-8 h-8 border-4 border-black text-center font-black ${alert.level >= 10 ? 'bg-[#FF3E3E] text-white' : alert.level >= 7 ? 'bg-[#FFD600] text-black' : 'bg-[#00FF41] text-black'} shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                          {alert.level}
                        </span>
                      </td>
                      <td className="border-b-2 border-black p-3 font-bold">{alert.description}</td>
                      <td className="border-b-2 border-black p-3 text-sm font-bold opacity-80">{alert.agent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {stepSuccess && (
            <div className="mt-4 p-4 bg-[#00FF41] border-4 border-black font-black uppercase tracking-widest text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-xl animate-pulse">
              {currentStep.successMessage}
            </div>
          )}
          {selectedAlert && !isAlertIdentified && (
             <div className="mt-4 p-4 bg-[#FF3E3E] text-white border-4 border-black font-black uppercase tracking-wider text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
               Incorrect threat identified. Look closer!
             </div>
          )}
        </div>

        {/* Terminal Side */}
        <div className="w-full md:w-80 lg:w-96 bg-black p-4 flex flex-col font-mono text-[#00FF41]">
          <div className="flex items-center gap-2 mb-4 border-b-2 border-[#00FF41] pb-2 uppercase tracking-widest text-sm font-bold">
            <TerminalIcon size={18} /> Active Response
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-2 mb-4 text-xs md:text-sm">
            {terminalHistory.map((line, i) => (
              <div key={i} className={`whitespace-pre-wrap ${line.startsWith('[ERROR]') ? 'text-[#FF3E3E]' : line.startsWith('[SUCCESS]') ? 'text-[#00D1FF]' : ''}`}>
                <TooltipText text={line} />
              </div>
            ))}
          </div>

          <form onSubmit={handleTerminalSubmit} className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[#FFD600] font-bold">&gt;</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-[#FFD600] font-bold"
                placeholder={isAlertIdentified ? "Enter command..." : "Waiting for identification..."}
                disabled={!isAlertIdentified || stepSuccess}
                autoFocus={isAlertIdentified && !stepSuccess}
              />
            </div>
            {isAlertIdentified && !stepSuccess && (
               <div className="text-xs text-gray-400 italic">
                 Hint: the command is <span className="text-white bg-gray-800 px-1">{currentStep.remediationCommand}</span>
               </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
