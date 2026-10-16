import React, { useState } from 'react';
import { GLOSSARY_TERMS } from '../data/glossary';
import { GlossaryTerm } from '../types';
import { BookOpen, Sparkles, Shield, Info } from 'lucide-react';

interface Props {
  text: string;
  className?: string;
}

// Build list of all searchable phrases mapped to their glossary entry
interface SearchTerm {
  phrase: string;
  term: GlossaryTerm;
}

const buildSearchTerms = (): SearchTerm[] => {
  const map: SearchTerm[] = [];

  GLOSSARY_TERMS.forEach(item => {
    if (item.term) {
      map.push({ phrase: item.term, term: item });
    }
    if (item.abbreviation && item.abbreviation !== item.term) {
      map.push({ phrase: item.abbreviation, term: item });
    }
  });

  // Add common aliases or variants that appear in dialogue
  const extraAliases: { phrase: string; id: string }[] = [
    { phrase: 'POA&M', id: 'poam' },
    { phrase: 'POAM', id: 'poam' },
    { phrase: 'FIPS 140-3', id: 'fips140' },
    { phrase: 'FIPS 140-2', id: 'fips140' },
    { phrase: 'FIPS 140', id: 'fips140' },
    { phrase: 'FIPS 199', id: 'fips199' },
    { phrase: 'TIC 3.0', id: 'tick' },
    { phrase: 'TIC', id: 'tick' },
    { phrase: 'LiS-SaaS', id: 'lis-saas' },
    { phrase: 'NIST SP 800-53', id: 'ssp' },
    { phrase: 'FIPS', id: 'fips140' },
  ];

  extraAliases.forEach(alias => {
    const found = GLOSSARY_TERMS.find(g => g.id === alias.id);
    if (found && !map.some(m => m.phrase.toLowerCase() === alias.phrase.toLowerCase())) {
      map.push({ phrase: alias.phrase, term: found });
    }
  });

  // Sort phrases by length descending to match longest phrases first
  return map.sort((a, b) => b.phrase.length - a.phrase.length);
};

const SEARCH_TERMS = buildSearchTerms();

// Create master regular expression matching any of the searchable phrases
const buildRegex = (): RegExp => {
  const escaped = SEARCH_TERMS.map(st =>
    st.phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  ).join('|');

  // Lookbehind and lookahead to ensure word boundaries without breaking on special chars (&, -, .)
  return new RegExp(`(?<![a-zA-Z0-9])(${escaped})(?![a-zA-Z0-9])`, 'gi');
};

const MASTER_REGEX = buildRegex();

interface TermBadgeProps {
  matchedText: string;
  term: GlossaryTerm;
}

const TermTooltipBadge: React.FC<TermBadgeProps> = ({ matchedText, term }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        setIsHovered(!isHovered);
      }}
    >
      <span className="cursor-help underline decoration-dashed decoration-amber-500 underline-offset-4 bg-yellow-200/80 hover:bg-yellow-300 font-bold px-1 rounded text-slate-900 transition-colors inline-flex items-center gap-0.5 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
        {matchedText}
        <Info className="w-3 h-3 text-amber-700 inline shrink-0" />
      </span>

      {/* NON-OBTRUSIVE HOVER TOOLTIP */}
      {isHovered && (
        <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2.5 z-50 w-72 sm:w-80 p-3.5 bg-slate-900 border-2 border-yellow-300 rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-white text-xs font-sans space-y-2 pointer-events-none animate-fade-in">
          {/* TOOLTIP HEADER */}
          <div className="flex items-center justify-between border-b border-slate-700 pb-1.5">
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-yellow-300 shrink-0" />
              <span className="font-display font-extrabold text-sm text-yellow-300 uppercase tracking-wide">
                {term.abbreviation ? `${term.abbreviation} — ${term.term}` : term.term}
              </span>
            </div>
            <span className="bg-amber-400 text-black text-[10px] font-mono px-2 py-0.5 rounded font-extrabold uppercase border border-black">
              {term.category}
            </span>
          </div>

          {/* DEFINITION */}
          <p className="text-slate-200 text-xs font-medium leading-relaxed">
            {term.definition}
          </p>

          {/* COMIC ANALOGY */}
          {term.comicAnalogy && (
            <div className="bg-black/80 p-2 rounded-lg border border-slate-700 space-y-0.5">
              <span className="text-[10px] font-comic font-bold text-yellow-300 uppercase flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Comic Analogy:
              </span>
              <p className="text-[11px] text-amber-200 font-medium italic leading-snug">
                "{term.comicAnalogy}"
              </p>
            </div>
          )}

          {/* NIST REF */}
          {term.nistRef && (
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800">
              <span className="flex items-center gap-1">
                <Shield className="w-3 h-3 text-emerald-400" /> Standard:
              </span>
              <span className="text-emerald-300 font-bold">{term.nistRef}</span>
            </div>
          )}

          {/* POINTER ARROW */}
          <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-slate-900" />
        </div>
      )}
    </span>
  );
};

export const GlossaryAnnotatedText: React.FC<Props> = ({ text, className = '' }) => {
  if (!text) return null;

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  // Reset regex index
  MASTER_REGEX.lastIndex = 0;

  while ((match = MASTER_REGEX.exec(text)) !== null) {
    const matchedStr = match[0];
    const matchIndex = match.index;

    // Push non-matching preceding text
    if (matchIndex > lastIndex) {
      parts.push(text.substring(lastIndex, matchIndex));
    }

    // Find corresponding term definition
    const matchedTermObj = SEARCH_TERMS.find(
      st => st.phrase.toLowerCase() === matchedStr.toLowerCase()
    );

    if (matchedTermObj) {
      parts.push(
        <TermTooltipBadge
          key={`${matchIndex}-${matchedStr}`}
          matchedText={matchedStr}
          term={matchedTermObj.term}
        />
      );
    } else {
      parts.push(matchedStr);
    }

    lastIndex = matchIndex + matchedStr.length;
  }

  // Push remaining trailing text
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return <span className={className}>{parts}</span>;
};
