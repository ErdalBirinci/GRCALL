import React, { useEffect, useState, useRef } from 'react';
import { ComplianceScores } from '../types';
import { Shield, ShieldAlert, ShieldCheck } from 'lucide-react';
import { Tooltip } from './Tooltip';
import { motion, useAnimation, useMotionValue, useTransform, animate } from 'motion/react';
import { ThoughtBubble } from './ThoughtBubble';

interface RadialProgressProps {
  score: number;
  label: string;
  color: string;
  icon?: React.ReactNode;
  thoughtBubbleText?: string;
}

function RadialProgress({ score, label, color, icon, thoughtBubbleText }: RadialProgressProps) {
  const safeScore = isNaN(score) || score === undefined ? 0 : score;
  const prevScoreRef = useRef(safeScore);
  const [levelUpDiff, setLevelUpDiff] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  
  const scoreValue = useMotionValue(safeScore);
  const strokeDashoffset = useTransform(scoreValue, (latest) => circumference - (latest / 100) * circumference);
  const displayScore = useTransform(scoreValue, (latest) => Math.round(latest));

  const controls = useAnimation();

  useEffect(() => {
    if (prevScoreRef.current !== safeScore) {
      const diff = safeScore - prevScoreRef.current;
      
      if (diff > 0) {
        setLevelUpDiff(diff);
        controls.start({
          scale: [1, 1.15, 1],
          transition: { duration: 0.5, ease: "easeOut" }
        });
        
        setTimeout(() => setLevelUpDiff(null), 2000);
      }
      
      animate(scoreValue, safeScore, {
        duration: 1.2,
        ease: "easeOut"
      });
      
      prevScoreRef.current = safeScore;
    }
  }, [safeScore, scoreValue, controls]);

  const getGlowClass = (c: string) => {
    if (c.includes('blue')) return 'bg-blue-500/30';
    if (c.includes('emerald')) return 'bg-emerald-500/30';
    if (c.includes('violet')) return 'bg-violet-500/30';
    return 'bg-yellow-500/30';
  };

  return (
    <motion.div 
      className="flex flex-col items-center justify-center p-2 relative group cursor-pointer"
      animate={controls}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {thoughtBubbleText && (
        <ThoughtBubble text={thoughtBubbleText} isVisible={isHovered} position="top" />
      )}
      
      {levelUpDiff !== null && (
        <motion.div 
          initial={{ opacity: 0, y: 0, scale: 0.5 }}
          animate={{ opacity: [0, 1, 0], y: -30, scale: 1.2 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={`absolute top-0 right-0 z-10 font-black text-sm ${color} drop-shadow-md`}
        >
          +{levelUpDiff}
        </motion.div>
      )}

      <div className="relative w-28 h-28 flex items-center justify-center">
        {levelUpDiff !== null && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 1, 0], scale: [0.8, 1.3, 1.5] }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className={`absolute inset-0 rounded-full ${getGlowClass(color)} blur-md`}
          />
        )}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            className="text-slate-100"
            strokeWidth="8"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="50"
            cy="50"
          />
          <motion.circle
            className={color}
            strokeWidth="8"
            strokeDasharray={circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="50"
            cy="50"
          />
        </svg>
        <div className="absolute flex items-baseline justify-center">
          <motion.span className={`text-xl font-black font-mono ${color}`}>
            {displayScore}
          </motion.span>
          <span className={`text-lg font-black font-mono ${color}`}>%</span>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1.5">
        {icon}
        <span className="text-xs font-bold text-gray-900 uppercase tracking-widest">{label}</span>
      </div>
    </motion.div>
  );
}

interface Props {
  scores: ComplianceScores;
}

export function ComplianceDashboard({ scores }: Props) {
  return (
    <div className="flex-[1_1_300px] min-w-[300px] col-span-12 lg:col-span-4 lg:row-span-5 comic-panel p-5 flex flex-col justify-between min-h-[300px]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-bold text-slate-600 uppercase tracking-widest">Framework Mastery</h3>
        <ShieldCheck className="h-5 w-5 text-slate-600" />
      </div>
      
      <div className="flex-1 flex flex-col sm:flex-row lg:flex-col justify-around items-center gap-6 py-4">
        <RadialProgress 
          score={scores.soc2} 
          label="SOC 2" 
          color="text-blue-500" 
          icon={<Shield className="w-3.5 h-3.5 text-blue-500" />}
          thoughtBubbleText="SOC 2? More like 'Sigh... Oh, Crap... 2' Am I right?"
        />
        <div className="w-full h-px sm:w-px sm:h-[60px] lg:w-full lg:h-px bg-slate-100 shrink-0" />
        
        <RadialProgress 
          score={scores.hipaa} 
          label="HIPAA" 
          color="text-emerald-500"
          icon={<ShieldAlert className="w-3.5 h-3.5 text-emerald-500" />}
          thoughtBubbleText="Protect the health data! Or the auditors will break our legs!"
        />
        <div className="w-full h-px sm:w-px sm:h-[60px] lg:w-full lg:h-px bg-slate-100 shrink-0" />
        
        <RadialProgress 
          score={scores.iso27001} 
          label="ISO 27001" 
          color="text-violet-500"
          icon={<Shield className="w-3.5 h-3.5 text-violet-500" />}
          thoughtBubbleText="ISO 27001... Because paperwork is the ultimate firewall."
        />
      </div>
    </div>
  );
}
