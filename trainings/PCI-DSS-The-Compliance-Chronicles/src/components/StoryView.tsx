import React from 'react';
import { Chapter } from '../types';
import { ComicPanel } from './ComicPanel';

interface StoryViewProps {
  chapter: Chapter;
  onNext: () => void;
}

export const StoryView: React.FC<StoryViewProps> = ({ chapter, onNext }) => {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="bg-yellow-400 comic-border p-4 inline-block mb-8 transform -rotate-1">
        <h2 className="font-bangers text-4xl uppercase">
          Part {chapter.requirementNumber}: {chapter.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {chapter.story.map((panel, index) => (
          <ComicPanel key={panel.id} data={panel} index={index} />
        ))}
      </div>

      <div className="flex justify-end">
        <button onClick={onNext} className="comic-btn text-2xl py-3 px-8 flex items-center gap-2">
          Proceed to Training! <span className="text-3xl leading-none">&rarr;</span>
        </button>
      </div>
    </div>
  );
};
