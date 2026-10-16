import React, { useState } from 'react';
import { FINAL_EXAM_QUESTIONS } from '../data/exam';
import { Award, GraduationCap, CheckCircle, XCircle, RefreshCw, ArrowRight } from 'lucide-react';
import { playSuccessChime, playErrorBuzzer, playComicPop, playBadgeUnlockSound } from '../utils/audio';

interface ExamViewProps {
  userName: string;
  onCompleteExam: (score: number) => void;
  isExamCompleted: boolean;
  examScore: number;
  onGoToCertificate: () => void;
}

export const ExamView: React.FC<ExamViewProps> = ({
  userName,
  onCompleteExam,
  isExamCompleted,
  examScore,
  onGoToCertificate,
}) => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isExamSubmitted, setIsExamSubmitted] = useState<boolean>(isExamCompleted);
  const [finalScore, setFinalScore] = useState<number>(examScore || 0);

  const question = FINAL_EXAM_QUESTIONS[currentQuestionIdx];

  const handleSelectOption = (optionId: string) => {
    if (isExamSubmitted) return;
    setUserAnswers((prev) => ({ ...prev, [question.id]: optionId }));
    playComicPop();
  };

  const handleSubmitExam = () => {
    let correctCount = 0;
    FINAL_EXAM_QUESTIONS.forEach((q) => {
      const selected = userAnswers[q.id];
      const correctOpt = q.options.find((o) => o.isCorrect);
      if (selected && correctOpt && selected === correctOpt.id) {
        correctCount++;
      }
    });

    const scorePct = Math.round((correctCount / FINAL_EXAM_QUESTIONS.length) * 100);
    setFinalScore(scorePct);
    setIsExamSubmitted(true);

    if (scorePct >= 75) {
      playBadgeUnlockSound();
    } else {
      playErrorBuzzer();
    }

    onCompleteExam(scorePct);
  };

  const isPassed = finalScore >= 75;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-8">
      {/* Header Banner */}
      <div className="bg-emerald-400 p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-block bg-black text-emerald-300 font-mono font-black text-xs uppercase px-3 py-1 rounded-md border border-black mb-2">
              ISO 9001:2015 CERTIFICATION EXAM • 20 QUESTIONS
            </div>
            <h2 className="text-2xl md:text-4xl font-black text-black tracking-tight leading-none uppercase">
              LEAD AUDITOR MASTERY EXAM
            </h2>
            <p className="text-sm md:text-base font-bold text-gray-900 mt-1">
              Demonstrate comprehensive ISO 9001 competence across all clauses (75% passing threshold).
            </p>
          </div>
          {isExamSubmitted && (
            <div className="bg-white text-black p-4 rounded-2xl border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-black text-center">
              <p className="text-xs uppercase text-gray-600">FINAL SCORE</p>
              <p className="text-3xl text-emerald-600">{finalScore}%</p>
              <p className="text-[10px] uppercase">{isPassed ? '🎓 PASSED!' : '❌ RETRY NEEDED'}</p>
            </div>
          )}
        </div>
      </div>

      {!isExamSubmitted ? (
        <div className="bg-white p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-black uppercase text-gray-800">
              <span>Question {currentQuestionIdx + 1} of {FINAL_EXAM_QUESTIONS.length}</span>
              <span>{Math.round(((currentQuestionIdx + 1) / FINAL_EXAM_QUESTIONS.length) * 100)}% Answered</span>
            </div>
            <div className="w-full bg-gray-200 h-3 rounded-full border-2 border-black overflow-hidden">
              <div
                className="bg-amber-400 h-full transition-all"
                style={{ width: `${((currentQuestionIdx + 1) / FINAL_EXAM_QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Box */}
          <div className="bg-slate-50 p-6 rounded-2xl border-3 border-black space-y-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-black text-base md:text-xl text-black leading-relaxed">
                {currentQuestionIdx + 1}. {question.question}
              </h3>
              <span className="font-mono text-[10px] bg-black text-yellow-300 font-bold px-2.5 py-1 rounded border border-black shrink-0">
                {question.clauseRef}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 pt-2">
              {question.options.map((opt) => {
                const isSelected = userAnswers[question.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 text-xs md:text-sm transition-all flex items-start gap-3 ${
                      isSelected
                        ? 'bg-amber-300 text-black border-black font-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] scale-[1.01]'
                        : 'bg-white text-gray-800 border-gray-300 hover:bg-amber-100'
                    }`}
                  >
                    <span className="font-mono font-black text-xs uppercase bg-black text-white px-2 py-0.5 rounded">
                      [{opt.id}]
                    </span>
                    <span className="flex-1">{opt.text}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Exam Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-black">
            <button
              onClick={() => {
                if (currentQuestionIdx > 0) setCurrentQuestionIdx((prev) => prev - 1);
              }}
              disabled={currentQuestionIdx === 0}
              className={`px-4 py-2 rounded-xl font-black text-xs uppercase border-2 border-black ${
                currentQuestionIdx > 0
                  ? 'bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-amber-100'
                  : 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
              }`}
            >
              Previous
            </button>

            {currentQuestionIdx < FINAL_EXAM_QUESTIONS.length - 1 ? (
              <button
                onClick={() => {
                  setCurrentQuestionIdx((prev) => prev + 1);
                }}
                className="px-6 py-2.5 bg-amber-400 text-black font-black text-xs uppercase rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:scale-105 transition-transform"
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={handleSubmitExam}
                disabled={Object.keys(userAnswers).length < FINAL_EXAM_QUESTIONS.length}
                className={`px-8 py-3 rounded-xl font-black text-sm uppercase tracking-wider border-3 border-black transition-transform ${
                  Object.keys(userAnswers).length >= FINAL_EXAM_QUESTIONS.length
                    ? 'bg-emerald-400 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-105 animate-pulse'
                    : 'bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed'
                }`}
              >
                Submit Exam ({Object.keys(userAnswers).length}/20)
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Exam Summary & Review Card */
        <div className="bg-white p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <div
            className={`p-6 rounded-2xl border-3 border-black text-center space-y-3 ${
              isPassed ? 'bg-emerald-300 text-black' : 'bg-rose-300 text-black'
            }`}
          >
            <div className="text-4xl">{isPassed ? '🏆' : '⚠️'}</div>
            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
              {isPassed ? 'CONGRATULATIONS! CERTIFIED MASTER AUDITOR' : 'EXAM RETRY REQUIRED'}
            </h3>
            <p className="text-base font-bold">
              Your Final Score: <span className="text-2xl font-black">{finalScore}%</span> (Passing score: 75%)
            </p>

            {isPassed && (
              <button
                onClick={onGoToCertificate}
                className="mt-4 px-8 py-3 bg-black text-yellow-300 font-black text-sm uppercase rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:scale-105 transition-transform inline-flex items-center gap-2"
              >
                <GraduationCap className="w-5 h-5" />
                <span>Claim Official ISO 9001 Certificate</span>
              </button>
            )}
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => {
                setIsExamSubmitted(false);
                setUserAnswers({});
                setCurrentQuestionIdx(0);
              }}
              className="px-6 py-2.5 bg-slate-200 hover:bg-amber-300 text-black font-black text-xs uppercase rounded-xl border-2 border-black flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Retake Certification Exam</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
