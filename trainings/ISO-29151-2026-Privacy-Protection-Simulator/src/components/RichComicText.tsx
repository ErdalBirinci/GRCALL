import React from 'react';
import { HelpCircle } from 'lucide-react';

interface RichComicTextProps {
  text: string;
  className?: string;
}

const KEYWORDS_MAP: { pattern: string; title: string; definition: string }[] = [
  {
    pattern: 'Privacy Impact Assessment',
    title: 'Privacy Impact Assessment (PIA)',
    definition: 'A systematic process for evaluating the potential impact on privacy of a project or system, and identifying mitigation controls.',
  },
  {
    pattern: 'PII Principal',
    title: 'PII Principal (Data Subject)',
    definition: 'The natural person (individual) to whom the PII relates.',
  },
  {
    pattern: 'PII Controller',
    title: 'PII Controller (Data Controller)',
    definition: 'Privacy stakeholder that determines the purposes and means of processing PII.',
  },
  {
    pattern: 'PII Processor',
    title: 'PII Processor (Data Processor)',
    definition: 'Privacy stakeholder that processes PII on behalf of and per instructions of a PII controller.',
  },
  {
    pattern: 'Pseudonymization',
    title: 'Pseudonymization',
    definition: 'Processing PII so it cannot be attributed to a principal without additional separate information.',
  },
  {
    pattern: 'Anonymization',
    title: 'Anonymization',
    definition: 'Irreversible process permanently transforming PII so the principal cannot be identified.',
  },
  {
    pattern: 'Function Creep',
    title: 'Function Creep',
    definition: 'Gradual expansion of system usage beyond original consent limits.',
  },
  {
    pattern: 'Dark Patterns',
    title: 'Dark Patterns',
    definition: 'Deceptive user interfaces designed to coerce users into compromising privacy.',
  },
  {
    pattern: 'ROPA',
    title: 'ROPA (Register of Processing Activities)',
    definition: 'Formal inventory documenting processing operations, data categories, and retention rules.',
  },
  {
    pattern: 'PII',
    title: 'PII (Personally Identifiable Information)',
    definition: 'Any information that directly or indirectly identifies a natural person.',
  },
  {
    pattern: 'DPO',
    title: 'DPO (Data Protection Officer)',
    definition: 'Designated executive responsible for privacy compliance and ISO 29151 oversight.',
  },
  {
    pattern: 'PIA',
    title: 'PIA (Privacy Impact Assessment)',
    definition: 'Formal risk analysis process evaluating system changes against ISO privacy standards.',
  },
];

export const RichComicText: React.FC<RichComicTextProps> = ({ text, className = '' }) => {
  if (!text) return null;

  const escapedPatterns = KEYWORDS_MAP.map((k) => k.pattern.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));
  const regex = new RegExp(`\\b(${escapedPatterns.join('|')})\\b`, 'gi');

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const matchText = match[0];
    const matchIndex = match.index;

    if (matchIndex > lastIndex) {
      parts.push(text.substring(lastIndex, matchIndex));
    }

    const matchedKey = KEYWORDS_MAP.find(
      (k) => k.pattern.toLowerCase() === matchText.toLowerCase()
    );

    if (matchedKey) {
      parts.push(
        <span key={`${matchIndex}-${matchText}`} className="relative group/tooltip inline-block">
          <span className="font-black text-purple-950 bg-yellow-200 hover:bg-yellow-300 border-b-2 border-dashed border-purple-900 px-1 rounded cursor-help mx-[1px] shadow-[1px_1px_0px_0px_#000] transition-colors inline-flex items-center gap-0.5">
            {matchText}
            <HelpCircle className="w-3 h-3 text-purple-800 inline-block opacity-80" />
          </span>

          {/* Comic Tooltip Speech Bubble */}
          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 hidden group-hover/tooltip:block w-64 md:w-72 bg-cyan-300 border-3 border-black rounded-xl p-3 shadow-[4px_4px_0px_0px_#000] z-50 text-left pointer-events-none animate-in fade-in zoom-in-95 duration-150">
            <span className="flex items-center justify-between gap-1 mb-1">
              <span className="bg-black text-yellow-300 text-[10px] font-black px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                📍 ISO 29151 TERM
              </span>
            </span>
            <span className="block font-black text-xs text-black mb-1">{matchedKey.title}</span>
            <span className="block text-[11px] font-bold text-black leading-snug">{matchedKey.definition}</span>

            {/* Bubble Tail */}
            <span className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-t-8 border-t-black border-x-8 border-x-transparent" />
            <span className="absolute top-[calc(100%-3px)] left-1/2 -translate-x-1/2 w-0 h-0 border-t-6 border-t-cyan-300 border-x-6 border-x-transparent" />
          </span>
        </span>
      );
    } else {
      parts.push(matchText);
    }

    lastIndex = matchIndex + matchText.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return <span className={className}>{parts}</span>;
};
