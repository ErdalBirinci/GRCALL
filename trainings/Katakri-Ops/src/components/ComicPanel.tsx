import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Dialogue } from '../types';
import { ComicAvatar } from './ComicAvatar';

interface ComicPanelProps {
  key?: React.Key;
  dialogue: Dialogue;
  index: number;
}

const KATAKRI_TERMS = [
  "Technically Secured Area", "Administrative Area", "Technically Secured",
  "defence-in-depth", "Least Privilege", "Subdivision T", "Subdivision F",
  "Subdivision I", "CONFIDENTIAL", "Secured Area", "Need-to-Know",
  "RESTRICTED", "Level III", "Level II", "Level IV", "SECRET"
];

function highlightTerms(text: string) {
  let result: React.ReactNode[] = [text];

  KATAKRI_TERMS.forEach(term => {
    const newResult: React.ReactNode[] = [];
    result.forEach(chunk => {
      if (typeof chunk === 'string') {
        // Use a case-insensitive regex, but be careful with word boundaries
        // For "defence-in-depth", we need to match it.
        const regex = new RegExp(`\\b(${term})\\b`, 'gi');
        const parts = chunk.split(regex);
        for (let i = 0; i < parts.length; i++) {
          if (parts[i].toLowerCase() === term.toLowerCase()) {
            newResult.push(
              <span 
                key={`${term}-${i}-${Math.random()}`}
                role="button"
                tabIndex={0}
                aria-label={`View ${term} in Field Manual`}
                className="text-[#00a8ff] hover:text-[#ff4757] hover:underline cursor-pointer group relative inline-block transition-colors"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('open-field-manual', { detail: { term } }));
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    window.dispatchEvent(new CustomEvent('open-field-manual', { detail: { term } }));
                  }
                }}
              >
                {parts[i]}
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-[#1a1a1a] border-2 border-[#1a1a1a] shadow-[2px_2px_0px_#1a1a1a] px-2 py-1 text-[10px] font-black uppercase whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                  <span className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-0 h-0 border-x-[5px] border-x-transparent border-t-[5px] border-t-[#1a1a1a]"></span>
                  <span className="absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-0 h-0 border-x-[4px] border-x-transparent border-t-[4px] border-t-white"></span>
                  View in Manual
                </span>
              </span>
            );
          } else {
            newResult.push(parts[i]);
          }
        }
      } else {
        newResult.push(chunk);
      }
    });
    result = newResult;
  });

  return result;
}

export function ComicPanel({ dialogue, index }: ComicPanelProps) {
  const isInspector = dialogue.speaker === 'Inspector K';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.5, duration: 0.5, type: 'spring' }}
      className={twMerge(clsx(
        "flex w-full mb-6 items-end",
        isInspector ? "flex-row" : "flex-row-reverse"
      ))}
      role="region"
      aria-label={`Dialogue from ${dialogue.speaker}`}
    >
      <div className={clsx("flex flex-col items-center", isInspector ? "mr-4" : "ml-4")}>
        <span className="font-bold text-xs uppercase italic bg-white px-2 border-2 border-[#1a1a1a] mb-1 shadow-[2px_2px_0px_#1a1a1a] z-10 text-[#1a1a1a]">
          {dialogue.speaker}
        </span>
        <ComicAvatar speaker={dialogue.speaker} emotion={dialogue.emotion} />
        {dialogue.role && (
          <span className="text-[10px] font-black mt-1 text-[#1a1a1a] bg-[#ffde03] px-1 border-2 border-[#1a1a1a] uppercase tracking-tighter shadow-[1px_1px_0px_#1a1a1a]">
            {dialogue.role}
          </span>
        )}
      </div>
      <div className={twMerge(clsx(
        "relative bg-white border-4 border-[#1a1a1a] p-4 shadow-[6px_6px_0px_#1a1a1a] max-w-sm md:max-w-xl text-lg md:text-xl",
        isInspector ? "rounded-tr-xl rounded-bl-xl rounded-br-xl rounded-tl-none" : "rounded-tl-xl rounded-bl-xl rounded-br-none rounded-tr-xl"
      ))}>
        <p className="font-bold text-[#1a1a1a] leading-tight">
          "{highlightTerms(dialogue.text)}"
        </p>
        <div className={clsx(
          "absolute bottom-4 w-4 h-4 bg-white border-b-4 border-[#1a1a1a] rotate-45",
          isInspector ? "-left-2 border-l-4 border-r-0" : "-right-2 border-r-4 border-l-0"
        )}></div>
      </div>
    </motion.div>
  );
}
