import React, { useState } from 'react';
import { TISAX_QUESTIONS } from '../data/scenarios/tisax_survival';
import { ShieldCheck, ArrowLeft, CheckCircle, XCircle, Award } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface TisaxChallengeScreenProps {
  onGoHome: () => void;
}

export const TisaxChallengeScreen: React.FC<TisaxChallengeScreenProps> = ({ onGoHome }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [completed, setCompleted] = useState(false);

  const currentQ = TISAX_QUESTIONS[currentIndex];

  const handleSelectOption = (idx: number) => {
    if (answered) return;
    setSelectedOption(idx);
    setAnswered(true);

    const isCorrect = currentQ.options[idx].isCorrect;
    if (isCorrect) {
      setScore((s) => s + 100);
      soundFx.playVictory();
    } else {
      soundFx.playAlarm();
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < TISAX_QUESTIONS.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setAnswered(false);
    } else {
      setCompleted(true);
      soundFx.playVictory();
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="bg-rose-500 text-white border-4 border-slate-950 p-4 rounded-2xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              onGoHome();
              soundFx.playPop();
            }}
            className="p-2 bg-white text-slate-950 rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-rose-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-rose-200 block">
              TISAX VDA ISA 5.0 DRILL
            </span>
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight">
              PROTOTYPE PROTECTION SURVIVAL
            </h2>
          </div>
        </div>

        <div className="bg-white text-slate-950 px-3 py-1 font-black text-xs uppercase rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
          SCORE: {score} PTS
        </div>
      </div>

      {!completed ? (
        <div className="bg-white p-6 rounded-2xl border-4 border-slate-950 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] space-y-6">
          {/* Progress Banner */}
          <div className="flex items-center justify-between border-b-2 border-slate-950 pb-3">
            <span className="px-2.5 py-0.5 bg-yellow-300 text-slate-950 font-black text-xs uppercase rounded border border-slate-950">
              QUESTION {currentIndex + 1} OF {TISAX_QUESTIONS.length}
            </span>
            <span className="text-xs font-black uppercase text-slate-500">{currentQ.category}</span>
          </div>

          {/* Question Text */}
          <div className="space-y-2">
            <span className="text-xs font-black uppercase text-rose-600 block">{currentQ.clause}</span>
            <h3 className="text-base md:text-lg font-black text-slate-950 leading-relaxed">
              "{currentQ.question}"
            </h3>
          </div>

          {/* Answer Options */}
          <div className="space-y-3 pt-2">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              let btnStyle = 'bg-slate-50 hover:bg-rose-50 border-slate-950';

              if (answered) {
                if (opt.isCorrect) {
                  btnStyle = 'bg-emerald-300 border-emerald-900 text-slate-950 font-black';
                } else if (isSelected) {
                  btnStyle = 'bg-rose-300 border-rose-900 text-slate-950 font-black';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={answered}
                  className={`w-full text-left p-4 rounded-xl border-3 transition-all shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] ${btnStyle}`}
                >
                  <p className="text-xs md:text-sm font-bold leading-relaxed">{opt.text}</p>
                  {answered && (
                    <p className="mt-2 text-xs font-semibold text-slate-800 border-t border-slate-300 pt-2">
                      {opt.explanation}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Next Action */}
          {answered && (
            <div className="pt-4 border-t-2 border-slate-950 flex justify-end">
              <button
                onClick={handleNext}
                className="px-6 py-2.5 bg-rose-500 text-white font-black text-xs uppercase rounded-xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:bg-rose-600 transition-colors"
              >
                {currentIndex + 1 < TISAX_QUESTIONS.length ? 'NEXT QUESTION →' : 'VIEW FINAL RESULT →'}
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Completed Summary */
        <div className="bg-white p-8 rounded-2xl border-4 border-slate-950 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] text-center space-y-4">
          <div className="inline-block p-4 bg-yellow-400 rounded-full border-3 border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
            <Award className="w-12 h-12 text-slate-950" />
          </div>

          <h3 className="text-2xl font-black uppercase text-slate-950">TISAX DRILL COMPLETED!</h3>
          <p className="text-sm font-bold text-slate-700">
            You scored <span className="text-rose-600 font-black text-lg">{score}</span> points in the TISAX Prototype Protection challenge!
          </p>

          <button
            onClick={() => {
              onGoHome();
              soundFx.playPop();
            }}
            className="px-6 py-3 bg-rose-500 text-white font-black text-xs uppercase rounded-xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:bg-rose-600 transition-colors"
          >
            RETURN TO HUB
          </button>
        </div>
      )}
    </div>
  );
};
