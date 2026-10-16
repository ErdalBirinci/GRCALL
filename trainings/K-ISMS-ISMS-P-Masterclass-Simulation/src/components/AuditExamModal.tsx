import React, { useState } from 'react';
import { StoryPanel } from './StoryPanel';
import { QUESTION_BANK } from '../data/simulationData';
import { Award, CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { CertificateModal } from './CertificateModal';
import { UserProgress } from '../types';

interface AuditExamModalProps {
  progress: UserProgress;
  onUpdateProgress: (newScore: number, examPassed: boolean, examScore: number) => void;
}

export const AuditExamModal: React.FC<AuditExamModalProps> = ({ progress, onUpdateProgress }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  const questions = QUESTION_BANK;
  const currentQ = questions[currentIndex];

  const handleSelectOption = (optId: string) => {
    if (submitted) return;
    setSelectedAnswers({ ...selectedAnswers, [currentQ.id]: optId });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setSubmitted(true);
      // Calculate score
      let correctCount = 0;
      questions.forEach((q) => {
        const selectedOpt = selectedAnswers[q.id];
        const correctOpt = q.options.find((o) => o.isCorrect);
        if (selectedOpt && correctOpt && selectedOpt === correctOpt.id) {
          correctCount++;
        }
      });
      const percentage = Math.round((correctCount / questions.length) * 100);
      const passed = percentage >= 80;
      onUpdateProgress(correctCount * 50, passed, percentage);
    }
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
  };

  // Calculate current score if submitted
  let correctCount = 0;
  questions.forEach((q) => {
    const selectedOpt = selectedAnswers[q.id];
    const correctOpt = q.options.find((o) => o.isCorrect);
    if (selectedOpt && correctOpt && selectedOpt === correctOpt.id) {
      correctCount++;
    }
  });
  const percentage = Math.round((correctCount / questions.length) * 100);
  const passed = percentage >= 80;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <StoryPanel title="KISA Official Certification Audit Exam Simulator (최종 인증 심사 시뮬레이션)" soundEffect="*FINAL-BOSS*">
        {!submitted ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between text-xs font-black text-zinc-500 uppercase tracking-widest border-b-2 border-zinc-200 dark:border-zinc-700 pb-3">
              <span>Question {currentIndex + 1} of {questions.length}</span>
              <span>Passing Score: 80% Required</span>
            </div>

            <div className="space-y-3">
              <span className="bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-200 text-xs font-bold px-2.5 py-1 rounded border border-indigo-300 inline-block">
                Reference: {currentQ.codeReference}
              </span>
              <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                {currentQ.question}
              </h3>
            </div>

            <div className="space-y-3">
              {currentQ.options.map((opt) => {
                const isSelected = selectedAnswers[currentQ.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 font-bold text-sm transition-all flex items-center justify-between shadow-[2px_2px_0px_#18181b] ${
                      isSelected
                        ? 'bg-yellow-300 border-zinc-900 text-zinc-900 translate-y-0.5 shadow-none'
                        : 'bg-white dark:bg-zinc-800 border-zinc-900 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-yellow-50'
                    }`}
                  >
                    <span>{opt.text}</span>
                    {isSelected && <span className="text-indigo-600 font-black">✔</span>}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={handleNext}
                disabled={!selectedAnswers[currentQ.id]}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-black rounded-xl border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] transition-all text-sm uppercase tracking-wide flex items-center gap-2"
              >
                <span>{currentIndex === questions.length - 1 ? 'Submit Audit Exam' : 'Next Question'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-6 py-6">
            <div className={`inline-block p-4 rounded-2xl border-3 border-zinc-900 shadow-[4px_4px_0px_#18181b] text-4xl ${passed ? 'bg-emerald-300 text-emerald-900' : 'bg-rose-300 text-rose-900'}`}>
              {passed ? '🏆' : '⚠️'}
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-100">
                {passed ? 'Congratulations! You Passed the K-ISMS-P Exam!' : 'Exam Not Passed. Review & Try Again!'}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 font-medium">
                Your Score: <strong className="text-indigo-600 text-lg">{percentage}%</strong> ({correctCount} / {questions.length} correct)
              </p>
            </div>

            {passed ? (
              <div className="space-y-4 pt-2">
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  You have demonstrated expert mastery of K-ISMS (16 management + 64 protection) and PIPA personal information protection criteria.
                </p>
                <button
                  onClick={() => setShowCertificate(true)}
                  className="px-8 py-4 bg-yellow-400 hover:bg-yellow-500 text-zinc-900 font-black rounded-xl border-3 border-zinc-900 shadow-[4px_4px_0px_#18181b] transition-all text-base uppercase tracking-wide flex items-center justify-center gap-2 mx-auto"
                >
                  <Award className="w-5 h-5" /> View Official Master Certificate
                </button>
              </div>
            ) : (
              <button
                onClick={handleRestart}
                className="px-6 py-3 bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 text-zinc-900 dark:text-zinc-100 font-black rounded-xl border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] transition-all text-sm uppercase tracking-wide flex items-center gap-2 mx-auto"
              >
                <RotateCcw className="w-4 h-4" /> Retry Exam
              </button>
            )}
          </div>
        )}
      </StoryPanel>

      {showCertificate && <CertificateModal progress={progress} onClose={() => setShowCertificate(false)} />}
    </div>
  );
};
