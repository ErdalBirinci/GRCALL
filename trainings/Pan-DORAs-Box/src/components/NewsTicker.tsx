import React from 'react';
import { GameState } from '../types';
import { getActiveHeadlines } from '../newsHeadlines';
import { Radio, Zap } from 'lucide-react';

interface Props {
  state: GameState;
}

export function NewsTicker({ state }: Props) {
  const activeHeadlines = getActiveHeadlines(state);
  
  if (activeHeadlines.length === 0) return null;

  return (
    <div className="bg-red-600 text-white overflow-hidden flex items-center h-9 shrink-0 border-b-3 border-black">
      <div className="px-4 flex items-center gap-2 bg-yellow-300 text-black z-10 font-heading font-extrabold text-sm uppercase tracking-wider h-full border-r-3 border-black shadow-[4px_0_10px_rgba(0,0,0,0.3)] shrink-0">
        <Zap className="w-4 h-4 fill-black" />
        EXTRA! EXTRA!
      </div>
      <div className="flex-1 overflow-hidden relative h-full flex items-center">
        <div className="animate-ticker whitespace-nowrap flex gap-12 text-sm font-bold tracking-wide">
          {[1, 2, 3].map(group => (
            <React.Fragment key={group}>
              {activeHeadlines.map(h => (
                <span key={h.id + '_' + group} className="text-white flex items-center gap-2">
                  <span className="text-yellow-300 font-black">★</span>
                  {h.text}
                </span>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

