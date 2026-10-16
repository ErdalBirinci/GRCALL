import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface SlaTimerProps {
  startTime: number | null;
  status: 'idle' | 'in-progress' | 'completed';
  endTime: number | null;
}

export function SlaTimer({ startTime, status, endTime }: SlaTimerProps) {
  const SLA_MINUTES = 15;
  const SLA_MS = SLA_MINUTES * 60 * 1000;
  
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (status !== 'in-progress' || !startTime) {
      if (status === 'completed' && startTime && endTime) {
         setElapsed(endTime - startTime);
      } else if (status === 'idle') {
         setElapsed(0);
      }
      return;
    }

    // Set initial elapsed time
    setElapsed(Date.now() - startTime);

    const interval = setInterval(() => {
      setElapsed(Date.now() - startTime);
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime, status, endTime]);

  if (!startTime && status === 'idle') return null;

  const remaining = Math.max(0, SLA_MS - Math.max(0, elapsed));
  const isBreached = elapsed > SLA_MS;
  
  const displayMs = isBreached ? elapsed - SLA_MS : remaining;
  const minutes = Math.floor(displayMs / 60000);
  const seconds = Math.floor((displayMs % 60000) / 1000);
  
  const formatted = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  let colorClass = 'text-gray-900 bg-yellow-50 border-slate-200';
  if (status === 'in-progress') {
     if (isBreached) {
       colorClass = 'text-rose-600 bg-rose-50 border-rose-200';
     } else if (remaining < 300000) { // less than 5 mins
       colorClass = 'text-amber-600 bg-amber-50 border-amber-200';
     } else {
       colorClass = 'text-emerald-600 bg-emerald-50 border-emerald-200';
     }
  }

  return (
    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-mono font-medium shadow-sm transition-colors ${colorClass}`}>
      <Clock className="w-4 h-4" />
      <span>{isBreached && status === 'in-progress' ? '-' : ''}{formatted}</span>
      <span className="text-[10px] uppercase font-sans font-bold tracking-wider opacity-80 ml-1">
        {status === 'completed' ? 'FINAL' : isBreached ? 'BREACH' : 'SLA'}
      </span>
    </div>
  );
}
