import React, { useState } from 'react';
import { Chapter, QuizQuestion, QuizOption } from '../types';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';

interface Props {
  chapter: Chapter;
  onComplete: (score: number) => void;
}

export function QuizView({ chapter, onComplete }: Props) {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<QuizOption | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const question = chapter.quiz[currentQuestionIdx];

  const handleSelect = (option: QuizOption) => {
    if (hasAnswered) return;
    setSelectedOption(option);
    setHasAnswered(true);
    if (option.isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIdx < chapter.quiz.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
    } else {
      onComplete(score);
    }
  };

  return (
    <div className="min-h-screen bg-cyan-50 p-4 md:p-8 flex flex-col items-center justify-center font-sans"
         style={{ backgroundImage: 'radial-gradient(#cffafe 2px, transparent 2px)', backgroundSize: '24px 24px' }}>
      
      <div className="max-w-3xl w-full relative">
        {/* Progress bar */}
        <div className="flex gap-3 mb-8 justify-center">
          {chapter.quiz.map((_, idx) => (
            <div key={idx} className={`h-2.5 rounded-full flex-1 max-w-[4rem] transition-colors ${idx < currentQuestionIdx ? 'bg-cyan-500' : idx === currentQuestionIdx ? 'bg-cyan-400' : 'bg-slate-200'}`} />
          ))}
        </div>

        <div className="bg-white border-2 border-slate-800 rounded-[2rem] shadow-xl p-8 md:p-12 relative">
          
          <div className="inline-flex items-center gap-2 bg-slate-100 text-slate-600 px-4 py-2 rounded-full font-bold text-sm uppercase tracking-wider mb-8 border border-slate-200 shadow-sm">
            Scenario {currentQuestionIdx + 1}
          </div>

          <div className="mb-10">
            <p className="text-lg text-slate-700 mb-6 leading-relaxed italic border-l-4 border-cyan-400 pl-5 bg-cyan-50/50 py-4 rounded-r-xl">
              {question.scenario}
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-tight">
              {question.question}
            </h2>
          </div>

          <div className="space-y-4 mb-8">
            {question.options.map((option) => {
              let buttonClass = "bg-white border-slate-200 hover:border-cyan-400 hover:bg-cyan-50 text-slate-700";
              let statusIcon = null;

              if (hasAnswered) {
                if (option.id === selectedOption?.id) {
                  buttonClass = option.isCorrect 
                    ? "bg-green-50 border-green-500 text-green-900 shadow-sm" 
                    : "bg-red-50 border-red-500 text-red-900 shadow-sm";
                  statusIcon = option.isCorrect 
                    ? <CheckCircle2 className="w-6 h-6 text-green-600 ml-auto shrink-0" /> 
                    : <XCircle className="w-6 h-6 text-red-600 ml-auto shrink-0" />;
                } else if (option.isCorrect) {
                  buttonClass = "bg-green-50/50 border-green-500/50 text-green-800 border-dashed";
                  statusIcon = <CheckCircle2 className="w-6 h-6 text-green-500/50 ml-auto shrink-0" />;
                } else {
                  buttonClass = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
                }
              }

              return (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option)}
                  disabled={hasAnswered}
                  className={`w-full text-left flex items-center p-5 border-2 rounded-2xl transition-all font-semibold text-lg ${buttonClass}`}
                >
                  <span className="pr-4">{option.text}</span>
                  {statusIcon}
                </button>
              );
            })}
          </div>

          {hasAnswered && selectedOption && (
            <div className={`p-6 rounded-2xl mb-8 animate-in slide-in-from-bottom-4 duration-300 ${selectedOption.isCorrect ? 'bg-green-100 text-green-900' : 'bg-red-100 text-red-900'}`}>
              <h4 className="font-bold text-lg mb-2">
                {selectedOption.isCorrect ? 'Excellent Analysis' : 'Mission Failure'}
              </h4>
              <p className="font-medium text-opacity-90 leading-relaxed">{selectedOption.explanation}</p>
            </div>
          )}

          {hasAnswered && (
            <div className="flex justify-end border-t border-slate-100 pt-8 mt-4">
               <button
                onClick={handleNext}
                className="bg-slate-900 text-white rounded-2xl px-8 py-4 font-bold flex items-center gap-3 hover:bg-slate-800 transition-colors shadow-md hover:-translate-y-1 hover:shadow-lg active:scale-95"
              >
                {currentQuestionIdx < chapter.quiz.length - 1 ? 'Next Scenario' : 'Complete Chapter'} 
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
