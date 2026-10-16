import React, { useState } from 'react';
import { EXAM_QUESTIONS } from '../data/examData';
import { UserProgress } from '../types';
import { Award, CheckCircle2, XCircle, ArrowRight, ShieldCheck, Clock, RotateCcw } from 'lucide-react';

interface ExamViewProps {
  progress: UserProgress;
  onUpdateExamResult: (score: number, passed: boolean) => void;
  onViewCertificate: () => void;
  onReturnToDashboard: () => void;
}

export const ExamView: React.FC<ExamViewProps> = ({
  progress,
  onUpdateExamResult,
  onViewCertificate,
  onReturnToDashboard
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const questions = EXAM_QUESTIONS;
  const currentQ = questions[currentIdx];

  const handleSelectOption = (optionIdx: number) => {
    if (examSubmitted) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentIdx]: optionIdx
    });
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleSubmitExam = () => {
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        correctCount += 1;
      }
    });
    setScore(correctCount);
    setExamSubmitted(true);
    const passed = correctCount >= Math.ceil(questions.length * 0.8); // 80% passing grade (20/25)
    onUpdateExamResult(correctCount, passed);
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const passingThreshold = Math.ceil(questions.length * 0.8);
  const passed = score >= passingThreshold;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header Banner */}
      <div className="bg-emerald-300 border-3 border-black rounded-xl p-6 shadow-[5px_5px_0_0_#000] mb-8 relative">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
          <span className="bg-black text-emerald-300 font-black text-xs px-2.5 py-1 rounded uppercase">
            Official Certification Exam
          </span>
          <span className="text-xs font-black uppercase bg-white border-2 border-black px-2 py-0.5 rounded shadow-[2px_2px_0_0_#000]">
            Passing Score: 80% (20 / 25)
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight mb-1">
          ISO 37301 Master Certification Exam
        </h2>
        <p className="text-sm font-bold text-gray-800">
          Answer all 25 comprehensive scenario-based questions to prove your mastery of Compliance Management Systems.
        </p>
      </div>

      {!examSubmitted ? (
        <div className="bg-white border-3 border-black rounded-2xl p-6 md:p-8 shadow-[6px_6px_0_0_#000] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-4">
            <span className="font-black uppercase text-xs tracking-wider bg-amber-200 px-3 py-1 rounded-full border border-black">
              Question {currentIdx + 1} of {questions.length}
            </span>
            <span className="text-xs font-bold text-gray-700">
              Answered: {answeredCount} / {questions.length}
            </span>
          </div>

          <div>
            <span className="text-xs font-black bg-blue-200 px-2 py-0.5 rounded border border-black uppercase mb-2 inline-block">
              {currentQ.isoClause}
            </span>
            <h3 className="text-lg md:text-xl font-black text-black mb-6">
              {currentQ.question}
            </h3>
          </div>

          <div className="space-y-3">
            {currentQ.options.map((option, idx) => {
              const isSelected = selectedAnswers[currentIdx] === idx;
              return (
                <div
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`p-4 border-3 border-black rounded-xl transition-all cursor-pointer ${
                    isSelected ? 'bg-amber-100 border-black shadow-[3px_3px_0_0_#000]' : 'bg-white hover:bg-gray-50 shadow-[2px_2px_0_0_#000]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full border-2 border-black flex items-center justify-center font-black text-xs shrink-0 ${
                      isSelected ? 'bg-yellow-400 text-black' : 'bg-white'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="font-bold text-sm text-black flex-1">{option}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-6 border-t-2 border-black">
            <button
              onClick={handlePrev}
              disabled={currentIdx === 0}
              className={`px-4 py-2 font-black uppercase text-xs border-2 border-black rounded-xl shadow-[2px_2px_0_0_#000] ${
                currentIdx === 0 ? 'opacity-40 cursor-not-allowed bg-gray-100' : 'bg-white hover:bg-gray-50'
              }`}
            >
              Previous
            </button>

            {currentIdx < questions.length - 1 ? (
              <button
                onClick={handleNext}
                className="px-6 py-2.5 font-black uppercase text-xs bg-yellow-400 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] hover:bg-yellow-300"
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={handleSubmitExam}
                disabled={answeredCount < questions.length}
                className={`px-6 py-3 font-black uppercase text-xs border-2 border-black rounded-xl shadow-[4px_4px_0_0_#000] ${
                  answeredCount < questions.length ? 'bg-gray-200 opacity-50 cursor-not-allowed' : 'bg-emerald-400 hover:bg-emerald-300'
                }`}
              >
                Submit Exam ({answeredCount}/{questions.length} answered)
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Exam Results View */
        <div className="bg-white border-3 border-black rounded-2xl p-8 shadow-[6px_6px_0_0_#000] text-center space-y-6">
          <div className={`w-24 h-24 rounded-2xl border-3 border-black mx-auto flex items-center justify-center shadow-[4px_4px_0_0_#000] ${
            passed ? 'bg-emerald-400' : 'bg-rose-400'
          }`}>
            {passed ? <Award className="w-12 h-12 text-black" /> : <XCircle className="w-12 h-12 text-black" />}
          </div>

          <div>
            <span className={`border border-black px-3 py-1 rounded-full text-xs font-black uppercase ${
              passed ? 'bg-emerald-200 text-emerald-900' : 'bg-rose-200 text-rose-900'
            }`}>
              {passed ? 'Certification Achieved!' : 'Exam Not Passed'}
            </span>
            <h2 className="text-3xl font-black text-black uppercase tracking-tight mt-3">
              Score: {score} / {questions.length} ({Math.round((score / questions.length) * 100)}%)
            </h2>
            <p className="text-sm font-bold text-gray-700 mt-2 max-w-xl mx-auto">
              {passed 
                ? 'Congratulations! You have successfully mastered ISO 37301 Compliance Management Systems and earned your official certification.'
                : `You need at least ${passingThreshold} correct answers (${80}%) to pass the exam. Review the clauses and try again!`}
            </p>
          </div>

          <div className="flex justify-center gap-4 pt-4 flex-wrap">
            {passed && (
              <button
                onClick={onViewCertificate}
                className="flex items-center gap-2 px-6 py-3 font-black uppercase text-xs bg-emerald-400 border-2 border-black rounded-xl shadow-[4px_4px_0_0_#000] hover:bg-emerald-300"
              >
                <Award className="w-4 h-4" /> View Official Certificate
              </button>
            )}

            <button
              onClick={() => {
                setExamSubmitted(false);
                setCurrentIdx(0);
                setSelectedAnswers({});
                setScore(0);
              }}
              className="flex items-center gap-2 px-6 py-3 font-black uppercase text-xs bg-yellow-400 border-2 border-black rounded-xl shadow-[4px_4px_0_0_#000] hover:bg-yellow-300"
            >
              <RotateCcw className="w-4 h-4" /> Retake Exam
            </button>

            <button
              onClick={onReturnToDashboard}
              className="flex items-center gap-2 px-6 py-3 font-black uppercase text-xs bg-white border-2 border-black rounded-xl shadow-[4px_4px_0_0_#000] hover:bg-gray-100"
            >
              Return to Hub
            </button>
          </div>

          {/* Detailed Review List */}
          <div className="mt-8 text-left border-t-2 border-black pt-6 space-y-4">
            <h3 className="font-black text-lg uppercase">Exam Review & Explanations</h3>
            {questions.map((q, idx) => {
              const userAns = selectedAnswers[idx];
              const isCorrect = userAns === q.correctIndex;
              return (
                <div key={q.id} className={`p-4 border-2 border-black rounded-xl ${isCorrect ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                  <div className="flex items-start gap-2">
                    {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
                    <div>
                      <p className="font-black text-sm text-black">Q{idx + 1}: {q.question}</p>
                      <p className="text-xs font-bold text-gray-700 mt-1">
                        Your answer: <span className={isCorrect ? 'text-emerald-700' : 'text-rose-700'}>{userAns !== undefined ? q.options[userAns] : 'Not answered'}</span>
                        {!isCorrect && <span className="block text-emerald-800 mt-0.5">Correct answer: {q.options[q.correctIndex]}</span>}
                      </p>
                      <p className="text-xs font-medium text-gray-800 mt-1 bg-white p-2 rounded border border-black">
                        <span className="font-black">{q.isoClause}:</span> {q.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
