import React, { useState } from 'react';
import { EXAM_QUESTION_BANK } from '../data/examData';
import { QuizQuestion } from '../types';
import { ArrowLeft, Award, CheckCircle, XCircle, RotateCcw, Sparkles } from 'lucide-react';

interface ExamViewProps {
  onBackToDashboard: () => void;
  onPassExam: (score: number, userName: string) => void;
}

export const ExamView: React.FC<ExamViewProps> = ({
  onBackToDashboard,
  onPassExam,
}) => {
  // Select 10 questions randomly for the exam
  const [examQuestions] = useState<QuizQuestion[]>(() => {
    const shuffled = [...EXAM_QUESTION_BANK].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 10);
  });

  const [userName, setUserName] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleSubmit = () => {
    let correct = 0;
    examQuestions.forEach(q => {
      if (answers[q.id] === q.correctIndex) {
        correct++;
      }
    });
    const finalScore = Math.round((correct / examQuestions.length) * 100);
    setScore(finalScore);
    setSubmitted(true);

    if (finalScore >= 80 && userName.trim()) {
      onPassExam(finalScore, userName.trim());
    }
  };

  const passed = score >= 80;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-purple-100 border-3 border-black p-6 rounded-3xl shadow-[5px_5px_0_0_rgba(0,0,0,1)]">
        <div>
          <button
            onClick={onBackToDashboard}
            className="inline-flex items-center space-x-2 text-xs font-black uppercase bg-white border-2 border-black px-3 py-1.5 rounded-xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-slate-100 mb-3"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          
          <h1 className="text-2xl sm:text-3xl font-black text-black uppercase font-sans">
            🎓 ISO 30415 Final Certification Exam
          </h1>
          <p className="text-xs font-bold text-slate-700">
            Answer all 10 comprehensive mastery questions. Score 80% or higher to earn your official D&I Practitioner Certificate!
          </p>
        </div>
      </div>

      {!submitted ? (
        <div className="space-y-6">
          
          {/* Candidate Name Input */}
          <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-3">
            <label className="block text-sm font-black text-black uppercase">
              1. Enter Your Full Name for the Official Certificate:
            </label>
            <input
              type="text"
              placeholder="e.g. Alex Mercer"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border-3 border-black rounded-xl font-bold text-base text-black focus:outline-none focus:bg-white"
            />
          </div>

          {/* Questions */}
          <div className="space-y-6">
            {examQuestions.map((q, qIndex) => (
              <div key={q.id} className="bg-white border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="font-black text-base sm:text-lg text-black">
                    Question {qIndex + 1} of {examQuestions.length}: {q.question}
                  </h3>
                  <span className="text-xs font-black bg-purple-100 border border-purple-300 px-2.5 py-1 rounded-lg text-purple-800">
                    {q.isoClause}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {q.options.map((option, optIdx) => {
                    const isChosen = answers[q.id] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        onClick={() => setAnswers({ ...answers, [q.id]: optIdx })}
                        className={`p-4 rounded-xl text-left font-bold text-sm sm:text-base border-3 border-black transition-all ${
                          isChosen
                            ? 'bg-amber-300 shadow-[3px_3px_0_0_rgba(0,0,0,1)] scale-[1.01]'
                            : 'bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="w-7 h-7 rounded-lg border-2 border-black flex items-center justify-center text-xs font-black bg-white">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{option}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex justify-center">
            <button
              onClick={handleSubmit}
              disabled={!userName.trim() || Object.keys(answers).length < examQuestions.length}
              className={`px-10 py-5 border-4 border-black rounded-2xl font-black text-black text-lg shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all ${
                !userName.trim() || Object.keys(answers).length < examQuestions.length
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-emerald-400 hover:bg-emerald-300 active:translate-x-1 active:translate-y-1 active:shadow-none'
              }`}
            >
              Submit Exam & Generate Certificate
            </button>
          </div>

        </div>
      ) : (
        /* Results View */
        <div className="bg-white border-4 border-black rounded-3xl p-8 sm:p-12 shadow-[8px_8px_0_0_rgba(0,0,0,1)] text-center space-y-6">
          <div className={`w-24 h-24 border-4 border-black rounded-full mx-auto flex items-center justify-center shadow-[4px_4px_0_0_rgba(0,0,0,1)] ${
            passed ? 'bg-emerald-400' : 'bg-rose-400'
          }`}>
            {passed ? <Award className="w-12 h-12 text-black" /> : <XCircle className="w-12 h-12 text-black" />}
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-black uppercase">
            {passed ? "🎉 Certification Exam Passed!" : "⚠️ Exam Not Passed"}
          </h2>

          <div className="text-4xl sm:text-5xl font-black text-rose-600">
            {score}%
          </div>

          <p className="text-base font-bold text-slate-700 max-w-lg mx-auto">
            {passed
              ? `Congratulations ${userName}! You have successfully demonstrated mastery of ISO 30415 Diversity and Inclusion standards with a score of ${score}%.`
              : `You scored ${score}%. A score of 80% or higher is required to pass. Review the modules and try again!`}
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            {passed ? (
              <button
                onClick={() => {
                  onPassExam(score, userName);
                  onBackToDashboard();
                }}
                className="px-8 py-4 bg-amber-400 hover:bg-amber-300 border-3 border-black rounded-2xl font-black text-black text-base shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center space-x-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>View Official Certificate</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setSubmitted(false);
                  setAnswers({});
                }}
                className="px-8 py-4 bg-amber-400 hover:bg-amber-300 border-3 border-black rounded-2xl font-black text-black text-base shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center space-x-2"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Retake Exam</span>
              </button>
            )}

            <button
              onClick={onBackToDashboard}
              className="px-8 py-4 bg-white hover:bg-slate-50 border-3 border-black rounded-2xl font-black text-black text-base shadow-[4px_4px_0_0_rgba(0,0,0,1)]"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
