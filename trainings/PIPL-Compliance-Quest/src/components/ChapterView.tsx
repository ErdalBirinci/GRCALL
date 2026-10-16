import React, { useState } from 'react';
import { STORY_CHAPTERS } from '../data/storylineData';
import { StoryPanel } from './StoryPanel';
import { DialogueOption, UserProgress } from '../types';
import { soundFx } from '../utils/audio';
import { ArrowRight, ArrowLeft, CheckCircle2, ChevronRight, Award, HelpCircle, RotateCcw } from 'lucide-react';

interface ChapterViewProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onOpenExam: () => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  progress,
  onUpdateProgress,
  onOpenExam,
}) => {
  const [activeChapterId, setActiveChapterId] = useState<number>(progress.currentChapterId || 1);
  const [panelIndex, setPanelIndex] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [showQuiz, setShowQuiz] = useState<boolean>(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const chapter = STORY_CHAPTERS.find((c) => c.id === activeChapterId) || STORY_CHAPTERS[0];
  const currentPanel = chapter.panels[panelIndex];

  // Handle Option selection in story panel
  const handleSelectOption = (option: DialogueOption) => {
    if (selectedOptions[currentPanel.id]) return; // prevent duplicate

    setSelectedOptions((prev) => ({ ...prev, [currentPanel.id]: option.id }));

    // Sound effect
    if (option.complianceImpact > 0) {
      soundFx.playCorrect();
    } else {
      soundFx.playWrong();
    }

    // Update global user stats
    onUpdateProgress((prev) => ({
      ...prev,
      xp: prev.xp + option.xpReward,
      complianceScore: Math.min(100, Math.max(0, prev.complianceScore + option.complianceImpact)),
    }));
  };

  // Panel Navigation
  const handleNextPanel = () => {
    soundFx.playPageTurn();
    if (panelIndex < chapter.panels.length - 1) {
      setPanelIndex((prev) => prev + 1);
    } else {
      // Reached end of panels -> show chapter checkpoint quiz
      setShowQuiz(true);
    }
  };

  const handlePrevPanel = () => {
    soundFx.playPageTurn();
    if (panelIndex > 0) {
      setPanelIndex((prev) => prev - 1);
    }
  };

  // Chapter Quiz Handler
  const handleQuizSelect = (questionId: string, answerIndex: number) => {
    if (quizSubmitted) return;
    setQuizAnswers((prev) => ({ ...prev, [questionId]: answerIndex }));
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    let correctCount = 0;
    let totalXpGained = 0;

    chapter.checkpointQuiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) {
        correctCount++;
        totalXpGained += q.points;
      }
    });

    if (correctCount > 0) {
      soundFx.playFanfare();
    } else {
      soundFx.playWrong();
    }

    onUpdateProgress((prev) => {
      const completed = new Set(prev.completedChapters);
      completed.add(chapter.id);

      return {
        ...prev,
        xp: prev.xp + totalXpGained,
        completedChapters: Array.from(completed),
        currentChapterId: Math.min(STORY_CHAPTERS.length, chapter.id + 1),
      };
    });
  };

  // Next Chapter Transition
  const handleNextChapter = () => {
    soundFx.playPageTurn();
    if (activeChapterId < STORY_CHAPTERS.length) {
      setActiveChapterId((prev) => prev + 1);
      setPanelIndex(0);
      setShowQuiz(false);
      setQuizSubmitted(false);
      setQuizAnswers({});
    } else {
      // Finished all chapters -> offer Exam
      onOpenExam();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Chapter Selection Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 mb-6 select-none">
        {STORY_CHAPTERS.map((ch) => {
          const isCompleted = progress.completedChapters.includes(ch.id);
          const isActive = ch.id === activeChapterId;
          return (
            <button
              key={ch.id}
              onClick={() => {
                soundFx.playPageTurn();
                setActiveChapterId(ch.id);
                setPanelIndex(0);
                setShowQuiz(false);
                setQuizSubmitted(false);
              }}
              className={`p-2.5 rounded-xl border-3 border-black text-left font-black transition-all ${
                isActive
                  ? 'bg-red-600 text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -translate-y-1'
                  : isCompleted
                  ? 'bg-emerald-100 text-emerald-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-emerald-200'
                  : 'bg-white text-slate-800 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-amber-100'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] uppercase tracking-wider mb-0.5">
                <span>CH {ch.id}</span>
                {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
              </div>
              <div className="text-xs truncate leading-tight">{ch.title.split(':')[1] || ch.title}</div>
            </button>
          );
        })}
      </div>

      {/* Chapter Header Banner */}
      <div className={`rounded-2xl border-3 border-black p-5 sm:p-6 mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-gradient-to-r ${chapter.themeColor} text-white`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="bg-black text-amber-300 text-xs font-black px-2.5 py-1 rounded border border-white uppercase tracking-wider">
              CHAPTER {chapter.id} OF {STORY_CHAPTERS.length}
            </span>
            <h1 className="text-xl sm:text-2xl font-black mt-2 tracking-tight drop-shadow">
              {chapter.title}
            </h1>
            <p className="text-xs sm:text-sm font-bold text-amber-100 mt-1 max-w-2xl">
              {chapter.subtitle}
            </p>
          </div>

          <div className="bg-black/30 backdrop-blur border border-white/40 rounded-xl p-3 text-right">
            <div className="text-[10px] font-black uppercase text-amber-200">ESTIMATED STUDY TIME</div>
            <div className="text-lg font-black">{chapter.estimatedMinutes} MINUTES</div>
          </div>
        </div>
      </div>

      {/* Main Story Panel View OR Checkpoint Quiz */}
      {!showQuiz ? (
        <div>
          {/* Active Panel */}
          <StoryPanel
            panel={currentPanel}
            onSelectOption={handleSelectOption}
            selectedOptionId={selectedOptions[currentPanel.id]}
            panelIndex={panelIndex}
            totalPanels={chapter.panels.length}
          />

          {/* Panel Controls */}
          <div className="flex items-center justify-between gap-3 mt-6">
            <button
              onClick={handlePrevPanel}
              disabled={panelIndex === 0}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-3 border-black font-black text-xs uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all ${
                panelIndex === 0
                  ? 'opacity-40 cursor-not-allowed bg-slate-200 text-slate-500'
                  : 'bg-white hover:bg-slate-100 text-slate-900 hover:-translate-y-0.5'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>PREVIOUS PANEL</span>
            </button>

            <span className="font-black text-xs text-slate-700 bg-amber-100 border border-black px-3 py-1 rounded-full">
              {panelIndex + 1} / {chapter.panels.length}
            </span>

            <button
              onClick={handleNextPanel}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border-3 border-black font-black text-xs uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] bg-yellow-300 hover:bg-yellow-400 text-slate-900 transition-all hover:-translate-y-0.5"
            >
              <span>{panelIndex === chapter.panels.length - 1 ? 'TAKE CHAPTER QUIZ' : 'NEXT PANEL'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Chapter Checkpoint Quiz */
        <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="border-b-2 border-black pb-4 mb-6">
            <div className="flex items-center gap-2 text-xs font-black uppercase text-red-600 tracking-wider">
              <HelpCircle className="w-4 h-4" />
              <span>CHAPTER {chapter.id} CHECKPOINT KNOWLEDGE VERIFICATION</span>
            </div>
            <h2 className="text-xl font-black text-slate-900 mt-1">
              Verify Your PIPL Legal Mastery
            </h2>
            <p className="text-xs text-slate-600 font-bold mt-1">
              Answer these questions to finalize Chapter {chapter.id} and earn your bonus XP.
            </p>
          </div>

          {/* Question List */}
          <div className="space-y-6">
            {chapter.checkpointQuiz.map((q, idx) => {
              const selectedIndex = quizAnswers[q.id];
              const isCorrect = selectedIndex === q.correctIndex;

              return (
                <div key={q.id} className="bg-amber-50/60 border-2 border-black p-4 rounded-xl">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="font-black text-sm text-slate-900">
                      Q{idx + 1}: {q.question}
                    </h3>
                    <span className="shrink-0 bg-black text-amber-300 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                      REF: {q.articleRef}
                    </span>
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const isOptionSelected = selectedIndex === optIdx;
                      return (
                        <button
                          key={optIdx}
                          disabled={quizSubmitted}
                          onClick={() => handleQuizSelect(q.id, optIdx)}
                          className={`text-left p-3 rounded-lg border-2 border-black text-xs font-bold transition-all ${
                            quizSubmitted
                              ? optIdx === q.correctIndex
                                ? 'bg-emerald-200 border-emerald-700 text-emerald-950 font-black'
                                : isOptionSelected
                                ? 'bg-red-200 border-red-700 text-red-950'
                                : 'bg-white text-slate-600'
                              : isOptionSelected
                              ? 'bg-amber-300 text-slate-900 border-black font-black'
                              : 'bg-white hover:bg-slate-100 text-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full border border-black flex items-center justify-center text-[10px] font-black shrink-0 bg-white">
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span>{opt}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation after submission */}
                  {quizSubmitted && (
                    <div className={`mt-3 p-3 rounded-lg border border-black text-xs font-semibold ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-red-50 text-red-900'}`}>
                      <span className="font-black block uppercase text-[10px] mb-0.5">
                        {isCorrect ? '✨ CORRECT EXPLANATION:' : '❌ LEGAL REASONING:'}
                      </span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Submit or Next Chapter Actions */}
          <div className="mt-6 pt-4 border-t-2 border-black flex items-center justify-between">
            {!quizSubmitted ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(quizAnswers).length < chapter.checkpointQuiz.length}
                className={`px-6 py-3 rounded-xl border-3 border-black font-black text-xs uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all ${
                  Object.keys(quizAnswers).length < chapter.checkpointQuiz.length
                    ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                    : 'bg-emerald-500 hover:bg-emerald-600 text-white hover:-translate-y-0.5'
                }`}
              >
                SUBMIT CHECKPOINT QUIZ
              </button>
            ) : (
              <div className="flex items-center justify-between w-full">
                <button
                  onClick={() => {
                    setShowQuiz(false);
                    setPanelIndex(0);
                  }}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-2 border-black font-black text-xs bg-slate-100 hover:bg-slate-200"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>REVIEW PANELS</span>
                </button>

                <button
                  onClick={handleNextChapter}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl border-3 border-black font-black text-xs uppercase bg-yellow-300 hover:bg-yellow-400 text-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"
                >
                  <span>
                    {activeChapterId < STORY_CHAPTERS.length
                      ? `PROCEED TO CHAPTER ${activeChapterId + 1}`
                      : 'TAKE MASTER CERTIFICATION EXAM'}
                  </span>
                  {activeChapterId < STORY_CHAPTERS.length ? (
                    <ChevronRight className="w-4 h-4" />
                  ) : (
                    <Award className="w-4 h-4 text-purple-700" />
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
