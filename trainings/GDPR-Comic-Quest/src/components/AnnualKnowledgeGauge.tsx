import React from 'react';
import { motion } from 'framer-motion';

export interface AnnualKnowledgeGaugeProps {
  currentChapter: number;
  totalChapters: number;
}

export const AnnualKnowledgeGauge: React.FC<AnnualKnowledgeGaugeProps> = ({
  currentChapter,
  totalChapters
}) => {
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min((currentChapter + 1) / totalChapters, 1);
  const offset = circumference - progress * circumference;

  return (
    <div className="flex items-center gap-2" title="Annual Knowledge Gauge">
      <div className="relative w-12 h-12 flex items-center justify-center">
        <svg
          className="w-full h-full transform -rotate-90"
          viewBox="0 0 40 40"
        >
          {/* Background Ring */}
          <circle
            cx="20"
            cy="20"
            r={radius}
            className="text-white"
            strokeWidth="6"
            stroke="currentColor"
            fill="transparent"
          />
          {/* Progress Ring */}
          <motion.circle
            cx="20"
            cy="20"
            r={radius}
            className="text-[#FF6600]"
            strokeWidth="6"
            stroke="currentColor"
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-black text-xs">
          {Math.round(progress * 100)}%
        </div>
      </div>
      <div className="hidden lg:flex flex-col text-left">
        <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Curriculum</span>
        <span className="impact-text text-lg leading-none">MASTERY</span>
      </div>
    </div>
  );
};
