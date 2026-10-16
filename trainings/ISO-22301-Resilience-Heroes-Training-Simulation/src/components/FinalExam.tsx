import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ISO_EXAM_QUESTIONS } from '../data/examQuestions';
import { CharacterAvatar } from './CharacterAvatar';
import { CharacterId, UserProgress } from '../types';
import { soundFx } from '../utils/sound';
import {
  CheckCircle2,
  XCircle,
  Award,
  RotateCcw,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Trophy,
  ArrowRight
} from 'lucide-react';

interface FinalExamProps {
  userProgress: UserProgress;
  setUserProgress: React.Dispatch<React.SetStateAction<UserProgress>>;
  onViewCertificate: () => void;
  onBackToChapters: () => void;
}

export const FinalExam: React.FC<FinalExamProps> = ({
  userProgress,
  setUserProgress,
  onViewCertificate,
  onBackToChapters,
}) => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showExplanation, setShowExplanation] = useState<Record<number, boolean>>({});
  const [examSubmitted, setExamSubmitted] = useState(userProgress.examPassed);

  const currentQ = ISO_EXAM_QUESTIONS[currentQuestionIdx];
  const selectedKey = answers[currentQ.id];
  const isLastQuestion = currentQuestionIdx === ISO_EXAM_QUESTIONS.length - 1;

  const handleSelectOption = (key: string) => {
    if (examSubmitted) return;

    soundFx.pop();
    setAnswers((prev) => ({ ...prev, [currentQ.id]: key }));
    setShowExplanation((prev) => ({ ...prev, [currentQ.id]: true }));
  };

  const calculateScore = () => {
    let correctCount = 0;
    ISO_EXAM_QUESTIONS.forEach((q) => {
      const chosenKey = answers[q.id];
      const correctOpt = q.options.find((o) => o.isCorrect);
      if (chosenKey && correctOpt && chosenKey === correctOpt.key) {
        correctCount++;
      }
    });
    return correctCount;
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.5 },
      });
    } catch {
      // ignore
    }
  };

  const handleSubmitExam = () => {
    const finalCount = calculateScore();
    const isPassed = finalCount >= 20; // 80% threshold of 25 questions

    if (isPassed) {
      soundFx.badgeUnlock();
      triggerConfetti();
    } else {
      soundFx.wrongBuzz();
    }

    setUserProgress((prev) => {
      const updatedBadges = prev.badges.map((b) => {
        if (b.id === 'badge_legend' && isPassed) {
          return { ...b, unlocked: true, unlockedAt: new Date().toLocaleDateString() };
        }
        return b;
      });

      return {
        ...prev,
        examScore: finalCount,
        examPassed: isPassed,
        examCompletedAt: new Date().toLocaleDateString(),
        badges: updatedBadges,
        totalPoints: prev.totalPoints + finalCount * 10,
      };
    });

    setExamSubmitted(true);
  };

  const correctCount = calculateScore();
  const percentScore = Math.round((correctCount / ISO_EXAM_QUESTIONS.length) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 font-sans">
      {/* Header Banner */}
      <div className="bg-emerald-600 border-4 border-black p-5 sm:p-7 rounded-2xl shadow-2xl text-white mb-6 relative overflow-hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CharacterAvatar characterId={CharacterId.AUDITOR_ALICE} size="lg" />
            <div>
              <span className="bg-yellow-400 text-black font-bangers text-xs px-2.5 py-0.5 rounded border border-black uppercase shadow-md">
                ISO 22301 CERTIFICATION EXAM
              </span>
              <h1 className="font-bangers text-3xl sm:text-4xl text-yellow-300 tracking-wide uppercase mt-1">
                AUDITOR ALICE'S LEAD IMPLEMENTER TEST
              </h1>
              <p className="text-xs sm:text-sm font-bold text-emerald-100 mt-0.5">
                25 Scenario-Based Questions • Pass Mark: 80% (20/25) • Instant Verification
              </p>
            </div>
          </div>
        </div>
      </div>

      {!examSubmitted ? (
        <div className="bg-white border-3 border-black rounded-2xl p-5 sm:p-7 shadow-2xl space-y-6">
          {/* Question Stepper */}
          <div className="flex items-center justify-between border-b-2 border-black pb-3">
            <span className="font-bangers text-lg text-black">
              QUESTION #{currentQuestionIdx + 1} OF {ISO_EXAM_QUESTIONS.length}
            </span>
            <span className="bg-sky-200 text-sky-900 font-bold text-xs px-3 py-1 rounded-full border border-black shadow-md">
              {currentQ.clauseRef}
            </span>
          </div>

          {/* Question Text */}
          <h3 className="font-sans font-bold text-base sm:text-lg text-slate-900 leading-relaxed">
            {currentQ.question}
          </h3>

          {/* Options List */}
          <div className="space-y-3">
            {currentQ.options.map((opt) => {
              const isSelected = selectedKey === opt.key;
              const isRevealed = showExplanation[currentQ.id];

              let style = 'bg-white hover:bg-yellow-50 text-slate-900 border-black';
              if (isSelected) {
                if (opt.isCorrect) {
                  style = 'bg-emerald-100 border-emerald-800 text-emerald-950 ring-2 ring-emerald-500';
                } else {
                  style = 'bg-red-100 border-red-800 text-red-950 ring-2 ring-red-500';
                }
              }

              return (
                <button
                  key={opt.key}
                  onClick={() => handleSelectOption(opt.key)}
                  className={`w-full text-left p-4 rounded-xl border-3 shadow-md transition flex items-start justify-between gap-3 ${style}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-yellow-300 border-2 border-black flex items-center justify-center font-bangers text-base text-black shrink-0 mt-0.5">
                      {opt.key}
                    </span>
                    <span className="font-bold text-sm sm:text-base leading-snug">
                      {opt.text}
                    </span>
                  </div>

                  {isSelected && (
                    <div className="shrink-0">
                      {opt.isCorrect ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-600" />
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation text box */}
          {selectedKey && (
            <div className="bg-yellow-100 border-2 border-black p-4 rounded-xl shadow-md text-xs sm:text-sm font-bold text-slate-900">
              💡 <span className="underline uppercase font-bangers">ISO Auditor Notes:</span>{' '}
              {currentQ.options.find((o) => o.key === selectedKey)?.explanation}
            </div>
          )}

          {/* Stepper Buttons */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-black">
            <button
              onClick={() => {
                soundFx.pageTurn();
                setCurrentQuestionIdx((prev) => Math.max(0, prev - 1));
              }}
              disabled={currentQuestionIdx === 0}
              className={`flex items-center gap-1 px-4 py-2.5 rounded-xl border-2 border-black font-bangers text-base shadow-md ${
                currentQuestionIdx === 0
                  ? 'bg-slate-100 text-slate-400 border-slate-300'
                  : 'bg-white hover:bg-slate-100 text-black'
              }`}
            >
              <ChevronLeft className="w-4 h-4" /> PREVIOUS
            </button>

            {!isLastQuestion ? (
              <button
                onClick={() => {
                  soundFx.pageTurn();
                  setCurrentQuestionIdx((prev) => Math.min(ISO_EXAM_QUESTIONS.length - 1, prev + 1));
                }}
                className="flex items-center gap-1.5 px-6 py-2.5 bg-yellow-400 hover:bg-yellow-300 text-black font-bangers text-base rounded-xl border-2 border-black shadow-md"
              >
                NEXT QUESTION <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmitExam}
                className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bangers text-lg rounded-xl border-3 border-black shadow-xl animate-bounce"
              >
                SUBMIT EXAM FOR AUDIT VERIFICATION 🎓
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Exam Summary Results Screen */
        <div className="bg-white border-4 border-black p-6 sm:p-8 rounded-2xl shadow-2xl text-center space-y-6">
          <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center border-3 border-black bg-yellow-400 text-black shadow-md">
            {userProgress.examPassed ? (
              <Trophy className="w-10 h-10 text-amber-900" />
            ) : (
              <XCircle className="w-10 h-10 text-red-700" />
            )}
          </div>

          <h2 className="font-bangers text-3xl sm:text-4xl text-black uppercase">
            {userProgress.examPassed
              ? 'CONGRATULATIONS! AUDIT PASSED WITH FLYING COLORS! 🏆'
              : 'EXAM NOT PASSED YET ❌'}
          </h2>

          <div className="max-w-md mx-auto bg-slate-50 border-3 border-black p-4 rounded-xl shadow-md space-y-2">
            <div className="font-bangers text-4xl text-sky-600">
              {correctCount} / 25 ({percentScore}%)
            </div>
            <p className="font-bold text-xs text-slate-600">
              Pass Threshold: 80% (20 Correct Answers).
            </p>
          </div>

          <p className="font-sans font-bold text-sm sm:text-base text-slate-800 max-w-lg mx-auto">
            {userProgress.examPassed
              ? 'Auditor Alice has signed off on your ISO 22301 Lead Implementer Certification! You are now fully qualified to build, maintain, and audit Business Continuity Management Systems.'
              : 'You scored below the 80% pass mark. Re-read the ISO Handbook and re-play scenario episodes to strengthen your clause knowledge!'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            {userProgress.examPassed && (
              <button
                onClick={() => {
                  soundFx.badgeUnlock();
                  onViewCertificate();
                }}
                className="px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-black font-bangers text-xl rounded-xl border-3 border-black shadow-xl flex items-center gap-2 animate-bounce"
              >
                <Award className="w-6 h-6 text-amber-800" /> VIEW OFFICIAL ISO CERTIFICATE 🎓
              </button>
            )}

            <button
              onClick={() => {
                setExamSubmitted(false);
                setCurrentQuestionIdx(0);
                setAnswers({});
              }}
              className="px-5 py-2.5 bg-white hover:bg-slate-100 text-black font-bangers text-base rounded-xl border-2 border-black shadow-md flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> RETAKE EXAM
            </button>

            <button
              onClick={onBackToChapters}
              className="px-5 py-2.5 bg-sky-200 hover:bg-sky-100 text-sky-950 font-bangers text-base rounded-xl border-2 border-black shadow-md"
            >
              RETURN TO EPISODES
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
