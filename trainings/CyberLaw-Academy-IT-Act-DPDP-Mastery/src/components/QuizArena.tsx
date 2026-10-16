import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/trainingData';
import { QuizQuestion } from '../types';
import { CheckSquare, ArrowRight, ArrowLeft, CheckCircle2, AlertTriangle, Award, RotateCcw } from 'lucide-react';

interface QuizArenaProps {
  onBackToHome: () => void;
  onAddXP: (xp: number) => void;
  onCompleteQuiz: () => void;
}

export const QuizArena: React.FC<QuizArenaProps> = ({
  onBackToHome,
  onAddXP,
  onCompleteQuiz,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  const question = QUIZ_QUESTIONS[currentIndex];

  const handleSelectOption = (index: number) => {
    if (isSubmitted) return;
    setSelectedOptionIndex(index);
    setIsSubmitted(true);

    if (index === question.correctIndex) {
      setScore(prev => prev + 1);
      onAddXP(50);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOptionIndex(null);
      setIsSubmitted(false);
    } else {
      setIsQuizFinished(true);
      onCompleteQuiz();
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOptionIndex(null);
    setIsSubmitted(false);
    setScore(0);
    setIsQuizFinished(false);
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
          <span>Back to Dashboard</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="bg-indigo-400 text-black font-black px-3 py-1 rounded-lg border-2 border-black text-xs uppercase shadow-[2px_2px_0_0_#000]">
            Exam Arena ({currentIndex + 1}/15)
          </span>
          <span className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black px-3 py-1 rounded-lg border-2 border-black text-xs uppercase shadow-[2px_2px_0_0_#000]">
            Score: {score}
          </span>
        </div>
      </div>

      {!isQuizFinished ? (
        <div className="bg-white dark:bg-slate-900 border-4 border-black rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#000] space-y-6">
          
          <div className="flex items-center justify-between">
            <span className="bg-black text-yellow-400 text-xs font-black px-3 py-1 rounded border border-black uppercase">
              Ref: {question.statuteRef}
            </span>
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded border border-black ${
              question.difficulty === 'Easy' ? 'bg-emerald-200 text-emerald-900' :
              question.difficulty === 'Medium' ? 'bg-amber-200 text-amber-900' : 'bg-red-200 text-red-900'
            }`}>
              {question.difficulty}
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-black font-serif text-slate-900 dark:text-white leading-relaxed">
            {question.question}
          </h2>

          <div className="space-y-3 pt-2">
            {question.options.map((opt, idx) => {
              const isSelected = selectedOptionIndex === idx;
              let btnStyle = 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border-black';

              if (isSubmitted) {
                if (idx === question.correctIndex) {
                  btnStyle = 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 border-emerald-600 ring-2 ring-emerald-500';
                } else if (isSelected && idx !== question.correctIndex) {
                  btnStyle = 'bg-red-100 dark:bg-red-950 text-red-900 dark:text-red-200 border-red-600 ring-2 ring-red-500';
                } else {
                  btnStyle = 'opacity-50 bg-slate-100 dark:bg-slate-800 border-slate-400';
                }
              }

              return (
                <div
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`p-4 rounded-xl border-3 font-bold cursor-pointer transition-all shadow-[4px_4px_0_0_#000] ${btnStyle}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span>{opt}</span>
                    {isSubmitted && idx === question.correctIndex && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {isSubmitted && (
            <div className="bg-indigo-50 dark:bg-indigo-950/60 border-3 border-black rounded-2xl p-4 space-y-2 shadow-[4px_4px_0_0_#000]">
              <span className="text-xs font-black uppercase text-indigo-900 dark:text-indigo-300">Statutory Explanation:</span>
              <p className="text-xs md:text-sm text-slate-800 dark:text-slate-200 font-medium">
                {question.explanation}
              </p>
            </div>
          )}

          {isSubmitted && (
            <div className="pt-4 flex justify-end">
              <button
                onClick={handleNextQuestion}
                className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black px-6 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0_0_#000] flex items-center gap-2"
              >
                <span>{currentIndex === QUIZ_QUESTIONS.length - 1 ? 'View Final Exam Results' : 'Next Question'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border-4 border-black rounded-3xl p-8 shadow-[8px_8px_0_0_#000] text-center space-y-6">
          <div className="w-20 h-20 bg-yellow-400 border-3 border-black rounded-2xl flex items-center justify-center mx-auto shadow-[4px_4px_0_0_#000]">
            <Award className="w-10 h-10 text-black" />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black font-serif text-slate-900 dark:text-white uppercase">
              Exam Arena Completed!
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 font-bold">
              Your Score: <span className="text-xl font-black text-indigo-600">{score} / 15</span> ({Math.round((score / 15) * 100)}%)
            </p>
          </div>

          <div className="bg-amber-50 dark:bg-slate-800 border-2 border-black rounded-2xl p-4 max-w-lg mx-auto text-sm font-semibold text-slate-800 dark:text-slate-200">
            {score >= 12
              ? 'Magnificent! You have mastered the intricate details of the IT Act and DPDP Act 2023 with flying colors. Quiz Grandmaster badge unlocked!'
              : 'Good effort! Review the chapters and glossary terms to reinforce your knowledge of Indian Cyber Law sections.'}
          </div>

          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={handleRestartQuiz}
              className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black px-5 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0_0_#000] flex items-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Retake Quiz</span>
            </button>
            <button
              onClick={onBackToHome}
              className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black px-6 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0_0_#000] flex items-center gap-2"
            >
              <span>Return to Dashboard</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
