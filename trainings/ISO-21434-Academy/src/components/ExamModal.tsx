import React, { useState } from 'react';
import { finalExamQuestions } from '../data/curriculumData';
import { X, Award, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface ExamModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPassExam: (score: number) => void;
}

export const ExamModal: React.FC<ExamModalProps> = ({
  isOpen,
  onClose,
  onPassExam
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const questions = finalExamQuestions;
  const q = questions[currentIdx];

  const handleSelect = (optIdx: number) => {
    setAnswers(prev => ({ ...prev, [currentIdx]: optIdx }));
    soundFX.playClick();
  };

  const handleSubmitExam = () => {
    let correct = 0;
    questions.forEach((item, idx) => {
      if (answers[idx] === item.correctIndex) correct++;
    });
    const scorePct = Math.round((correct / questions.length) * 100);
    setSubmitted(true);
    if (scorePct >= 70) {
      soundFX.playFanfare();
      onPassExam(scorePct);
    } else {
      soundFX.playClick();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-slate-900 rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-[10px_10px_0_0_#fde047] relative my-8">
        {/* Close */}
        <button
          onClick={() => { soundFX.playClick(); onClose(); }}
          className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-rose-100 border-2 border-slate-900 rounded-xl font-black text-slate-700 hover:text-rose-700"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-rose-400 border-3 border-slate-900 rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#0f172a]">
            <Award className="w-6 h-6 text-slate-900" />
          </div>
          <div>
            <span className="text-xs font-black uppercase tracking-wider bg-slate-900 text-yellow-300 px-2 py-0.5 rounded-md">
              Master Certification
            </span>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">ISO 21434 Final Master Exam</h3>
          </div>
        </div>

        {!submitted ? (
          <div>
            <div className="flex items-center justify-between mb-4 text-sm font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl border-2 border-slate-900">
              <span>Question {currentIdx + 1} of {questions.length}</span>
              <span>Passing Score: 70%</span>
            </div>

            <h4 className="text-xl font-black text-slate-900 mb-6 leading-snug">
              {q.question}
            </h4>

            <div className="space-y-3 mb-8">
              {q.options.map((opt, optIdx) => {
                const isSelected = answers[currentIdx] === optIdx;
                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelect(optIdx)}
                    className={`w-full text-left p-4 rounded-xl border-3 shadow-[3px_3px_0_0_#0f172a] transition-all flex items-center justify-between gap-4 font-semibold text-sm md:text-base ${
                      isSelected
                        ? 'bg-yellow-300 border-slate-900 text-slate-900'
                        : 'bg-white border-slate-900 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <span>{opt}</span>
                    <div className={`w-6 h-6 rounded-full border-2 border-slate-900 flex items-center justify-center shrink-0 ${isSelected ? 'bg-slate-900 text-yellow-300' : 'bg-white'}`}>
                      {isSelected ? '✓' : ''}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-6 border-t-3 border-slate-900">
              <button
                disabled={currentIdx === 0}
                onClick={() => { soundFX.playClick(); setCurrentIdx(prev => Math.max(0, prev - 1)); }}
                className={`font-black px-4 py-2 rounded-xl border-2 border-slate-900 ${currentIdx === 0 ? 'bg-slate-100 text-slate-300' : 'bg-white text-slate-900'}`}
              >
                Previous
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  disabled={answers[currentIdx] === undefined}
                  onClick={() => { soundFX.playClick(); setCurrentIdx(prev => prev + 1); }}
                  className={`font-black px-6 py-2.5 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] ${answers[currentIdx] !== undefined ? 'bg-yellow-300 hover:bg-yellow-400 text-slate-900' : 'bg-slate-200 text-slate-400'}`}
                >
                  Next Question
                </button>
              ) : (
                <button
                  disabled={Object.keys(answers).length < questions.length}
                  onClick={handleSubmitExam}
                  className={`font-black px-6 py-2.5 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] ${Object.keys(answers).length === questions.length ? 'bg-emerald-400 hover:bg-emerald-500 text-slate-900 cursor-pointer' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                >
                  Submit Final Exam
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-6">
            {(() => {
              let correct = 0;
              questions.forEach((item, idx) => {
                if (answers[idx] === item.correctIndex) correct++;
              });
              const scorePct = Math.round((correct / questions.length) * 100);
              const passed = scorePct >= 70;

              return (
                <div>
                  <div className={`w-20 h-20 rounded-3xl border-4 border-slate-900 mx-auto flex items-center justify-center mb-4 shadow-[4px_4px_0_0_#0f172a] ${passed ? 'bg-emerald-300 text-emerald-950' : 'bg-rose-300 text-rose-950'}`}>
                    {passed ? <Sparkles className="w-10 h-10" /> : <XCircle className="w-10 h-10" />}
                  </div>

                  <h3 className="text-3xl font-black text-slate-900 mb-2">
                    {passed ? 'Exam Passed Successfully!' : 'Not Quite Enough'}
                  </h3>
                  <div className="text-5xl font-black text-slate-900 my-4">{scorePct}%</div>
                  <p className="text-slate-700 font-medium mb-8">
                    {passed
                      ? 'Congratulations! You have demonstrated exceptional mastery of ISO 21434 automotive cybersecurity engineering.'
                      : 'You need at least 70% to pass the master exam. Review the chapters and try again!'}
                  </p>

                  <div className="flex gap-4 justify-center">
                    {passed ? (
                      <button
                        onClick={() => { soundFX.playClick(); onClose(); }}
                        className="font-black px-8 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-yellow-300 border-3 border-slate-900 shadow-[4px_4px_0_0_#fde047]"
                      >
                        View Official Certificate
                      </button>
                    ) : (
                      <button
                        onClick={() => { setSubmitted(false); setCurrentIdx(0); setAnswers({}); }}
                        className="font-black px-8 py-3.5 rounded-xl bg-yellow-300 hover:bg-yellow-400 text-slate-900 border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a]"
                      >
                        Retry Exam
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
};
