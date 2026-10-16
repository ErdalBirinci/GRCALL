import React, { useState } from 'react';
import { CERTIFICATION_EXAM_QUESTIONS } from '../data/simulationData';
import { UserProgress } from '../types';
import { GraduationCap, Award, CheckCircle2, XCircle, RotateCcw, Home, Printer, Sparkles, Shield } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ExamViewProps {
  progress: UserProgress;
  onSubmitExam: (score: number, answers: Record<number, number>) => void;
  onBackToDashboard: () => void;
  onResetExam: () => void;
}

export const ExamView: React.FC<ExamViewProps> = ({
  progress,
  onSubmitExam,
  onBackToDashboard,
  onResetExam
}) => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>(progress.examAnswers || {});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(progress.examSubmitted || false);

  const questions = CERTIFICATION_EXAM_QUESTIONS;
  const currentQ = questions[currentQIndex];

  const handleSelectOption = (optionIndex: number) => {
    if (isSubmitted) return;
    setAnswers(prev => ({ ...prev, [currentQ.id]: optionIndex }));
  };

  const calculateFinalScore = () => {
    let correct = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctIndex) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  const handleSubmitExam = () => {
    const score = calculateFinalScore();
    setIsSubmitted(true);
    onSubmitExam(score, answers);
    if (score >= 70) {
      confetti({
        particleCount: 150,
        spread: 120,
        origin: { y: 0.5 }
      });
    }
  };

  const score = isSubmitted ? calculateFinalScore() : calculateFinalScore();
  const passed = score >= 70;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Top Navigation */}
      <div className="flex items-center justify-between bg-white border-3 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a]">
        <button
          onClick={onBackToDashboard}
          className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-amber-100 text-slate-900 border-2 border-slate-900 rounded-xl font-black text-xs uppercase shadow-[2px_2px_0px_0px_#0f172a]"
        >
          <Home className="w-4 h-4" /> Dashboard
        </button>
        <div className="flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-amber-600" />
          <h2 className="text-lg font-black text-slate-900 font-mono uppercase">ISO 31000 Certification Exam</h2>
        </div>
        <span className="px-3 py-1 bg-amber-400 border-2 border-slate-900 text-xs font-black font-mono rounded-lg text-slate-900 shadow-[2px_2px_0px_0px_#0f172a]">
          {isSubmitted ? `Score: ${score}%` : `Question ${currentQIndex + 1} / ${questions.length}`}
        </span>
      </div>

      {!isSubmitted ? (
        <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0px_0px_#0f172a] space-y-6">
          <div className="flex items-center justify-between border-b-3 border-slate-900 pb-4">
            <span className="text-xs font-black font-mono bg-amber-200 border-2 border-slate-900 px-3 py-1 rounded-lg text-slate-900 shadow-[2px_2px_0px_0px_#0f172a]">
              Question ID: #{currentQ.id}
            </span>
            <span className="text-xs font-bold text-slate-600 font-mono">
              ISO Standard Reference: {currentQ.clause}
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-black text-slate-900 font-mono leading-snug">
            {currentQ.question}
          </h3>

          <div className="space-y-3 pt-2">
            {currentQ.options.map((opt, idx) => {
              const isSelected = answers[currentQ.id] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-xl border-3 border-slate-900 font-bold text-sm shadow-[4px_4px_0px_0px_#0f172a] transition-all flex items-center gap-4 ${
                    isSelected
                      ? 'bg-slate-900 text-amber-400 translate-x-1 shadow-[2px_2px_0px_0px_#f59e0b]'
                      : 'bg-white text-slate-900 hover:bg-amber-50'
                  }`}
                >
                  <span className={`w-8 h-8 rounded-lg border-2 border-slate-900 flex items-center justify-center font-mono font-black ${
                    isSelected ? 'bg-amber-400 text-slate-900' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation controls */}
          <div className="flex items-center justify-between pt-6 border-t-2 border-slate-900">
            <button
              onClick={() => setCurrentQIndex(prev => Math.max(0, prev - 1))}
              disabled={currentQIndex === 0}
              className={`px-5 py-2.5 rounded-xl border-3 border-slate-900 font-black text-xs uppercase shadow-[3px_3px_0px_0px_#0f172a] ${
                currentQIndex === 0 ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-white text-slate-900 hover:bg-amber-100'
              }`}
            >
              Previous
            </button>

            {currentQIndex < questions.length - 1 ? (
              <button
                onClick={() => setCurrentQIndex(prev => Math.min(questions.length - 1, prev + 1))}
                className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-900 border-3 border-slate-900 rounded-xl font-black text-xs uppercase shadow-[3px_3px_0px_0px_#0f172a]"
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={handleSubmitExam}
                className="px-8 py-3 bg-emerald-400 hover:bg-emerald-300 text-slate-900 border-4 border-slate-900 rounded-2xl font-black text-sm uppercase shadow-[4px_4px_0px_0px_#0f172a] animate-bounce"
              >
                Submit Exam & Get Certificate! 🏆
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Results & Certificate View */
        <div className="space-y-8 animate-fadeIn">
          <div className={`border-4 border-slate-900 rounded-3xl p-8 shadow-[8px_8px_0px_0px_#0f172a] text-center ${
            passed ? 'bg-amber-100' : 'bg-rose-100'
          }`}>
            <div className="w-20 h-20 bg-white border-3 border-slate-900 rounded-2xl mx-auto flex items-center justify-center text-4xl shadow-[4px_4px_0px_0px_#0f172a] mb-4">
              {passed ? '🏆' : '📚'}
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 font-mono">
              {passed ? 'EXAM PASSED SUCCESSFULLY!' : 'EXAM NOT PASSED'}
            </h2>
            <p className="text-slate-700 text-base font-bold mt-2">
              Your Final Score: <span className="underline font-mono text-xl">{score}%</span> ({passed ? 'Passing threshold is 70%' : 'Required 70% to pass'})
            </p>

            {passed ? (
              <p className="text-slate-700 text-sm font-medium max-w-xl mx-auto mt-2">
                Congratulations Agent {progress.userName}! You have mastered ISO 31000 Risk Management principles, frameworks, assessment, and treatment. Your official certificate is ready below.
              </p>
            ) : (
              <div className="mt-4">
                <p className="text-rose-800 text-sm font-medium mb-4">
                  Review the ISO 31000 glossary and try the exam again to achieve your credential.
                </p>
                <button
                  onClick={onResetExam}
                  className="px-6 py-3 bg-slate-900 text-amber-400 font-black rounded-xl border-3 border-slate-900 shadow-[4px_4px_0px_0px_#f59e0b] uppercase font-mono"
                >
                  Retake Exam
                </button>
              </div>
            )}
          </div>

          {/* Printable Official Certificate */}
          {passed && (
            <div id="certificate" className="bg-white border-8 border-slate-900 rounded-3xl p-8 md:p-12 shadow-[12px_12px_0px_0px_#0f172a] relative overflow-hidden text-center space-y-6">
              {/* Certificate watermark / border accents */}
              <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-slate-900"></div>
              <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-slate-900"></div>
              <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-slate-900"></div>
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-slate-900"></div>

              <div className="flex items-center justify-center gap-3">
                <Shield className="w-10 h-10 text-amber-600" />
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 font-mono tracking-wider uppercase">
                  ISO 31000 Risk Professional Credential
                </h3>
              </div>

              <p className="text-slate-600 font-mono text-xs uppercase tracking-widest">
                Official Comic Academy Certification of Competence
              </p>

              <div className="py-4">
                <p className="text-slate-500 font-medium text-sm italic">This certifies that</p>
                <h2 className="text-3xl md:text-5xl font-black text-slate-900 font-mono underline decoration-amber-400 decoration-4 my-2">
                  {progress.userName || 'Risk Master Trainee'}
                </h2>
                <p className="text-slate-600 font-medium text-sm max-w-lg mx-auto">
                  Has successfully completed the comprehensive 6-Act ISO 31000:2018 training simulation, mastering Risk Principles, Frameworks, Context, Assessment, Treatment, and Monitoring with a score of <span className="font-bold">{score}%</span>.
                </p>
              </div>

              <div className="pt-6 border-t-2 border-slate-300 flex flex-wrap items-center justify-between gap-4 text-xs font-mono font-black text-slate-700">
                <div>
                  <p>ISSUED BY:</p>
                  <p className="text-slate-900">ISO 31000 Comic Academy</p>
                </div>
                <div>
                  <p>STATUS:</p>
                  <p className="text-emerald-700">VERIFIED & COMPLIANT</p>
                </div>
                <div>
                  <p>DATE:</p>
                  <p className="text-slate-900">{new Date().toLocaleDateString()}</p>
                </div>
              </div>

              {/* Print Button (Hidden during print) */}
              <div className="pt-4 print:hidden">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-amber-400 font-black rounded-xl border-3 border-slate-900 shadow-[4px_4px_0px_0px_#f59e0b] uppercase font-mono transition-transform hover:scale-105"
                >
                  <Printer className="w-5 h-5" /> Print / Save Certificate PDF
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
