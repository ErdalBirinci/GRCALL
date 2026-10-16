import React, { useState, useEffect } from 'react';
import { FINAL_EXAM_QUESTIONS } from '../data/examData';
import { UserProgress } from '../types';
import { comicSound } from '../utils/sound';
import { fireCelebratoryConfetti } from '../utils/confetti';
import { 
  Award, 
  Clock, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  ArrowRight,
  RotateCcw,
  Sparkles
} from 'lucide-react';

interface ExamViewerProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onNavigateToCertificate: () => void;
}

export const ExamViewer: React.FC<ExamViewerProps> = ({
  progress,
  onUpdateProgress,
  onNavigateToCertificate
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examTimerSeconds, setExamTimerSeconds] = useState(1800); // 30 min exam countdown

  useEffect(() => {
    if (examSubmitted) return;
    const timer = setInterval(() => {
      setExamTimerSeconds(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [examSubmitted]);

  const currentQuestion = FINAL_EXAM_QUESTIONS[currentQuestionIndex];

  const handleSelectAnswer = (questionId: string, optionId: string) => {
    if (examSubmitted) return;
    setUserAnswers(prev => ({ ...prev, [questionId]: optionId }));
    comicSound.playClick();
  };

  const handleSubmitExam = () => {
    setExamSubmitted(true);
    let correctCount = 0;
    FINAL_EXAM_QUESTIONS.forEach(q => {
      const selectedOptId = userAnswers[q.id];
      const opt = q.options.find(o => o.id === selectedOptId);
      if (opt && opt.isCorrect) {
        correctCount++;
      }
    });

    const finalScore = Math.round((correctCount / FINAL_EXAM_QUESTIONS.length) * 100);

    if (finalScore >= 75) {
      fireCelebratoryConfetti();
      comicSound.playFanfare();
    } else {
      comicSound.playWarning();
    }

    onUpdateProgress(prev => ({
      ...prev,
      examCompleted: true,
      examScore: finalScore,
      unlockedBadges: finalScore >= 75 && !prev.unlockedBadges.includes('iso_master') 
        ? [...prev.unlockedBadges, 'iso_master']
        : prev.unlockedBadges
    }));
  };

  const handleRetakeExam = () => {
    setUserAnswers({});
    setExamSubmitted(false);
    setExamTimerSeconds(1800);
    setCurrentQuestionIndex(0);
    comicSound.playClick();
  };

  const formatCountdown = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`;
  };

  const answeredCount = Object.keys(userAnswers).length;
  const isPassed = (progress.examScore || 0) >= 75;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Exam Header Hero */}
      <div className="rounded-2xl border-4 border-slate-900 bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 p-6 shadow-[8px_8px_0_0_#0f172a] text-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-slate-900 text-yellow-300 text-xs font-black px-3 py-1 rounded-full border border-yellow-300 uppercase tracking-widest">
              MODULE 7: CERTIFICATION EXAM
            </span>
            <span className="bg-white text-slate-900 text-xs font-bold px-2.5 py-1 rounded border border-slate-900">
              30 Questions
            </span>
            <span className="bg-white text-slate-900 text-xs font-bold px-2.5 py-1 rounded border border-slate-900">
              Passing Threshold: 75%
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black italic tracking-tight text-slate-900 drop-shadow-[1px_1px_0_#fff]">
            Official ISO/IEC 27701 Certification Exam
          </h2>
          <p className="text-sm font-bold text-slate-900/90 mt-1 max-w-2xl">
            Test your complete mastery of ISO/IEC 27701 PIMS Clauses 5, 6, 7, 8 and Annexes A & B.
          </p>
        </div>

        {/* Timer Box */}
        <div className="bg-slate-900 text-yellow-300 px-4 py-2.5 rounded-xl border-2 border-yellow-300 shadow-[3px_3px_0_0_#0f172a] flex items-center gap-2 self-start sm:self-auto">
          <Clock className="w-5 h-5 text-yellow-400 animate-spin" />
          <div>
            <div className="text-[10px] text-slate-400 uppercase">Exam Timer</div>
            <div className="text-base font-black tracking-wider">{formatCountdown(examTimerSeconds)}</div>
          </div>
        </div>
      </div>

      {/* Progress & Stepper Bar */}
      <div className="bg-white border-3 border-slate-900 p-3 rounded-xl shadow-[3px_3px_0_0_#0f172a] flex items-center justify-between gap-4">
        <div className="text-xs font-black text-slate-900">
          Question {currentQuestionIndex + 1} of {FINAL_EXAM_QUESTIONS.length}
        </div>

        <div className="flex-1 max-w-md bg-slate-200 h-3 rounded-full overflow-hidden border border-slate-900 p-0.5">
          <div 
            className="bg-yellow-400 h-full rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / FINAL_EXAM_QUESTIONS.length) * 100}%` }}
          />
        </div>

        <div className="text-xs font-bold text-slate-600">
          Answered: {answeredCount}/{FINAL_EXAM_QUESTIONS.length}
        </div>
      </div>

      {/* QUESTION DISPLAY CARD */}
      <div className="bg-white border-4 border-slate-900 rounded-2xl p-6 shadow-[6px_6px_0_0_#0f172a] space-y-6">
        <div className="border-b-2 border-slate-900 pb-3 flex items-center justify-between">
          <span className="bg-cyan-300 text-slate-900 text-xs font-black px-2.5 py-1 rounded border border-slate-900 uppercase">
            Clause Ref: {currentQuestion.clauseRef}
          </span>
          <span className="text-xs font-bold text-slate-500 uppercase">
            Difficulty: {currentQuestion.difficulty}
          </span>
        </div>

        <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
          {currentQuestionIndex + 1}. {currentQuestion.question}
        </h3>

        <div className="space-y-3">
          {currentQuestion.options.map(opt => {
            const isSelected = userAnswers[currentQuestion.id] === opt.id;
            let btnStyle = 'bg-slate-50 hover:bg-yellow-100 text-slate-900';

            if (examSubmitted) {
              if (opt.isCorrect) {
                btnStyle = 'bg-emerald-300 text-slate-900 font-black border-emerald-900';
              } else if (isSelected && !opt.isCorrect) {
                btnStyle = 'bg-rose-300 text-slate-900 font-bold border-rose-900';
              }
            } else if (isSelected) {
              btnStyle = 'bg-yellow-400 text-slate-900 font-extrabold ring-2 ring-slate-900';
            }

            return (
              <div key={opt.id} className="space-y-1">
                <button
                  onClick={() => handleSelectAnswer(currentQuestion.id, opt.id)}
                  disabled={examSubmitted}
                  className={`w-full text-left p-4 rounded-xl border-2 border-slate-900 text-xs sm:text-sm transition-all shadow-[2px_2px_0_0_#0f172a] ${btnStyle}`}
                >
                  {opt.text}
                </button>

                {examSubmitted && isSelected && (
                  <div className="text-xs font-semibold p-2.5 bg-yellow-50 border border-slate-900 rounded text-slate-900">
                    <strong>Explanation:</strong> {opt.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Question Stepper Buttons */}
        <div className="flex justify-between items-center pt-4 border-t-2 border-slate-900">
          <button
            onClick={() => {
              setCurrentQuestionIndex(prev => Math.max(0, prev - 1));
              comicSound.playClick();
            }}
            disabled={currentQuestionIndex === 0}
            className="bg-slate-200 disabled:opacity-50 text-slate-900 font-bold text-xs px-4 py-2 rounded-lg border-2 border-slate-900"
          >
            ← Previous Question
          </button>

          {currentQuestionIndex < FINAL_EXAM_QUESTIONS.length - 1 ? (
            <button
              onClick={() => {
                setCurrentQuestionIndex(prev => prev + 1);
                comicSound.playClick();
              }}
              className="bg-cyan-400 text-slate-900 font-black text-xs px-5 py-2.5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a]"
            >
              Next Question →
            </button>
          ) : (
            !examSubmitted && (
              <button
                onClick={handleSubmitExam}
                disabled={answeredCount < FINAL_EXAM_QUESTIONS.length}
                className="bg-rose-500 hover:bg-rose-400 disabled:opacity-50 text-white font-black text-sm px-8 py-3 rounded-xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a]"
              >
                Submit Exam ({answeredCount}/{FINAL_EXAM_QUESTIONS.length})
              </button>
            )
          )}
        </div>
      </div>

      {/* EXAM RESULTS BANNER */}
      {examSubmitted && (
        <div className={`p-6 rounded-2xl border-4 border-slate-900 shadow-[8px_8px_0_0_#0f172a] ${
          isPassed ? 'bg-emerald-300 text-slate-900' : 'bg-rose-300 text-slate-900'
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-6 h-6 text-slate-900" />
                <h3 className="text-2xl font-black uppercase">
                  {isPassed ? 'CERTIFICATION EXAM PASSED!' : 'EXAM ATTEMPT COMPLETE'}
                </h3>
              </div>
              <p className="text-sm font-bold">
                Your Final Score: <strong className="text-lg">{progress.examScore}%</strong> (Passing score: 75%)
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleRetakeExam}
                className="bg-white hover:bg-slate-100 text-slate-900 font-black text-xs px-4 py-2.5 rounded-xl border-2 border-slate-900 flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Exam</span>
              </button>

              {isPassed && (
                <button
                  onClick={() => {
                    comicSound.playFanfare();
                    onNavigateToCertificate();
                  }}
                  className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black text-sm px-6 py-3 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] flex items-center gap-2 animate-bounce"
                >
                  <Award className="w-5 h-5" />
                  <span>Claim Official ISO 27701 Certificate →</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
