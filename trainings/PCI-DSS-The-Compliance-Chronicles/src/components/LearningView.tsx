import React from 'react';
import { Chapter } from '../types';
import { ShieldCheck } from 'lucide-react';

interface LearningViewProps {
  chapter: Chapter;
  onNext: () => void;
}

export const LearningView: React.FC<LearningViewProps> = ({ chapter, onNext }) => {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="bg-blue-600 text-white comic-border p-4 inline-block mb-8 transform rotate-1">
        <h2 className="font-bangers text-4xl uppercase flex items-center gap-3">
          <ShieldCheck className="w-10 h-10" />
          Top Secret File: PCI-DSS Rules
        </h2>
      </div>

      <div className="comic-border bg-white p-8 mb-12 relative">
        <div className="absolute top-0 right-0 w-16 h-16 border-b-4 border-l-4 border-black bg-yellow-400" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}></div>
        
        <h3 className="font-bangers text-3xl mb-6 text-red-600 border-b-4 border-black pb-2 inline-block">
          Mission Briefing
        </h3>
        
        <ul className="space-y-6">
          {chapter.learningContent.map((text, i) => (
            <li key={i} className="flex gap-4 items-start text-xl font-bold">
              <span className="bg-black text-white px-3 py-1 rounded-full text-lg shrink-0">
                {i + 1}
              </span>
              <p className="pt-1">{text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-between items-center bg-gray-900 comic-border p-6">
        <p className="text-yellow-400 font-bangers text-2xl">
          If you understood the rules, it's time to pass the test!
        </p>
        <button onClick={onNext} className="comic-btn text-2xl py-3 px-8 bg-red-500 hover:bg-red-400 text-white">
          Start Quiz!
        </button>
      </div>
    </div>
  );
};
