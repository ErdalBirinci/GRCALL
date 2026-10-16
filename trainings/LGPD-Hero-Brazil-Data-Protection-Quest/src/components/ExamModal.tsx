import React, { useState } from 'react';
import { X, Award, CheckCircle2, ChevronRight, AlertCircle, Trophy } from 'lucide-react';
import { UserProfile } from '../types';
import { EXAM_QUESTIONS } from '../data/lgpdData';
import { soundFX } from '../utils/sound';
import confetti from 'canvas-confetti';

interface ExamModalProps {
  user: UserProfile;
  onClose: () => void;
  onPassExam: (score: number) => void;
  onViewCertificate: () => void;
}

export const ExamModal: React.FC<ExamModalProps> = ({
  user,
  onClose,
  onPassExam,
  onViewCertificate,
}) => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [scorePercentage, setScorePercentage] = useState(0);

  const question = EXAM_QUESTIONS[currentQIndex];

  const handleSelectOption = (optionIndex: number) => {
    soundFX.playClick();
    setAnswers(prev => ({ ...prev, [currentQIndex]: optionIndex }));
  };

  const handleNext = () => {
    soundFX.playClick();
    if (currentQIndex < EXAM_QUESTIONS.length - 1) {
      setCurrentQIndex(prev => prev + 1);
    } else {
      // Calculate score
      let correctCount = 0;
      EXAM_QUESTIONS.forEach((q, idx) => {
        if (answers[idx] === q.correctIndex) {
          correctCount++;
        }
      });
      const pct = Math.round((correctCount / EXAM_QUESTIONS.length) * 100);
      setScorePercentage(pct);
      setIsSubmitted(true);

      if (pct >= 80) {
        soundFX.playTriumphant();
        onPassExam(pct);
        confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.5 }
        });
      } else {
        soundFX.playIncorrect();
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-2xl w-full max-w-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex flex-col overflow-hidden max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-yellow-400 border-b-4 border-black p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <Award className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-black text-black font-mono uppercase">Certified DPO Master Exam</h2>
              <p className="text-xs font-bold text-gray-800">LGPD Law 13.709 Official Certification Assessment</p>
            </div>
          </div>
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="w-10 h-10 bg-white hover:bg-rose-200 border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>

        {/* Content */}
        {!isSubmitted ? (
          <div className="p-6 space-y-6 overflow-y-auto flex-1">
            <div className="flex items-center justify-between text-xs font-black uppercase text-gray-700 bg-white border-2 border-black p-3 rounded-xl shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <span>Question {currentQIndex + 1} of {EXAM_QUESTIONS.length}</span>
              <span className="text-indigo-600">Passing Score: 80%</span>
            </div>

            <h3 className="text-lg md:text-xl font-black text-black font-mono leading-relaxed">
              {question.question}
            </h3>

            <div className="space-y-3">
              {question.options.map((opt, oIdx) => {
                const isSelected = answers[currentQIndex] === oIdx;
                return (
                  <button
                    key={oIdx}
                    onClick={() => handleSelectOption(oIdx)}
                    className={`w-full text-left p-4 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] font-bold text-sm md:text-base transition-all flex items-center gap-3 cursor-pointer ${
                      isSelected ? 'bg-yellow-300 text-black font-black' : 'bg-white hover:bg-amber-100 text-black'
                    }`}
                  >
                    <span className={`w-7 h-7 rounded-lg border-2 border-black flex items-center justify-center text-xs shrink-0 font-black ${
                      isSelected ? 'bg-black text-yellow-300' : 'bg-amber-100 text-black'
                    }`}>
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 flex justify-end">
              <button
                disabled={answers[currentQIndex] === undefined}
                onClick={handleNext}
                className={`px-6 py-3 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] font-black uppercase text-sm flex items-center gap-2 transition-all ${
                  answers[currentQIndex] !== undefined ? 'bg-yellow-400 hover:bg-yellow-300 text-black cursor-pointer' : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                <span>{currentQIndex < EXAM_QUESTIONS.length - 1 ? 'Next Question' : 'Submit Exam'}</span>
                <ChevronRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>
        ) : (
          /* Exam Result View */
          <div className="p-8 space-y-6 text-center overflow-y-auto flex-1">
            <div className={`w-20 h-20 mx-auto border-4 border-black rounded-2xl flex items-center justify-center shadow-[4px_4px_0_0_rgba(0,0,0,1)] ${
              scorePercentage >= 80 ? 'bg-emerald-300 rotate-3' : 'bg-rose-300 rotate-[-3deg]'
            }`}>
              {scorePercentage >= 80 ? <Trophy className="w-10 h-10 text-black" /> : <AlertCircle className="w-10 h-10 text-black" />}
            </div>

            <div>
              <h3 className="text-3xl font-black text-black font-mono uppercase mb-2">
                {scorePercentage >= 80 ? 'Exam Passed Successfully!' : 'Exam Not Passed'}
              </h3>
              <p className="text-lg font-black text-gray-800">
                Your Score: <span className="text-2xl text-indigo-700">{scorePercentage}%</span> (Required: 80%)
              </p>
              <p className="text-sm font-medium text-gray-600 mt-2">
                {scorePercentage >= 80
                  ? 'Congratulations! You have demonstrated professional mastery of Brazilian LGPD Law 13.709.'
                  : 'Review the glossary and episodes, then try the certification exam again!'}
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 pt-4">
              {scorePercentage >= 80 ? (
                <button
                  onClick={() => { soundFX.playClick(); onViewCertificate(); }}
                  className="bg-yellow-400 hover:bg-yellow-300 text-black font-black px-8 py-3.5 rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] uppercase text-sm flex items-center gap-2 cursor-pointer"
                >
                  <Award className="w-5 h-5" />
                  <span>View Official Certificate</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    soundFX.playClick();
                    setIsSubmitted(false);
                    setCurrentQIndex(0);
                    setAnswers({});
                  }}
                  className="bg-yellow-400 hover:bg-yellow-300 text-black font-black px-6 py-3 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] uppercase text-sm cursor-pointer"
                >
                  Try Again
                </button>
              )}
              <button
                onClick={() => { soundFX.playClick(); onClose(); }}
                className="bg-white hover:bg-gray-100 text-black font-bold px-6 py-3 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] uppercase text-sm cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
