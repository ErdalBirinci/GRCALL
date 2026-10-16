import React, { useState } from 'react';
import { LEGAL_GLOSSARY, LegalTermDefinition } from '../data/legalGlossary';
import { Scale, Info, HelpCircle } from 'lucide-react';

interface GlossaryTextProps {
  text: string;
  className?: string;
}

export const GlossaryText: React.FC<GlossaryTextProps> = ({ text, className = '' }) => {
  const [activeTerm, setActiveTerm] = useState<LegalTermDefinition | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);

  // Build regex matching all terms and aliases
  const termMap = new Map<string, LegalTermDefinition>();
  const termPatterns: string[] = [];

  LEGAL_GLOSSARY.forEach((item) => {
    termMap.set(item.term.toLowerCase(), item);
    termPatterns.push(escapeRegex(item.term));

    item.aliases?.forEach((alias) => {
      termMap.set(alias.toLowerCase(), item);
      termPatterns.push(escapeRegex(alias));
    });
  });

  // Sort longest patterns first to avoid partial word collisions
  termPatterns.sort((a, b) => b.length - a.length);

  const regex = new RegExp(`\\b(${termPatterns.join('|')})\\b`, 'gi');

  const parts = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const matchText = match[0];
    const matchIndex = match.index;

    // Push preceding normal text
    if (matchIndex > lastIndex) {
      parts.push(text.substring(lastIndex, matchIndex));
    }

    const termData = termMap.get(matchText.toLowerCase());

    if (termData) {
      parts.push({
        isTerm: true,
        text: matchText,
        definition: termData,
      });
    } else {
      parts.push(matchText);
    }

    lastIndex = matchIndex + matchText.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  function escapeRegex(string: string) {
    return string.replace(/[-[\]{}()*+?.:=\^$|#\s]/g, '\\$&');
  }

  const handleMouseEnter = (e: React.MouseEvent<HTMLSpanElement>, def: LegalTermDefinition) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setActiveTerm(def);
    setTooltipPos({
      x: Math.min(Math.max(16, rect.left + rect.width / 2), window.innerWidth - 300),
      y: rect.top < 180 ? rect.bottom + 8 : rect.top - 8,
    });
  };

  const handleMouseLeave = () => {
    setActiveTerm(null);
    setTooltipPos(null);
  };

  const handleClick = (e: React.MouseEvent<HTMLSpanElement>, def: LegalTermDefinition) => {
    e.stopPropagation();
    if (activeTerm?.term === def.term) {
      setActiveTerm(null);
    } else {
      handleMouseEnter(e, def);
    }
  };

  return (
    <span className={`relative ${className}`}>
      {parts.map((part, idx) => {
        if (typeof part === 'string') {
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        }

        const isHovered = activeTerm?.term === part.definition.term;

        return (
          <span
            key={idx}
            onMouseEnter={(e) => handleMouseEnter(e, part.definition)}
            onMouseLeave={handleMouseLeave}
            onClick={(e) => handleClick(e, part.definition)}
            className={`cursor-pointer inline-annotation font-bold border-b-2 border-dashed transition-all duration-150 px-1 py-0.5 rounded ${
              isHovered
                ? 'bg-amber-300 text-slate-950 border-amber-900 shadow-sm'
                : 'border-amber-500 text-slate-900 bg-amber-50/80 hover:bg-amber-200 hover:border-amber-700'
            }`}
            title="Hover or click to view PDPL definition"
          >
            {part.text}
            <span className="text-[10px] ml-0.5 text-amber-700 font-extrabold select-none">
              ⚖️
            </span>
          </span>
        );
      })}

      {/* Hover / Click Definition Tooltip Card */}
      {activeTerm && (
        <span
          className="fixed z-50 w-72 sm:w-80 p-3.5 bg-slate-950 text-white rounded-xl app-border border-2 border-amber-400 app-shadow-lg text-left animate-pop pointer-events-none"
          style={{
            left: `${tooltipPos?.x || 20}px`,
            top: `${tooltipPos?.y || 20}px`,
            transform: tooltipPos && tooltipPos.y < 180 ? 'translate(-50%, 0)' : 'translate(-50%, -100%)',
          }}
        >
          <div className="flex items-center justify-between border-b border-slate-700 pb-1.5 mb-2">
            <div className="flex items-center space-x-1.5">
              <Scale className="w-4 h-4 text-amber-400" />
              <span className="font-extrabold text-xs text-amber-300 uppercase tracking-tight">
                {activeTerm.term}
              </span>
            </div>
            <span className="bg-amber-400 text-slate-950 font-black text-[10px] font-mono px-2 py-0.5 rounded">
              {activeTerm.articleRef}
            </span>
          </div>

          <p className="text-xs text-slate-200 leading-relaxed font-medium mb-2">
            {activeTerm.definition}
          </p>

          <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold border-t border-slate-800 pt-1.5">
            <span className="text-amber-300 font-bold uppercase">[{activeTerm.category}]</span>
            <span className="flex items-center space-x-1">
              <Info className="w-3 h-3 text-amber-400" />
              <span>Saudi PDPL Terminology</span>
            </span>
          </div>
        </span>
      )}
    </span>
  );
};
