import React, { useState } from 'react';
import { TrainingChapter } from '../types';
import { ArrowLeft, ArrowRight, ShieldAlert, UserCheck, Terminal, Lock, Scale, CheckCircle2, Award } from 'lucide-react';

interface ChapterViewProps {
  chapter: TrainingChapter;
  onBackToHome: () => void;
  onCompleteChapter: (chapterId: string, earnedXP: number) => void;
  isCompleted: boolean;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  onBackToHome,
  onCompleteChapter,
  isCompleted,
}) => {
  const [currentPanelIndex, setCurrentPanelIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [showQuizSection, setShowQuizSection] = useState(false);

  const totalPanels = chapter.panels.length;
  const currentPanel = chapter.panels[currentPanelIndex];

  const handleNextPanel = () => {
    if (currentPanelIndex < totalPanels - 1) {
      setCurrentPanelIndex(prev => prev + 1);
    } else {
      setShowQuizSection(true);
    }
  };

  const handlePrevPanel = () => {
    if (showQuizSection) {
      setShowQuizSection(false);
    } else if (currentPanelIndex > 0) {
      setCurrentPanelIndex(prev => prev - 1);
    }
  };

  const handleSelectChoice = (choiceId: string) => {
    if (isAnswerSubmitted) return;
    setSelectedChoiceId(choiceId);
    setIsAnswerSubmitted(true);

    const choice = chapter.decisionPoint.choices.find(c => c.id === choiceId);
    if (choice && choice.isCorrect) {
      onCompleteChapter(chapter.id, choice.xpReward);
    }
  };

  const getAvatarIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-blue-700" />;
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-emerald-700" />;
      case 'Terminal': return <Terminal className="w-6 h-6 text-red-700" />;
      case 'Lock': return <Lock className="w-6 h-6 text-amber-700" />;
      case 'Scale': return <Scale className="w-6 h-6 text-purple-700" />;
      default: return <ShieldAlert className="w-6 h-6 text-slate-700" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToHome}
          className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold px-4 py-2 rounded-xl border-2 border-black shadow-[3px_3px_0_0_#000] flex items-center gap-2 hover:bg-amber-100 transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Modules</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="bg-yellow-400 text-black font-black px-3 py-1 rounded-lg border-2 border-black text-xs uppercase shadow-[2px_2px_0_0_#000]">
            Issue #{chapter.issueNumber}
          </span>
          {isCompleted && (
            <span className="bg-emerald-500 text-white font-black px-3 py-1 rounded-lg border-2 border-black text-xs uppercase shadow-[2px_2px_0_0_#000] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Completed</span>
            </span>
          )}
        </div>
      </div>

      {/* Chapter Header */}
      <div className="bg-amber-100 dark:bg-slate-900 border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase bg-black text-yellow-400 px-2.5 py-1 rounded">
            Module {chapter.issueNumber} of 6
          </span>
          <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
            Estimated Time: {chapter.estimatedMinutes} mins
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black font-serif text-slate-900 dark:text-white uppercase tracking-tight">
          {chapter.title}
        </h1>
        <p className="text-sm md:text-base font-bold text-amber-800 dark:text-amber-400">
          {chapter.subtitle}
        </p>
      </div>

      {!showQuizSection ? (
        /* Story Panel Reader View */
        <div className="space-y-6">
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-sm font-bold text-slate-700 dark:text-slate-300">
            <span>Panel {currentPanelIndex + 1} of {totalPanels}</span>
            <div className="flex gap-1.5">
              {chapter.panels.map((_, idx) => (
                <div
                  key={idx}
                  onClick={() => { setCurrentPanelIndex(idx); }}
                  className={`w-8 h-3 rounded border-2 border-black cursor-pointer transition-colors ${
                    idx === currentPanelIndex
                      ? 'bg-yellow-400 shadow-[2px_2px_0_0_#000]'
                      : idx < currentPanelIndex
                      ? 'bg-emerald-400'
                      : 'bg-white dark:bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Main Story Panel Card */}
          <div className="relative bg-white dark:bg-slate-900 border-4 border-black rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#000] space-y-6 overflow-hidden">
            
            {/* Halftone BG overlay */}
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#000_1.5px,transparent_1.5px)] bg-[size:12px_12px]"></div>

            {/* Caption Header if available */}
            {currentPanel.caption && (
              <div className="inline-block bg-yellow-300 dark:bg-yellow-950 text-slate-900 dark:text-yellow-200 border-2 border-black font-black px-4 py-1.5 rounded-lg text-xs md:text-sm uppercase tracking-wider shadow-[3px_3px_0_0_#000]">
                📍 {currentPanel.caption}
              </div>
            )}

            {/* Sound Effect Banner if available */}
            {currentPanel.soundEffect && (
              <div className="absolute top-6 right-6 bg-red-600 text-white font-black italic px-4 py-2 rounded-2xl border-3 border-black transform rotate-6 shadow-[4px_4px_0_0_#000] text-lg md:text-2xl tracking-widest animate-pulse">
                {currentPanel.soundEffect}
              </div>
            )}

            {/* Speaker Info & Speech Bubble */}
            <div className="flex flex-col md:flex-row gap-6 items-start pt-4">
              
              {/* Speaker Avatar Card */}
              <div className="flex flex-col items-center gap-2 shrink-0">
                <div className="w-20 h-20 bg-amber-200 dark:bg-amber-900 border-3 border-black rounded-2xl flex items-center justify-center shadow-[4px_4px_0_0_#000]">
                  {getAvatarIcon(currentPanel.avatarIcon)}
                </div>
                <div className="text-center">
                  <div className="font-black text-xs text-slate-900 dark:text-white uppercase">{currentPanel.speaker}</div>
                  <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">{currentPanel.speakerRole}</div>
                </div>
              </div>

              {/* Speech Bubble */}
              <div className="relative flex-1 bg-amber-50 dark:bg-slate-800 border-3 border-black rounded-2xl p-5 md:p-6 shadow-[5px_5px_0_0_#000] space-y-4">
                <p className="text-base md:text-lg font-bold text-slate-900 dark:text-slate-100 leading-relaxed font-serif">
                  "{currentPanel.dialogue}"
                </p>
              </div>

            </div>

            {/* Legal Footnote Note */}
            {currentPanel.legalNote && (
              <div className="bg-indigo-50 dark:bg-indigo-950/60 border-3 border-black rounded-xl p-4 flex items-start gap-3 shadow-[4px_4px_0_0_#000]">
                <Scale className="w-6 h-6 text-indigo-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-xs font-black uppercase text-indigo-900 dark:text-indigo-300 tracking-wider">
                    Statute & Legal Note
                  </span>
                  <p className="text-xs md:text-sm text-slate-800 dark:text-slate-200 font-medium">
                    {currentPanel.legalNote}
                  </p>
                </div>
              </div>
            )}

          </div>

          {/* Panel Navigation Buttons */}
          <div className="flex items-center justify-between pt-4">
            <button
              onClick={handlePrevPanel}
              disabled={currentPanelIndex === 0 && !showQuizSection}
              className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black px-5 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0_0_#000] flex items-center gap-2 hover:bg-amber-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Previous Panel</span>
            </button>

            <button
              onClick={handleNextPanel}
              className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black px-6 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0_0_#000] flex items-center gap-2 transition-transform active:translate-y-1"
            >
              <span>{currentPanelIndex === totalPanels - 1 ? 'Take Chapter Quiz' : 'Next Panel'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      ) : (
        /* Chapter Decision Point / Quiz View */
        <div className="bg-white dark:bg-slate-900 border-4 border-black rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#000] space-y-6">
          <div className="flex items-center gap-3 bg-yellow-300 dark:bg-yellow-950 text-slate-900 dark:text-yellow-200 px-4 py-2 rounded-xl border-2 border-black font-black uppercase text-sm">
            <Award className="w-5 h-5 text-amber-700" />
            <span>Issue #{chapter.issueNumber} - Knowledge Challenge & Decision Point</span>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl md:text-2xl font-black font-serif text-slate-900 dark:text-white">
              {chapter.decisionPoint.scenario}
            </h3>
            <p className="text-base font-bold text-slate-700 dark:text-slate-300">
              {chapter.decisionPoint.question}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {chapter.decisionPoint.choices.map((choice) => {
              const isSelected = selectedChoiceId === choice.id;
              let btnStyle = 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border-black';

              if (isAnswerSubmitted) {
                if (choice.isCorrect) {
                  btnStyle = 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 border-emerald-600 ring-2 ring-emerald-500';
                } else if (isSelected && !choice.isCorrect) {
                  btnStyle = 'bg-red-100 dark:bg-red-950 text-red-900 dark:text-red-200 border-red-600 ring-2 ring-red-500';
                } else {
                  btnStyle = 'opacity-50 bg-slate-100 dark:bg-slate-800 border-slate-400';
                }
              }

              return (
                <div
                  key={choice.id}
                  onClick={() => handleSelectChoice(choice.id)}
                  className={`p-4 rounded-xl border-3 font-bold cursor-pointer transition-all shadow-[4px_4px_0_0_#000] ${btnStyle}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span>{choice.text}</span>
                    {isAnswerSubmitted && choice.isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                  </div>
                  {isAnswerSubmitted && isSelected && (
                    <div className="mt-3 pt-3 border-t-2 border-black/20 text-xs font-semibold">
                      {choice.feedback} {choice.isCorrect && `(+${choice.xpReward} XP)`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {isAnswerSubmitted && (
            <div className="pt-4 flex items-center justify-between border-t-2 border-slate-200 dark:border-slate-800">
              <button
                onClick={onBackToHome}
                className="bg-black text-yellow-400 hover:bg-slate-800 font-black px-6 py-3 rounded-xl border-2 border-black shadow-[4px_4px_0_0_#fff] flex items-center gap-2"
              >
                <span>Return to Issue Shelf</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="pt-2">
            <button
              onClick={() => setShowQuizSection(false)}
              className="text-xs font-bold text-slate-500 hover:underline flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Review Story Panels Again</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
