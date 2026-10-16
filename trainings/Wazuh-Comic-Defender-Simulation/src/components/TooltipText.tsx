import React from 'react';
import { terms } from '../data/terms';

interface TooltipTextProps {
  text: string;
}

const escapeRegExp = (string: string) => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

export const TooltipText: React.FC<TooltipTextProps> = ({ text }) => {
  const sortedTerms = [...terms].sort((a, b) => b.term.length - a.term.length);

  let parts: (string | React.ReactNode)[] = [text];

  sortedTerms.forEach((term) => {
    const newParts: (string | React.ReactNode)[] = [];
    const regex = new RegExp(`\\b(${escapeRegExp(term.term)})\\b`, 'gi');
    
    parts.forEach((part) => {
      if (typeof part === 'string') {
        const matches = part.split(regex);
        matches.forEach((match, index) => {
          if (match.toLowerCase() === term.term.toLowerCase()) {
            newParts.push(
              <span 
                key={`${term.term}-${index}-${Math.random()}`} 
                className="relative group inline-block cursor-help font-bold border-b-2 border-dashed border-[#FF3E3E]"
              >
                {match}
                <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 p-3 bg-black text-white text-xs font-normal opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-[4px_4px_0px_0px_rgba(255,214,0,1)] text-center leading-relaxed">
                  <span className="block font-black uppercase text-[#FFD600] mb-1 text-sm">{term.term}</span>
                  {term.definition}
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 border-4 border-transparent border-b-black"></span>
                </span>
              </span>
            );
          } else if (match) {
            newParts.push(match);
          }
        });
      } else {
        newParts.push(part);
      }
    });
    parts = newParts;
  });

  return <>{parts}</>;
};
