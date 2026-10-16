import React, { useState } from 'react';
import { EXAM_QUESTIONS } from '../data/examQuestions';
import { QuizQuestion } from '../types';
import { soundFx } from '../utils/soundEffects';
import { CheckCircle2, XCircle, Award, HelpCircle, ArrowRight } from 'lucide-react';

interface ExamViewProps {
  onExamCompleted: (scorePercent: number, correctAnswersCount: number) => void;
}

export const ExamView: React.FC<ExamViewProps> = ({ onExamCompleted }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [examFinished, setExamFinished] = useState(false);

  const currentQ: QuizQuestion = EXAM_QUESTIONS[currentIndex];
  const totalQ = EXAM_QUESTIONS.length;
  const currentSelected = selectedAnswers[currentQ.id];

  const handleSelectOption = (optIndex: number) => {
    if (showExplanation) return; // locked

    const updated = { ...selectedAnswers, [currentQ.id]: optIndex };
    setSelectedAnswers(updated);
    setShowExplanation(true);

    if (optIndex === currentQ.correctIndex) {
      soundFx.playSuccess();
    } else {
      soundFx.playWarning();
    }
  };

  const handleNext = () => {
    soundFx.playClick();
    setShowExplanation(false);

    if (currentIndex < totalQ - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Calculate final score
      let correctCount = 0;
      EXAM_QUESTIONS.forEach(q => {
        if (selectedAnswers[q.id] === q.correctIndex) {
          correctCount++;
        }
      });

      const scorePercent = Math.round((correctCount / totalQ) * 100);
      setExamFinished(true);
      onExamCompleted(scorePercent, correctCount);
    }
  };

  return (
    <div className="bg-yellow-50 border-4 border-black rounded-xl p-5 md:p-6 shadow-[8px_8px_0px_#000] my-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b-4 border-black pb-4 mb-5 gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-black text-yellow-400 font-black text-xs px-2.5 py-1 rounded">MASTER EXAM</span>
            <span className="bg-emerald-300 text-emerald-950 font-extrabold text-xs px-2.5 py-1 border-2 border-black rounded shadow-[2px_2px_0px_#000]">
              IEC 62443 CERTIFICATION
            </span>
          </div>
          <h3 className="font-black text-xl md:text-2xl text-black mt-1">QUESTION {currentIndex + 1} OF {totalQ}</h3>
        </div>

        <div className="bg-white border-2 border-black px-3 py-1.5 rounded font-mono text-xs font-black text-black shadow-[2px_2px_0px_#000]">
          CLAUSE: IEC 62443-{currentQ.iecPart}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-white border-2 border-black h-3 rounded-full overflow-hidden mb-6 shadow-[2px_2px_0px_#000]">
        <div
          className="bg-yellow-400 h-full border-r-2 border-black transition-all"
          style={{ width: `${((currentIndex + 1) / totalQ) * 100}%` }}
        ></div>
      </div>

      {/* Question Box */}
      <div className="bg-white border-3 border-black p-5 rounded-xl shadow-[4px_4px_0px_#000] mb-6">
        <h4 className="font-black text-base md:text-lg text-black leading-snug mb-4">
          {currentQ.question}
        </h4>

        {/* Options */}
        <div className="space-y-3">
          {currentQ.options.map((opt, optIdx) => {
            const isSelected = currentSelected === optIdx;
            const isCorrect = currentQ.correctIndex === optIdx;

            let btnStyle = 'bg-yellow-50 hover:bg-yellow-200 text-black';
            if (showExplanation) {
              if (isCorrect) btnStyle = 'bg-emerald-300 border-emerald-950 text-emerald-950 font-black';
              else if (isSelected) btnStyle = 'bg-red-300 border-red-950 text-red-950 font-black';
            }

            return (
              <button
                key={optIdx}
                onClick={() => handleSelectOption(optIdx)}
                disabled={showExplanation}
                className={`w-full text-left p-3.5 border-3 border-black rounded-xl font-extrabold text-xs md:text-sm transition-all shadow-[3px_3px_0px_#000] ${btnStyle}`}
              >
                <div className="flex items-start gap-2.5">
                  <span className="bg-black text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5">
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span>{opt}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Rationale & Next Button */}
      {showExplanation && (
        <div className="bg-white border-4 border-black p-5 rounded-xl shadow-[6px_6px_0px_#000] mb-6 animate-fadeIn">
          <div className="flex items-center gap-2 font-black text-sm mb-2">
            {currentSelected === currentQ.correctIndex ? (
              <span className="text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-5 h-5" /> CORRECT ANSWER!
              </span>
            ) : (
              <span className="text-red-700 flex items-center gap-1.5">
                <XCircle className="w-5 h-5" /> INCORRECT CHOICE
              </span>
            )}
          </div>

          <p className="font-extrabold text-xs md:text-sm text-black mb-2">{currentQ.explanation}</p>
          <div className="bg-yellow-100 border border-black p-3 rounded text-xs font-medium text-slate-900 mb-4">
            <strong>Detailed Standards Rationale:</strong> {currentQ.detailedRationale}
          </div>

          <button
            onClick={handleNext}
            className="w-full bg-black hover:bg-slate-800 text-yellow-400 border-2 border-black font-black text-sm py-3 rounded-lg shadow-[3px_3px_0px_#fff] flex items-center justify-center gap-2 transition-all"
          >
            <span>{currentIndex < totalQ - 1 ? 'NEXT EXAM QUESTION' : 'SUBMIT FINAL EXAM'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
