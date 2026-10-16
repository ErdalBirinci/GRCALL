import React, { useState } from 'react';
import { EXAM_QUESTIONS } from '../data/examQuestions';
import { soundEffects } from '../utils/soundEffects';
import { CheckCircle2, XCircle, Award, ShieldCheck, ArrowRight, RotateCcw, FileCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface FinalBossAuditProps {
  userName: string;
  onPassExam: (score: { correct: number; total: number; percentage: number; passed: boolean; date: string }) => void;
  onOpenCertificate: () => void;
}

export const FinalBossAudit: React.FC<FinalBossAuditProps> = ({
  userName,
  onPassExam,
  onOpenCertificate
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedOptionKey, setSelectedOptionKey] = useState<string | null>(null);

  const currentQ = EXAM_QUESTIONS[currentIndex];

  const handleSelectOption = (key: string) => {
    setSelectedOptionKey(key);
    setUserAnswers(prev => ({ ...prev, [currentQ.id]: key }));
  };

  const handleNextQuestion = () => {
    soundEffects.playPop();
    if (currentIndex < EXAM_QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOptionKey(userAnswers[EXAM_QUESTIONS[currentIndex + 1]?.id] || null);
    } else {
      // Complete Exam Evaluation!
      let correctCount = 0;
      EXAM_QUESTIONS.forEach(q => {
        const chosenKey = userAnswers[q.id];
        const correctOpt = q.options.find(o => o.isCorrect);
        if (chosenKey === correctOpt?.key) {
          correctCount++;
        }
      });

      const percentage = Math.round((correctCount / EXAM_QUESTIONS.length) * 100);
      const passed = percentage >= 80;

      if (passed) {
        soundEffects.playBadgeUnlock();
        confetti({
          particleCount: 120,
          spread: 90,
          origin: { y: 0.5 }
        });
      } else {
        soundEffects.playViolation();
      }

      setIsSubmitted(true);
      onPassExam({
        correct: correctCount,
        total: EXAM_QUESTIONS.length,
        percentage,
        passed,
        date: new Date().toLocaleDateString('en-CA')
      });
    }
  };

  const calculateFinalStats = () => {
    let correctCount = 0;
    EXAM_QUESTIONS.forEach(q => {
      const chosenKey = userAnswers[q.id];
      const correctOpt = q.options.find(o => o.isCorrect);
      if (chosenKey === correctOpt?.key) {
        correctCount++;
      }
    });
    const percentage = Math.round((correctCount / EXAM_QUESTIONS.length) * 100);
    return { correctCount, percentage, passed: percentage >= 80 };
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      
      {/* Audit Banner */}
      <div className="bg-gradient-to-r from-yellow-300 via-rose-300 to-yellow-400 border-4 border-black p-6 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="bg-black text-yellow-300 font-mono text-xs px-2.5 py-1 rounded font-black uppercase tracking-wider">
              OFFICE OF THE PRIVACY COMMISSIONER OF CANADA
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black mt-1">
              Episode 6: The OPC Compliance Boss Audit
            </h2>
            <p className="text-xs md:text-sm font-bold text-gray-800">
              Inspector Sterling is evaluating Apex Global. Pass with 80%+ (12/15) to earn your Official PIPEDA Master Certification!
            </p>
          </div>

          <div className="bg-white border-2 border-black p-3 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-center">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-600 block">
              AUDIT PROGRESS
            </span>
            <span className="font-mono font-black text-base text-black">
              Q{currentIndex + 1} / {EXAM_QUESTIONS.length}
            </span>
          </div>
        </div>
      </div>

      {!isSubmitted ? (
        /* Active Exam Question Box */
        <div className="bg-white border-4 border-black rounded-2xl p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
          
          <div className="flex items-center justify-between border-b-2 border-black pb-3">
            <span className="bg-black text-white text-xs font-mono px-2.5 py-1 rounded font-bold uppercase">
              QUESTION {currentQ.id} OF 15
            </span>
            <span className="text-xs font-extrabold text-black bg-yellow-200 px-2 py-1 rounded border border-black">
              {currentQ.principle}
            </span>
          </div>

          <div className="space-y-2">
            <div className="bg-gray-50 border-2 border-black p-4 rounded-xl text-xs sm:text-sm font-semibold text-gray-900 leading-relaxed shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <strong className="block font-black text-black uppercase tracking-wide mb-1">
                CORPORATE SCENARIO:
              </strong>
              {currentQ.scenario}
            </div>

            <h3 className="text-sm sm:text-base font-extrabold text-black pt-2">
              {currentQ.question}
            </h3>
          </div>

          {/* Options List */}
          <div className="space-y-3">
            {currentQ.options.map((opt) => {
              const isSelected = selectedOptionKey === opt.key;
              return (
                <button
                  key={opt.key}
                  onClick={() => handleSelectOption(opt.key)}
                  className={`w-full text-left p-4 rounded-xl border-3 border-black font-bold text-xs sm:text-sm transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                    isSelected ? 'bg-yellow-300 text-black border-black font-black scale-[1.01]' : 'bg-white hover:bg-gray-50 text-black'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-black text-white font-mono font-black flex items-center justify-center shrink-0 text-xs">
                      {opt.key}
                    </span>
                    <span className="flex-1 leading-snug">{opt.text}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-black">
            <button
              disabled={currentIndex === 0}
              onClick={() => {
                soundEffects.playPageFlip();
                setCurrentIndex(prev => prev - 1);
                setSelectedOptionKey(userAnswers[EXAM_QUESTIONS[currentIndex - 1]?.id] || null);
              }}
              className={`px-4 py-2 rounded-xl border-2 border-black text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                currentIndex === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-gray-100 text-black'
              }`}
            >
              ← Previous
            </button>

            <button
              disabled={!selectedOptionKey}
              onClick={handleNextQuestion}
              className={`px-6 py-3 rounded-xl border-3 border-black text-xs font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 transition-all ${
                !selectedOptionKey 
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed' 
                  : 'bg-yellow-400 hover:bg-yellow-300 text-black active:translate-x-0.5 active:translate-y-0.5'
              }`}
            >
              <span>{currentIndex === EXAM_QUESTIONS.length - 1 ? 'SUBMIT AUDIT EXAM' : 'NEXT QUESTION'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      ) : (
        /* Exam Score & Final Certificate Screen */
        <div className="bg-white border-4 border-black rounded-2xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center space-y-6">
          {(() => {
            const stats = calculateFinalStats();
            return (
              <>
                <div className={`inline-block p-4 rounded-full border-4 border-black text-5xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                  stats.passed ? 'bg-yellow-300' : 'bg-rose-300'
                }`}>
                  {stats.passed ? '🏆' : '⚠️'}
                </div>

                <div>
                  <h3 className="text-3xl font-black text-black">
                    {stats.passed ? 'OPC AUDIT PASSED WITH HONORS!' : 'AUDIT RE-EXAMINATION REQUIRED'}
                  </h3>
                  <p className="text-sm font-bold text-gray-700 mt-2">
                    Your Score: <span className="text-xl font-black text-black">{stats.correctCount} / {EXAM_QUESTIONS.length} ({stats.percentage}%)</span>
                  </p>
                </div>

                {stats.passed ? (
                  <div className="bg-emerald-50 border-3 border-black p-6 rounded-2xl max-w-lg mx-auto shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
                    <ShieldCheck className="w-12 h-12 text-emerald-700 mx-auto" />
                    <h4 className="font-extrabold text-base text-black uppercase">
                      OFFICIAL PIPEDA COMPLIANCE CERTIFICATION EARNED
                    </h4>
                    <p className="text-xs text-gray-800 font-medium leading-relaxed">
                      Congratulations! You demonstrated total operational mastery of Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA).
                    </p>
                    <button
                      onClick={onOpenCertificate}
                      className="w-full bg-yellow-400 hover:bg-yellow-300 text-black border-3 border-black p-3.5 rounded-xl font-black text-xs uppercase tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-2"
                    >
                      <Award className="w-5 h-5 text-black" />
                      <span>VIEW & PRINT OFFICIAL CERTIFICATE</span>
                    </button>
                  </div>
                ) : (
                  <div className="bg-rose-50 border-2 border-black p-4 rounded-xl max-w-md mx-auto text-xs text-rose-950 font-semibold space-y-3">
                    <p>You need 80% (12 correct questions) to pass Inspector Sterling’s audit. Review the 10 Principles in the Explorer deck and retry!</p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setCurrentIndex(0);
                        setUserAnswers({});
                        setSelectedOptionKey(null);
                      }}
                      className="bg-black text-white hover:bg-gray-800 border-2 border-black px-4 py-2 rounded-xl font-bold flex items-center gap-2 mx-auto"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>RETRY OPC AUDIT</span>
                    </button>
                  </div>
                )}
              </>
            );
          })()}
        </div>
      )}

    </div>
  );
};
