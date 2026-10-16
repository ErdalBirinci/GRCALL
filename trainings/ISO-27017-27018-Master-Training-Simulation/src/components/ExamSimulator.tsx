import React, { useState, useEffect } from 'react';
import { EXAM_QUESTIONS } from '../data/examQuestions';
import { soundFx } from '../utils/audioSynth';
import confetti from 'canvas-confetti';

interface ExamSimulatorProps {
  onCompleteExam: (scorePercent: number, passed: boolean) => void;
  onOpenCertificate: () => void;
  onOpenSocialCard?: () => void;
  onClose: () => void;
}

export const ExamSimulator: React.FC<ExamSimulatorProps> = ({
  onCompleteExam,
  onOpenCertificate,
  onOpenSocialCard,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [examTimeSeconds, setExamTimeSeconds] = useState(0);

  // Timer effect
  useEffect(() => {
    if (submitted) return;
    const interval = setInterval(() => {
      setExamTimeSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [submitted]);

  const currentQ = EXAM_QUESTIONS[currentIndex];

  const handleSelectAnswer = (optionIdx: number) => {
    if (submitted) return;
    soundFx.playPop();
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optionIdx,
    }));
  };

  const handleToggleFlag = () => {
    soundFx.playPop();
    setFlagged((prev) => ({
      ...prev,
      [currentQ.id]: !prev[currentQ.id],
    }));
  };

  const handleSubmitExam = () => {
    let correctCount = 0;
    EXAM_QUESTIONS.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });

    const percent = Math.round((correctCount / EXAM_QUESTIONS.length) * 100);
    const passed = percent >= 80;

    setSubmitted(true);
    setShowReview(true);

    if (passed) {
      soundFx.playFanfare();
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }
    } else {
      soundFx.playError();
    }

    onCompleteExam(percent, passed);
  };

  const answeredCount = Object.keys(answers).length;
  const totalCount = EXAM_QUESTIONS.length;

  // Calculate score after submission
  const correctAnswersCount = EXAM_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const scorePercent = Math.round((correctAnswersCount / totalCount) * 100);
  const isPassed = scorePercent >= 80;

  const minutes = Math.floor(examTimeSeconds / 60);
  const seconds = examTimeSeconds % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-black rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-bold-xl overflow-hidden">
        {/* Header */}
        <div className="bg-rose-500 text-white border-b-4 border-black p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl animate-pulse">🎓</span>
            <div>
              <h2 className="font-bangers text-2xl md:text-3xl tracking-wide uppercase">
                ISO 27017 & 27018 Grand Master Exam
              </h2>
              <p className="font-body font-bold text-xs text-amber-200">
                25 Comprehensive Scenario Questions — 80% Passing Score
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Timer */}
            <div className="bg-black text-yellow-300 font-mono font-bold text-sm px-3 py-1 rounded-md border-2 border-white shadow-bold-sm">
              ⏱️ {formattedTime}
            </div>

            <button
              onClick={onClose}
              className="bg-white hover:bg-yellow-200 text-black border-2 border-black h-9 w-9 rounded-lg font-bangers text-lg shadow-bold-sm flex items-center justify-center"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Question Stepper Matrix (1 to 25) */}
        <div className="bg-yellow-200 border-b-3 border-black p-3 overflow-x-auto">
          <div className="flex items-center gap-1.5 min-w-max">
            {EXAM_QUESTIONS.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = answers[q.id] !== undefined;
              const isFlagged = flagged[q.id];
              const isCorrectInReview =
                submitted && answers[q.id] === q.correctIndex;

              return (
                <button
                  key={q.id}
                  onClick={() => {
                    soundFx.playPop();
                    setCurrentIndex(idx);
                  }}
                  className={`h-8 w-8 rounded-md font-bangers text-xs border-2 border-black flex items-center justify-center transition-all relative ${
                    isCurrent
                      ? 'bg-rose-600 text-white scale-110 shadow-bold-sm ring-2 ring-black'
                      : submitted
                      ? isCorrectInReview
                        ? 'bg-emerald-400 text-black'
                        : 'bg-rose-300 text-black'
                      : isAnswered
                      ? 'bg-cyan-400 text-black'
                      : 'bg-white text-slate-700'
                  }`}
                  title={`Question #${idx + 1}`}
                >
                  {idx + 1}
                  {isFlagged && (
                    <span className="absolute -top-1 -right-1 text-[10px]">
                      🚩
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 md:p-6 overflow-y-auto flex-1">
          {submitted && showReview && (
            /* SCORE SUMMARY BANNER */
            <div
              className={`p-6 rounded-2xl border-4 border-black mb-6 shadow-bold-lg text-center ${
                isPassed ? 'bg-emerald-300' : 'bg-rose-300'
              }`}
            >
              <span className="text-5xl block mb-2 font-bangers">
                {isPassed ? '🎉 CERTIFICATION GRANTED! 🎉' : '❌ EXAM NOT PASSED'}
              </span>
              <h3 className="font-bangers text-3xl text-black">
                Your Score: {scorePercent}% ({correctAnswersCount} / {totalCount} Correct)
              </h3>
              <p className="font-body font-bold text-sm text-slate-800 mt-2 max-w-xl mx-auto">
                {isPassed
                  ? 'Outstanding performance! You have demonstrated comprehensive master-level expertise in ISO 27017 and ISO 27018 cloud security standards!'
                  : 'You need an 80% score to pass the Master Certification. Review the detailed question rationales below and retry!'}
              </p>

              {isPassed && (
                <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                  <button
                    onClick={() => {
                      soundFx.playFanfare();
                      onOpenCertificate();
                    }}
                    className="font-bangers text-xl sm:text-2xl bg-yellow-300 hover:bg-yellow-200 text-black border-3 border-black px-6 py-2.5 rounded-xl shadow-bold transition-transform active:scale-95 animate-bounce cursor-pointer"
                  >
                    📜 Official Certificate
                  </button>

                  {onOpenSocialCard && (
                    <button
                      onClick={() => {
                        soundFx.playFanfare();
                        onOpenSocialCard();
                      }}
                      className="font-bangers text-xl sm:text-2xl bg-cyan-300 hover:bg-cyan-200 text-black border-3 border-black px-6 py-2.5 rounded-xl shadow-bold transition-transform active:scale-95 cursor-pointer"
                    >
                      🖼️ Generate Social Card (PNG)
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Current Question View */}
          <div className="bg-white border-4 border-black rounded-xl p-5 md:p-6 shadow-bold-lg relative">
            {/* Header info */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="font-bangers text-xl text-rose-600">
                  Question #{currentIndex + 1} of {totalCount}
                </span>
                <span className="font-bebas text-xs bg-cyan-300 border border-black px-2 py-0.5 rounded font-bold">
                  {currentQ.standard} ({currentQ.controlCode})
                </span>
              </div>

              <button
                onClick={handleToggleFlag}
                className={`font-bebas text-xs px-3 py-1 rounded border-2 border-black font-bold transition-all ${
                  flagged[currentQ.id]
                    ? 'bg-rose-500 text-white shadow-bold-sm'
                    : 'bg-slate-100 hover:bg-yellow-200 text-black'
                }`}
              >
                {flagged[currentQ.id] ? '🚩 Flagged for Review' : '🏳️ Flag Question'}
              </button>
            </div>

            {/* Scenario Box */}
            <div className="bg-amber-50 border-2 border-black p-4 rounded-lg mb-4 shadow-bold-sm">
              <span className="font-bangers text-sm text-amber-900 block uppercase mb-1">
                📋 Enterprise Cloud Scenario:
              </span>
              <p className="font-body font-bold text-sm md:text-base text-slate-900 leading-relaxed">
                "{currentQ.scenario}"
              </p>
            </div>

            {/* Question Text */}
            <h4 className="font-body font-bold text-base md:text-lg text-slate-900 mb-4">
              {currentQ.question}
            </h4>

            {/* Choices Grid */}
            <div className="space-y-3 mb-6">
              {currentQ.options.map((opt, optIdx) => {
                const isSelected = answers[currentQ.id] === optIdx;
                const isCorrectOpt = currentQ.correctIndex === optIdx;

                return (
                  <button
                    key={optIdx}
                    disabled={submitted}
                    onClick={() => handleSelectAnswer(optIdx)}
                    className={`w-full text-left font-body font-bold text-sm p-3.5 rounded-xl border-3 border-black transition-all shadow-bold-sm ${
                      isSelected
                        ? 'bg-cyan-400 text-black shadow-bold'
                        : 'bg-slate-50 text-slate-900 hover:bg-yellow-100'
                    } ${
                      submitted && isCorrectOpt
                        ? 'bg-emerald-300 border-emerald-700 font-extrabold text-black ring-2 ring-emerald-500'
                        : submitted && isSelected && !isCorrectOpt
                        ? 'bg-rose-300 border-rose-700 text-black'
                        : ''
                    }`}
                  >
                    <span className="font-bangers text-base mr-3">
                      {String.fromCharCode(65 + optIdx)}.
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>

            {/* Explanation rationale (Visible after submitted) */}
            {submitted && (
              <div className="bg-cyan-50 border-3 border-black p-4 rounded-xl shadow-bold-sm space-y-2 mt-4">
                <span className="font-bangers text-lg text-cyan-900 block">
                  💡 Detailed Compliance Rationale:
                </span>
                <p className="font-body text-xs text-slate-900 leading-relaxed">
                  {currentQ.explanation}
                </p>
                <div className="bg-yellow-200 border border-black p-2 rounded text-xs font-bold text-black">
                  🦸 {currentQ.boldTip}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer controls */}
        <div className="bg-amber-100 border-t-4 border-black p-4 flex flex-wrap items-center justify-between gap-3">
          <button
            disabled={currentIndex === 0}
            onClick={() => {
              soundFx.playPop();
              setCurrentIndex((prev) => Math.max(0, prev - 1));
            }}
            className="font-bebas text-lg px-4 py-2 bg-white border-2 border-black rounded-lg shadow-bold-sm disabled:opacity-40"
          >
            ⬅️ Previous Question
          </button>

          <span className="font-body font-bold text-xs text-slate-800">
            Progress: {answeredCount} / {totalCount} Answered
          </span>

          {!submitted ? (
            <button
              disabled={answeredCount < totalCount}
              onClick={handleSubmitExam}
              className={`font-bangers text-xl px-6 py-2 rounded-lg border-3 border-black shadow-bold transition-transform active:scale-95 ${
                answeredCount === totalCount
                  ? 'bg-rose-500 text-white hover:bg-rose-600 animate-pulse cursor-pointer'
                  : 'bg-slate-300 text-slate-500 cursor-not-allowed opacity-60'
              }`}
            >
              Submit Exam for Scoring 🎓
            </button>
          ) : (
            <button
              onClick={() => {
                soundFx.playPop();
                setCurrentIndex((prev) =>
                  Math.min(EXAM_QUESTIONS.length - 1, prev + 1)
                );
              }}
              className="font-bangers text-lg px-6 py-2 bg-cyan-400 text-black border-2 border-black rounded-lg shadow-bold-sm"
            >
              Next Question ➡️
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
