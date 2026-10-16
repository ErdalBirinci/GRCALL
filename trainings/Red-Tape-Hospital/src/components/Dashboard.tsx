import { useEffect, useState, useRef } from 'react';
import { Shield, Trophy, Award, BookOpen, Zap } from 'lucide-react';
import { Metrics } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { AchievementsModal } from './AchievementsModal';
import { HowToPlayModal } from './HowToPlayModal';
import { getHighScore } from '../utils/storage';
import { NewsTicker } from './NewsTicker';

interface DashboardProps {
  metrics: Metrics;
}

export function Dashboard({ metrics }: DashboardProps) {
  const complianceVal = Math.max(0, Math.min(100, metrics.compliance));
  const moraleVal = Math.max(0, Math.min(100, metrics.morale));
  const budgetVal = metrics.budget;
  
  const budgetMax = 100000;
  const budgetPercent = Math.max(0, Math.min(100, (budgetVal / budgetMax) * 100));

  const [diffs, setDiffs] = useState<{ id: number, type: 'compliance'|'budget'|'morale', val: number }[]>([]);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const prevMetrics = useRef(metrics);
  const diffId = useRef(0);

  useEffect(() => {
    setHighScore(getHighScore());
    const interval = setInterval(() => {
      setHighScore(getHighScore());
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const newDiffs: any[] = [];
    if (metrics.compliance !== prevMetrics.current.compliance) {
      newDiffs.push({ id: diffId.current++, type: 'compliance', val: metrics.compliance - prevMetrics.current.compliance });
    }
    if (metrics.budget !== prevMetrics.current.budget) {
      newDiffs.push({ id: diffId.current++, type: 'budget', val: metrics.budget - prevMetrics.current.budget });
    }
    if (metrics.morale !== prevMetrics.current.morale) {
      newDiffs.push({ id: diffId.current++, type: 'morale', val: metrics.morale - prevMetrics.current.morale });
    }
    
    if (newDiffs.length > 0) {
      setDiffs(prev => [...prev, ...newDiffs]);
      setTimeout(() => {
        setDiffs(prev => prev.filter(d => !newDiffs.find(n => n.id === d.id)));
      }, 2000);
    }
    
    prevMetrics.current = metrics;
  }, [metrics]);

  return (
    <>
      {/* Comic Header */}
      <header className="bg-[#FFDE59] border-b-4 border-black px-4 sm:px-8 py-3 flex items-center justify-between flex-shrink-0 z-10 relative comic-shadow">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#FF007A] border-3 border-black rounded-lg flex items-center justify-center -rotate-3 comic-shadow-sm">
            <span className="font-heading text-2xl text-white tracking-widest drop-shadow-[2px_2px_0px_#000]">R</span>
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-heading tracking-wide text-black uppercase leading-none drop-shadow-[1px_1px_0px_#FFF]">
              RED TAPE HOSPITAL
            </h1>
            <span className="text-[11px] font-marker text-slate-800 font-bold tracking-wider uppercase bg-white px-2 py-0.5 border-2 border-black rounded shadow-[2px_2px_0px_0px_#000]">
              VOL. 1: THE COMPLIANCE CRUSADE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-white border-2 border-black rounded-lg text-xs font-bold font-comic comic-shadow-sm">
            <Award className="w-4 h-4 text-[#FF007A]" />
            HIGH SCORE: <span className="font-mono text-black font-extrabold text-sm">{highScore}%</span>
          </div>

          <button 
            onClick={() => setIsHowToPlayOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#00F0FF] hover:bg-[#00D8E6] border-2 border-black text-black rounded-lg text-xs font-bold font-comic uppercase tracking-wider comic-shadow-sm active:translate-x-0.5 active:translate-y-0.5 transition-all"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden md:inline">How To Play</span>
          </button>

          <button 
            onClick={() => setIsAchievementsOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF007A] hover:bg-[#E0006B] text-white border-2 border-black rounded-lg text-xs font-bold font-comic uppercase tracking-wider comic-shadow-sm active:translate-x-0.5 active:translate-y-0.5 transition-all"
          >
            <Trophy className="w-4 h-4 text-yellow-300" />
            <span className="hidden md:inline">Trophies</span>
          </button>

          <div className="flex items-center gap-1.5 px-3 py-1 bg-[#00FF66] text-black rounded-lg border-2 border-black comic-shadow-sm">
            <Zap className="w-3.5 h-3.5 fill-black animate-bounce" />
            <span className="text-[10px] font-heading tracking-widest uppercase">LIVE AUDIT</span>
          </div>
        </div>
      </header>
      
      <NewsTicker metrics={metrics} />
      
      <AchievementsModal isOpen={isAchievementsOpen} onClose={() => setIsAchievementsOpen(false)} />
      <HowToPlayModal isOpen={isHowToPlayOpen} onClose={() => setIsHowToPlayOpen(false)} />

      {/* Comic Metrics Bar */}
      <div className="bg-[#FFF9E6] border-b-4 border-black py-3 px-4 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0 z-0 relative">
        
        {/* Compliance Score */}
        <div className="bg-white border-3 border-black p-2.5 rounded-xl comic-shadow-sm relative">
          <AnimatePresence>
            {diffs.filter(d => d.type === 'compliance').map(d => (
              <motion.div key={d.id} initial={{ opacity: 0, scale: 0.5, y: 10 }} animate={{ opacity: 1, scale: 1.2, y: -25 }} exit={{ opacity: 0 }} className={`absolute right-2 -top-6 font-heading text-lg drop-shadow-[2px_2px_0px_#000] ${d.val > 0 ? 'text-[#00FF66]' : 'text-[#FF007A]'}`}>
                {d.val > 0 ? '+' : ''}{d.val}!
              </motion.div>
            ))}
          </AnimatePresence>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-heading tracking-widest text-black uppercase flex items-center gap-1">
              <Shield className="w-4 h-4 text-[#00FF66] fill-[#00FF66]/30" /> COMPLIANCE
            </span>
            <span className="text-lg font-mono font-extrabold text-black bg-[#00FF66] px-2 py-0.5 border-2 border-black rounded">{complianceVal}%</span>
          </div>
          <div className="h-3 bg-slate-100 border-2 border-black rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#00FF66] border-r-2 border-black transition-all duration-500" 
              style={{ width: `${complianceVal}%` }}
            ></div>
          </div>
        </div>
        
        {/* Hospital Budget */}
        <div className="bg-white border-3 border-black p-2.5 rounded-xl comic-shadow-sm relative">
          <AnimatePresence>
            {diffs.filter(d => d.type === 'budget').map(d => (
              <motion.div key={d.id} initial={{ opacity: 0, scale: 0.5, y: 10 }} animate={{ opacity: 1, scale: 1.2, y: -25 }} exit={{ opacity: 0 }} className={`absolute right-2 -top-6 font-heading text-lg drop-shadow-[2px_2px_0px_#000] ${d.val > 0 ? 'text-[#00FF66]' : 'text-[#FF007A]'}`}>
                {d.val > 0 ? '+' : ''}${d.val}!
              </motion.div>
            ))}
          </AnimatePresence>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-heading tracking-widest text-black uppercase flex items-center gap-1">
              💰 BUDGET
            </span>
            <span className="text-lg font-mono font-extrabold text-black bg-[#FFDE59] px-2 py-0.5 border-2 border-black rounded">${budgetVal.toLocaleString()}</span>
          </div>
          <div className="h-3 bg-slate-100 border-2 border-black rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#FFDE59] border-r-2 border-black transition-all duration-500"
              style={{ width: `${budgetPercent}%` }}
            ></div>
          </div>
        </div>
        
        {/* Staff Morale */}
        <div className="bg-white border-3 border-black p-2.5 rounded-xl comic-shadow-sm relative">
          <AnimatePresence>
            {diffs.filter(d => d.type === 'morale').map(d => (
              <motion.div key={d.id} initial={{ opacity: 0, scale: 0.5, y: 10 }} animate={{ opacity: 1, scale: 1.2, y: -25 }} exit={{ opacity: 0 }} className={`absolute right-2 -top-6 font-heading text-lg drop-shadow-[2px_2px_0px_#000] ${d.val > 0 ? 'text-[#00FF66]' : 'text-[#FF007A]'}`}>
                {d.val > 0 ? '+' : ''}{d.val}!
              </motion.div>
            ))}
          </AnimatePresence>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-heading tracking-widest text-black uppercase flex items-center gap-1">
              ❤️ MORALE
            </span>
            <span className="text-lg font-mono font-extrabold text-black bg-[#00F0FF] px-2 py-0.5 border-2 border-black rounded">{moraleVal}%</span>
          </div>
          <div className="h-3 bg-slate-100 border-2 border-black rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#00F0FF] border-r-2 border-black transition-all duration-500"
              style={{ width: `${moraleVal}%` }}
            ></div>
          </div>
        </div>

      </div>
    </>
  );
}
