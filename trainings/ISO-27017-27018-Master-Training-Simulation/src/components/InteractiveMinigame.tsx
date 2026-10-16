import React, { useState } from 'react';
import { MinigameConfig } from '../types';
import { soundFx } from '../utils/audioSynth';

interface InteractiveMinigameProps {
  config: MinigameConfig;
  onCompleteMinigame: (xpAwarded: number) => void;
}

export const InteractiveMinigame: React.FC<InteractiveMinigameProps> = ({
  config,
  onCompleteMinigame,
}) => {
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const handleSelectAnswer = (itemId: string, selectedOption: string) => {
    if (submitted) return;
    soundFx.playPop();
    setUserAnswers((prev) => ({
      ...prev,
      [itemId]: selectedOption,
    }));
  };

  const handleSubmit = () => {
    if (submitted) return;
    let correctCount = 0;
    config.items.forEach((item) => {
      if (userAnswers[item.id] === item.correctAnswer) {
        correctCount++;
      }
    });

    const isFlawless = correctCount === config.items.length;
    const awardedXp = correctCount * 30 + (isFlawless ? 50 : 0);
    setScore(correctCount);
    setSubmitted(true);

    if (isFlawless) {
      soundFx.playSuccess();
    } else {
      soundFx.playError();
    }

    onCompleteMinigame(awardedXp);
  };

  const allAnswered = config.items.every((item) => userAnswers[item.id]);

  return (
    <div className="bg-amber-100 border-4 border-black rounded-xl p-4 md:p-6 shadow-bold-lg my-4 relative overflow-hidden">
      {/* Minigame Header */}
      <div className="flex items-center gap-3 border-b-3 border-black pb-3 mb-4 bg-yellow-300 -mx-4 -mt-4 p-4 border-t-0">
        <span className="text-3xl animate-bounce">🎮</span>
        <div>
          <h3 className="font-bangers text-2xl tracking-wide text-black uppercase">
            {config.title}
          </h3>
          <p className="font-body font-bold text-sm text-slate-800">
            {config.instructions}
          </p>
        </div>
      </div>

      {/* Minigame Items List */}
      <div className="space-y-4">
        {config.items.map((item, index) => {
          const selected = userAnswers[item.id];
          const isCorrect = submitted && selected === item.correctAnswer;
          const isWrong = submitted && selected !== item.correctAnswer;

          return (
            <div
              key={item.id}
              className={`p-4 rounded-lg border-3 border-black bg-white transition-all shadow-bold-sm ${
                submitted
                  ? isCorrect
                    ? 'border-emerald-600 bg-emerald-50'
                    : 'border-rose-600 bg-rose-50'
                  : 'hover:border-slate-800'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <span className="font-bangers text-lg text-rose-600">
                  Item #{index + 1}: {item.label}
                </span>
                <span className="font-bebas text-xs bg-slate-100 border border-black px-2 py-0.5 rounded text-slate-700">
                  {item.category}
                </span>
              </div>
              <p className="font-body text-xs text-slate-700 mb-3 italic">
                {item.description}
              </p>

              {/* Options selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(item.options || ['Cloud Provider (CSP)', 'Customer (CSC)']).map(
                  (opt) => {
                    const isSelectedOpt = selected === opt;
                    const isItemCorrectOpt = item.correctAnswer === opt;

                    return (
                      <button
                        key={opt}
                        disabled={submitted}
                        onClick={() => handleSelectAnswer(item.id, opt)}
                        className={`font-body font-bold text-xs p-2.5 rounded-lg border-2 border-black text-left transition-all ${
                          isSelectedOpt
                            ? 'bg-cyan-400 text-black shadow-bold-sm scale-[1.02]'
                            : 'bg-slate-50 text-slate-800 hover:bg-yellow-200'
                        } ${
                          submitted && isItemCorrectOpt
                            ? 'ring-2 ring-emerald-500 bg-emerald-200 font-extrabold'
                            : ''
                        }`}
                      >
                        <span className="mr-1.5">
                          {isSelectedOpt ? '🔘' : '⚪'}
                        </span>
                        {opt}
                      </button>
                    );
                  }
                )}
              </div>

              {/* Submitted Feedback Explanation */}
              {submitted && (
                <div
                  className={`mt-3 p-2.5 rounded-md border-2 border-black text-xs font-body ${
                    isCorrect
                      ? 'bg-emerald-100 text-emerald-900 border-emerald-500'
                      : 'bg-rose-100 text-rose-900 border-rose-500'
                  }`}
                >
                  <span className="font-bold">
                    {isCorrect ? '✓ CORRECT! ' : '❌ INCORRECT! '}
                  </span>
                  {item.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action Footer */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 border-t-3 border-black pt-4">
        {submitted ? (
          <div className="flex items-center gap-3">
            <span className="font-bangers text-2xl text-emerald-700">
              Score: {score} / {config.items.length} Correct!
            </span>
            <span className="font-bebas text-sm bg-yellow-300 border border-black px-3 py-1 rounded font-bold shadow-bold-sm">
              +{score! * 30 + (score === config.items.length ? 50 : 0)} XP Earned!
            </span>
          </div>
        ) : (
          <span className="font-body font-bold text-xs text-slate-700">
            Select an answer for all {config.items.length} items to complete!
          </span>
        )}

        {!submitted && (
          <button
            disabled={!allAnswered}
            onClick={handleSubmit}
            className={`font-bangers text-lg px-6 py-2.5 rounded-lg border-3 border-black shadow-bold transition-transform active:scale-95 ${
              allAnswered
                ? 'bg-emerald-400 text-black hover:bg-emerald-300 cursor-pointer'
                : 'bg-slate-300 text-slate-500 cursor-not-allowed opacity-60'
            }`}
          >
            Submit Audit Analysis 🚀
          </button>
        )}
      </div>
    </div>
  );
};
