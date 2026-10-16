import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Award, CheckCircle2, XCircle, ArrowRight, RefreshCw, GraduationCap, AlertTriangle } from 'lucide-react';
import { ISO_EXAM_QUESTIONS } from '../data/examData';
import { soundManager } from '../utils/audioUtils';

interface ExamViewProps {
  userName: string;
  examAnswers: Record<number, string>;
  examSubmitted: boolean;
  examScore: number;
  examPassed: boolean;
  onSaveAnswer: (questionId: number, optionId: string) => void;
  onSubmitExam: (score: number, passed: boolean) => void;
  onRetakeExam: () => void;
  onViewCertificate: () => void;
}

export const ExamView: React.FC<ExamViewProps> = ({
  userName,
  examAnswers,
  examSubmitted,
  examScore,
  examPassed,
  onSaveAnswer,
  onSubmitExam,
  onRetakeExam,
  onViewCertificate,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const totalQuestions = ISO_EXAM_QUESTIONS.length;
  const currentQ = ISO_EXAM_QUESTIONS[currentIdx];

  const answeredCount = Object.keys(examAnswers).length;

  const handleSelectOption = (optionId: string) => {
    if (examSubmitted) return;
    soundManager.playPop();
    onSaveAnswer(currentQ.id, optionId);
  };

  const handleFinishExam = () => {
    soundManager.playSwoosh();
    let correctCount = 0;
    ISO_EXAM_QUESTIONS.forEach((q) => {
      const chosen = examAnswers[q.id];
      const correctOption = q.options.find((o) => o.isCorrect);
      if (chosen && correctOption && chosen === correctOption.id) {
        correctCount++;
      }
    });

    const calculatedScore = Math.round((correctCount / totalQuestions) * 100);
    const passed = calculatedScore >= 80;

    onSubmitExam(calculatedScore, passed);

    if (passed) {
      soundManager.playFanfare();
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.6 },
      });
    } else {
      soundManager.playAlert();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Exam Header */}
      <div className="bg-yellow-400 border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_#000] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="bg-black text-yellow-300 font-black text-xs px-3 py-1 rounded border border-black uppercase tracking-wider">
            GRAND CERTIFICATION EXAMINATION
          </span>
          <h2 className="text-2xl font-black text-black mt-1">ISO/IEC 29151:2026 PII Champion Exam</h2>
          <p className="text-xs font-bold text-gray-800 mt-1">
            Passing Threshold: 80% (20 / 25 Questions) • Candidate: <span className="font-black text-purple-900">{userName || 'Privacy Champion'}</span>
          </p>
        </div>

        <div className="text-right">
          <span className="text-xs font-black text-gray-700">Answered Progress</span>
          <p className="text-xl font-black text-black">{answeredCount} / {totalQuestions}</p>
        </div>
      </div>

      {!examSubmitted ? (
        <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_#000] space-y-6">
          {/* Question Index Progress Bar */}
          <div className="flex items-center justify-between text-xs font-black text-gray-700 border-b border-black pb-3">
            <span>QUESTION {currentIdx + 1} OF {totalQuestions}</span>
            <span className="bg-purple-100 text-purple-900 px-2.5 py-0.5 rounded border border-black">{currentQ.category}</span>
          </div>

          {/* Scenario Box */}
          <div className="bg-amber-50 p-4 rounded-xl border-2 border-black space-y-2">
            <span className="text-[11px] font-black uppercase text-purple-900 bg-purple-200 px-2 py-0.5 rounded border border-black">
              {currentQ.clause}
            </span>
            <p className="text-sm font-bold text-gray-800 leading-relaxed">{currentQ.scenario}</p>
          </div>

          <h3 className="text-lg font-black text-black">{currentQ.question}</h3>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((opt) => {
              const isSelected = examAnswers[currentQ.id] === opt.id;

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.id)}
                  className={`w-full text-left p-4 rounded-xl border-2 border-black transition-all cursor-pointer shadow-[3px_3px_0px_0px_#000] ${
                    isSelected
                      ? 'bg-yellow-300 border-black ring-2 ring-black scale-[1.01]'
                      : 'bg-white hover:bg-gray-50 text-black'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className={`w-7 h-7 rounded-lg border border-black font-black text-xs flex items-center justify-center ${isSelected ? 'bg-black text-yellow-300' : 'bg-gray-100 text-black'}`}>
                      {opt.id.toUpperCase()}
                    </span>
                    <p className="font-extrabold text-sm text-black flex-1 mt-0.5 leading-snug">{opt.text}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-black">
            <button
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((prev) => prev - 1)}
              className={`px-5 py-2.5 rounded-xl font-black text-xs border-2 border-black shadow-[2px_2px_0px_0px_#000] ${
                currentIdx === 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-gray-100 text-black cursor-pointer'
              }`}
            >
              ← PREVIOUS
            </button>

            <div className="flex gap-2 overflow-x-auto max-w-xs py-1">
              {ISO_EXAM_QUESTIONS.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-7 h-7 text-xs font-black rounded border border-black flex-shrink-0 ${
                    currentIdx === idx
                      ? 'bg-purple-600 text-white'
                      : examAnswers[q.id]
                      ? 'bg-emerald-300 text-black'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            {currentIdx < totalQuestions - 1 ? (
              <button
                onClick={() => setCurrentIdx((prev) => prev + 1)}
                className="bg-black hover:bg-gray-800 text-white font-black px-6 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#FFE600] cursor-pointer flex items-center gap-1.5 text-xs"
              >
                <span>NEXT</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                disabled={answeredCount < totalQuestions}
                onClick={handleFinishExam}
                className={`px-6 py-2.5 rounded-xl font-black text-xs border-2 border-black shadow-[2px_2px_0px_0px_#000] transition-all ${
                  answeredCount === totalQuestions
                    ? 'bg-emerald-400 hover:bg-emerald-500 text-black cursor-pointer'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                SUBMIT FINAL EXAM
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Exam Results Summary Card */
        <div className="bg-white border-3 border-black rounded-2xl p-8 shadow-[6px_6px_0px_0px_#000] text-center space-y-6">
          <div className="inline-flex p-4 rounded-full border-3 border-black bg-yellow-300 shadow-[4px_4px_0px_0px_#000]">
            <GraduationCap className="w-16 h-16 text-black" />
          </div>

          <div>
            <h3 className="text-3xl font-black text-black">
              {examPassed ? 'CONGRATULATIONS, CHAMPION!' : 'EXAMINATION RESULT: RETAKE REQUIRED'}
            </h3>
            <p className="text-base font-bold text-gray-700 mt-2">
              Candidate: <span className="font-black text-black">{userName}</span> • Final Examination Score:
            </p>
            <p className={`text-5xl font-black mt-2 ${examPassed ? 'text-emerald-600' : 'text-red-600'}`}>
              {examScore}%
            </p>
          </div>

          {examPassed ? (
            <div className="bg-emerald-100 border-3 border-black p-5 rounded-xl text-left space-y-3">
              <div className="flex items-center gap-2 font-black text-lg text-emerald-900">
                <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                <span>OFFICIAL ISO/IEC 29151:2026 CERTIFICATION UNLOCKED!</span>
              </div>
              <p className="text-xs font-bold text-gray-800 leading-relaxed">
                You have demonstrated mastery across all ISO 29151 code of practice clauses, PII protection controls, consent mechanics, data retention schedules, and incident management procedures!
              </p>
              <button
                onClick={onViewCertificate}
                className="w-full bg-black hover:bg-gray-800 text-white font-black py-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_#FFE600] cursor-pointer flex items-center justify-center gap-2 text-base transition-transform hover:scale-105"
              >
                <Award className="w-5 h-5 text-yellow-300" />
                <span>VIEW & PRINT OFFICIAL CERTIFICATE</span>
              </button>
            </div>
          ) : (
            <div className="bg-red-100 border-3 border-black p-5 rounded-xl text-left space-y-3">
              <div className="flex items-center gap-2 font-black text-lg text-red-900">
                <AlertTriangle className="w-6 h-6 text-red-700" />
                <span>Score Below 80% Threshold</span>
              </div>
              <p className="text-xs font-bold text-gray-800 leading-relaxed">
                Don't worry! Review the handbook clauses and attempt the exam again to claim your official ISO 29151 Lead PII Champion Certificate.
              </p>
              <button
                onClick={onRetakeExam}
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-black py-3.5 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_#000] cursor-pointer flex items-center justify-center gap-2 text-base"
              >
                <RefreshCw className="w-5 h-5 text-black" />
                <span>RETAKE CERTIFICATION EXAMINATION</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
