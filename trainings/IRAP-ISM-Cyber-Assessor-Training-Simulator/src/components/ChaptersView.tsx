import React, { useState } from 'react';
import { CHAPTERS } from '../data/chaptersData';
import { ComicPanel } from './ComicPanel';
import { UserProgress } from '../types';
import { ChevronLeft, ChevronRight, CheckCircle2, Award, Zap, Shield, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface ChaptersViewProps {
  progress: UserProgress;
  onSelectChoice: (panelId: string, choiceId: string, scoreDelta: number, isCorrect: boolean) => void;
  onCompleteChapter: (chapterId: number, badgeId: string) => void;
  onOpenIsmModal: (ismId: string) => void;
  setActiveTab: (tab: 'chapters' | 'workbench' | 'e8' | 'ism' | 'cases' | 'exam') => void;
}

export const ChaptersView: React.FC<ChaptersViewProps> = ({
  progress,
  onSelectChoice,
  onCompleteChapter,
  onOpenIsmModal,
  setActiveTab
}) => {
  const [activeChapterId, setActiveChapterId] = useState<number>(progress.activeChapterId || 1);
  const [currentPanelIndex, setCurrentPanelIndex] = useState<number>(0);

  const currentChapter = CHAPTERS.find(c => c.id === activeChapterId) || CHAPTERS[0];
  const currentPanel = currentChapter.panels[currentPanelIndex];

  const handleNextPanel = () => {
    if (currentPanelIndex < currentChapter.panels.length - 1) {
      setCurrentPanelIndex(prev => prev + 1);
    } else {
      // Completed this chapter!
      onCompleteChapter(currentChapter.id, currentChapter.badgeReward);
      if (activeChapterId < CHAPTERS.length) {
        setActiveChapterId(prev => prev + 1);
        setCurrentPanelIndex(0);
      }
    }
  };

  const handlePrevPanel = () => {
    if (currentPanelIndex > 0) {
      setCurrentPanelIndex(prev => prev - 1);
    }
  };

  const isChapterCompleted = (chapterId: number) => {
    return progress.completedChapters.includes(chapterId);
  };

  return (
    <div className="max-w-5xl mx-auto py-6 px-4">
      {/* Chapter Selector Ribbon */}
      <div className="bg-white comic-border-lg rounded-2xl p-4 mb-6 shadow-md">
        <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-amber-500" />
          IRAP Training Curriculum Chapters (6 Core Modules):
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {CHAPTERS.map((ch) => {
            const isActive = ch.id === activeChapterId;
            const completed = isChapterCompleted(ch.id);

            return (
              <button
                key={ch.id}
                onClick={() => {
                  setActiveChapterId(ch.id);
                  setCurrentPanelIndex(0);
                }}
                className={`p-2.5 rounded-xl border-2 transition-all text-left cursor-pointer relative overflow-hidden ${
                  isActive
                    ? 'bg-amber-400 border-slate-900 text-slate-950 font-black shadow-[3px_3px_0px_#0f172a]'
                    : completed
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-950 hover:bg-emerald-100'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold mb-1">
                  <span>Ch {ch.id}</span>
                  {completed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                </div>
                <div className="text-[11px] font-semibold truncate leading-tight">
                  {ch.title.split(':')[1] || ch.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chapter Banner */}
      <div className="bg-slate-900 text-white comic-border-lg rounded-2xl p-6 mb-6 shadow-xl relative overflow-hidden bg-halftone-yellow">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-amber-400 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-md uppercase tracking-wide comic-border">
              Module {currentChapter.id} of 6
            </span>
            <span className="text-slate-400 text-xs font-semibold">
              ⏱ Est. {currentChapter.estimatedMinutes} mins
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-amber-400 mb-1 tracking-tight">
            {currentChapter.title}
          </h2>
          <p className="text-slate-300 text-xs md:text-sm font-medium mb-3">
            {currentChapter.subtitle}
          </p>
          <p className="text-slate-200 text-xs md:text-sm bg-slate-800/80 p-3 rounded-xl border border-slate-700">
            {currentChapter.description}
          </p>
        </div>
      </div>

      {/* Panel Progress Indicators */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-1.5">
          <span className="font-extrabold text-slate-900 text-sm">
            Comic Frame {currentPanelIndex + 1} of {currentChapter.panels.length}
          </span>
        </div>
        <div className="flex gap-1">
          {currentChapter.panels.map((_, idx) => (
            <div
              key={idx}
              className={`h-2.5 rounded-full transition-all ${
                idx === currentPanelIndex
                  ? 'w-8 bg-amber-500 border border-slate-900'
                  : idx < currentPanelIndex
                  ? 'w-2.5 bg-emerald-500'
                  : 'w-2.5 bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Render Current Comic Panel */}
      <ComicPanel
        panel={currentPanel}
        selectedChoiceId={progress.comicChoicesMade[currentPanel.id]}
        onSelectChoice={(choiceId, scoreDelta, isCorrect) => {
          onSelectChoice(currentPanel.id, choiceId, scoreDelta, isCorrect);
        }}
        onOpenIsmModal={onOpenIsmModal}
      />

      {/* Comic Navigation Controls */}
      <div className="flex items-center justify-between gap-4 mt-6">
        <button
          onClick={handlePrevPanel}
          disabled={currentPanelIndex === 0}
          className={`px-5 py-3 rounded-xl font-bold border-2 transition-all cursor-pointer flex items-center gap-2 ${
            currentPanelIndex === 0
              ? 'bg-slate-100 border-slate-300 text-slate-400 cursor-not-allowed'
              : 'bg-white border-slate-900 hover:bg-slate-100 text-slate-900 shadow-[3px_3px_0px_#0f172a]'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Previous Frame</span>
        </button>

        <button
          onClick={handleNextPanel}
          className="px-6 py-3 rounded-xl font-black text-slate-950 bg-amber-400 hover:bg-amber-300 border-2 border-slate-900 shadow-[4px_4px_0px_#0f172a] transition-all cursor-pointer flex items-center gap-2"
        >
          <span>
            {currentPanelIndex === currentChapter.panels.length - 1
              ? activeChapterId === CHAPTERS.length
                ? 'Finish All Chapters 🎉'
                : 'Complete & Go to Next Chapter 🚀'
              : 'Next Frame ➡️'}
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Chapter Completion Banner if end of chapter */}
      {currentPanelIndex === currentChapter.panels.length - 1 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 p-6 bg-emerald-100 border-3 border-slate-900 rounded-2xl comic-border-green shadow-xl text-center"
        >
          <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-2 border-2 border-slate-900 font-bold">
            <Award className="w-7 h-7" />
          </div>
          <h3 className="font-black text-xl text-emerald-950 mb-1">
            Chapter {currentChapter.id} Mastery Achieved!
          </h3>
          <p className="text-emerald-900 text-sm font-semibold mb-4">
            Reward Unlocked: <span className="underline">{currentChapter.badgeReward} Badge</span>
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setActiveTab('workbench')}
              className="px-4 py-2 bg-slate-900 text-white font-bold rounded-xl text-xs comic-border hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Test Knowledge in Audit Workbench
            </button>
            <button
              onClick={() => setActiveTab('e8')}
              className="px-4 py-2 bg-slate-900 text-white font-bold rounded-xl text-xs comic-border hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Evaluate Essential 8
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
