import React from 'react';

interface SpeechBubbleProps {
  children: React.ReactNode;
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({ children }) => {
  return (
    <div className="relative flex-1 z-10 w-full mt-8 md:mt-0">
      <div className="bg-white border-4 border-black rounded-[2rem] p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] min-h-[160px] flex items-center justify-center relative">
        
        {/* Desktop Tail - Pointing Left to Avatar */}
        <div className="hidden md:block absolute -left-[20px] top-1/2 -translate-y-1/2 z-0">
          <svg width="24" height="40" viewBox="0 0 24 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 2C12 2 2 20 2 20C2 20 12 38 24 38" fill="white" stroke="black" strokeWidth="4" strokeLinejoin="round"/>
          </svg>
        </div>
        {/* Mask the border where the tail connects */}
        <div className="hidden md:block absolute -left-[4px] top-1/2 -translate-y-1/2 w-4 h-[32px] bg-white z-10"></div>

        {/* Mobile Tail - Pointing Up to Avatar */}
        <div className="block md:hidden absolute -top-[20px] left-1/2 -translate-x-1/2 z-0">
          <svg width="40" height="24" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M38 24C38 12 20 2 20 2C20 2 2 12 2 24" fill="white" stroke="black" strokeWidth="4" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="block md:hidden absolute -top-[4px] left-1/2 -translate-x-1/2 w-[32px] h-4 bg-white z-10"></div>

        <div className="relative z-20 text-xl font-black tracking-tighter italic uppercase leading-tight md:text-left text-center w-full">
          {children}
        </div>
      </div>
    </div>
  );
};
