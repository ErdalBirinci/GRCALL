import React, { useState, useEffect } from 'react';
import { X, Award, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { ISO_MODULES } from '../data/modulesData';

interface FinalExamModalProps {
  onClose: () => void;
  onPassExam: (score: number) => void;
}

export const FinalExamModal: React.FC<FinalExamModalProps> = ({ onClose, onPassExam }) => {
  // Extract 30 random or curated questions across all modules
  const allQuestions = ISO_MODULES.flatMap((m) => m.quiz);
  // Pick 30 deterministic questions
  const examQuestions = allQuestions.slice(0, 30);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes in seconds
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (isSubmitted) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isSubmitted]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleSelectOption = (optIdx: number) => {
    setSelectedAnswers({ ...selectedAnswers, [currentIndex]: optIdx });
  };

  const handleSubmitExam = () => {
    let correctCount = 0;
    examQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        correctCount++;
      }
    });
    const finalPct = Math.round((correctCount / examQuestions.length) * 100);
    setScore(finalPct);
    setIsSubmitted(true);
    if (finalPct >= 75) {
      onPassExam(finalPct);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] max-w-3xl w-full p-6 md:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-500 text-white font-black w-10 h-10 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center hover:bg-red-600"
        >
          <X className="w-6 h-6 stroke-[3]" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="flex justify-between items-center mb-6 border-b-2 border-black pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-amber-400 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-2xl">
                  🎓
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-black">ISO 45001 Certification Exam</h3>
                  <p className="text-xs font-bold text-gray-600">Question {currentIndex + 1} of 30</p>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-black text-amber-400 px-4 py-2 border-3 border-black rounded-xl font-black text-sm shadow-[3px_3px_0px_0px_rgba(255,255,255,1)]">
                <Clock className="w-4 h-4" /> {formatTime(timeLeft)}
              </div>
            </div>

            <div className="bg-amber-50 border-4 border-black rounded-2xl p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] mb-6">
              <span className="bg-black text-white px-3 py-1 rounded font-black text-xs uppercase mb-3 inline-block">
                {examQuestions[currentIndex].clauseRef}
              </span>
              <h4 className="text-lg font-black text-black mb-4">
                {examQuestions[currentIndex].question}
              </h4>

              <div className="space-y-3">
                {examQuestions[currentIndex].options.map((opt, optIdx) => (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full text-left p-4 border-3 border-black rounded-xl font-bold text-sm transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                      selectedAnswers[currentIndex] === optIdx
                        ? 'bg-amber-400 text-black translate-x-1 translate-y-1 shadow-none'
                        : 'bg-white hover:bg-gray-50'
                    }`}
                  >
                    <span className="font-black mr-2">[{String.fromCharCode(65 + optIdx)}]</span> {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center">
              <button
                onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
                disabled={currentIndex === 0}
                className="px-6 py-3 font-black border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] bg-white disabled:opacity-40"
              >
                ← PREV
              </button>

              {currentIndex < examQuestions.length - 1 ? (
                <button
                  onClick={() => setCurrentIndex(currentIndex + 1)}
                  className="px-6 py-3 font-black bg-amber-400 hover:bg-amber-500 text-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  NEXT →
                </button>
              ) : (
                <button
                  onClick={handleSubmitExam}
                  className="px-6 py-3 font-black bg-emerald-400 hover:bg-emerald-500 text-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-bounce"
                >
                  SUBMIT CERTIFICATION EXAM 🏆
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-6 space-y-6">
            <div className={`w-24 h-24 border-4 border-black rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-5xl mx-auto ${
              score >= 75 ? 'bg-emerald-400' : 'bg-red-400'
            }`}>
              {score >= 75 ? '🏆' : '⚠️'}
            </div>

            <h3 className="text-3xl font-black text-black">
              {score >= 75 ? 'Congratulations! Exam Passed!' : 'Exam Not Passed (Minimum 75% Required)'}
            </h3>

            <div className="text-5xl font-black text-amber-600">
              {score}%
            </div>

            <p className="text-sm font-bold text-gray-700 max-w-md mx-auto">
              {score >= 75
                ? 'You have successfully demonstrated comprehensive mastery of ISO 45001 Clauses 4 through 10. Your official certificate has been unlocked!'
                : 'Review the module theory and quiz explanations and try the certification exam again to achieve your passing grade of 75%.'}
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={onClose}
                className="px-8 py-4 bg-black text-amber-400 font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:bg-gray-800"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
