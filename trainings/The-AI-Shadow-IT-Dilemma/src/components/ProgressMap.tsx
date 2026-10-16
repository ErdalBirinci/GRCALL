import React from 'react';
import { GAME_CHAPTERS } from '../data';

interface ProgressMapProps {
  currentIndex: number;
}

export function ProgressMap({ currentIndex }: ProgressMapProps) {
  return (
    <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-2 no-scrollbar">
      {GAME_CHAPTERS.map((chapter, idx) => {
        const isPast = idx < currentIndex;
        const isCurrent = idx === currentIndex;
        
        let circleClass = 'bg-slate-200 text-slate-500 border-slate-400 shadow-none';
        if (isPast) circleClass = 'bg-green-400 text-white border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]';
        if (isCurrent) circleClass = 'bg-yellow-400 text-black border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] animate-pulse';

        return (
          <React.Fragment key={chapter.id}>
            <div 
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 flex flex-col items-center justify-center font-bangers shrink-0 transition-colors ${circleClass}`}
              title={chapter.title}
            >
              <span className="text-sm sm:text-xl leading-none">{idx + 1}</span>
            </div>
            {idx < GAME_CHAPTERS.length - 1 && (
              <div className={`h-1 w-4 sm:w-8 shrink-0 rounded-full ${isPast ? 'bg-green-400 border-y border-black' : 'bg-slate-300'}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
