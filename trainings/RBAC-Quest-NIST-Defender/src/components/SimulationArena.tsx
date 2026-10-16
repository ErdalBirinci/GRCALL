// Import in SimulationArena needs fixing. 
// Instead of inside the component, we should import at top.
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SimulationTicket, simulationPolicy, simulationTickets } from '../data/courseData';
import { Shield, AlertTriangle, FileText, CheckCircle, XCircle, Clock, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useSound } from '../hooks/useSound';

export function SimulationArena({ onFinish, onTicketComplete, onUseHint }: { onFinish: (score: number) => void, onTicketComplete: (xp: number, ticketIdx: number, isCorrect: boolean, id: string) => void, onUseHint: (cost: number) => void }) {
  const [ticketIndex, setTicketIndex] = useState(0);
  const [feedback, setFeedback] = useState<{isCorrect: boolean, text: string} | null>(null);
  const [score, setScore] = useState(0);
  const [shake, setShake] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [hintShown, setHintShown] = useState(false);
  
  const { playSuccess, playError, playBlip, playVictory } = useSound();
  
  const tickets = simulationTickets;
  const currentTicket = tickets[ticketIndex];

  // Timer logic
  useEffect(() => {
    if (feedback !== null) return;
    
    if (timeLeft <= 0) {
      handleAction('Deny', true); // Auto-fail/timeout acts as deny, but we mark it as incorrect
      return;
    }
    
    const timer = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);
    
    return () => clearInterval(timer);
  }, [timeLeft, feedback]);

  const handleUseHint = () => {
    if (hintShown || feedback !== null) return;
    playBlip();
    setHintShown(true);
    onUseHint(25); // Deduct 25 XP
  };

  const handleAction = useCallback((action: 'Approve' | 'Deny', isTimeout: boolean = false) => {
    if (feedback !== null) return;
    
    let isCorrect = action === currentTicket.correctAction;
    if (isTimeout) isCorrect = false; // Always fail on timeout
    
    if (isCorrect) {
      playSuccess();
      setScore(s => s + 1);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#34d399', '#fef08a']
      });
      // Bonus XP for fast resolution
      const timeBonus = timeLeft > 15 ? 50 : 0;
      onTicketComplete(100 + timeBonus, ticketIndex, true, currentTicket.id);
    } else {
      playError();
      setShake(true);
      setTimeout(() => setShake(false), 500);
      onTicketComplete(25, ticketIndex, false, currentTicket.id); // Base participation XP
    }

    setFeedback({
      isCorrect,
      text: isTimeout ? "TIMEOUT! You took too long to respond. In a real scenario, this could be disastrous." : currentTicket.explanation
    });
  }, [currentTicket, feedback, playSuccess, playError, timeLeft, ticketIndex, onTicketComplete]);

  const handleNext = useCallback(() => {
    playBlip();
    setFeedback(null);
    setTimeLeft(30);
    setHintShown(false);
    if (ticketIndex < tickets.length - 1) {
      setTicketIndex(t => t + 1);
    } else {
      playVictory();
      onFinish(score);
    }
  }, [ticketIndex, tickets.length, score, onFinish, playBlip, playVictory]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (feedback) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNext();
        }
        return;
      }
      
      const key = e.key.toLowerCase();
      if (key === 'a' || e.key === 'ArrowLeft') {
        e.preventDefault();
        handleAction('Approve');
      } else if (key === 'd' || e.key === 'ArrowRight') {
        e.preventDefault();
        handleAction('Deny');
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [feedback, handleAction, handleNext]);

  if (!currentTicket) return null;

  return (
    <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Left Column: The Ticket */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        <motion.div 
          animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}} 
          transition={{ duration: 0.4 }}
          className="bg-black text-green-400 font-mono p-4 comic-border rounded-lg shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] relative"
        >
          <div className="absolute top-4 right-4 flex items-center gap-2 text-2xl font-bangers">
            <Clock className={timeLeft <= 10 ? 'text-red-500 animate-pulse' : 'text-green-400'} />
            <span className={timeLeft <= 10 ? 'text-red-500' : 'text-green-400'}>00:{timeLeft.toString().padStart(2, '0')}</span>
          </div>

          <h2 className="text-2xl font-bangers text-white border-b border-green-800 pb-2 mb-4 flex items-center gap-2">
            <AlertTriangle className="text-yellow-400"/> IAM Helpdesk Terminal
          </h2>
          
          <div className="space-y-4 text-lg">
            <p><span className="text-green-700">USER_ID:</span> {currentTicket.user}</p>
            <p><span className="text-green-700">DEPT:</span> {currentTicket.department}</p>
            <p><span className="text-green-700">CURRENT_ROLES:</span> [{currentTicket.currentRoles.join(', ')}]</p>
            <p><span className="text-green-700">REQUESTED_PERMISSION:</span> {currentTicket.requestedAction}</p>
            <p><span className="text-green-700">TARGET:</span> {currentTicket.targetResource}</p>
            
            <div className="bg-green-900/30 p-4 border border-green-800 rounded">
              <p className="text-green-300">" {currentTicket.context} "</p>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              {!hintShown && !feedback ? (
                <button 
                  onClick={handleUseHint}
                  className="self-start flex items-center gap-2 text-yellow-400 border border-yellow-400 px-3 py-1 text-sm hover:bg-yellow-400 hover:text-black transition-colors"
                >
                  <HelpCircle size={16} /> Call Supervisor (-25 XP)
                </button>
              ) : hintShown ? (
                <div className="text-yellow-400 text-sm border-l-2 border-yellow-400 pl-3 italic">
                  <strong>Supervisor Hint:</strong> {currentTicket.hint}
                </div>
              ) : null}
            </div>
          </div>

          {!feedback && (
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => handleAction('Approve')}
                className="flex-1 bg-[#4ECDC4] hover:bg-[#FFE66D] text-black font-bangers text-2xl py-3 border-4 border-black uppercase transition-colors shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-1 active:translate-y-2 active:shadow-none"
              >
                Approve Assignment
              </button>
              <button 
                onClick={() => handleAction('Deny')}
                className="flex-1 bg-[#FF6B6B] hover:bg-[#FFE66D] text-black font-bangers text-2xl py-3 border-4 border-black uppercase transition-colors shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-1 active:translate-y-2 active:shadow-none"
              >
                Deny Request
              </button>
            </div>
          )}

          {feedback && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-8 p-6 border-4 ${feedback.isCorrect ? 'border-green-500 bg-green-900/40' : 'border-red-500 bg-red-900/40'}`}
            >
              <h3 className={`text-4xl font-bangers mb-2 flex items-center gap-2 ${feedback.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                {feedback.isCorrect ? <CheckCircle size={32} /> : <XCircle size={32} />}
                {feedback.isCorrect ? 'SYSTEM SECURED' : 'SECURITY BREACH!'}
              </h3>
              <p className="text-xl text-white font-comic font-bold">{feedback.text}</p>
              
              <div className="mt-6 flex justify-end">
                <button onClick={handleNext} className="comic-button-secondary">
                  {ticketIndex < tickets.length - 1 ? 'Next Ticket >>' : 'Finish Shift'}
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Right Column: Policy Reference */}
      <div className="lg:col-span-1 h-full">
        <div className="comic-panel bg-white h-full flex flex-col max-h-[700px]">
          <h2 className="text-3xl text-black mb-4 flex items-center gap-2 border-b-4 border-black pb-2">
            <FileText /> Policy Manual
          </h2>
          
          <div className="overflow-y-auto flex-1 pr-2 space-y-6 font-comic font-bold custom-scrollbar">
            
            <div>
              <h3 className="text-xl text-black bg-[#FFD93D] inline-block px-2 border-2 border-black mb-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">Separation of Duties (SoD)</h3>
              <ul className="space-y-3">
                {simulationPolicy.sodPolicies.map(sod => (
                  <li key={sod.id} className="bg-white p-2 border-2 border-black text-sm">
                    <span className={`px-1 text-xs border border-black mr-2 ${sod.type === 'Static' ? 'bg-[#FF6B6B] text-white' : 'bg-[#FFD93D]'}`}>{sod.type}</span>
                    {sod.description}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl text-black bg-[#4ECDC4] inline-block px-2 border-2 border-black mb-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">Role Definitions & Hierarchy</h3>
              <ul className="space-y-2">
                {simulationPolicy.roles.map(role => (
                  <li key={role.id} className="bg-white p-2 border-2 border-black text-sm">
                    <div className="font-bangers text-lg text-black">{role.name}</div>
                    <div className="text-gray-800">Perms: {role.permissions.join(', ')}</div>
                    {role.inherits && <div className="text-[#FF6B6B] text-xs mt-1 font-bold">Inherits: {role.inherits.join(', ')}</div>}
                  </li>
                ))}
              </ul>
              
              <div className="mt-4 bg-gray-100 border-2 border-black p-3 font-mono text-xs font-bold leading-relaxed">
                <div>[Base] Employee</div>
                <div className="text-[#FF6B6B]"> ├─ HR_Rep</div>
                <div className="text-[#FF6B6B]"> ├─ Payroll_Specialist</div>
                <div className="text-[#FF6B6B]"> ├─ Manager</div>
                <div className="text-[#FF6B6B]"> ├─ System_Admin</div>
                <div className="text-[#FF6B6B]"> └─ Auditor</div>
              </div>
            </div>

            <div>
              <h3 className="text-xl text-white bg-[#FF6B6B] inline-block px-2 border-2 border-black mb-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">ABAC Constraints</h3>
              <ul className="space-y-3">
                {simulationPolicy.abacPolicies.map(abac => (
                  <li key={abac.id} className="bg-white p-2 border-2 border-black text-sm">
                    <strong className="block border-b border-gray-300 mb-1">{abac.description}</strong>
                    <span className="text-gray-700 italic font-medium">{abac.condition}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
          
          <div className="mt-4 pt-4 border-t-4 border-black text-center">
            <span className="font-bangers text-3xl">Score: {score}/{tickets.length}</span>
          </div>
        </div>
      </div>

    </div>
  );
}
