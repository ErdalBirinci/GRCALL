import React, { useState, useEffect } from 'react';
import { FINAL_EXAM_QUESTIONS } from '../data/simulationData';
import { Award, Clock, CheckCircle2, XCircle, ArrowRight, X } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ExamModalProps {
  onClose: () => void;
  onPassExam: (score: number) => void;
}

export const ExamModal: React.FC<ExamModalProps> = ({
  onClose,
  onPassExam
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (optIdx: number) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [currentIndex]: optIdx }));
  };

  const handleSubmitExam = () => {
    setSubmitted(true);
    const score = FINAL_EXAM_QUESTIONS.filter((q, idx) => answers[idx] === q.correctIndex).length;
    const percentage = Math.round((score / FINAL_EXAM_QUESTIONS.length) * 100);
    if (percentage >= 80) {
      confetti({ particleCount: 150, spread: 90, origin: { y: 0.5 } });
      onPassExam(percentage);
    }
  };

  const correctCount = FINAL_EXAM_QUESTIONS.filter((q, idx) => answers[idx] === q.correctIndex).length;
  const percentage = Math.round((correctCount / FINAL_EXAM_QUESTIONS.length) * 100);
  const passed = percentage >= 80;

  const currentQ = FINAL_EXAM_QUESTIONS[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-amber-50 border-4 border-black rounded-2xl shadow-[10px_10px_0_0_#000] max-w-3xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b-3 border-black pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-500 border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0_0_#000]">
              <Award className="w-6 h-6 text-white stroke-[2.5]" />
            </div>
            <div>
              <span className="bg-black text-yellow-300 font-black text-xs px-2 py-0.5 uppercase tracking-wider">
                ISO 14064 MASTER CERTIFICATION EXAM
              </span>
              <h2 className="text-xl font-black text-black uppercase">
                Final Board Evaluation
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {!submitted && (
              <div className="bg-white border-2 border-black px-3 py-1 rounded-md font-black text-sm shadow-[2px_2px_0_0_#000] flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-rose-600" />
                {formatTime(timeLeft)}
              </div>
            )}
            <button
              onClick={onClose}
              className="p-2 bg-white hover:bg-gray-100 border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000]"
            >
              <X className="w-5 h-5 text-black" />
            </button>
          </div>
        </div>

        {!submitted ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between text-xs font-black">
              <span>QUESTION {currentIndex + 1} OF {FINAL_EXAM_QUESTIONS.length}</span>
              <span className="text-gray-600">Passing Score: 80% (16/20)</span>
            </div>

            <div className="bg-white border-3 border-black p-5 rounded-xl shadow-[4px_4px_0_0_#000]">
              <h3 className="text-lg sm:text-xl font-black text-black mb-4">
                {currentQ.question}
              </h3>

              <div className="space-y-3">
                {currentQ.options.map((opt, oIdx) => {
                  const isSelected = answers[currentIndex] === oIdx;
                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleSelectOption(oIdx)}
                      className={`w-full text-left p-4 border-3 rounded-xl shadow-[3px_3px_0_0_#000] transition-all flex items-center justify-between font-bold text-sm sm:text-base ${
                        isSelected 
                          ? 'bg-yellow-300 border-black translate-x-[-2px] translate-y-[-2px]' 
                          : 'bg-white hover:bg-gray-50 border-black'
                      }`}
                    >
                      <span>{opt}</span>
                      <div className={`w-6 h-6 rounded-full border-2 border-black flex items-center justify-center shrink-0 ${isSelected ? 'bg-black text-yellow-300' : 'bg-white'}`}>
                        {isSelected ? '✓' : ''}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between pt-4">
              <button
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex(prev => prev - 1)}
                className={`font-black px-5 py-2.5 border-2 border-black rounded-lg text-sm shadow-[2px_2px_0_0_#000] uppercase ${
                  currentIndex === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-gray-50'
                }`}
              >
                ← Previous
              </button>

              <div className="flex gap-2">
                {currentIndex + 1 < FINAL_EXAM_QUESTIONS.length ? (
                  <button
                    onClick={() => setCurrentIndex(prev => prev + 1)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-black font-black px-6 py-2.5 border-3 border-black rounded-lg shadow-[3px_3px_0_0_#000] uppercase text-sm flex items-center gap-1"
                  >
                    Next <ArrowRight className="w-4 h-4 stroke-[3]" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmitExam}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white font-black px-8 py-2.5 border-3 border-black rounded-lg shadow-[3px_3px_0_0_#000] uppercase text-sm flex items-center gap-1"
                  >
                    Submit Exam 🚀
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-center py-4">
            <div className={`w-20 h-20 mx-auto border-3 border-black rounded-2xl flex items-center justify-center text-4xl shadow-[4px_4px_0_0_#000] ${
              passed ? 'bg-emerald-300' : 'bg-rose-300'
            }`}>
              {passed ? '🏆' : '📚'}
            </div>

            <div>
              <h3 className="text-2xl font-black uppercase text-black">
                {passed ? 'Congratulations! ISO 14064 Master Certified!' : 'Exam Not Passed. Keep Studying!'}
              </h3>
              <p className="text-lg font-bold mt-2 text-gray-800">
                Your Score: <span className="text-xl font-black">{correctCount} / {FINAL_EXAM_QUESTIONS.length} ({percentage}%)</span>
              </p>
              <p className="text-xs font-semibold text-gray-600 mt-1">
                {passed ? 'You have successfully unlocked the official ISO 14064 Master Certificate!' : 'You need at least 80% (16/20 correct) to pass. Review the chapters and try again!'}
              </p>
            </div>

            <div className="flex justify-center gap-4 pt-4">
              {passed ? (
                <button
                  onClick={onClose}
                  className="bg-yellow-400 hover:bg-yellow-500 text-black font-black px-8 py-3 border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] uppercase text-base"
                >
                  View My Certificate 📜
                </button>
              ) : (
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setAnswers({});
                    setCurrentIndex(0);
                    setTimeLeft(1800);
                  }}
                  className="bg-yellow-400 hover:bg-yellow-500 text-black font-black px-8 py-3 border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] uppercase text-base"
                >
                  Retry Exam 🔄
                </button>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
