import React, { useEffect, useRef } from 'react';
import { SIMULATION_DATA } from '../data/chapters';
import { Check, Circle, Map } from 'lucide-react';

interface ProgressSidebarProps {
  currentChapterIndex: number;
  isOpen: boolean;
  score: number;
}

export const ProgressSidebar: React.FC<ProgressSidebarProps> = ({ currentChapterIndex, isOpen, score }) => {
  const currentChapterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && currentChapterRef.current) {
      currentChapterRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [currentChapterIndex, isOpen]);

  return (
    <div 
      className={`
        bg-white border-r-8 border-black flex flex-col transition-all duration-300
        ${isOpen ? 'w-64 md:w-72 opacity-100' : 'w-0 opacity-0 overflow-hidden border-r-0'}
      `}
    >
      <div className="p-4 border-b-8 border-black bg-[#00D1FF] flex items-center justify-center gap-2">
        <Map size={24} className="text-black" />
        <h2 className="font-black uppercase tracking-tighter text-xl">Journey Map</h2>
      </div>

      <div className="p-4 border-b-8 border-black bg-[#FFD600] flex flex-col items-center justify-center gap-1 shadow-[inset_0_-4px_0_0_rgba(0,0,0,0.2)]">
        <h2 className="font-black uppercase tracking-tighter text-sm">Security Score</h2>
        <div className="font-black text-4xl">{score}</div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 relative">
        {/* Connection Line */}
        <div className="absolute top-8 bottom-8 left-8 w-2 bg-black z-0"></div>

        <div className="relative z-10 flex flex-col gap-6">
          {SIMULATION_DATA.map((chapter, index) => {
            const isCompleted = index < currentChapterIndex;
            const isCurrent = index === currentChapterIndex;
            const isUpcoming = index > currentChapterIndex;

            return (
              <div 
                key={chapter.id} 
                ref={isCurrent ? currentChapterRef : null}
                className={`flex items-start gap-4 transition-all duration-300 ${isCurrent ? 'scale-105 origin-left' : ''}`}
              >
                <div className="flex-shrink-0 relative">
                  <div className={`w-10 h-10 border-4 border-black rounded-full flex items-center justify-center bg-white z-10 relative
                    ${isCompleted ? 'bg-[#00FF41]' : isCurrent ? 'bg-[#FFD600] animate-pulse' : 'bg-gray-200'}
                  `}>
                    {isCompleted ? (
                      <Check size={20} className="text-black font-bold" />
                    ) : isCurrent ? (
                      <div className="w-3 h-3 bg-black rounded-full"></div>
                    ) : (
                      <Circle size={16} className="text-gray-400" />
                    )}
                  </div>
                </div>
                
                <div className={`flex-1 border-4 border-black p-2 relative bg-white
                  ${isCompleted ? 'shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : ''}
                  ${isCurrent ? 'shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-[#FF3E3E]' : ''}
                  ${isUpcoming ? 'opacity-60' : ''}
                `}>
                  <div className="text-[10px] font-black uppercase text-gray-500 mb-1 tracking-widest">Chapter {index + 1}</div>
                  <div className="font-bold text-sm leading-tight uppercase">{chapter.title.split(': ')[1] || chapter.title}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
