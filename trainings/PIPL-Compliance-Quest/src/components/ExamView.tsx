import React, { useState } from 'react';
import { EXAM_QUESTIONS } from '../data/examQuestions';
import { UserProgress } from '../types';
import { soundFx } from '../utils/audio';
import confetti from 'canvas-confetti';
import { Award, CheckCircle2, AlertTriangle, RotateCcw, ShieldCheck, ChevronRight, HelpCircle } from 'lucide-react';

interface ExamViewProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onOpenCertificate: () => void;
}

export const ExamView: React.FC<ExamViewProps> = ({
  progress,
  onUpdateProgress,
  onOpenCertificate,
}) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const currentQ = EXAM_QUESTIONS[currentIdx];

  const handleSelectAnswer = (qId: string, answerIdx: number) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: answerIdx }));
  };

  const handleSubmitExam = () => {
    setIsSubmitted(true);
    let correctCount = 0;
    let scorePct = 0;

    EXAM_QUESTIONS.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });

    scorePct = Math.round((correctCount / EXAM_QUESTIONS.length) * 100);

    if (scorePct >= 80) {
      soundFx.playFanfare();
      // Trigger celebratory confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } else {
      soundFx.playWrong();
    }

    onUpdateProgress((prev) => {
      const achievements = new Set(prev.unlockedAchievements);
      if (scorePct >= 80) {
        achievements.add('ach_8'); // Certified PIPL Master
      }

      return {
        ...prev,
        examScore: scorePct,
        examCompletedAt: new Date().toISOString(),
        unlockedAchievements: Array.from(achievements),
      };
    });
  };

  const handleRetakeExam = () => {
    soundFx.playPageTurn();
    setAnswers({});
    setIsSubmitted(false);
    setCurrentIdx(0);
  };

  // Score summary
  const scorePct = progress.examScore !== null ? progress.examScore : 0;
  const isPassed = scorePct >= 80;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="bg-white border-3 border-black rounded-2xl p-6 mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-purple-600 border-2 border-black flex items-center justify-center text-white shrink-0 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <Award className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="bg-purple-100 text-purple-900 font-black text-xs px-2.5 py-0.5 rounded border border-black uppercase">
              FINAL EVALUATION
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
              PIPL Master Certification Exam
            </h1>
            <p className="text-xs sm:text-sm font-bold text-slate-600 mt-0.5">
              25 scenario questions testing comprehensive knowledge of China's Personal Information Protection Law.
            </p>
          </div>
        </div>
      </div>

      {!isSubmitted ? (
        /* Active Exam Question Card */
        <div className="bg-amber-50/70 border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          {/* Progress Header */}
          <div className="flex items-center justify-between border-b-2 border-black/20 pb-3 mb-4">
            <span className="bg-black text-amber-300 font-black text-xs px-2.5 py-0.5 rounded border border-black uppercase">
              QUESTION {currentIdx + 1} OF {EXAM_QUESTIONS.length}
            </span>
            <span className="font-black text-xs text-purple-800 bg-purple-100 border border-black px-2 py-0.5 rounded">
              STATUTE: {currentQ.articleRef}
            </span>
          </div>

          {/* Question Text */}
          <h2 className="text-base sm:text-lg font-black text-slate-900 leading-snug mb-5">
            {currentQ.question}
          </h2>

          {/* Option Buttons */}
          <div className="space-y-2.5 mb-6">
            {currentQ.options.map((opt, optIdx) => {
              const isSelected = answers[currentQ.id] === optIdx;
              return (
                <button
                  key={optIdx}
                  onClick={() => handleSelectAnswer(currentQ.id, optIdx)}
                  className={`w-full text-left p-3.5 rounded-xl border-2 border-black font-bold text-xs sm:text-sm transition-all ${
                    isSelected
                      ? 'bg-purple-600 text-white border-purple-900 shadow-[3px_3px_0_0_rgba(0,0,0,1)] font-black'
                      : 'bg-white hover:bg-yellow-100 text-slate-800 shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full border border-black flex items-center justify-center text-xs font-black shrink-0 ${isSelected ? 'bg-amber-300 text-black' : 'bg-slate-100'}`}>
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span>{opt}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Nav Controls */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-black/20">
            <button
              onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
              disabled={currentIdx === 0}
              className="px-4 py-2 rounded-xl border-2 border-black font-black text-xs bg-white hover:bg-slate-100 disabled:opacity-40"
            >
              PREVIOUS
            </button>

            <span className="text-xs font-black text-slate-600">
              {Object.keys(answers).length} / {EXAM_QUESTIONS.length} ANSWERED
            </span>

            {currentIdx < EXAM_QUESTIONS.length - 1 ? (
              <button
                onClick={() => setCurrentIdx((prev) => prev + 1)}
                className="px-5 py-2.5 rounded-xl border-2 border-black font-black text-xs bg-yellow-300 hover:bg-yellow-400 text-slate-900 shadow-[2px_2px_0_0_rgba(0,0,0,1)] flex items-center gap-1"
              >
                <span>NEXT QUESTION</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmitExam}
                disabled={Object.keys(answers).length < EXAM_QUESTIONS.length}
                className="px-6 py-2.5 rounded-xl border-3 border-black font-black text-xs uppercase bg-purple-600 hover:bg-purple-700 text-white shadow-[3px_3px_0_0_rgba(0,0,0,1)] disabled:bg-slate-300 disabled:text-slate-500"
              >
                SUBMIT MASTER EXAM
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Exam Score Results & Certificate Claim Card */
        <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="text-center border-b-2 border-black pb-6 mb-6">
            <div className={`w-16 h-16 mx-auto rounded-2xl border-3 border-black flex items-center justify-center text-white text-2xl mb-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)] ${isPassed ? 'bg-emerald-500' : 'bg-red-500'}`}>
              {isPassed ? '🏆' : '💥'}
            </div>

            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              {isPassed ? 'CONGRATULATIONS! PIPL MASTER PASS' : 'EXAM RESULT: RE-EXAMINATION RECOMMENDED'}
            </h2>

            <div className="text-4xl font-black mt-2 text-slate-900">
              {scorePct}% SCORE
            </div>

            <p className="text-xs font-bold text-slate-600 mt-1">
              {isPassed
                ? 'You have passed the 80% threshold and demonstrated master-level understanding of China’s PIPL law!'
                : 'Scored under 80%. Review the chapters and case studies before attempting re-examination.'}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleRetakeExam}
              className="w-full sm:w-auto px-6 py-3 rounded-xl border-2 border-black font-black text-xs uppercase bg-slate-100 hover:bg-slate-200 text-slate-900 flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>RETAKE EXAM</span>
            </button>

            {isPassed && (
              <button
                onClick={onOpenCertificate}
                className="w-full sm:w-auto px-8 py-3 rounded-xl border-3 border-black font-black text-xs uppercase bg-emerald-500 hover:bg-emerald-600 text-white shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-center justify-center gap-2 animate-bounce"
              >
                <Award className="w-5 h-5" />
                <span>CLAIM PIPL MASTER CERTIFICATE</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
