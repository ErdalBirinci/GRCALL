import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { legalTerms } from '../utils/legalTerms';

const termMap = new Map(legalTerms.map(t => [t.term.toLowerCase(), t]));
// Sort by length descending to match longer phrases first (e.g., "Article 33" before "Article 3")
const regexStr = legalTerms.map(t => t.term).sort((a,b) => b.length - a.length).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
const regex = new RegExp(`\\b(${regexStr})\\b`, 'gi');

interface HighlightedTextProps {
  text: string;
  onHover?: (term: { term: string; desc: string } | null) => void;
  isLegalMode?: boolean;
}

export const HighlightedText: React.FC<HighlightedTextProps> = ({ text, onHover, isLegalMode = true }) => {
  if (!isLegalMode) {
    return <>{text}</>;
  }

  const parts = text.split(regex);

  return (
    <span>
      {parts.map((part, i) => {
        const lowerPart = part.toLowerCase();
        if (termMap.has(lowerPart)) {
          const termInfo = termMap.get(lowerPart)!;
          return (
            <TooltipWrapper key={i} term={termInfo.term} desc={termInfo.desc} onHover={onHover}>
              {part}
            </TooltipWrapper>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
};

const TooltipWrapper: React.FC<{ children: React.ReactNode; term: string; desc: string; onHover?: (term: { term: string; desc: string } | null) => void }> = ({ children, term, desc, onHover }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span 
      className="relative inline-block"
      onMouseEnter={() => {
        setIsHovered(true);
        onHover?.({ term, desc });
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        onHover?.(null);
      }}
    >
      <span className="bg-[#FFF100] border-b-2 border-black cursor-help px-1 font-bold text-black hover:bg-[#FF6600] hover:text-white transition-colors relative z-10">
        {children}
      </span>
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-black text-white font-sans text-sm z-50 comic-border pointer-events-none"
          >
            <div className="font-black text-[#FFF100] mb-1">{term}</div>
            <div className="leading-tight font-medium">{desc}</div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-black"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
};
