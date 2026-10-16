import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  CheckCircle,
  XCircle,
  Award,
  AlertTriangle,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { EXAM_QUESTIONS } from '../data/examQuestions';
import { soundManager } from '../utils/soundEffects';

interface ExamViewProps {
  onBackToDashboard: () => void;
  onCompleteExam: (scorePercent: number) => void;
}

export const ExamView: React.FC<ExamViewProps> = ({
  onBackToDashboard,
  onCompleteExam,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isExamSubmitted, setIsExamSubmitted] = useState(false);

  const currentQuestion = EXAM_QUESTIONS[currentQuestionIndex];
  const totalQuestions = EXAM_QUESTIONS.length;

  const handleSelectOption = (questionId: string, optionId: string) => {
    if (userAnswers[questionId]) return; // locked once selected

    const isCorrect = optionId === currentQuestion.correctOptionId;
    if (isCorrect) {
      soundManager.playCorrect();
    } else {
      soundManager.playWrong();
    }

    setUserAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleNextQuestion = () => {
    soundManager.playPop();
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Finish Exam
      soundManager.playFanfare();
      setIsExamSubmitted(true);
    }
  };

  // Calculate final score
  const correctCount = EXAM_QUESTIONS.filter(
    (q) => userAnswers[q.id] === q.correctOptionId
  ).length;
  const scorePercent = Math.round((correctCount / totalQuestions) * 100);

  const handleFinishAndClaimCertificate = () => {
    onCompleteExam(scorePercent);
  };

  const selectedOptionForCurrent = userAnswers[currentQuestion.id];

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="bg-yellow-400 border-4 border-black rounded-2xl p-4 shadow-[6px_6px_0_#000] flex items-center justify-between gap-3">
        <button
          onClick={() => {
            soundManager.playPop();
            onBackToDashboard();
          }}
          className="flex items-center gap-1.5 bg-white hover:bg-slate-100 text-black font-mono font-extrabold text-xs px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0_#000]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>HUB</span>
        </button>

        <div className="flex items-center gap-2">
          <Award className="w-6 h-6 text-black stroke-[2.5]" />
          <h2 className="font-mono font-black text-sm sm:text-base text-black uppercase">
            GRAND PDPA MASTERY CERTIFICATION EXAM
          </h2>
        </div>

        <span className="font-mono font-extrabold text-xs bg-black text-white px-2.5 py-1 rounded">
          Q {currentQuestionIndex + 1}/{totalQuestions}
        </span>
      </div>

      {!isExamSubmitted ? (
        <div className="space-y-6">
          {/* Question Card */}
          <div className="bg-white border-4 border-black rounded-2xl p-5 sm:p-7 shadow-[8px_8px_0_#000] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black pb-3">
              <span className="bg-amber-300 font-mono font-extrabold text-xs px-2.5 py-0.5 rounded border border-black uppercase">
                {currentQuestion.category}
              </span>
              <span className="bg-blue-600 text-white font-mono font-extrabold text-xs px-2.5 py-0.5 rounded border border-black">
                {currentQuestion.difficulty} LEVEL • {currentQuestion.pdpaSection}
              </span>
            </div>

            {/* Scenario Box */}
            <div className="bg-amber-50 border-2 border-black p-4 rounded-xl shadow-[3px_3px_0_#000]">
              <span className="font-mono font-extrabold text-[10px] text-amber-900 uppercase block mb-1">
                REAL-WORLD CORPORATE SCENARIO
              </span>
              <p className="font-serif italic font-bold text-sm sm:text-base text-slate-900 leading-relaxed">
                "{currentQuestion.scenarioText}"
              </p>
            </div>

            {/* Question Text */}
            <h3 className="font-mono font-extrabold text-base sm:text-lg text-black leading-snug">
              {currentQuestion.questionText}
            </h3>

            {/* Answer Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedOptionForCurrent === opt.id;
                const isCorrect = opt.id === currentQuestion.correctOptionId;
                const hasAnswered = Boolean(selectedOptionForCurrent);

                return (
                  <button
                    key={opt.id}
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(currentQuestion.id, opt.id)}
                    className={`w-full text-left p-4 rounded-xl border-3 border-black font-sans font-bold text-xs sm:text-sm transition-all shadow-[3px_3px_0_#000] ${
                      hasAnswered
                        ? isCorrect
                          ? 'bg-emerald-100 border-emerald-950 text-emerald-950'
                          : isSelected
                          ? 'bg-rose-100 border-rose-950 text-rose-950'
                          : 'bg-slate-100 text-slate-400 opacity-60'
                        : 'bg-amber-100 hover:bg-yellow-200 text-black hover:border-black active:translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 border-black shrink-0 flex items-center justify-center font-mono font-extrabold text-[10px] mt-0.5 ${
                          hasAnswered
                            ? isCorrect
                              ? 'bg-emerald-500 text-white'
                              : isSelected
                              ? 'bg-rose-500 text-white'
                              : 'bg-slate-300'
                            : 'bg-yellow-400 text-black'
                        }`}
                      >
                        {opt.id.split('-').pop()?.toUpperCase()}
                      </div>
                      <span className="leading-relaxed">{opt.text}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Instant Statutory Feedback */}
            {selectedOptionForCurrent && (
              <div
                className={`p-4 rounded-xl border-3 border-black shadow-[4px_4px_0_#000] space-y-1.5 ${
                  selectedOptionForCurrent === currentQuestion.correctOptionId
                    ? 'bg-emerald-100 border-emerald-950 text-emerald-950'
                    : 'bg-rose-100 border-rose-950 text-rose-950'
                }`}
              >
                <div className="flex items-center gap-1.5 font-mono font-extrabold text-xs uppercase">
                  {selectedOptionForCurrent === currentQuestion.correctOptionId ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-emerald-700" />
                      <span>CORRECT STATUTORY ANALYSIS</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-700" />
                      <span>INCORRECT ANALYSIS</span>
                    </>
                  )}
                </div>

                <p className="font-sans text-xs font-semibold leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
            )}
          </div>

          {/* Question Bottom Bar */}
          <div className="flex items-center justify-between bg-yellow-200 border-4 border-black rounded-2xl p-4 shadow-[6px_6px_0_#000]">
            <span className="font-mono font-extrabold text-xs text-black">
              QUESTION {currentQuestionIndex + 1} OF {totalQuestions}
            </span>

            <button
              onClick={handleNextQuestion}
              disabled={!selectedOptionForCurrent}
              className={`flex items-center gap-1 font-mono font-extrabold text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all ${
                selectedOptionForCurrent
                  ? 'bg-black text-white hover:bg-slate-800'
                  : 'bg-slate-200 text-slate-400 border-slate-300 shadow-none cursor-not-allowed'
              }`}
            >
              <span>{currentQuestionIndex === totalQuestions - 1 ? 'SUBMIT EXAM' : 'NEXT QUESTION'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Final Exam Results Summary */
        <div className="bg-gradient-to-br from-amber-100 via-yellow-200 to-amber-200 border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[10px_10px_0px_#000] text-center space-y-6">
          <div className="w-20 h-20 bg-yellow-400 rounded-3xl border-4 border-black flex items-center justify-center mx-auto shadow-[4px_4px_0_#000]">
            <Award className="w-10 h-10 text-black" />
          </div>

          <div>
            <span className="bg-black text-yellow-300 font-mono font-extrabold text-xs px-3 py-1 rounded-full border border-black uppercase tracking-wider">
              ASSESSMENT COMPLETE
            </span>
            <h2 className="font-mono font-black text-3xl sm:text-5xl text-black uppercase mt-2">
              FINAL SCORE: {scorePercent}%
            </h2>
            <p className="font-sans font-bold text-slate-800 text-sm sm:text-base mt-2">
              You answered <strong>{correctCount}</strong> out of <strong>{totalQuestions}</strong> questions correctly!
            </p>
          </div>

          <div className="bg-white border-3 border-black p-5 rounded-2xl shadow-[4px_4px_0_#000] text-left max-w-xl mx-auto space-y-3">
            <h4 className="font-mono font-extrabold text-xs uppercase text-black border-b-2 border-black pb-1">
              PDPA COMPETENCY RATING
            </h4>
            <div className="flex items-center justify-between text-xs font-bold font-mono">
              <span>STATUTORY PASS THRESHOLD: 75%</span>
              <span className={scorePercent >= 75 ? 'text-emerald-700' : 'text-amber-700'}>
                STATUS: {scorePercent >= 75 ? 'PASSED & CERTIFIED' : 'REVIEW SUGGESTED'}
              </span>
            </div>
            <p className="text-xs text-slate-700 font-medium">
              {scorePercent >= 75
                ? 'Congratulations! You have demonstrated comprehensive mastery of Singapore Personal Data Protection Act obligations.'
                : 'Great effort! You can review the PDPA Handbook or re-take any module anytime to polish your knowledge.'}
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={handleFinishAndClaimCertificate}
              className="bg-emerald-400 hover:bg-emerald-300 text-black font-mono font-extrabold text-base px-8 py-3.5 rounded-2xl border-3 border-black shadow-[4px_4px_0_#000] active:translate-y-0.5 transition-all inline-flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>CLAIM OFFICIAL CERTIFICATE & BADGE</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
