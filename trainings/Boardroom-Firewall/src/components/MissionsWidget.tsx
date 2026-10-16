import { useGame } from '../context/GameContext';
import { Target, CheckCircle2, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export function MissionsWidget() {
  const { state } = useGame();
  const [timeLeft, setTimeLeft] = useState('');
  
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setHours(24, 0, 0, 0);
      const diff = tomorrow.getTime() - now.getTime();
      
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / 1000 / 60) % 60);
      
      return `${h.toString().padStart(2, '0')}h ${m.toString().padStart(2, '0')}m`;
    };
    
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 60000);
    
    return () => clearInterval(timer);
  }, []);

  if (!state.missions || state.missions.length === 0) return null;

  return (
    <div className="bg-white border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0px_0px_#000] bg-halftone">
      <div className="flex items-center justify-between mb-4 border-b-2 border-black pb-2">
        <h3 className="text-sm font-black font-bangers text-black uppercase tracking-wider flex items-center">
          <Target className="w-5 h-5 mr-1.5 text-rose-500 stroke-[2.5]" />
          DAILY HERO CHALLENGES
        </h3>
        <div className="flex items-center text-xs font-bangers font-black text-black bg-yellow-300 px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
          <Clock className="w-3.5 h-3.5 mr-1" />
          {timeLeft}
        </div>
      </div>
      <div className="space-y-4">
        {state.missions.map((mission, index) => {
          const progress = Math.min(100, Math.round((mission.current / mission.target) * 100));
          
          return (
            <motion.div 
              key={mission.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col space-y-1.5 bg-white p-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]"
            >
              <div className="flex items-start justify-between">
                <p className={`text-xs font-bold font-neue leading-tight flex-1 pr-2 ${mission.completed ? 'text-stone-400 line-through' : 'text-stone-900'}`}>
                  {mission.description}
                </p>
                {mission.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-100 shrink-0 stroke-[2.5]" />
                ) : (
                  <span className="text-xs font-bangers font-black text-black bg-cyan-300 border border-black px-1.5 rounded shadow-[1px_1px_0px_0px_#000]">
                    +{mission.rewardXP} XP
                  </span>
                )}
              </div>
              
              <div className="flex flex-col gap-1 mt-1">
                <div className="flex justify-between items-center text-[10px] font-black font-bangers uppercase tracking-wider text-black">
                  <span>{mission.completed ? 'COMPLETED' : 'PROGRESS'}</span>
                  <span>{Math.min(mission.current, mission.target)} / {mission.target}</span>
                </div>
                <div className="w-full bg-stone-200 border border-black rounded-md h-2.5 overflow-hidden p-0.5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className={`h-full rounded-sm ${mission.completed ? 'bg-emerald-400' : 'bg-yellow-400'}`}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
