import React from 'react';

interface ComicBubbleProps {
  speaker: string;
  avatar: string;
  dialogue: string;
  comicVisualPrompt: string;
  moduleTitle: string;
  stepNumber: number;
  totalSteps: number;
}

export const ComicBubble: React.FC<ComicBubbleProps> = ({
  speaker,
  avatar,
  dialogue,
  comicVisualPrompt,
  moduleTitle,
  stepNumber,
  totalSteps,
}) => {
  return (
    <div className="bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden mb-6">
      {/* Header bar */}
      <div className="bg-yellow-300 border-b-4 border-black px-4 py-2 flex items-center justify-between">
        <span className="font-black text-xs md:text-sm uppercase tracking-wider font-mono bg-black text-yellow-300 px-2 py-0.5 rounded">
          {moduleTitle}
        </span>
        <span className="font-black text-xs md:text-sm uppercase tracking-wider font-mono">
          Step {stepNumber} of {totalSteps}
        </span>
      </div>

      <div className="p-5 md:p-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {/* Comic Visual Cell */}
        <div className="bg-slate-100 border-3 border-black rounded-xl p-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center text-center justify-center min-h-[160px] relative overflow-hidden group">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px]" />
          <div className="text-4xl md:text-5xl mb-2 transform group-hover:scale-110 transition-transform duration-200">
            {avatar}
          </div>
          <p className="text-xs font-bold text-slate-700 italic z-10">
            🖼️ "{comicVisualPrompt}"
          </p>
        </div>

        {/* Speech Bubble / Dialogue Box */}
        <div className="md:col-span-2 relative">
          {/* Comic speech tail pointer on desktop */}
          <div className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[12px] border-t-transparent border-r-[16px] border-r-white border-b-[12px] border-b-transparent z-10 filter drop-shadow-[-2px_0px_0px_rgba(0,0,0,1)]" />

          <div className="bg-amber-50 border-3 border-black rounded-xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-black text-white text-xs font-black px-2 py-0.5 rounded uppercase tracking-wider">
                {speaker}
              </span>
              <span className="text-[10px] font-bold text-slate-500 uppercase">
                OmnisCorp Live Feed
              </span>
            </div>
            <p className="text-base md:text-lg font-bold text-black leading-relaxed font-sans">
              "{dialogue}"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
