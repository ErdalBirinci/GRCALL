import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, Play, Pause, RotateCcw, Coffee, BookOpen } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface StudyTimerModuleProps {
  onBack: () => void;
  onAddXp: (amount: number) => void;
}

export const StudyTimerModule: React.FC<StudyTimerModuleProps> = ({ onBack, onAddXp }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      soundFX.playSuccess();
      setIsActive(false);
      if (mode === 'focus') {
        onAddXp(15);
        setMode('break');
        setTimeLeft(5 * 60);
      } else {
        setMode('focus');
        setTimeLeft(25 * 60);
      }
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, mode, onAddXp]);

  const toggleTimer = () => {
    soundFX.playClick();
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    soundFX.playClick();
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const switchMode = (newMode: 'focus' | 'break') => {
    soundFX.playClick();
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(newMode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = mode === 'focus' 
    ? ((25 * 60 - timeLeft) / (25 * 60)) * 100 
    : ((5 * 60 - timeLeft) / (5 * 60)) * 100;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 font-black bg-white hover:bg-slate-100 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Menu</span>
        </button>
        <div className="flex items-center gap-2 bg-rose-300 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] font-black text-slate-900">
          <Clock className="w-5 h-5" />
          <span>Study Timer</span>
        </div>
      </div>

      <div className="bg-white border-4 border-slate-900 rounded-3xl p-8 shadow-[8px_8px_0_0_#0f172a] text-center">
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => switchMode('focus')}
            className={`px-6 py-2 rounded-xl font-black border-3 transition-all ${
              mode === 'focus' 
                ? 'bg-rose-100 border-slate-900 shadow-[4px_4px_0_0_#0f172a]' 
                : 'bg-white border-slate-200 text-slate-400 hover:border-slate-400'
            }`}
          >
            <div className="flex items-center gap-2"><BookOpen className="w-4 h-4" /> Focus Time</div>
          </button>
          <button
            onClick={() => switchMode('break')}
            className={`px-6 py-2 rounded-xl font-black border-3 transition-all ${
              mode === 'break' 
                ? 'bg-sky-100 border-slate-900 shadow-[4px_4px_0_0_#0f172a]' 
                : 'bg-white border-slate-200 text-slate-400 hover:border-slate-400'
            }`}
          >
            <div className="flex items-center gap-2"><Coffee className="w-4 h-4" /> Short Break</div>
          </button>
        </div>

        <div className="relative w-64 h-64 mx-auto mb-8 flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            <circle
              cx="128" cy="128" r="120"
              className="stroke-slate-100"
              strokeWidth="16" fill="none"
            />
            <circle
              cx="128" cy="128" r="120"
              className={mode === 'focus' ? 'stroke-rose-400' : 'stroke-sky-400'}
              strokeWidth="16" fill="none"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 120}
              strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)}
              style={{ transition: 'stroke-dashoffset 1s linear' }}
            />
          </svg>
          <div className="z-10 text-6xl font-black text-slate-900 tabular-nums">
            {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <button
            onClick={toggleTimer}
            className={`w-16 h-16 rounded-2xl border-3 border-slate-900 flex items-center justify-center shadow-[4px_4px_0_0_#0f172a] transition-transform active:translate-y-1 ${
              isActive ? 'bg-amber-300' : 'bg-emerald-300'
            }`}
          >
            {isActive ? <Pause className="w-8 h-8 text-slate-900" /> : <Play className="w-8 h-8 text-slate-900 ml-1" />}
          </button>
          <button
            onClick={resetTimer}
            className="w-16 h-16 rounded-2xl border-3 border-slate-900 bg-slate-100 flex items-center justify-center shadow-[4px_4px_0_0_#0f172a] transition-transform active:translate-y-1"
          >
            <RotateCcw className="w-8 h-8 text-slate-900" />
          </button>
        </div>
        
        <p className="mt-8 font-bold text-slate-500">
          {mode === 'focus' ? 'Complete a 25-minute focus block to earn 15 XP.' : 'Take a 5-minute break to recharge your brain.'}
        </p>
      </div>
    </div>
  );
};
