import React, { useState } from 'react';
import { Chapter } from '../types';
import { ArrowLeft, CheckCircle2, XCircle, HelpCircle, ArrowRight, Trophy } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface ChapterQuizProps {
  chapter: Chapter;
  onBack: () => void;
  onFinishQuiz: (chapterId: number, scorePercentage: number) => void;
}

export const ChapterQuiz: React.FC<ChapterQuizProps> = ({
  chapter,
  onBack,
  onFinishQuiz
}) => {
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const questions = chapter.quiz;
  const currentQ = questions[currentQIdx];

  const handleSelectOption = (optIdx: number) => {
    setSelectedAnswers(prev => ({ ...prev, [currentQIdx]: optIdx }));
    soundFX.playClick();
  };

  const handleNext = () => {
    if (currentQIdx < questions.length - 1) {
      setCurrentQIdx(prev => prev + 1);
      soundFX.playClick();
    } else {
      // Calculate score
      let correctCount = 0;
      questions.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.correctIndex) {
          correctCount++;
        }
      });
      const scorePct = Math.round((correctCount / questions.length) * 100);
      setShowResults(true);
      soundFX.playSuccess();
      onFinishQuiz(chapter.id, scorePct);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 font-black bg-white hover:bg-slate-100 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900 transition-transform active:translate-y-0.5"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-2 bg-emerald-200 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] font-black text-slate-900">
          <HelpCircle className="w-5 h-5 text-emerald-800" />
          <span>Chapter {chapter.id} Quiz</span>
        </div>
      </div>

      <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-10 shadow-[8px_8px_0_0_#0f172a] relative overflow-hidden">
        {!showResults ? (
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-black uppercase tracking-wider bg-slate-900 text-yellow-300 px-3 py-1 rounded-md border border-slate-900">
                {currentQ.codeReference}
              </span>
              <span className="text-sm font-black text-slate-700 bg-slate-100 px-3 py-1 rounded-lg border-2 border-slate-900">
                Question {currentQIdx + 1} of {questions.length}
              </span>
            </div>

            <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-6 leading-snug">
              {currentQ.question}
            </h3>

            <div className="space-y-3 mb-8">
              {currentQ.options.map((opt, optIdx) => {
                const isSelected = selectedAnswers[currentQIdx] === optIdx;
                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full text-left p-4 rounded-xl border-3 shadow-[3px_3px_0_0_#0f172a] transition-all flex items-center justify-between gap-4 font-semibold text-sm md:text-base ${
                      isSelected
                        ? 'bg-yellow-300 border-slate-900 text-slate-900'
                        : 'bg-white border-slate-900 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <span>{opt}</span>
                    <div className={`w-6 h-6 rounded-full border-2 border-slate-900 flex items-center justify-center shrink-0 ${isSelected ? 'bg-slate-900 text-yellow-300' : 'bg-white'}`}>
                      {isSelected ? '✓' : ''}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-6 border-t-3 border-slate-900">
              <span className="text-xs font-bold text-slate-500">
                {selectedAnswers[currentQIdx] !== undefined ? 'Answer recorded' : 'Please select an answer'}
              </span>

              <button
                disabled={selectedAnswers[currentQIdx] === undefined}
                onClick={handleNext}
                className={`font-black px-6 py-3 rounded-xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a] flex items-center gap-2 ${
                  selectedAnswers[currentQIdx] !== undefined
                    ? 'bg-yellow-300 hover:bg-yellow-400 text-slate-900 cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>{currentQIdx < questions.length - 1 ? 'Next Question' : 'View Results'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-6">
            <Trophy className="w-16 h-16 text-yellow-500 fill-yellow-300 mx-auto mb-4 animate-bounce" />
            <h3 className="text-3xl font-black text-slate-900 mb-2">Quiz Completed!</h3>
            
            {(() => {
              let correctCount = 0;
              questions.forEach((q, idx) => {
                if (selectedAnswers[idx] === q.correctIndex) correctCount++;
              });
              const scorePct = Math.round((correctCount / questions.length) * 100);

              return (
                <div>
                  <div className="text-5xl font-black text-slate-900 my-4">
                    {scorePct}%
                  </div>
                  <p className="text-slate-700 font-medium mb-8">
                    You got {correctCount} out of {questions.length} questions correct.
                  </p>

                  {/* Review breakdown */}
                  <div className="space-y-4 text-left mb-8 max-h-96 overflow-y-auto p-2">
                    {questions.map((q, idx) => {
                      const userAns = selectedAnswers[idx];
                      const isCorrect = userAns === q.correctIndex;
                      return (
                        <div key={q.id} className={`p-4 rounded-2xl border-3 border-slate-900 ${isCorrect ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                          <div className="flex items-center gap-2 mb-1">
                            {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-700" /> : <XCircle className="w-5 h-5 text-rose-700" />}
                            <span className="font-black text-slate-900 text-sm">Q{idx + 1}: {q.question}</span>
                          </div>
                          <p className="text-xs text-slate-600 mt-2 font-medium">
                            <strong className="text-slate-900">Explanation:</strong> {q.explanation}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => { soundFX.playClick(); onBack(); }}
                    className="font-black px-8 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-yellow-300 border-3 border-slate-900 shadow-[4px_4px_0_0_#fde047] text-base"
                  >
                    Return to Chapter Menu
                  </button>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
};
