import { useEffect, useState } from 'react';
import * as motion from 'motion/react-client';
import { AlertTriangle, ShieldCheck, XCircle } from 'lucide-react';
import { audio } from '../utils/audio';

interface Props {
  onMitigate: () => void;
  onIgnore: () => void;
}

const ANOMALIES = [
  {
    title: "Suspicious Login Detected",
    desc: "CEO's account accessed from unknown IP in a risky region.",
    action: "Enforce MFA",
  },
  {
    title: "Data Exfiltration Anomaly",
    desc: "Unusual outbound traffic spike on port 443 from Marketing subnet.",
    action: "Isolate Subnet",
  },
  {
    title: "Unpatched Endpoint",
    desc: "Critical vulnerability found on active VPN gateway.",
    action: "Deploy Patch",
  }
];

export default function QuickAnomaly({ onMitigate, onIgnore }: Props) {
  const [anomaly, setAnomaly] = useState(ANOMALIES[0]);
  const [timeLeft, setTimeLeft] = useState(10);
  const [resolved, setResolved] = useState<boolean | null>(null); // true = mitigated, false = ignored/timeout

  useEffect(() => {
    setAnomaly(ANOMALIES[Math.floor(Math.random() * ANOMALIES.length)]);
    audio.playError(); // Use error sound as alert
  }, []);

  useEffect(() => {
    if (resolved !== null) return;
    
    if (timeLeft <= 0) {
      handleIgnore();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, resolved]);

  const handleMitigate = () => {
    if (resolved !== null) return;
    setResolved(true);
    audio.playSuccess();
    setTimeout(() => onMitigate(), 1500);
  };

  const handleIgnore = () => {
    if (resolved !== null) return;
    setResolved(false);
    audio.playError();
    setTimeout(() => onIgnore(), 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50, x: -50 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed bottom-16 right-8 w-80 bg-yellow-300 border-4 border-black rounded-2xl p-5 shadow-[6px_6px_0px_0px_#000] z-40 overflow-hidden font-comic"
    >
      <div className="absolute top-0 left-0 h-2 bg-red-500 transition-all duration-1000 ease-linear border-b border-black" style={{ width: `${(timeLeft / 10) * 100}%` }} />
      
      {resolved === null ? (
        <>
          <div className="flex items-start gap-3 mb-3 pt-1">
            <div className="w-10 h-10 rounded-xl bg-red-500 flex items-center justify-center border-2 border-black text-white shrink-0 animate-bounce shadow-[2px_2px_0_0_#000]">
              <AlertTriangle className="w-6 h-6 stroke-[3]" />
            </div>
            <div>
              <h4 className="text-black font-black font-bangers text-lg uppercase tracking-wider">ACTION REQUIRED!</h4>
              <p className="text-black text-xs font-bold">{anomaly.title}</p>
            </div>
          </div>
          <p className="text-slate-900 text-xs font-bold mb-4">{anomaly.desc}</p>
          <div className="flex gap-2">
            <button 
              onClick={handleMitigate}
              className="flex-1 bg-emerald-400 hover:bg-emerald-300 text-black border-2 border-black text-xs font-black font-bangers py-2 rounded-xl transition-colors shadow-[2px_2px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 uppercase"
            >
              {anomaly.action}
            </button>
            <button 
              onClick={handleIgnore}
              className="px-3 bg-white hover:bg-slate-100 text-black border-2 border-black text-xs font-black font-bangers rounded-xl transition-colors shadow-[2px_2px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 uppercase"
            >
              IGNORE
            </button>
          </div>
        </>
      ) : resolved ? (
        <div className="flex flex-col items-center justify-center py-4">
          <ShieldCheck className="w-12 h-12 text-black fill-emerald-400 mb-1 stroke-[3]" />
          <h4 className="text-black font-black font-bangers text-xl uppercase">THREAT MITIGATED!</h4>
          <p className="text-black font-bold text-xs bg-emerald-200 border border-black px-2 py-0.5 rounded shadow-[1px_1px_0_0_#000] mt-1">+50 XP</p>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-4">
          <XCircle className="w-12 h-12 text-black fill-red-500 mb-1 stroke-[3]" />
          <h4 className="text-black font-black font-bangers text-xl uppercase">THREAT IGNORED!</h4>
          <p className="text-black font-bold text-xs bg-red-200 border border-black px-2 py-0.5 rounded shadow-[1px_1px_0_0_#000] mt-1">+5% RISK</p>
        </div>
      )}
    </motion.div>
  );
}
