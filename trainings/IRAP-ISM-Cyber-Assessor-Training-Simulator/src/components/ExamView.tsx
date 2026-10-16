import React, { useState } from 'react';
import { EXAM_QUESTIONS } from '../data/questionsData';
import { ExamQuestion } from '../types';
import { FileCheck, CheckCircle2, XCircle, Award, HelpCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

interface ExamViewProps {
  onPassExam: (scorePercentage: number) => void;
  onOpenCertificate: () => void;
}

export const ExamView: React.FC<ExamViewProps> = ({ onPassExam, onOpenCertificate }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [examSubmitted, setExamSubmitted] = useState<boolean>(false);

  const currentQuestion: ExamQuestion = EXAM_QUESTIONS[currentQuestionIndex] || EXAM_QUESTIONS[0];
  const selectedOption = userAnswers[currentQuestion.id];

  const handleSelectOption = (optionIndex: number) => {
    if (examSubmitted) return;
    setUserAnswers(prev => ({ ...prev, [currentQuestion.id]: optionIndex }));
  };

  const calculateScore = () => {
    let correctCount = 0;
    EXAM_QUESTIONS.forEach(q => {
      if (userAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });
    return Math.round((correctCount / EXAM_QUESTIONS.length) * 100);
  };

  const handleSubmitExam = () => {
    const score = calculateScore();
    setExamSubmitted(true);
    if (score >= 80) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
      onPassExam(score);
    }
  };

  const handleResetExam = () => {
    setUserAnswers({});
    setCurrentQuestionIndex(0);
    setExamSubmitted(false);
  };

  const scorePercentage = calculateScore();
  const passed = scorePercentage >= 80;

  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      {/* Title Header */}
      <div className="bg-slate-900 text-white comic-border-lg rounded-2xl p-6 mb-6 shadow-xl bg-halftone-yellow">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-black comic-border">
            <FileCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-amber-400">
              IRAP Master Certification Examination
            </h2>
            <p className="text-slate-300 text-xs md:text-sm font-medium">
              Validate your Australian ISM & IRAP Assessor mastery! Pass score threshold: 80%.
            </p>
          </div>
        </div>
      </div>

      {/* Exam Question Card */}
      {!examSubmitted ? (
        <div className="bg-white comic-border-lg rounded-2xl p-6 shadow-xl mb-6">
          {/* Progress Header */}
          <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-slate-200">
            <span className="bg-amber-400 text-slate-950 font-black text-xs px-3 py-1 rounded-md uppercase comic-border">
              {currentQuestion.category}
            </span>
            <span className="text-xs font-bold text-slate-500">
              Question {currentQuestionIndex + 1} of {EXAM_QUESTIONS.length}
            </span>
          </div>

          {/* Question Text */}
          <h3 className="text-lg md:text-xl font-black text-slate-900 mb-6 leading-relaxed">
            {currentQuestion.question}
          </h3>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all cursor-pointer font-medium text-sm flex items-start gap-3 ${
                    isSelected
                      ? 'bg-amber-400 border-slate-900 text-slate-950 font-extrabold shadow-[4px_4px_0px_#0f172a]'
                      : 'bg-white border-slate-900 hover:bg-slate-50 text-slate-800 shadow-[2px_2px_0px_#0f172a]'
                  }`}
                >
                  <div className="w-6 h-6 rounded-full border-2 border-slate-900 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 bg-slate-100">
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className="leading-relaxed">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-slate-200">
            <button
              onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
              disabled={currentQuestionIndex === 0}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs border-2 transition-all cursor-pointer ${
                currentQuestionIndex === 0
                  ? 'bg-slate-100 text-slate-400 border-slate-300 cursor-not-allowed'
                  : 'bg-white text-slate-900 border-slate-900 hover:bg-slate-100'
              }`}
            >
              Previous Question
            </button>

            {currentQuestionIndex < EXAM_QUESTIONS.length - 1 ? (
              <button
                onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
                className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a] transition-all cursor-pointer flex items-center gap-1.5 text-xs"
              >
                <span>Next Question</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmitExam}
                className="px-6 py-2.5 bg-rose-500 hover:bg-rose-400 text-white font-black rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a] transition-all cursor-pointer flex items-center gap-1.5 text-xs"
              >
                <span>Submit Final Exam 🎓</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Exam Results Summary */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white comic-border-lg rounded-2xl p-8 shadow-2xl text-center"
        >
          <div className={`w-16 h-16 rounded-full mx-auto mb-4 border-3 border-slate-900 flex items-center justify-center ${
            passed ? 'bg-emerald-400 text-slate-950' : 'bg-rose-500 text-white'
          }`}>
            <Award className="w-10 h-10" />
          </div>

          <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-2">
            {passed ? '🎉 CONGRATULATIONS! EXAM PASSED!' : '❌ EXAM NOT PASSED'}
          </h3>

          <p className="text-slate-600 font-semibold mb-6">
            Your Final Score: <span className="font-black text-2xl text-slate-900">{scorePercentage}%</span> (Threshold: 80%)
          </p>

          {passed ? (
            <div className="bg-emerald-50 border-2 border-emerald-600 p-6 rounded-2xl mb-6 text-emerald-950 text-left">
              <h4 className="font-black text-lg mb-2 text-emerald-900">
                Official Certification Earned!
              </h4>
              <p className="text-xs md:text-sm font-medium mb-4">
                You have demonstrated comprehensive knowledge of the Australian Information Security Manual (ISM) and IRAP assessment tradecraft.
              </p>
              <button
                onClick={onOpenCertificate}
                className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl border-2 border-slate-900 shadow-[4px_4px_0px_#0f172a] transition-all cursor-pointer flex items-center justify-center gap-2 text-sm"
              >
                <Award className="w-5 h-5" />
                <span>View & Print Official Comic IRAP Training Certificate 📜</span>
              </button>
            </div>
          ) : (
            <div className="bg-rose-50 border-2 border-rose-600 p-6 rounded-2xl mb-6 text-rose-950 text-left">
              <h4 className="font-black text-lg mb-2 text-rose-900">
                Additional Study Recommended
              </h4>
              <p className="text-xs md:text-sm font-medium">
                Review the Storyline Chapters, Essential Eight Evaluator, and ISM Controls Matrix to solidify your understanding before retaking the exam.
              </p>
            </div>
          )}

          <button
            onClick={handleResetExam}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl border-2 border-slate-900 shadow-md transition-all cursor-pointer inline-flex items-center gap-2 text-xs"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Master Exam</span>
          </button>
        </motion.div>
      )}
    </div>
  );
};
