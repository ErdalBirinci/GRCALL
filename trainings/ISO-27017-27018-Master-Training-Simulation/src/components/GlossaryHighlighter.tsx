import React, { useState } from 'react';
import { GLOSSARY_TERMS, GlossaryTerm } from '../data/glossaryData';
import { soundFx } from '../utils/audioSynth';

interface GlossaryHighlighterProps {
  text: string;
  className?: string;
}

export const GlossaryHighlighter: React.FC<GlossaryHighlighterProps> = ({ text, className = '' }) => {
  const [activeTerm, setActiveTerm] = useState<GlossaryTerm | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);

  // Build regex from all terms and aliases sorted by length descending
  const allAliases = GLOSSARY_TERMS.flatMap((g) => [g.term, ...g.aliases]);
  // Deduplicate and sort longest first so multi-word terms take precedence (e.g. "Shared Responsibility" over "Responsibility")
  const sortedAliases = Array.from(new Set(allAliases)).sort((a, b) => b.length - a.length);

  // Create boundary matching regex pattern safely
  const regexPattern = new RegExp(`\\b(${sortedAliases.map(escapeRegExp).join('|')})\\b`, 'gi');

  const parts = text.split(regexPattern);

  const findTermForMatch = (matchedText: string): GlossaryTerm | undefined => {
    const lower = matchedText.toLowerCase();
    return GLOSSARY_TERMS.find(
      (g) => g.term.toLowerCase() === lower || g.aliases.some((a) => a.toLowerCase() === lower)
    );
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLSpanElement>, termObj: GlossaryTerm) => {
    soundFx.playPop();
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({ x: rect.left + rect.width / 2, y: rect.top });
    setActiveTerm(termObj);
  };

  const handleMouseLeave = () => {
    setActiveTerm(null);
    setTooltipPos(null);
  };

  const handleClick = (e: React.MouseEvent<HTMLSpanElement>, termObj: GlossaryTerm) => {
    e.stopPropagation();
    soundFx.playPop();
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({ x: rect.left + rect.width / 2, y: rect.top });
    setActiveTerm(termObj);
  };

  return (
    <span className={`relative inline ${className}`}>
      {parts.map((part, index) => {
        const matchingTerm = findTermForMatch(part);

        if (!matchingTerm) {
          return <React.Fragment key={index}>{part}</React.Fragment>;
        }

        return (
          <span
            key={index}
            onMouseEnter={(e) => handleMouseEnter(e, matchingTerm)}
            onMouseLeave={handleMouseLeave}
            onClick={(e) => handleClick(e, matchingTerm)}
            className="inline-block cursor-help bg-yellow-200 hover:bg-yellow-300 text-black border-b-2 border-dashed border-rose-600 px-1 rounded mx-0.5 font-bold transition-all hover:scale-105 active:scale-95 group relative"
            title={`Quick Glossary: ${matchingTerm.title}`}
          >
            {part}
            <span className="text-[10px] ml-0.5 text-rose-600 opacity-80 group-hover:opacity-100">📖</span>
          </span>
        );
      })}

      {/* FLOATING TOOLTIP OVERLAY */}
      {activeTerm && tooltipPos && (
        <div
          style={{
            position: 'fixed',
            left: `${Math.min(window.innerWidth - 300, Math.max(16, tooltipPos.x - 140))}px`,
            top: `${Math.max(16, tooltipPos.y - 150)}px`,
          }}
          className="z-50 w-72 bg-amber-50 border-3 border-black p-3.5 rounded-2xl shadow-bold-xl animate-fade-in pointer-events-auto text-left"
          onMouseEnter={() => {}}
          onMouseLeave={handleMouseLeave}
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-1 mb-1.5 border-b-2 border-black/20 pb-1">
            <span className="font-bebas text-xs bg-cyan-400 border border-black px-1.5 py-0.2 rounded font-bold text-black">
              {activeTerm.category} {activeTerm.clauseRef ? `• ${activeTerm.clauseRef}` : ''}
            </span>
            <button
              onClick={handleMouseLeave}
              className="font-bangers text-xs bg-rose-500 text-white border border-black h-4 w-4 rounded flex items-center justify-center leading-none"
            >
              ✕
            </button>
          </div>

          <h5 className="font-bangers text-base text-black leading-tight mb-1">
            💡 {activeTerm.title}
          </h5>

          <p className="font-body text-xs font-bold text-slate-800 leading-snug">
            {activeTerm.definition}
          </p>

          <div className="mt-2 text-[10px] font-body font-bold text-rose-700 bg-yellow-200 border border-black px-2 py-0.5 rounded text-center">
            ISO Glossary Tooltip Active
          </div>
        </div>
      )}
    </span>
  );
};

function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
