import React, { useState } from 'react';
import { GRC_GLOSSARY_TERMS, GRCTermDefinition } from '../data/grcTermsGlossary';
import { soundFX } from '../utils/soundEffects';
import { BookOpen, Shield, HelpCircle, Info, ExternalLink, Sparkles } from 'lucide-react';

interface GRCTermPopoverProps {
  termDef: GRCTermDefinition;
  displayText: string;
}

export const GRCTermPopover: React.FC<GRCTermPopoverProps> = ({ termDef, displayText }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleMouseEnter = () => {
    soundFX.playSound('CLICK');
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    setIsOpen(false);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundFX.playSound('CLICK');
    setIsOpen(!isOpen);
  };

  const getFrameworkBadgeColor = (framework: GRCTermDefinition['framework']) => {
    switch (framework) {
      case 'NIST SP 800-39':
        return 'bg-blue-600 text-white';
      case 'ISO 27001':
        return 'bg-red-600 text-white';
      case 'ISACA Risk IT':
        return 'bg-emerald-600 text-white';
      case 'SOC 2':
        return 'bg-purple-600 text-white';
      default:
        return 'bg-black text-yellow-300';
    }
  };

  return (
    <span
      className="relative inline-block my-0.5"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {/* Term Highlight Trigger */}
      <span className="cursor-help bg-yellow-200/90 text-black border-b-2 border-dashed border-black font-extrabold px-1 py-0.5 rounded-sm hover:bg-yellow-400 hover:border-solid transition-all inline-flex items-center gap-0.5 shadow-[1px_1px_0px_#000]">
        <span>{displayText}</span>
        <HelpCircle className="w-3 h-3 text-red-600 shrink-0 inline" />
      </span>

      {/* Comic Popover Window */}
      {isOpen && (
        <div className="absolute z-50 left-1/2 -translate-x-1/2 bottom-full mb-2 w-72 md:w-80 p-3.5 bg-white border-3 border-black shadow-[6px_6px_0px_#000] text-black text-left text-xs pointer-events-auto animate-in fade-in zoom-in-95 duration-150">
          {/* Popover Arrow Pointer */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-t-[8px] border-t-black border-x-[8px] border-x-transparent" />
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-t-[6px] border-t-white border-x-[6px] border-x-transparent -mt-[2px]" />

          {/* Header */}
          <div className="flex items-center justify-between gap-1.5 pb-2 border-b-2 border-black mb-2">
            <div className="flex items-center gap-1.5 font-black text-xs uppercase tracking-tight text-black">
              <BookOpen className="w-4 h-4 text-red-600 shrink-0" />
              <span>{termDef.term}</span>
            </div>
            <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 border border-black ${getFrameworkBadgeColor(termDef.framework)}`}>
              {termDef.framework}
            </span>
          </div>

          {/* Category */}
          <div className="text-[10px] font-extrabold text-zinc-500 uppercase mb-1.5 flex items-center gap-1">
            <Info className="w-3 h-3 text-zinc-600" />
            <span>Category: {termDef.category}</span>
          </div>

          {/* Core Definition */}
          <p className="font-bold text-zinc-900 leading-snug mb-2 bg-yellow-50 p-2 border border-black/20">
            {termDef.definition}
          </p>

          {/* Key Audit Takeaway */}
          {termDef.keyNote && (
            <div className="bg-zinc-900 text-white p-2 border border-black text-[10px] font-semibold leading-relaxed">
              <span className="text-yellow-300 font-black block uppercase mb-0.5">💡 AUDIT ADVISORY NOTE:</span>
              {termDef.keyNote}
            </div>
          )}
        </div>
      )}
    </span>
  );
};

/**
 * Helper function that takes dialogue or narrative string and wraps recognized GRC terms with interactive popover tooltips.
 */
export function highlightGRCTerms(text: string): React.ReactNode {
  if (!text) return text;

  // Flatten all phrases from GRC_GLOSSARY_TERMS and sort by length descending
  const phraseToTermMap = new Map<string, GRCTermDefinition>();
  const allPhrases: string[] = [];

  GRC_GLOSSARY_TERMS.forEach((term) => {
    term.matchedPhrases.forEach((phrase) => {
      allPhrases.push(phrase);
      phraseToTermMap.set(phrase.toLowerCase(), term);
    });
  });

  // Sort phrases by length descending so longer matching phrases match first
  allPhrases.sort((a, b) => b.length - a.length);

  // Escape special regex characters in phrases
  const escapedPhrases = allPhrases.map((p) => p.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&'));

  // Construct case-insensitive Regex with word boundaries where applicable
  const regex = new RegExp(`\\b(${escapedPhrases.join('|')})\\b`, 'gi');

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const matchText = match[0];
    const matchIndex = match.index;

    // Add plain text before match
    if (matchIndex > lastIndex) {
      parts.push(text.substring(lastIndex, matchIndex));
    }

    const matchedTermDef = phraseToTermMap.get(matchText.toLowerCase());

    if (matchedTermDef) {
      parts.push(
        <GRCTermPopover
          key={`grc-term-${matchIndex}-${matchText}`}
          termDef={matchedTermDef}
          displayText={matchText}
        />
      );
    } else {
      parts.push(matchText);
    }

    lastIndex = matchIndex + matchText.length;
  }

  // Append remaining text
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return <>{parts}</>;
}
