import React from 'react';
import { glossaryTerms } from '../glossaryData';

interface HighlightTextProps {
  text: string;
  onOpenGlossary: (term?: string) => void;
  className?: string;
}

export const HighlightText: React.FC<HighlightTextProps> = ({ text, onOpenGlossary, className = "" }) => {
  // Sort terms by length descending so "High-Risk AI" is matched before "AI" if both exist
  const terms = [...glossaryTerms].sort((a, b) => b.term.length - a.term.length);
  
  // Create a regex to match any of the terms (case insensitive)
  const escapedTerms = terms.map(t => t.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`\\b(${escapedTerms.join('|')})\\b`, 'gi');

  const parts = text.split(regex);

  return (
    <span className={className}>
      {parts.map((part, i) => {
        const lowerPart = part?.toLowerCase();
        const matchedTerm = terms.find(t => t.term.toLowerCase() === lowerPart);

        if (matchedTerm) {
          return (
            <span 
              key={i} 
              className="border-b border-dashed border-teal-500 text-teal-600 font-medium cursor-help hover:bg-teal-50 transition-colors"
              onClick={() => onOpenGlossary(matchedTerm.term)}
              title="Click to view in glossary"
            >
              {part}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
};
