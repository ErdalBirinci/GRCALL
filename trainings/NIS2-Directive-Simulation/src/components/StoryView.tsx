import * as LucideIcons from 'lucide-react';
import React, { useState } from 'react';
import { Chapter } from '../types';

interface Props {
  chapter: Chapter;
  onComplete: () => void;
}

export function StoryView({ chapter, onComplete }: Props) {
  const [visibleNodes, setVisibleNodes] = useState<number>(1);

  const handleNext = () => {
    if (visibleNodes < chapter.storyNodes.length) {
      setVisibleNodes(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex flex-col items-center font-sans"
         style={{ backgroundImage: 'radial-gradient(#e2e8f0 2px, transparent 2px)', backgroundSize: '24px 24px' }}>
      
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="bg-white border-2 border-slate-800 rounded-3xl shadow-sm p-6 mb-10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-3 h-full bg-blue-500"></div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">{chapter.title}</h2>
        </div>

        {/* Panels */}
        <div className="space-y-10 mb-16">
          {chapter.storyNodes.slice(0, visibleNodes).map((node, index) => {
            // @ts-ignore
            const Icon = LucideIcons[node.imageOrIcon] || LucideIcons.User;
            const isEven = index % 2 === 0;
            
            return (
              <div 
                key={node.id} 
                className={`flex gap-4 md:gap-8 items-end animate-in slide-in-from-bottom-8 duration-500 ease-out ${isEven ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Character Avatar */}
                <div className="flex flex-col items-center shrink-0">
                  <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-slate-800 flex items-center justify-center bg-white shadow-sm mb-2 z-10 relative overflow-hidden`}>
                     <div className={`absolute inset-0 opacity-20 ${node.bgColor}`}></div>
                    <Icon className="w-8 h-8 md:w-10 md:h-10 text-slate-800 relative z-10" strokeWidth={1.5} />
                  </div>
                  <span className="text-xs font-bold text-slate-600 uppercase bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">{node.character}</span>
                </div>

                {/* Speech Bubble */}
                <div className={`relative bg-white border-2 border-slate-800 rounded-[2rem] p-6 shadow-sm max-w-xl group hover:shadow-md transition-shadow ${isEven ? 'rounded-bl-none' : 'rounded-br-none'}`}>
                  <p className="text-lg md:text-xl text-slate-800 font-medium leading-relaxed">
                    "{node.dialogue}"
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action */}
        <div className="flex justify-center pb-20">
          <button
            onClick={handleNext}
            className="bg-blue-600 text-white rounded-full px-10 py-5 font-bold text-lg shadow-lg hover:bg-blue-700 hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95 flex items-center gap-3"
          >
            {visibleNodes < chapter.storyNodes.length ? 'Continue Story' : 'Take the Quiz'} 
            <LucideIcons.ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
