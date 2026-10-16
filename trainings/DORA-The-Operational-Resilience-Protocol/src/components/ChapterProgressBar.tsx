import React from 'react';

interface ChapterProgressBarProps {
  currentChapterIndex: number;
  totalChapters: number;
}

export const ChapterProgressBar: React.FC<ChapterProgressBarProps> = ({ currentChapterIndex, totalChapters }) => {
  return (
    <div className="w-full bg-white border-4 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
      {Array.from({ length: totalChapters }).map((_, index) => {
        const isCompleted = index < currentChapterIndex;
        const isCurrent = index === currentChapterIndex;
        
        return (
          <div key={index} className="flex-1 flex flex-col gap-1">
            <div 
              className={`h-4 border-2 border-black transition-all ${
                isCompleted ? 'bg-red-500' : isCurrent ? 'bg-yellow-400 animate-pulse' : 'bg-gray-200'
              }`}
            />
            <div className="text-[10px] font-black uppercase tracking-widest text-center">
              Ch. {index + 1}
            </div>
          </div>
        );
      })}
    </div>
  );
};
