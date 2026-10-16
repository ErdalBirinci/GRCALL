import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, ShieldAlert, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import { useToast } from '../lib/ToastContext';

interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  isMalicious: boolean;
  flagged: boolean;
  status?: 'correct' | 'incorrect';
}

const BENIGN_TEMPLATES = [
  "User login success for {user}",
  "Database connection established from {ip}",
  "Routine system health check completed",
  "NTP time sync completed successfully",
  "Web request received: GET /api/v1/health",
  "Session token rotated for user {user}",
  "Cache cleared successfully",
  "TLS handshake successful with client {ip}",
  "Background job 'report_gen' finished",
  "Metrics pushed to monitoring server",
];

const USERS = ['jdoe', 'asmith', 'bwayne', 'ckent', 'pparker', 'system_svc', 'backup_bot'];
const IPS = ['192.168.1.45', '10.0.0.12', '172.16.0.50', '192.168.1.101', '10.0.0.250'];

const MALICIOUS_LOGS = [
  "FIM Alert: /etc/payment_gateway.conf modified by unauthorized user",
  "Audit logs cleared by admin",
  "Plaintext PAN data detected in outbound HTTP payload"
];

function generateLogs(): LogEntry[] {
  const logs: LogEntry[] = [];
  const now = new Date();
  
  // Generate 27 benign logs
  for (let i = 0; i < 27; i++) {
    const template = BENIGN_TEMPLATES[Math.floor(Math.random() * BENIGN_TEMPLATES.length)];
    const user = USERS[Math.floor(Math.random() * USERS.length)];
    const ip = IPS[Math.floor(Math.random() * IPS.length)];
    const message = template.replace('{user}', user).replace('{ip}', ip);
    
    // Random past time within the last hour
    const logTime = new Date(now.getTime() - Math.floor(Math.random() * 3600000));
    
    logs.push({
      id: `log-${i}`,
      timestamp: logTime.toISOString().replace('T', ' ').substring(0, 19),
      message: `[INFO] ${message}`,
      isMalicious: false,
      flagged: false,
    });
  }

  // Generate 3 malicious logs
  MALICIOUS_LOGS.forEach((msg, i) => {
    const logTime = new Date(now.getTime() - Math.floor(Math.random() * 3600000));
    logs.push({
      id: `mal-${i}`,
      timestamp: logTime.toISOString().replace('T', ' ').substring(0, 19),
      message: `[WARNING] ${msg}`,
      isMalicious: true,
      flagged: false,
    });
  });

  // Sort by timestamp
  return logs.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
}

export function Phase4bAuditTrail({ onComplete }: { onComplete: (score: number) => void }) {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes
  const [scoreEarned, setScoreEarned] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [scrolling, setScrolling] = useState(true);
  const { addToast } = useToast();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLogs(generateLogs());
  }, []);

  useEffect(() => {
    if (isFinished || timeLeft <= 0) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, [isFinished, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0 && !isFinished) {
      handleTimeUp();
    }
  }, [timeLeft, isFinished]);

  // Auto-scroll effect
  useEffect(() => {
    if (!scrolling || isFinished || !listRef.current) return;
    const interval = setInterval(() => {
      if (listRef.current) {
         listRef.current.scrollTop += 1;
      }
    }, 50);
    return () => clearInterval(interval);
  }, [scrolling, isFinished]);

  const handleTimeUp = () => {
    setIsFinished(true);
    addToast("Time's up! Audit phase concluded.");
  };

  const handleFlagLog = (id: string) => {
    if (isFinished) return;
    
    const idx = logs.findIndex(l => l.id === id);
    if (idx === -1 || logs[idx].flagged) return;

    const log = logs[idx];

    setLogs(prev => {
      const updated = [...prev];
      const prevIdx = updated.findIndex(l => l.id === id);
      if (prevIdx === -1) return prev;
      updated[prevIdx] = { 
        ...updated[prevIdx], 
        flagged: true, 
        status: log.isMalicious ? 'correct' : 'incorrect' 
      };
      return updated;
    });

    if (log.isMalicious) {
      setScoreEarned(s => s + 10);
      addToast("Critical violation identified!");
    } else {
      setScoreEarned(s => Math.max(0, s - 5)); // Penalty
      addToast("False positive. Deducting points.");
    }
  };

  const flaggedMalicious = logs.filter(l => l.flagged && l.isMalicious).length;
  
  useEffect(() => {
    if (flaggedMalicious === 3 && !isFinished) {
      setIsFinished(true);
      addToast("All PCI violations identified!");
    }
  }, [flaggedMalicious, isFinished, addToast]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full h-full flex flex-col relative bg-black border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0px_0px_#000] overflow-hidden font-mono">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b-4 border-slate-700 pb-4 mb-6 gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-green-400 border-4 border-black text-black rounded-xl shadow-[4px_4px_0px_0px_#000]">
            <Terminal size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-white tracking-widest uppercase">SIEM Dashboard</h2>
            <p className="text-sm font-bold text-green-400 uppercase">Requirement 10: Logging & Monitoring</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 bg-slate-800 p-2 rounded-xl border-4 border-black shadow-[4px_4px_0px_0px_#000]">
            <ShieldAlert size={20} className="text-rose-500" />
            <span className="text-lg font-black text-white">Anomalies: <span className="text-rose-500">{flaggedMalicious} / 3</span></span>
          </div>
          <div className={`flex items-center gap-3 px-4 py-2 rounded-xl border-4 border-black shadow-[4px_4px_0px_0px_#000] ${timeLeft <= 30 ? 'bg-rose-500 text-black' : 'bg-green-400 text-black'}`}>
            <Clock size={20} strokeWidth={3} />
            <span className="text-xl font-black">{formatTime(timeLeft)}</span>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-yellow-400 border-4 border-black rounded-xl p-4 mb-6 flex items-start gap-4 shadow-[4px_4px_0px_0px_#000]">
        <AlertTriangle size={24} className="text-black shrink-0 mt-0.5" strokeWidth={3} />
        <p className="text-sm font-bold text-black leading-relaxed uppercase">
          <span className="font-black text-lg block mb-1">Task:</span> Review the live event stream. Identify and click to flag the exactly <span className="text-rose-600 font-black">3 critical PCI DSS violations</span> hidden among routine logs. Beware of false positives!
        </p>
      </div>

      {/* Terminal Log View */}
      <div 
        ref={listRef}
        className="flex-1 bg-slate-900 rounded-xl border-4 border-slate-700 p-4 overflow-y-auto custom-scrollbar relative shadow-[inset_4px_4px_8px_rgba(0,0,0,0.5)]"
        onMouseEnter={() => setScrolling(false)}
        onMouseLeave={() => setScrolling(true)}
      >
        <div className="space-y-3">
          {logs.map((log) => (
            <div 
              key={log.id} 
              onClick={() => handleFlagLog(log.id)}
              className={`text-sm py-2 px-3 rounded-lg cursor-pointer transition-all border-4 font-bold ${
                log.flagged 
                  ? log.status === 'correct' 
                    ? 'bg-rose-500 border-black text-black shadow-[4px_4px_0px_0px_#000]' 
                    : 'bg-slate-700 border-black text-slate-400 line-through'
                  : 'bg-transparent border-transparent text-green-400 hover:bg-slate-800 hover:border-green-500 hover:shadow-[4px_4px_0px_0px_#000]'
              }`}
            >
              <span className="text-slate-400 mr-3">[{log.timestamp}]</span>
              <span>{log.message}</span>
              {log.flagged && log.status === 'correct' && (
                 <span className="ml-3 inline-flex items-center gap-2 text-black font-black bg-white px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] uppercase text-xs">
                   <ShieldAlert size={16} /> Violation Flagged
                 </span>
              )}
            </div>
          ))}
          {logs.length === 0 && <p className="text-slate-500 italic font-bold">Initializing log stream...</p>}
        </div>
      </div>

      {/* Overlay when finished */}
      <AnimatePresence>
        {isFinished && (
          <motion.div 
            initial={{ opacity: 0, rotate: 2 }}
            animate={{ opacity: 1, rotate: 2 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center p-8 z-10"
          >
            <div className="bg-white border-4 border-black rounded-3xl p-8 max-w-md w-full text-center shadow-[12px_12px_0px_0px_#000]">
               <div className="w-20 h-20 bg-green-400 border-4 border-black text-black rounded-xl flex items-center justify-center mx-auto mb-6 shadow-[4px_4px_0px_0px_#000]">
                 <CheckCircle2 size={40} strokeWidth={3} />
               </div>
               <h3 className="text-3xl font-black text-black mb-2 uppercase">Audit Stream Concluded</h3>
               <p className="text-slate-600 text-lg font-bold mb-6">
                 You flagged {flaggedMalicious} out of 3 critical PCI violations.
               </p>
               
               <div className="bg-yellow-400 border-4 border-black rounded-xl p-4 mb-8 shadow-[4px_4px_0px_0px_#000]">
                 <div className="text-sm font-bold text-black uppercase mb-1">Score Earned</div>
                 <div className="text-4xl font-black text-black">+{scoreEarned} pts</div>
               </div>

               <button 
                 onClick={() => onComplete(scoreEarned)}
                 className="w-full py-4 bg-cyan-400 hover:bg-cyan-300 text-black border-4 border-black rounded-xl text-xl font-black shadow-[6px_6px_0px_0px_#000] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all uppercase tracking-widest"
               >
                 Proceed to QSA Audit
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
