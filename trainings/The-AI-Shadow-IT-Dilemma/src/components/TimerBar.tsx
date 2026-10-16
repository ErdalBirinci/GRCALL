import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Clock } from 'lucide-react';

interface TimerBarProps {
  duration: number;
  onExpire: () => void;
  enabled: boolean;
}

export function TimerBar({ duration, onExpire, enabled }: TimerBarProps) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const onExpireRef = React.useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    if (!enabled) return;
    
    setTimeLeft(duration);
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onExpireRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [duration, enabled]);

  if (!enabled) return null;

  const percentage = (timeLeft / duration) * 100;
  const isUrgent = timeLeft <= 5;

  return (
    <div className={`flex items-center gap-4 border-4 p-2 rounded-xl mb-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${isUrgent ? 'bg-red-100 border-red-500 animate-pulse' : 'bg-white border-black'}`}>
      <Clock className={isUrgent ? 'text-red-500' : 'text-black'} size={28} />
      <div className="flex-1 h-6 bg-slate-200 border-2 border-black rounded-full overflow-hidden">
        <motion.div
          initial={{ width: '100%' }}
          animate={{ width: `${percentage}%` }}
          transition={{ ease: 'linear', duration: 1 }}
          className={`h-full border-r-2 border-black bg-stripes ${isUrgent ? 'bg-red-500' : 'bg-yellow-400'}`}
        />
      </div>
      <span className={`font-bangers text-2xl tracking-wider ${isUrgent ? 'text-red-600' : 'text-black'}`}>
        {timeLeft}s
      </span>
    </div>
  );
}
