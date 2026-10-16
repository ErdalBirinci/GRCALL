import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { CheckCircle2, XCircle, HelpCircle, ArrowRight, Award } from 'lucide-react';

interface QuizPanelProps {
  questions: QuizQuestion[];
  moduleTitle: string;
  onQuizComplete: (scorePercentage: number) => void;
}

export const QuizPanel: React.FC<QuizPanelProps> = ({
  questions,
  moduleTitle,
  onQuizComplete,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const q = questions[currentQuestionIndex];

  const handleSelectOption = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optionId);
    setIsAnswered(true);

    const selectedOpt = q.options.find(o => o.id === optionId);
    if (selectedOpt?.isCorrect) {
      setCorrectAnswersCount(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
      const score = Math.round(((correctAnswersCount + (q.options.find(o => o.id === selectedOptionId)?.isCorrect ? 0 : 0)) / questions.length) * 100);
      onQuizComplete(score);
    }
  };

  const scorePercentage = Math.round((correctAnswersCount / questions.length) * 100);

  if (quizFinished) {
    return (
      <div className="app-border app-shadow-lg rounded-2xl p-6 sm:p-8 bg-amber-50 border-4 border-slate-900 text-slate-900 text-center animate-pop">
        <div className="w-16 h-16 bg-amber-400 app-border rounded-full flex items-center justify-center text-3xl mx-auto mb-4 app-shadow-sm rotate-[-3deg]">
          🏆
        </div>
        <h3 className="font-black text-xl sm:text-2xl text-slate-900 uppercase tracking-tight mb-2">
          MODULE ASSESSMENT COMPLETE!
        </h3>
        <p className="text-sm font-bold text-slate-700 mb-4">
          {moduleTitle}
        </p>

        <div className="bg-white app-border rounded-xl p-4 max-w-xs mx-auto mb-6 app-shadow-sm">
          <div className="text-3xl font-black text-emerald-600 font-mono">
            {scorePercentage}%
          </div>
          <div className="text-xs font-extrabold text-slate-500 uppercase mt-1">
            {correctAnswersCount} / {questions.length} Correct Answers
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 max-w-md mx-auto mb-6 font-medium">
          {scorePercentage >= 75
            ? 'Outstanding legal knowledge! You have satisfied the knowledge baseline for this chapter.'
            : 'Good effort! Review the Law Codex and retake the quiz to maximize your compliance score.'}
        </p>
      </div>
    );
  }

  return (
    <div className="app-border app-shadow-lg rounded-2xl p-5 sm:p-6 mb-6 bg-white border-4 border-slate-900 text-slate-900">
      
      {/* Quiz Progress Bar */}
      <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <span className="bg-emerald-500 text-slate-950 font-black text-xs px-2.5 py-1 rounded app-border-sm uppercase font-mono">
            QUESTION {currentQuestionIndex + 1} OF {questions.length}
          </span>
          <span className="bg-slate-900 text-white text-xs font-extrabold px-2 py-0.5 rounded app-border-sm">
            {q.pdplArticle}
          </span>
        </div>
        <div className="text-xs font-black text-slate-600 font-mono">
          Score: {correctAnswersCount} / {questions.length}
        </div>
      </div>

      {/* Question Text */}
      <div className="mb-4">
        {q.scenarioContext && (
          <div className="bg-sky-50 app-border-sm border-sky-300 p-2.5 rounded-lg text-xs font-semibold text-sky-950 mb-2">
            📖 SCENARIO: {q.scenarioContext}
          </div>
        )}
        <h4 className="font-extrabold text-base sm:text-lg text-slate-900 leading-snug">
          {q.question}
        </h4>
      </div>

      {/* Options List */}
      <div className="space-y-2.5 mb-5">
        {q.options.map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          let btnStyle = 'bg-slate-50 hover:bg-slate-100 border-slate-300 text-slate-800';

          if (isAnswered) {
            if (opt.isCorrect) {
              btnStyle = 'bg-emerald-100 border-emerald-600 text-emerald-950 font-bold shadow-[2px_2px_0px_0px_#10b981]';
            } else if (isSelected && !opt.isCorrect) {
              btnStyle = 'bg-rose-100 border-rose-600 text-rose-950 font-bold shadow-[2px_2px_0px_0px_#f43f5e]';
            } else {
              btnStyle = 'bg-slate-100 border-slate-200 text-slate-400 opacity-60';
            }
          }

          return (
            <button
              key={opt.id}
              onClick={() => handleSelectOption(opt.id)}
              disabled={isAnswered}
              className={`w-full text-left p-3.5 rounded-xl app-border-sm transition-all duration-150 flex items-start justify-between gap-3 ${btnStyle}`}
            >
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center flex-shrink-0 app-border-sm mt-0.5">
                  {opt.id.toUpperCase()}
                </span>
                <span className="text-xs sm:text-sm font-semibold leading-relaxed">
                  {opt.text}
                </span>
              </div>

              {isAnswered && (
                <div className="flex-shrink-0 mt-0.5">
                  {opt.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : isSelected ? (
                    <XCircle className="w-5 h-5 text-rose-600" />
                  ) : null}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation Box when answered */}
      {isAnswered && (
        <div className="p-4 rounded-xl app-border bg-slate-900 text-white mb-4 animate-pop">
          <div className="flex items-center space-x-2 text-amber-400 font-extrabold text-xs uppercase mb-1">
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span>PDPL LEGAL EXPLANATION ({q.pdplArticle})</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
            {q.options.find(o => o.id === selectedOptionId)?.explanation || q.options.find(o => o.isCorrect)?.explanation}
          </p>
        </div>
      )}

      {/* Next Question Button */}
      {isAnswered && (
        <button
          onClick={handleNextQuestion}
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm py-3 px-4 rounded-xl app-border app-shadow-sm flex items-center justify-center space-x-2 uppercase tracking-wide transition-transform active:translate-y-0.5"
        >
          <span>{currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Complete Assessment'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}

    </div>
  );
};
