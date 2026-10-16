import React, { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ComicLoadingScreenProps {
  chapterTitle: string;
  onComplete: () => void;
}

export const ComicLoadingScreen: React.FC<ComicLoadingScreenProps> = ({ chapterTitle, onComplete }) => {
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    // Start the page turn animation shortly after mount
    const flipTimer = setTimeout(() => {
      setIsFlipping(true);
    }, 500);

    // Complete the loading screen after the animation
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 2500); // Give enough time for the "turning page" feel

    return () => {
      clearTimeout(flipTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="absolute inset-0 z-50 overflow-hidden flex items-center justify-center bg-black">
      {/* Background layer (the "next" page peeking out) */}
      <div className="absolute inset-0 bg-[#FFF9E6] flex flex-col items-center justify-center">
        <h2 className="text-4xl md:text-6xl font-black uppercase text-gray-300 -rotate-2">
          Loading Next Chapter...
        </h2>
      </div>

      {/* The turning page */}
      <div 
        className={`absolute inset-0 bg-[#00D1FF] flex flex-col items-center justify-center border-[12px] border-black shadow-[-20px_0px_50px_rgba(0,0,0,0.5)] origin-left ${isFlipping ? 'animate-[page-turn_1.5s_cubic-bezier(0.25,0.46,0.45,0.94)_forwards]' : ''}`}
      >
        <div className="bg-white border-8 border-black p-12 text-center max-w-3xl transform rotate-2 shadow-[16px_16px_0px_0px_rgba(0,0,0,1)]">
          <ShieldCheck size={80} className="mx-auto mb-6 text-black" />
          <h1 className="text-5xl md:text-7xl font-black uppercase mb-6 tracking-tighter leading-none text-black">
            {chapterTitle}
          </h1>
          <div className="bg-[#FFD600] inline-block px-8 py-3 border-4 border-black font-black uppercase tracking-widest text-xl -rotate-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            Loading...
          </div>
        </div>
      </div>
    </div>
  );
};
