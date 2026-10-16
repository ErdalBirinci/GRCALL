import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, HelpCircle, AlertCircle, CheckCircle, Award, RotateCcw, ArrowRight } from 'lucide-react';
import { EXAM_QUESTIONS } from '../data/quizData';
import { comicAudio } from '../utils/audio';

interface FinalExamProps {
  onExamSubmit: (score: number, passed: boolean) => void;
  onResetExam: () => void;
  candidateName: string;
  onUpdateCandidateName: (name: string) => void;
}

export const FinalExam: React.FC<FinalExamProps> = ({
  onExamSubmit,
  onResetExam,
  candidateName,
  onUpdateCandidateName,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const question = EXAM_QUESTIONS[currentQuestionIndex];
  const totalQuestions = EXAM_QUESTIONS.length;

  const handleSelectOption = (questionId: number, optionId: string) => {
    comicAudio.playPop();
    setUserAnswers({ ...userAnswers, [questionId]: optionId });
  };

  const handleNextQuestion = () => {
    comicAudio.playPop();
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevQuestion = () => {
    comicAudio.playPop();
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitExam = () => {
    comicAudio.playSuccessFanfare();
    setIsSubmitted(true);

    // Calculate score percentage
    let correctCount = 0;
    EXAM_QUESTIONS.forEach((q) => {
      if (userAnswers[q.id] === q.correctOptionId) {
        correctCount++;
      }
    });

    const scorePct = Math.round((correctCount / totalQuestions) * 100);
    const passed = scorePct >= 75; // 75% passing score

    onExamSubmit(scorePct, passed);
  };

  // Compute stats if submitted
  const correctAnswersCount = EXAM_QUESTIONS.filter((q) => userAnswers[q.id] === q.correctOptionId).length;
  const scorePct = Math.round((correctAnswersCount / totalQuestions) * 100);
  const passed = scorePct >= 75;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-yellow-400 border-4 border-black p-6 rounded-2xl shadow-[6px_6px_0_0_rgba(0,0,0,1)] text-black space-y-2">
        <div className="flex items-center gap-2 bg-black text-yellow-300 font-black text-xs px-3 py-1 rounded-md uppercase tracking-wider w-fit border border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
          <Award className="w-4 h-4" />
          OFFICIAL DPDP ACT 2023 MASTERY CERTIFICATION EXAM
        </div>
        <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tight">
          Comprehensive Statutory Assessment
        </h1>
        <p className="text-xs md:text-sm font-bold text-slate-900">
          Complete all 20 real-world case questions. Score 75% or higher to earn your official verifiable DPDP Act 2023 Certification!
        </p>
      </div>

      {/* Candidate Name Input */}
      <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] space-y-2">
        <label className="text-xs font-black uppercase text-black block">
          Certificate Candidate Full Name:
        </label>
        <input
          type="text"
          value={candidateName}
          onChange={(e) => onUpdateCandidateName(e.target.value)}
          placeholder="Enter your full legal name for the Certificate..."
          className="w-full bg-yellow-50 border-2 border-black rounded-lg px-4 py-2.5 font-bold text-sm text-black placeholder:text-slate-500 shadow-[2px_2px_0_0_rgba(0,0,0,1)] focus:outline-none focus:bg-white"
        />
      </div>

      {!isSubmitted ? (
        <div className="bg-white border-3 border-black p-6 rounded-2xl shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-6">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between border-b-2 border-black pb-3">
            <span className="font-black text-sm uppercase text-black">
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </span>
            <span className="bg-yellow-300 border border-black text-black text-xs font-mono font-bold px-2.5 py-1 rounded shadow-[1px_1px_0_0_rgba(0,0,0,1)]">
              {question.actSection}
            </span>
          </div>

          {/* Scenario Context */}
          <div className="bg-amber-50 border-2 border-black p-4 rounded-xl font-semibold text-xs md:text-sm text-amber-950">
            <strong className="font-black uppercase text-black block mb-1">📖 Case Scenario:</strong>
            {question.scenario}
          </div>

          {/* Question Title */}
          <h3 className="font-black text-base md:text-lg text-black uppercase">
            {question.question}
          </h3>

          {/* Answer Options */}
          <div className="space-y-3">
            {question.options.map((opt) => {
              const isSelected = userAnswers[question.id] === opt.id;

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(question.id, opt.id)}
                  className={`w-full text-left p-4 rounded-xl border-3 border-black font-extrabold text-xs md:text-sm transition-all cursor-pointer flex items-start gap-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)] ${
                    isSelected
                      ? 'bg-yellow-300 text-black border-black font-black'
                      : 'bg-slate-50 text-slate-900 hover:bg-yellow-100'
                  }`}
                >
                  <div className="w-6 h-6 rounded-md bg-black text-yellow-300 font-black text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    {opt.id.toUpperCase()}
                  </div>
                  <div className="flex-1 leading-snug">{opt.text}</div>
                </button>
              );
            })}
          </div>

          {/* Pagination Bar */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-black">
            <button
              onClick={handlePrevQuestion}
              disabled={currentQuestionIndex === 0}
              className="bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-black font-black text-xs uppercase px-4 py-2 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer"
            >
              Previous
            </button>

            {currentQuestionIndex < totalQuestions - 1 ? (
              <button
                onClick={handleNextQuestion}
                disabled={!userAnswers[question.id]}
                className="bg-yellow-400 hover:bg-yellow-300 disabled:opacity-50 text-black font-black text-xs uppercase px-5 py-2 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer"
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={handleSubmitExam}
                disabled={Object.keys(userAnswers).length < totalQuestions}
                className="bg-black text-yellow-300 hover:bg-slate-900 disabled:opacity-50 font-black text-xs uppercase px-6 py-2.5 rounded-lg border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] cursor-pointer flex items-center gap-2"
              >
                <Award className="w-4 h-4 text-yellow-300" />
                Submit Exam & Generate Certificate
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Exam Submitted - Results View */
        <div className="bg-white border-3 border-black p-6 rounded-2xl shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-6">
          <div
            className={`p-6 rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] text-center space-y-3 ${
              passed ? 'bg-emerald-200 text-emerald-950' : 'bg-rose-200 text-rose-950'
            }`}
          >
            <div className="w-16 h-16 rounded-full bg-black text-yellow-300 font-black text-2xl mx-auto flex items-center justify-center border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              {scorePct}%
            </div>

            <h2 className="font-black text-2xl uppercase tracking-tight">
              {passed ? '🎉 EXAM PASSED! CERTIFIED DPDP PRACTITIONER!' : '❌ RETAKE REQUIRED (MINIMUM 75%)'}
            </h2>

            <p className="text-xs md:text-sm font-extrabold max-w-xl mx-auto">
              {passed
                ? `Congratulations ${candidateName || 'Candidate'}! You correctly answered ${correctAnswersCount} of ${totalQuestions} questions. Your DPDP Act 2023 Certification is now unlocked!`
                : `You answered ${correctAnswersCount} of ${totalQuestions} correctly. Review the legal explanations below and retry to earn your certificate.`}
            </p>
          </div>

          {/* Full Question Breakdown Review */}
          <div className="space-y-4">
            <h3 className="font-black text-lg text-black uppercase">Comprehensive Exam Review:</h3>
            {EXAM_QUESTIONS.map((q, idx) => {
              const userAns = userAnswers[q.id];
              const isCorrect = userAns === q.correctOptionId;

              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-xl border-2 border-black space-y-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)] ${
                    isCorrect ? 'bg-emerald-50 border-emerald-900' : 'bg-rose-50 border-rose-900'
                  }`}
                >
                  <div className="flex justify-between items-center font-black text-xs uppercase text-black">
                    <span>
                      Q{idx + 1}: {q.question}
                    </span>
                    <span className="font-mono bg-white border border-black px-1.5 py-0.5 rounded">
                      {q.actSection}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-slate-800">
                    <strong>Explanation:</strong> {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center pt-4">
            <button
              onClick={() => {
                setIsSubmitted(false);
                setCurrentQuestionIndex(0);
                setUserAnswers({});
                onResetExam();
              }}
              className="bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs uppercase px-6 py-3 rounded-xl border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] cursor-pointer flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" /> Retake Exam
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
