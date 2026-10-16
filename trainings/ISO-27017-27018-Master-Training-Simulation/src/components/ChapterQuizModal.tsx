import React, { useState } from 'react';
import { Chapter, QuizQuestion } from '../types';
import { soundFx } from '../utils/audioSynth';

interface ChapterQuizModalProps {
  chapter: Chapter;
  onCompleteQuiz: (earnedXp: number, scoreCount: number) => void;
  onCancel?: () => void;
}

export const ChapterQuizModal: React.FC<ChapterQuizModalProps> = ({
  chapter,
  onCompleteQuiz,
  onCancel,
}) => {
  const quizQuestions: QuizQuestion[] = chapter.quiz || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQ = quizQuestions[currentIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    const updated = { ...userAnswers, [currentIndex]: index };
    setUserAnswers(updated);

    if (index === currentQ.correctIndex) {
      soundFx.playSuccess();
    } else {
      soundFx.playError();
    }
  };

  const handleNext = () => {
    soundFx.playPop();
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      soundFx.playFanfare();
      setQuizFinished(true);
    }
  };

  // Calculate final score
  const correctCount = quizQuestions.reduce((acc, q, idx) => {
    return userAnswers[idx] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const xpEarned = correctCount * 35 + (correctCount === quizQuestions.length ? 50 : 0);

  const handleClaimAndAdvance = () => {
    soundFx.playSuccess();
    onCompleteQuiz(xpEarned, correctCount);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-black rounded-3xl w-full max-w-2xl shadow-bold-xl overflow-hidden flex flex-col relative bg-halftone">
        {/* Top Header */}
        <div className="bg-yellow-300 border-b-4 border-black p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl animate-bounce">📝</span>
            <div>
              <span className="font-bebas text-xs font-bold text-slate-800 tracking-wider bg-white/70 border border-black px-2 py-0.5 rounded">
                CHAPTER REINFORCEMENT QUIZ
              </span>
              <h2 className="font-bangers text-xl sm:text-2xl text-black leading-tight uppercase">
                {chapter.title}
              </h2>
            </div>
          </div>

          {onCancel && !quizFinished && (
            <button
              onClick={onCancel}
              className="bg-rose-500 hover:bg-rose-600 text-white border-2 border-black h-8 w-8 rounded-lg font-bangers text-base shadow-bold-sm flex items-center justify-center"
              title="Return to chapter panels"
            >
              ✕
            </button>
          )}
        </div>

        {/* Quiz Body */}
        {!quizFinished ? (
          <div className="p-5 sm:p-8 flex-1 flex flex-col justify-between gap-6">
            {/* Question Step Progress Pills */}
            <div className="flex items-center justify-between border-b-2 border-black/20 pb-4">
              <div className="flex items-center gap-2">
                {quizQuestions.map((_, idx) => {
                  const answered = userAnswers[idx] !== undefined;
                  const isCorrect = userAnswers[idx] === quizQuestions[idx].correctIndex;
                  const isCurrent = idx === currentIndex;

                  return (
                    <div
                      key={idx}
                      className={`h-8 w-8 rounded-lg border-2 border-black font-bangers text-sm flex items-center justify-center transition-all ${
                        isCurrent
                          ? 'bg-cyan-400 text-black scale-110 shadow-bold-sm ring-2 ring-black'
                          : answered
                          ? isCorrect
                            ? 'bg-emerald-400 text-black'
                            : 'bg-rose-400 text-white'
                          : 'bg-white text-slate-400'
                      }`}
                    >
                      {idx + 1}
                    </div>
                  );
                })}
              </div>

              <span className="font-bebas text-sm font-bold text-slate-700">
                Question {currentIndex + 1} of {quizQuestions.length}
              </span>
            </div>

            {/* Concept Reference Tag */}
            {currentQ.conceptRef && (
              <div>
                <span className="inline-block bg-cyan-100 border-2 border-black px-3 py-1 rounded-md font-bebas text-xs font-bold text-cyan-900 shadow-bold-sm">
                  🏷️ Standard Control: {currentQ.conceptRef}
                </span>
              </div>
            )}

            {/* Question Text */}
            <div className="bg-white border-3 border-black p-4 sm:p-5 rounded-2xl shadow-bold">
              <p className="font-body font-bold text-base sm:text-lg text-slate-900 leading-relaxed">
                "{currentQ.question}"
              </p>
            </div>

            {/* Answer Options */}
            <div className="space-y-3">
              {currentQ.options.map((optText, optIdx) => {
                const isSelected = selectedOption === optIdx;
                const isCorrectOption = optIdx === currentQ.correctIndex;

                let btnStyle = 'bg-white text-slate-900 hover:bg-yellow-100';
                if (isAnswered) {
                  if (isCorrectOption) {
                    btnStyle = 'bg-emerald-400 text-black border-emerald-700 font-extrabold';
                  } else if (isSelected) {
                    btnStyle = 'bg-rose-400 text-white border-rose-700';
                  } else {
                    btnStyle = 'bg-slate-100 text-slate-400 opacity-60';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full text-left font-body font-bold text-sm p-3.5 rounded-xl border-3 border-black transition-all shadow-bold-sm flex items-start gap-3 ${btnStyle}`}
                  >
                    <span className="font-bebas text-base bg-black/10 px-2 py-0.5 rounded border border-black/30 shrink-0">
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="flex-1 leading-snug">{optText}</span>
                    {isAnswered && isCorrectOption && <span className="text-lg">✅</span>}
                    {isAnswered && isSelected && !isCorrectOption && <span className="text-lg">❌</span>}
                  </button>
                );
              })}
            </div>

            {/* Explanation Feedback Banner */}
            {isAnswered && (
              <div
                className={`p-4 rounded-xl border-3 border-black font-body text-xs sm:text-sm font-bold shadow-bold-sm animate-fade-in ${
                  selectedOption === currentQ.correctIndex
                    ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                    : 'bg-rose-100 border-rose-600 text-rose-950'
                }`}
              >
                <div className="flex items-center gap-1.5 mb-1 font-bangers text-base">
                  {selectedOption === currentQ.correctIndex ? (
                    <span className="text-emerald-700">🎯 EXCELLENT REASONING! (+35 XP)</span>
                  ) : (
                    <span className="text-rose-700">💡 CONCEPT REVIEW REQUIRED:</span>
                  )}
                </div>
                <p>{currentQ.explanation}</p>
              </div>
            )}

            {/* Next / Finish Button */}
            <div className="flex justify-end border-t-2 border-black/20 pt-4">
              <button
                disabled={!isAnswered}
                onClick={handleNext}
                className={`font-bangers text-xl px-6 py-2.5 rounded-xl border-3 border-black shadow-bold transition-transform active:scale-95 flex items-center gap-2 ${
                  isAnswered
                    ? 'bg-cyan-400 hover:bg-cyan-300 text-black cursor-pointer'
                    : 'bg-slate-300 text-slate-500 cursor-not-allowed opacity-50'
                }`}
              >
                {currentIndex < quizQuestions.length - 1 ? (
                  <>Next Question ➡️</>
                ) : (
                  <>Submit Quiz & View Score 🏆</>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* QUIZ RESULTS VIEW */
          <div className="p-6 sm:p-10 text-center flex flex-col items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-yellow-300 border-4 border-black flex items-center justify-center text-4xl shadow-bold animate-bounce">
              {correctCount === quizQuestions.length ? '🌟' : correctCount >= 2 ? '⚡' : '📚'}
            </div>

            <div>
              <span className="font-bebas text-sm font-bold bg-black text-yellow-300 px-3 py-1 rounded">
                QUIZ COMPLETED
              </span>
              <h3 className="font-bangers text-3xl sm:text-4xl text-black mt-2 uppercase">
                {correctCount === quizQuestions.length
                  ? 'PERFECT 3/3 MASTERY!'
                  : correctCount >= 2
                  ? 'GREAT REINFORCEMENT!'
                  : 'CHAPTER COMPLETED!'}
              </h3>
              <p className="font-body font-bold text-sm text-slate-700 mt-1 max-w-md">
                You scored <strong className="text-rose-600 text-base">{correctCount} of {quizQuestions.length}</strong> correct on key ISO 27017 & 27018 concept questions.
              </p>
            </div>

            {/* XP Award Card */}
            <div className="bg-emerald-100 border-3 border-emerald-700 p-4 rounded-2xl shadow-bold-sm w-full max-w-md">
              <span className="font-bebas text-xs font-bold text-emerald-800 uppercase block mb-1">
                REINFORCEMENT REWARDS UNLOCKED
              </span>
              <div className="flex items-center justify-center gap-4 text-emerald-950">
                <div className="text-center">
                  <span className="font-bangers text-3xl block text-emerald-700">+{xpEarned}</span>
                  <span className="font-body font-bold text-xs">Total XP Awarded</span>
                </div>
                {correctCount === quizQuestions.length && (
                  <div className="text-center border-l-2 border-emerald-300 pl-4">
                    <span className="font-bangers text-3xl block text-amber-600">+50 XP</span>
                    <span className="font-body font-bold text-xs">Perfect Quiz Bonus</span>
                  </div>
                )}
              </div>
            </div>

            {/* Concept Summary Bullet List */}
            <div className="bg-white border-2 border-black p-4 rounded-xl text-left w-full max-w-md shadow-bold-sm">
              <span className="font-bangers text-sm text-black block mb-2">
                📌 Key Chapter Controls Mastered:
              </span>
              <ul className="space-y-1.5 font-body text-xs font-bold text-slate-800">
                {quizQuestions.map((q, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-600 shrink-0">
                      {userAnswers[idx] === q.correctIndex ? '✅' : '⚡'}
                    </span>
                    <span>{q.conceptRef || q.question.slice(0, 60) + '...'}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Claim Badge & Advance Button */}
            <button
              onClick={handleClaimAndAdvance}
              className="font-bangers text-2xl sm:text-3xl bg-emerald-400 hover:bg-emerald-300 text-black border-4 border-black px-8 py-3.5 rounded-2xl shadow-bold transition-transform active:scale-95 animate-bounce cursor-pointer w-full max-w-md"
            >
              CLAIM CHAPTER BADGE & PROCEED 🚀
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
