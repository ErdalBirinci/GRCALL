import React from 'react';
import { Scene } from '../types';
import { SpeechBubble } from './SpeechBubble';

interface ComicPanelProps {
  scene: Scene;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({ scene }) => {
  return (
    <div className={`relative w-full max-w-4xl mx-auto border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 mb-8 bg-white`}>
      <div className="absolute top-0 right-0 bg-red-500 text-white px-4 py-1 border-l-4 border-b-4 border-black font-black uppercase text-xs z-10">Active Scene</div>
      
      {/* Narration Box */}
      <div className="bg-white border-4 border-black p-3 mb-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] inline-block max-w-[80%] mt-4">
        <p className="font-bold uppercase tracking-widest text-sm">{scene.narration}</p>
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-8 mt-4 relative">
        {/* Character Avatar */}
        <div className="flex flex-col items-center flex-shrink-0 relative z-10 bg-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className={`w-32 h-32 border-4 border-black rounded-full flex items-center justify-center mb-4 ${scene.backgroundClass}`}>
            <span className="text-6xl">{scene.characterEmoji}</span>
          </div>
          <h2 className="text-xl font-black uppercase mb-1">{scene.characterName}</h2>
        </div>

        {/* Speech Bubble / Dialogue */}
        <SpeechBubble>
          "{scene.dialogue}"
        </SpeechBubble>
      </div>
    </div>
  );
};
