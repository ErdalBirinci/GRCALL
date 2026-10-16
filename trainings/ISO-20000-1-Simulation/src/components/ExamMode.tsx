import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { EXAM_QUESTIONS } from '../data/examData';
import { UserProgress } from '../types';
import { Award, CheckCircle2, AlertCircle, RefreshCcw, Sparkles } from 'lucide-react';

interface Props {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onOpenCertificate: () => void;
}

export const ExamMode: React.FC<Props> = ({
  progress,
  onUpdateProgress,
  onOpenCertificate,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const activeQuestion = EXAM_QUESTIONS[currentQuestionIndex];
  const totalQuestions = EXAM_QUESTIONS.length;

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleSubmitExam = () => {
    // Calculate score
    let correctCount = 0;
    EXAM_QUESTIONS.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const scorePercent = Math.round((correctCount / totalQuestions) * 100);
    setIsSubmitted(true);

    if (scorePercent >= 80) {
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    }

    onUpdateProgress((prev) => ({
      ...prev,
      examScore: scorePercent,
      examCompletedDate: new Date().toISOString().split('T')[0],
      auditReadiness: Math.max(prev.auditReadiness, scorePercent),
    }));
  };

  const handleResetExam = () => {
    setUserAnswers({});
    setIsSubmitted(false);
    setCurrentQuestionIndex(0);
  };

  // Calculate stats
  const answeredCount = Object.keys(userAnswers).length;
  let score = 0;
  if (isSubmitted) {
    EXAM_QUESTIONS.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        score++;
      }
    });
  }
  const scorePercent = Math.round((score / totalQuestions) * 100);
  const isPassed = scorePercent >= 80;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Banner */}
      <div className="bg-yellow-300 border-4 border-black rounded-2xl p-6 shadow-pop bg-theme-yellow">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-400 p-3 rounded-2xl border-2 border-white shadow-[2px_2px_0px_0px_#000]">
              <Award className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-black">
                ISO/IEC 20000-1 Final Lead Certification Exam
              </h2>
              <p className="text-sm font-bold text-black/80">
                40 High-Yield Exam Questions Covering Clauses 4 through 10. (Passing Score: 80%+)
              </p>
            </div>
          </div>

          {isSubmitted && isPassed && (
            <button
              onClick={onOpenCertificate}
              className="bg-emerald-400 hover:bg-emerald-300 text-black border-3 border-black font-black px-5 py-2.5 rounded-xl shadow-pop transition-transform active:translate-y-0.5 flex items-center gap-2 text-sm animate-bounce"
            >
              <Sparkles className="w-5 h-5" />
              <span>CLAIM HERO CERTIFICATE!</span>
            </button>
          )}
        </div>
      </div>

      {/* Exam Score Summary Bar (Post-Submission) */}
      {isSubmitted && (
        <div
          className={`border-4 border-black p-6 rounded-2xl shadow-pop-lg animate-hero-pop ${
            isPassed ? 'bg-emerald-200' : 'bg-red-200'
          }`}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-4xl">{isPassed ? '🏆' : '⚠️'}</div>
              <div>
                <h3 className="text-2xl font-black text-black uppercase">
                  {isPassed ? 'PASSED! ISO 20000-1 LEAD HERO!' : 'EXAM FAILED - TRY AGAIN!'}
                </h3>
                <p className="text-sm font-bold text-black mt-0.5">
                  Your Score: {score} / {totalQuestions} ({scorePercent}%) — Passing Threshold is 80%.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleResetExam}
                className="bg-white hover:bg-gray-100 text-black font-black border-3 border-black rounded-xl px-4 py-2 shadow-pop text-xs flex items-center gap-1.5"
              >
                <RefreshCcw className="w-4 h-4" />
                <span>Retake Exam</span>
              </button>

              {isPassed && (
                <button
                  onClick={onOpenCertificate}
                  className="bg-yellow-400 hover:bg-yellow-300 text-black font-black border-3 border-black rounded-xl px-5 py-2 shadow-pop text-xs"
                >
                  View Certificate
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Exam Question Navigator */}
      <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-pop bg-dots space-y-6">
        {/* Header / Progress Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b-3 border-black pb-4">
          <div>
            <span className="bg-cyan-300 border-2 border-black text-xs font-black px-2.5 py-0.5 rounded-md uppercase">
              📌 {activeQuestion.clause}
            </span>
            <span className="text-xs font-black text-gray-600 block mt-1">
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </span>
          </div>

          <div className="text-xs font-bold text-black">
            Answered: {answeredCount} / {totalQuestions}
          </div>
        </div>

        {/* Question Text */}
        <div className="bg-yellow-50 border-3 border-black p-5 rounded-2xl shadow-pop-sm">
          <h3 className="text-base md:text-lg font-black text-black leading-relaxed">
            {activeQuestion.question}
          </h3>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {activeQuestion.options.map((option, idx) => {
            const isSelected = userAnswers[activeQuestion.id] === idx;
            const isCorrectOption = idx === activeQuestion.correctAnswer;

            let buttonStyle = 'bg-white hover:bg-yellow-100 border-black';
            if (isSelected) {
              buttonStyle = 'bg-black text-yellow-400 border-black';
            }

            if (isSubmitted) {
              if (isCorrectOption) {
                buttonStyle = 'bg-emerald-200 border-emerald-600 text-black';
              } else if (isSelected && !isCorrectOption) {
                buttonStyle = 'bg-red-200 border-red-600 text-black';
              }
            }

            return (
              <button
                key={idx}
                disabled={isSubmitted}
                onClick={() => handleSelectOption(activeQuestion.id, idx)}
                className={`w-full text-left p-4 rounded-xl border-3 font-bold text-xs md:text-sm transition-all flex items-center justify-between shadow-pop-sm ${buttonStyle}`}
              >
                <div className="flex items-start gap-3">
                  <span className="font-black text-xs px-2 py-0.5 bg-black/10 rounded">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{option}</span>
                </div>

                {isSelected && !isSubmitted && (
                  <span className="text-xs font-black text-cyan-400">SELECTED</span>
                )}

                {isSubmitted && isCorrectOption && (
                  <span className="text-xs font-black text-emerald-800">✅ CORRECT</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation (Post-Submission) */}
        {isSubmitted && (
          <div className="bg-cyan-50 border-3 border-black p-4 rounded-xl shadow-pop-sm">
            <span className="text-xs font-black uppercase text-cyan-900 block mb-1">
              💡 Official Clause Explanation:
            </span>
            <p className="text-xs font-bold text-black">{activeQuestion.explanation}</p>
          </div>
        )}

        {/* Question Footer Controls */}
        <div className="flex items-center justify-between pt-4 border-t-3 border-black">
          <button
            onClick={handlePrevQuestion}
            disabled={currentQuestionIndex === 0}
            className="bg-white hover:bg-gray-100 disabled:opacity-40 text-black font-black border-3 border-black rounded-xl px-4 py-2.5 shadow-pop text-xs"
          >
            ◀ Previous
          </button>

          {!isSubmitted ? (
            <button
              onClick={handleSubmitExam}
              disabled={answeredCount < totalQuestions}
              className="bg-emerald-400 hover:bg-emerald-300 disabled:opacity-40 text-black font-black border-3 border-black rounded-xl px-6 py-2.5 shadow-pop text-xs uppercase tracking-wider"
            >
              Submit Exam ({answeredCount}/{totalQuestions})
            </button>
          ) : (
            <button
              onClick={handleResetExam}
              className="bg-yellow-400 hover:bg-yellow-300 text-black font-black border-3 border-black rounded-xl px-5 py-2.5 shadow-pop text-xs"
            >
              Retake Exam
            </button>
          )}

          <button
            onClick={handleNextQuestion}
            disabled={currentQuestionIndex === totalQuestions - 1}
            className="bg-white hover:bg-gray-100 disabled:opacity-40 text-black font-black border-3 border-black rounded-xl px-4 py-2.5 shadow-pop text-xs"
          >
            Next ▶
          </button>
        </div>
      </div>
    </div>
  );
};
