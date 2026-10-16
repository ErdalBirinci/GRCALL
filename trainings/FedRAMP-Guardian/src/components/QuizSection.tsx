import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { playSound } from '../utils/sound';
import { CheckCircle2, XCircle, HelpCircle, ArrowRight, Award, Zap } from 'lucide-react';

interface Props {
  questions: QuizQuestion[];
  episodeTitle: string;
  soundMuted: boolean;
  onQuizComplete: (scorePercentage: number) => void;
}

export const QuizSection: React.FC<Props> = ({
  questions,
  episodeTitle,
  soundMuted,
  onQuizComplete
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);

  const currentQ = questions[currentIndex];

  const handleOptionSelect = (optionIndex: number) => {
    if (answered) return;
    setSelectedOption(optionIndex);
    setAnswered(true);

    const isCorrect = optionIndex === currentQ.correctIndex;
    setUserAnswers(prev => [...prev, optionIndex]);

    if (isCorrect) {
      setCorrectCount(prev => prev + 1);
      playSound('chime', soundMuted);
    } else {
      playSound('error', soundMuted);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setAnswered(false);
    } else {
      const finalScorePct = Math.round((correctCount / questions.length) * 100);
      onQuizComplete(finalScorePct);
    }
  };

  return (
    <div className="bg-white rounded-2xl border-3 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 space-y-6 font-sans">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-black pb-4">
        <div>
          <span className="bg-emerald-400 text-black px-3 py-1 rounded-full border-2 border-black font-display font-bold text-sm">
            CHAPTER KNOWLEDGE TEST
          </span>
          <h3 className="font-comic text-2xl text-slate-900 mt-2">
            {episodeTitle} — AUDIT QUIZ
          </h3>
        </div>
        <div className="bg-yellow-300 border-2 border-black px-4 py-2 rounded-lg font-mono font-extrabold text-sm text-slate-900">
          QUESTION {currentIndex + 1} OF {questions.length}
        </div>
      </div>

      {/* QUESTION CARD */}
      <div className="space-y-4">
        <h4 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
          {currentQ.prompt}
        </h4>

        {/* OPTIONS GRID */}
        <div className="grid grid-cols-1 gap-3">
          {currentQ.options.map((opt, idx) => {
            let btnClass = 'bg-slate-50 border-slate-300 hover:bg-slate-100 text-slate-900';

            if (answered) {
              if (idx === currentQ.correctIndex) {
                btnClass = 'bg-emerald-300 border-black font-bold text-black';
              } else if (idx === selectedOption) {
                btnClass = 'bg-rose-300 border-black text-black';
              } else {
                btnClass = 'bg-slate-100 border-slate-200 opacity-60 text-slate-700';
              }
            } else if (selectedOption === idx) {
              btnClass = 'bg-yellow-200 border-black font-bold';
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(idx)}
                disabled={answered}
                className={`p-4 rounded-xl border-2 text-left text-sm sm:text-base font-semibold transition-all flex items-start gap-3 ${btnClass}`}
              >
                <span className="w-6 h-6 rounded-full border-2 border-black flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {/* DETAILED EXPLANATION BOX */}
        {answered && (
          <div
            className={`p-4 rounded-xl border-2 border-black space-y-2 ${
              selectedOption === currentQ.correctIndex ? 'bg-emerald-100' : 'bg-amber-100'
            }`}
          >
            <div className="flex items-center justify-between font-bold text-sm text-slate-900">
              <span className="flex items-center gap-1.5 font-display text-base">
                {selectedOption === currentQ.correctIndex ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-700" />)}
                {selectedOption === currentQ.correctIndex ? 'CORRECT ANSWER!' : 'INCORRECT EVALUATION'}
              </span>
              <span className="bg-black text-yellow-300 font-mono text-xs px-2 py-0.5 rounded">
                NIST {currentQ.nistControlRef}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              {currentQ.detailedExplanation}
            </p>

            <div className="bg-white/80 p-2.5 rounded border border-black/20 text-xs text-slate-700 font-sans">
              <strong>Real-World Impact:</strong> {currentQ.realWorldImpact}
            </div>
          </div>
        )}
      </div>

      {/* FOOTER NAVIGATION */}
      {answered && (
        <div className="flex justify-end pt-2">
          <button
            onClick={handleNextQuestion}
            className="comic-btn bg-yellow-400 hover:bg-yellow-300 text-black px-6 py-3 rounded-lg font-bold text-base flex items-center gap-2"
          >
            {currentIndex < questions.length - 1 ? (
              <>
                NEXT QUESTION <ArrowRight className="w-5 h-5" />
              </>
            ) : (
              <>
                FINISH QUIZ & COMPLETE CHAPTER <Award className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
