import React, { useState } from 'react';
import { Chapter, DecisionChoice, QuizQuestion } from '../types';
import { CHARACTERS } from '../data/isoContent';
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, Award, HelpCircle, RefreshCw } from 'lucide-react';
import { soundManager } from '../utils/sound';
import { RiskMatrixMiniGame } from './RiskMatrixMiniGame';
import { CapaMiniGame } from './CapaMiniGame';

interface ChapterViewProps {
  chapter: Chapter;
  onBackToDashboard: () => void;
  onCompleteChapter: (chapterId: number, score: number, xpEarned: number) => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  onBackToDashboard,
  onCompleteChapter
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>({}); // stepId -> choiceId
  const [showFeedback, setShowFeedback] = useState<Record<string, boolean>>({}); // stepId -> boolean
  const [earnedXp, setEarnedXp] = useState(0);

  // Quiz state
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({}); // questionId -> selectedOptionIndex
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const totalSteps = chapter.steps.length;
  const currentStep = chapter.steps[currentStepIndex];

  const handleChoiceSelect = (stepId: string, choice: DecisionChoice) => {
    if (showFeedback[stepId]) return; // already answered

    setSelectedChoices({ ...selectedChoices, [stepId]: choice.id });
    setShowFeedback({ ...showFeedback, [stepId]: true });

    if (choice.isCorrect) {
      soundManager.playSuccess();
      setEarnedXp(prev => prev + choice.xpGain);
    } else {
      soundManager.playError();
    }
  };

  const handleNextStep = () => {
    soundManager.playClick();
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      // Transition to quiz mode
      setIsQuizMode(true);
    }
  };

  const handlePrevStep = () => {
    soundManager.playClick();
    if (isQuizMode) {
      setIsQuizMode(false);
    } else if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    } else {
      onBackToDashboard();
    }
  };

  const handleQuizAnswer = (questionId: string, optionIndex: number) => {
    soundManager.playClick();
    setQuizAnswers({ ...quizAnswers, [questionId]: optionIndex });
  };

  const handleQuizSubmit = () => {
    let correctCount = 0;
    chapter.quiz.forEach(q => {
      if (quizAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });

    const percentage = Math.round((correctCount / chapter.quiz.length) * 100);
    setQuizScore(percentage);
    setQuizSubmitted(true);

    if (percentage >= 70) {
      soundManager.playSuccess();
      onCompleteChapter(chapter.id, percentage, earnedXp + (percentage * 2));
    } else {
      soundManager.playError();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6 animate-in fade-in duration-300">
      
      {/* Top Header / Breadcrumb */}
      <div className="flex items-center justify-between bg-white border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <button
          onClick={() => {
            soundManager.playClick();
            onBackToDashboard();
          }}
          className="bg-yellow-300 hover:bg-yellow-400 border-2 border-black px-3 py-1.5 rounded-lg font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5 cursor-pointer transition-transform active:translate-y-0.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Map</span>
        </button>

        <div className="text-center">
          <span className="font-mono text-xs font-bold bg-amber-200 border border-black px-2 py-0.5 rounded uppercase">
            {chapter.clauseRef}
          </span>
          <h2 className="font-black text-lg text-black font-mono mt-1">{chapter.title}</h2>
        </div>

        <div className="bg-purple-200 border-2 border-black px-3 py-1.5 rounded-lg font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          ⚡ {earnedXp} XP
        </div>
      </div>

      {!isQuizMode ? (
        /* Story & Scenario View */
        <div className="space-y-6">
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-between bg-amber-50 border-2 border-black p-3 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <span className="font-black text-xs uppercase font-mono">
              Scene {currentStepIndex + 1} of {totalSteps}: {currentStep.title}
            </span>
            <div className="flex gap-1.5">
              {chapter.steps.map((st, idx) => (
                <div
                  key={st.id}
                  className={`w-6 h-6 rounded-md border-2 border-black flex items-center justify-center font-black text-xs ${
                    idx === currentStepIndex ? 'bg-yellow-300 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]' : idx < currentStepIndex ? 'bg-emerald-300' : 'bg-gray-200'
                  }`}
                >
                  {idx + 1}
                </div>
              ))}
            </div>
          </div>

          {/* Panel Container */}
          <div className="bg-white border-4 border-black rounded-2xl p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6 relative overflow-hidden bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
            
            {/* Dialogues */}
            <div className="space-y-6">
              {currentStep.dialogues.map((dlg) => {
                const char = dlg.speaker;
                return (
                  <div key={dlg.id} className="flex items-start gap-4">
                    {/* Character Avatar Box */}
                    <div className={`w-14 h-14 border-3 border-black rounded-xl flex items-center justify-center text-3xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] shrink-0 ${char.color}`}>
                      {char.avatar}
                    </div>

                    {/* Speech Bubble */}
                    <div className="flex-1 bg-white border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative">
                      {/* Speech bubble tail pointer */}
                      <div className="absolute -left-3 top-5 w-0 h-0 border-t-[8px] border-t-transparent border-r-[12px] border-r-black border-b-[8px] border-b-transparent" />
                      
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-black text-sm text-black font-mono">{char.name}</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-gray-100 border border-black px-2 py-0.5 rounded">
                          {char.role}
                        </span>
                      </div>
                      
                      <p className="text-sm font-medium text-gray-900 leading-relaxed mt-2">
                        "{dlg.text}"
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Decision / Question Box if present */}
            {currentStep.interactiveType === 'risk-matrix' && (
              <div className="mt-8 pt-6 border-t-3 border-black">
                <RiskMatrixMiniGame onSuccess={() => {
                  setEarnedXp(prev => prev + 150);
                  setShowFeedback({ ...showFeedback, [currentStep.id]: true });
                }} />
              </div>
            )}

            {currentStep.interactiveType === 'car-resolver' && (
              <div className="mt-8 pt-6 border-t-3 border-black">
                <CapaMiniGame onSuccess={() => {
                  setEarnedXp(prev => prev + 150);
                  setShowFeedback({ ...showFeedback, [currentStep.id]: true });
                }} />
              </div>
            )}

            {currentStep.question && currentStep.choices && (
              <div className="mt-8 pt-6 border-t-3 border-black space-y-4">
                <div className="bg-yellow-100 border-2 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <span className="font-black text-xs uppercase font-mono text-amber-900 block mb-1">🎯 Decision Challenge</span>
                  <p className="font-bold text-sm text-black">{currentStep.question}</p>
                </div>

                <div className="space-y-3">
                  {currentStep.choices.map((choice) => {
                    const isSelected = selectedChoices[currentStep.id] === choice.id;
                    const hasAnswered = showFeedback[currentStep.id];

                    let btnStyle = 'bg-white hover:bg-gray-50 border-black';
                    if (hasAnswered) {
                      if (choice.isCorrect) {
                        btnStyle = 'bg-emerald-100 border-emerald-600 ring-2 ring-emerald-500';
                      } else if (isSelected) {
                        btnStyle = 'bg-red-100 border-red-600 ring-2 ring-red-500';
                      } else {
                        btnStyle = 'opacity-50 bg-gray-100 border-gray-400';
                      }
                    }

                    return (
                      <div key={choice.id} className="space-y-2">
                        <button
                          onClick={() => handleChoiceSelect(currentStep.id, choice)}
                          disabled={hasAnswered}
                          className={`w-full text-left p-4 rounded-xl border-3 font-bold text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all flex items-start justify-between gap-3 cursor-pointer ${btnStyle}`}
                        >
                          <span className="flex-1">{choice.text}</span>
                          {hasAnswered && choice.isCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                          )}
                          {hasAnswered && isSelected && !choice.isCorrect && (
                            <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                          )}
                        </button>

                        {hasAnswered && isSelected && (
                          <div className={`p-3 rounded-lg border-2 border-black text-xs font-medium shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                            choice.isCorrect ? 'bg-emerald-100 text-emerald-900' : 'bg-red-100 text-red-900'
                          }`}>
                            <strong>Feedback:</strong> {choice.feedback}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

          {/* Bottom Navigation */}
          <div className="flex justify-between items-center">
            <button
              onClick={handlePrevStep}
              className="bg-white hover:bg-gray-100 border-3 border-black px-5 py-2.5 rounded-xl font-black text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 cursor-pointer transition-transform active:translate-y-0.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={handleNextStep}
              disabled={currentStep.question && !showFeedback[currentStep.id]}
              className={`border-3 border-black px-6 py-2.5 rounded-xl font-black text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 transition-transform active:translate-y-0.5 ${
                currentStep.question && !showFeedback[currentStep.id]
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
                  : 'bg-yellow-300 hover:bg-yellow-400 text-black cursor-pointer'
              }`}
            >
              <span>{currentStepIndex === totalSteps - 1 ? 'Take Chapter Quiz' : 'Next Scene'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      ) : (
        /* End-of-Chapter Quiz View */
        <div className="bg-white border-4 border-black rounded-2xl p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
          
          <div className="bg-purple-100 border-3 border-black p-5 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between">
            <div>
              <span className="font-mono text-xs uppercase font-bold text-purple-900 block mb-1">Act Mastery Exam</span>
              <h2 className="font-black text-2xl text-black font-mono">{chapter.title} Quiz</h2>
            </div>
            <div className="w-12 h-12 bg-yellow-300 border-2 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <HelpCircle className="w-7 h-7 text-black" />
            </div>
          </div>

          {!quizSubmitted ? (
            <div className="space-y-8">
              {chapter.quiz.map((q, qIdx) => (
                <div key={q.id} className="bg-amber-50/50 border-3 border-black p-5 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-black text-base text-black">
                      Q{qIdx + 1}. {q.question}
                    </h3>
                    <span className="bg-yellow-200 border-2 border-black px-2 py-0.5 rounded font-black text-xs shrink-0">
                      {q.clause}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = quizAnswers[q.id] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleQuizAnswer(q.id, optIdx)}
                          className={`w-full text-left p-3.5 rounded-xl border-2 font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center gap-3 cursor-pointer ${
                            isSelected ? 'bg-yellow-300 border-black ring-2 ring-black' : 'bg-white hover:bg-gray-50 border-black'
                          }`}
                        >
                          <div className={`w-6 h-6 rounded-full border-2 border-black flex items-center justify-center font-black text-xs ${
                            isSelected ? 'bg-black text-white' : 'bg-white text-black'
                          }`}>
                            {String.fromCharCode(65 + optIdx)}
                          </div>
                          <span className="flex-1">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="flex justify-between items-center pt-4">
                <button
                  onClick={() => setIsQuizMode(false)}
                  className="bg-white hover:bg-gray-100 border-3 border-black px-5 py-2.5 rounded-xl font-black text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
                >
                  Review Scenes
                </button>

                <button
                  onClick={handleQuizSubmit}
                  disabled={Object.keys(quizAnswers).length < chapter.quiz.length}
                  className={`border-3 border-black px-8 py-3 rounded-xl font-black text-base shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 ${
                    Object.keys(quizAnswers).length < chapter.quiz.length
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
                      : 'bg-emerald-300 hover:bg-emerald-400 text-black cursor-pointer'
                  }`}
                >
                  <Award className="w-5 h-5" />
                  <span>Submit Exam</span>
                </button>
              </div>
            </div>
          ) : (
            /* Quiz Results Screen */
            <div className="text-center py-8 space-y-6">
              <div className={`inline-block p-6 rounded-2xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${
                quizScore >= 70 ? 'bg-emerald-200' : 'bg-red-200'
              }`}>
                <span className="text-4xl mb-2 block">{quizScore >= 70 ? '🏆' : '📚'}</span>
                <h3 className="font-black text-3xl font-mono mb-1">
                  {quizScore >= 70 ? 'Chapter Passed!' : 'Needs Revision'}
                </h3>
                <p className="font-black text-xl mb-4">Your Score: {quizScore}%</p>
                <p className="text-sm font-medium text-gray-800 max-w-md mx-auto">
                  {quizScore >= 70 
                    ? 'Outstanding performance! You have mastered the core ISO 55001 concepts for this chapter and earned your badge.' 
                    : 'You need at least 70% to pass this chapter. Review the simulation scenes and try the quiz again.'}
                </p>
              </div>

              {/* Detailed Breakdown */}
              <div className="space-y-4 text-left max-w-2xl mx-auto">
                <h4 className="font-black text-base font-mono uppercase">Exam Breakdown & Explanations:</h4>
                {chapter.quiz.map((q) => {
                  const userAns = quizAnswers[q.id];
                  const isCorrect = userAns === q.correctIndex;
                  return (
                    <div key={q.id} className={`p-4 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                      isCorrect ? 'bg-emerald-50' : 'bg-red-50'
                    }`}>
                      <div className="flex items-start gap-2">
                        {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />}
                        <div>
                          <p className="font-bold text-sm text-black">{q.question}</p>
                          <p className="text-xs font-medium text-gray-700 mt-1">
                            <strong>Explanation:</strong> {q.explanation}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-center gap-4 pt-4">
                <button
                  onClick={() => {
                    setQuizSubmitted(false);
                    setQuizAnswers({});
                  }}
                  className="bg-yellow-300 hover:bg-yellow-400 border-3 border-black px-6 py-3 rounded-xl font-black text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Retake Quiz</span>
                </button>

                <button
                  onClick={() => {
                    soundManager.playClick();
                    onBackToDashboard();
                  }}
                  className="bg-black text-white hover:bg-gray-800 border-3 border-black px-6 py-3 rounded-xl font-black text-sm shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] cursor-pointer"
                >
                  Return to Dashboard
                </button>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
};
