import React, { useState } from 'react';
import { Chapter } from '../types';
import { ScenarioPanel } from './ScenarioPanel';
import { ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ChapterViewProps {
  chapter: Chapter;
  onBackToDashboard: () => void;
  onCompleteChapter: (chapterId: number) => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  onBackToDashboard,
  onCompleteChapter
}) => {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);

  const currentScenario = chapter.scenarios[currentScenarioIndex];
  const isLastScenario = currentScenarioIndex >= chapter.scenarios.length - 1;

  const handleNextScenario = () => {
    if (!isLastScenario) {
      setCurrentScenarioIndex(prev => prev + 1);
    } else {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
      onCompleteChapter(chapter.id);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 font-sans">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6 bg-white border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_#000]">
        <button
          onClick={onBackToDashboard}
          className="bg-amber-100 hover:bg-amber-200 text-black font-black px-4 py-2 border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] text-sm uppercase flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Curriculum Dashboard
        </button>
        <div className="text-right">
          <span className="bg-black text-yellow-300 font-black text-xs px-2.5 py-0.5 uppercase rounded">
            {chapter.code}
          </span>
          <h2 className="text-lg font-black text-black uppercase mt-0.5">
            {chapter.title}
          </h2>
        </div>
      </div>

      {/* Progress across scenarios in this chapter */}
      <div className="flex items-center gap-2 mb-6">
        {chapter.scenarios.map((sc, idx) => (
          <div
            key={sc.id}
            className={`flex-1 h-3 border-2 border-black rounded-full transition-all ${
              idx <= currentScenarioIndex ? 'bg-yellow-400 shadow-[2px_2px_0_0_#000]' : 'bg-white'
            }`}
          />
        ))}
        <span className="text-xs font-black bg-white border-2 border-black px-3 py-1 rounded-md shadow-[2px_2px_0_0_#000]">
          Part {currentScenarioIndex + 1} / {chapter.scenarios.length}
        </span>
      </div>

      {/* Scenario Header Card */}
      <div className="bg-yellow-300 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_#000] mb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-black uppercase bg-black text-white px-2 py-0.5 rounded">
            {currentScenario.title}
          </span>
          <p className="text-sm font-bold text-black mt-1">
            {currentScenario.subtitle}
          </p>
        </div>
        <span className="text-3xl">📖</span>
      </div>

      {/* Scenario Panel Container */}
      <ScenarioPanel
        dialogues={currentScenario.dialogues}
        interactivePrompt={currentScenario.interactivePrompt}
        quiz={currentScenario.quiz}
        onCompleteScenario={handleNextScenario}
      />
    </div>
  );
};
