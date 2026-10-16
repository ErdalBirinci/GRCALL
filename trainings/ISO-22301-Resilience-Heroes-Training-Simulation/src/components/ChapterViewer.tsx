import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Chapter, ChapterId, SimChoice, UserProgress } from '../types';
import { SimPanel } from './SimPanel';
import { CHAPTERS } from '../data/chaptersData';
import { soundFx } from '../utils/sound';
import {
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Trophy,
  Award,
  RotateCcw,
  Sparkles,
  BookOpen,
  ArrowRight
} from 'lucide-react';

interface ChapterViewerProps {
  chapter: Chapter;
  userProgress: UserProgress;
  setUserProgress: React.Dispatch<React.SetStateAction<UserProgress>>;
  onNextChapter: (nextId: ChapterId) => void;
  onOpenExam: () => void;
}

export const ChapterViewer: React.FC<ChapterViewerProps> = ({
  chapter,
  userProgress,
  setUserProgress,
  onNextChapter,
  onOpenExam,
}) => {
  const [currentPanelIndex, setCurrentPanelIndex] = useState(0);
  const [panelChoices, setPanelChoices] = useState<Record<string, SimChoice>>({});
  const [chapterFinished, setChapterFinished] = useState(
    userProgress.chapterCompleted[chapter.id] || false
  );

  const activePanel = chapter.panels[currentPanelIndex];
  const isLastPanel = currentPanelIndex === chapter.panels.length - 1;

  const handleSelectChoice = (choice: SimChoice) => {
    setPanelChoices((prev) => ({ ...prev, [activePanel.id]: choice }));

    // Calculate score update
    const pointsToAdd = choice.points;
    setUserProgress((prev) => {
      const updatedScores = {
        ...prev.chapterScores,
        [chapter.id]: (prev.chapterScores[chapter.id] || 0) + pointsToAdd,
      };
      const newTotal = (Object.values(updatedScores) as number[]).reduce((a: number, b: number) => a + b, 0);
      return {
        ...prev,
        chapterScores: updatedScores,
        totalPoints: newTotal,
      };
    });
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }
  };

  const handleFinishChapter = () => {
    soundFx.badgeUnlock();
    triggerConfetti();

    setUserProgress((prev) => {
      // Mark current completed
      const updatedCompleted = {
        ...prev.chapterCompleted,
        [chapter.id]: true,
      };

      // Unlock next chapter if available
      const nextChapterIndex = chapter.number; // e.g. if current is 1, next number is 2
      const nextChap = CHAPTERS.find((c) => c.number === nextChapterIndex + 1);
      if (nextChap) {
        updatedCompleted[nextChap.id] = true;
      }

      // Unlock chapter badge
      const updatedBadges = prev.badges.map((b) => {
        if (b.title.toLowerCase().includes(chapter.badgeReward.toLowerCase()) || b.id === `ch_${chapter.number}`) {
          return { ...b, unlocked: true, unlockedAt: new Date().toLocaleDateString() };
        }
        return b;
      });

      return {
        ...prev,
        chapterCompleted: updatedCompleted,
        badges: updatedBadges,
      };
    });

    setChapterFinished(true);
  };

  const handleNextPanel = () => {
    soundFx.pageTurn();
    if (!isLastPanel) {
      setCurrentPanelIndex((prev) => prev + 1);
    } else {
      handleFinishChapter();
    }
  };

  const handlePrevPanel = () => {
    soundFx.pageTurn();
    if (currentPanelIndex > 0) {
      setCurrentPanelIndex((prev) => prev - 1);
    }
  };

  const chapterScore = userProgress.chapterScores[chapter.id] || 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Chapter Banner */}
      <div className="bg-yellow-400 border-3 border-black p-4 sm:p-6 rounded-2xl shadow-2xl mb-6 text-black relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-10 font-bangers text-9xl select-none pointer-events-none">
          EP {chapter.number}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="bg-black text-yellow-300 font-bangers text-sm px-3 py-1 rounded-lg tracking-wider uppercase">
            EPISODE #{chapter.number} OF 6
          </span>
          <span className="bg-sky-600 text-white font-bold text-xs px-3 py-1 rounded-full border border-black shadow-md">
            {chapter.clauseCovered}
          </span>
        </div>
        <h1 className="font-bangers text-3xl sm:text-4xl tracking-wide uppercase leading-tight drop-shadow">
          {chapter.title}
        </h1>
        <p className="font-sans font-bold text-base sm:text-lg text-slate-900 mt-1">
          {chapter.subtitle}
        </p>
        <p className="text-xs sm:text-sm text-slate-800 font-sans mt-2 max-w-2xl leading-relaxed">
          {chapter.description}
        </p>

        {/* Panel Stepper Tabs */}
        <div className="mt-4 pt-3 border-t-2 border-black/20 flex items-center justify-between text-xs font-bold font-sans">
          <div className="flex items-center gap-1.5">
            {chapter.panels.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => {
                  soundFx.pageTurn();
                  setCurrentPanelIndex(idx);
                }}
                className={`w-7 h-7 rounded-lg border-2 border-black flex items-center justify-center font-bangers text-sm transition ${
                  idx === currentPanelIndex
                    ? 'bg-sky-500 text-white shadow-md scale-110'
                    : idx < currentPanelIndex || chapterFinished
                    ? 'bg-emerald-300 text-black'
                    : 'bg-white text-slate-600'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="bg-white text-black font-bangers text-sm px-2.5 py-1 rounded border border-black shadow-md">
              PTS: {chapterScore}
            </span>
            {userProgress.chapterCompleted[chapter.id] && (
              <span className="bg-emerald-500 text-white text-xs px-2 py-1 rounded border border-black font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Completed
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Sim Panel Container */}
      {!chapterFinished ? (
        <div>
          <SimPanel
            panel={activePanel}
            onSelectChoice={handleSelectChoice}
            selectedChoiceId={panelChoices[activePanel.id]?.id}
            isCompleted={userProgress.chapterCompleted[chapter.id]}
          />

          {/* Panel Navigation Buttons */}
          <div className="flex items-center justify-between gap-4 mt-6">
            <button
              onClick={handlePrevPanel}
              disabled={currentPanelIndex === 0}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-3 border-black font-bangers text-base shadow-md transition ${
                currentPanelIndex === 0
                  ? 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
                  : 'bg-white hover:bg-slate-100 text-black'
              }`}
            >
              <ChevronLeft className="w-5 h-5" /> PREVIOUS PANEL
            </button>

            <button
              onClick={handleNextPanel}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border-3 border-black font-bangers text-lg shadow-xl bg-yellow-400 hover:bg-yellow-300 text-black transform hover:-translate-y-0.5 transition"
            >
              {isLastPanel ? 'COMPLETE EPISODE 🎉' : 'NEXT PANEL'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        /* Chapter Completion Victory Card */
        <div className="bg-emerald-50 border-4 border-black p-6 sm:p-8 rounded-2xl shadow-2xl text-center my-8 animate-fade-in">
          <div className="w-20 h-20 bg-yellow-400 border-3 border-black rounded-full mx-auto flex items-center justify-center text-black shadow-md mb-4 transform hover:rotate-12 transition">
            <Trophy className="w-10 h-10 text-amber-900" />
          </div>

          <span className="bg-yellow-300 text-black font-bangers text-sm px-3 py-1 rounded-full border border-black uppercase shadow-md">
            EPISODE #{chapter.number} PASSED!
          </span>

          <h2 className="font-bangers text-3xl sm:text-4xl text-emerald-950 mt-3 tracking-wide">
            MISSION ACCOMPLISHED, RESILIENCE HERO!
          </h2>

          <p className="font-sans font-bold text-base text-slate-800 max-w-lg mx-auto mt-2">
            You successfully mastered <span className="underline">{chapter.clauseCovered}</span> and protected GlobalTech from business continuity collapse!
          </p>

          <div className="my-6 inline-flex items-center gap-3 bg-white border-3 border-black p-4 rounded-xl shadow-md">
            <Award className="w-8 h-8 text-amber-500" />
            <div className="text-left">
              <span className="text-xs font-bold text-slate-500 uppercase">UNLOCKED BADGE:</span>
              <h4 className="font-bangers text-xl text-black leading-none">{chapter.badgeReward}</h4>
              <p className="text-xs text-emerald-700 font-bold mt-0.5">+ {chapterScore} Points Added</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
            <button
              onClick={() => setChapterFinished(false)}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-slate-100 text-black font-bangers text-base rounded-xl border-2 border-black shadow-md"
            >
              <RotateCcw className="w-4 h-4" /> REVIEW EPISODE
            </button>

            {chapter.number < 6 ? (
              <button
                onClick={() => {
                  soundFx.pageTurn();
                  const nextId = (`chapter_${chapter.number + 1}` as ChapterId);
                  onNextChapter(nextId);
                }}
                className="flex items-center gap-2 px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-black font-bangers text-lg rounded-xl border-3 border-black shadow-xl"
              >
                PROCEED TO EPISODE #{chapter.number + 1} <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={() => {
                  soundFx.badgeUnlock();
                  onOpenExam();
                }}
                className="flex items-center gap-2 px-6 py-3 bg-sky-500 hover:bg-sky-400 text-white font-bangers text-xl rounded-xl border-3 border-black shadow-xl animate-bounce"
              >
                TAKE LEAD IMPLEMENTER EXAM 🎓 <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
