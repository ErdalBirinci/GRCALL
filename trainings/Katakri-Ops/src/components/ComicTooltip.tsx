import React from 'react';
import { clsx } from 'clsx';

interface ComicTooltipProps {
  text: string;
  position?: 'bottom' | 'bottom-right' | 'bottom-left';
}

export function ComicTooltip({ text, position = 'bottom' }: ComicTooltipProps) {
  return (
    <div className={clsx(
      "absolute z-50 hidden group-hover:block w-max max-w-[200px] pointer-events-none",
      position === 'bottom' ? "top-full left-1/2 -translate-x-1/2 mt-3" : 
      position === 'bottom-right' ? "top-full right-0 mt-3" :
      "top-full left-0 mt-3"
    )}>
      <div className="bg-white border-2 border-[#1a1a1a] p-2 shadow-[2px_2px_0px_#1a1a1a] text-[#1a1a1a] font-bold text-[10px] uppercase leading-tight relative">
        <div className={clsx(
          "absolute -top-[6px] w-0 h-0 border-x-[6px] border-x-transparent border-b-[6px] border-b-[#1a1a1a]",
          position === 'bottom' ? "left-1/2 -translate-x-1/2" : 
          position === 'bottom-right' ? "right-4" : "left-4"
        )}></div>
        <div className={clsx(
          "absolute -top-[3px] w-0 h-0 border-x-[4px] border-x-transparent border-b-[4px] border-b-white",
          position === 'bottom' ? "left-1/2 -translate-x-1/2" : 
          position === 'bottom-right' ? "right-[18px]" : "left-[18px]"
        )}></div>
        {text}
      </div>
    </div>
  );
}
