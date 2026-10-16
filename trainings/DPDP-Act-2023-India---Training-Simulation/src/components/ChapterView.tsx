import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Award, CheckCircle, Sparkles, BookOpen } from 'lucide-react';
import { Chapter } from '../types';
import { ComicPanel } from './ComicPanel';
import { comicAudio } from '../utils/audio';

interface ChapterViewProps {
  chapter: Chapter;
  currentPanelIndex: number;
  totalChapters: number;
  scenarioAnswers: Record<string, string>;
  onPanelChange: (newIndex: number) => void;
  onMakeChoice: (scenarioId: string, choiceId: string, isCorrect: boolean, impactScore: number) => void;
  onCompleteChapter: () => void;
  onNavigateHome: () => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  currentPanelIndex,
  totalChapters,
  scenarioAnswers,
  onPanelChange,
  onMakeChoice,
  onCompleteChapter,
  onNavigateHome,
}) => {
  const panel = chapter.panels[currentPanelIndex];
  const isLastPanel = currentPanelIndex === chapter.panels.length - 1;

  const handleNext = () => {
    comicAudio.playPop();
    if (isLastPanel) {
      comicAudio.playSuccessFanfare();
      onCompleteChapter();
    } else {
      onPanelChange(currentPanelIndex + 1);
    }
  };

  const handlePrev = () => {
    comicAudio.playPop();
    if (currentPanelIndex > 0) {
      onPanelChange(currentPanelIndex - 1);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Chapter Banner */}
      <div className={`p-6 rounded-2xl border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] bg-gradient-to-r ${chapter.coverImageTheme} text-black space-y-2`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="bg-black text-yellow-300 font-black text-xs px-3 py-1 rounded-lg uppercase tracking-wider shadow-[2px_2px_0_0_rgba(0,0,0,1)] border border-black">
            EPISODE {chapter.id} OF {totalChapters} • ~{chapter.estimatedMinutes} MINS
          </div>

          <button
            onClick={() => {
              comicAudio.playPop();
              onNavigateHome();
            }}
            className="bg-white hover:bg-yellow-100 text-black font-black text-xs px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer flex items-center gap-1 uppercase"
          >
            <BookOpen className="w-3.5 h-3.5" /> Episode Index
          </button>
        </div>

        <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tight drop-shadow-[1px_1px_0_rgba(255,255,255,1)]">
          {chapter.title}
        </h1>
        <p className="text-xs md:text-sm font-bold text-slate-900 max-w-3xl">
          {chapter.subtitle}
        </p>

        {/* Panel Progress Bar */}
        <div className="pt-2 flex items-center gap-2">
          <span className="text-xs font-black uppercase text-black">
            Frame {currentPanelIndex + 1} of {chapter.panels.length}
          </span>
          <div className="flex-1 bg-white border-2 border-black h-4 rounded-full p-0.5 shadow-[1px_1px_0_0_rgba(0,0,0,1)] flex gap-1">
            {chapter.panels.map((_, idx) => (
              <div
                key={idx}
                className={`flex-1 h-full rounded-full transition-all ${
                  idx <= currentPanelIndex ? 'bg-black' : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Panel Renderer */}
      <ComicPanel
        panelId={panel.id}
        title={panel.title}
        dialogues={panel.dialogues}
        scenario={panel.scenario}
        noticeAuditGame={panel.noticeAuditGame}
        breachSim={panel.breachSim}
        courtroomSim={panel.courtroomSim}
        keyTakeaways={panel.keyTakeaways}
        userChoiceState={panel.scenario ? scenarioAnswers[panel.scenario.id] : undefined}
        onMakeChoice={onMakeChoice}
      />

      {/* Navigation Controls */}
      <div className="bg-yellow-300 border-3 border-black p-4 rounded-xl shadow-[5px_5px_0_0_rgba(0,0,0,1)] flex items-center justify-between gap-4">
        <button
          onClick={handlePrev}
          disabled={currentPanelIndex === 0}
          className="bg-white hover:bg-slate-100 disabled:opacity-40 text-black font-black text-xs md:text-sm uppercase px-4 py-2.5 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer flex items-center gap-1 active:translate-y-0.5"
        >
          <ChevronLeft className="w-5 h-5" /> Previous Frame
        </button>

        <div className="hidden sm:flex items-center gap-1 text-xs font-black uppercase text-black">
          <Sparkles className="w-4 h-4 text-black fill-current" />
          <span>DPDP Act Simulation</span>
        </div>

        <button
          onClick={handleNext}
          className="bg-black text-yellow-300 hover:bg-slate-900 font-black text-xs md:text-sm uppercase px-5 py-2.5 rounded-lg border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] cursor-pointer flex items-center gap-2 active:translate-y-0.5"
        >
          {isLastPanel ? (
            <>
              <span>Complete Episode {chapter.id}</span>
              <Award className="w-5 h-5 text-yellow-300" />
            </>
          ) : (
            <>
              <span>Next Frame</span>
              <ChevronRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
