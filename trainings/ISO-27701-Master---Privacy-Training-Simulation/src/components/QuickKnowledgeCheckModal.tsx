import React, { useState } from 'react';
import { SlideKnowledgeCheck } from '../data/knowledgeCheckData';
import { comicSound } from '../utils/sound';
import { 
  Sparkles, 
  X, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  ArrowRight, 
  RotateCcw,
  BookOpen,
  Award
} from 'lucide-react';

interface QuickKnowledgeCheckModalProps {
  isOpen: boolean;
  onClose: () => void;
  knowledgeCheck: SlideKnowledgeCheck;
  onCompleted?: (scorePercent: number) => void;
}

export const QuickKnowledgeCheckModal: React.FC<QuickKnowledgeCheckModalProps> = ({
  isOpen,
  onClose,
  knowledgeCheck,
  onCompleted
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!isOpen || !knowledgeCheck || knowledgeCheck.questions.length === 0) return null;

  const currentQ = knowledgeCheck.questions[currentQuestionIndex];

  const handleSelectOption = (optId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optId);
    setIsAnswered(true);

    const opt = currentQ.options.find(o => o.id === optId);
    if (opt?.isCorrect) {
      comicSound.playSuccess();
      setCorrectAnswersCount(prev => prev + 1);
    } else {
      comicSound.playWarning();
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < knowledgeCheck.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
      comicSound.playClick();
    } else {
      setIsFinished(true);
      const total = knowledgeCheck.questions.length;
      const score = Math.round((correctAnswersCount / total) * 100);
      if (onCompleted) {
        onCompleted(score);
      }
      comicSound.playFanfare();
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    setCorrectAnswersCount(0);
    setIsFinished(false);
    comicSound.playClick();
  };

  const selectedOpt = currentQ?.options.find(o => o.id === selectedOptionId);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white border-4 border-slate-900 rounded-3xl w-full max-w-xl shadow-[10px_10px_0_0_#0f172a] overflow-hidden my-6">
        
        {/* Modal Header */}
        <div className="bg-amber-400 border-b-4 border-slate-900 p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-500 text-yellow-300 border-2 border-slate-900 rounded-xl flex items-center justify-center font-black">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-slate-900 text-yellow-300 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                  QUICK KNOWLEDGE CHECK
                </span>
                <span className="bg-white text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded border border-slate-900">
                  {knowledgeCheck.questions.length} Terminology Question{knowledgeCheck.questions.length > 1 ? 's' : ''}
                </span>
              </div>
              <h3 className="text-lg font-black text-slate-900 italic mt-0.5">
                {knowledgeCheck.slideTitle}
              </h3>
            </div>
          </div>

          <button
            onClick={() => {
              comicSound.playClick();
              onClose();
            }}
            className="p-1.5 bg-rose-500 hover:bg-rose-400 text-white font-black rounded-xl border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5 bg-slate-50">
          {!isFinished ? (
            <>
              {/* Question Stepper Indicator */}
              <div className="flex items-center justify-between text-xs font-black text-slate-600 border-b-2 border-slate-200 pb-2">
                <span>Question {currentQuestionIndex + 1} of {knowledgeCheck.questions.length}</span>
                <span className="bg-purple-200 text-purple-900 px-2 py-0.5 rounded border border-slate-900">
                  Term: <strong>{currentQ.termKey}</strong>
                </span>
              </div>

              {/* Question Text */}
              <div className="space-y-2">
                <h4 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                  {currentQ.question}
                </h4>
                <div className="text-[11px] font-extrabold text-cyan-800 uppercase tracking-wider">
                  Clause Ref: {currentQ.clauseRef}
                </div>
              </div>

              {/* Answer Options */}
              <div className="space-y-2.5">
                {currentQ.options.map(opt => {
                  const isSelected = selectedOptionId === opt.id;
                  let style = 'bg-white hover:bg-yellow-100 text-slate-900 border-slate-900';

                  if (isAnswered) {
                    if (opt.isCorrect) {
                      style = 'bg-emerald-300 text-slate-900 font-black border-emerald-900 ring-2 ring-emerald-500';
                    } else if (isSelected && !opt.isCorrect) {
                      style = 'bg-rose-300 text-slate-900 font-bold border-rose-900';
                    } else {
                      style = 'bg-slate-100 text-slate-400 border-slate-300 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectOption(opt.id)}
                      disabled={isAnswered}
                      className={`w-full text-left p-3.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-all shadow-[2px_2px_0_0_#0f172a] flex items-center justify-between gap-2 ${style}`}
                    >
                      <span>{opt.text}</span>
                      {isAnswered && opt.isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-950 shrink-0" />
                      )}
                      {isAnswered && isSelected && !opt.isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-950 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate Feedback Explanation Box */}
              {isAnswered && selectedOpt && (
                <div className={`p-4 rounded-xl border-2 border-slate-900 space-y-1.5 shadow-[2px_2px_0_0_#0f172a] ${
                  selectedOpt.isCorrect ? 'bg-emerald-100 text-emerald-950' : 'bg-rose-100 text-rose-950'
                }`}>
                  <div className="flex items-center gap-2 font-black text-xs uppercase tracking-wider">
                    {selectedOpt.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        <span>CORRECT TERMINOLOGY!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-700" />
                        <span>NOT QUITE RIGHT</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-bold leading-relaxed">
                    {selectedOpt.explanation}
                  </p>
                </div>
              )}

              {/* Footer Controls */}
              <div className="pt-3 border-t-2 border-slate-900 flex justify-end">
                {isAnswered ? (
                  <button
                    onClick={handleNextQuestion}
                    className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black text-xs sm:text-sm px-6 py-2.5 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0_0_#0f172a] flex items-center gap-2 animate-bounce"
                  >
                    <span>{currentQuestionIndex < knowledgeCheck.questions.length - 1 ? 'Next Terminology Question →' : 'Finish Check & Continue'}</span>
                  </button>
                ) : (
                  <span className="text-xs font-black text-slate-500 italic">
                    Select an option above to test your understanding
                  </span>
                )}
              </div>
            </>
          ) : (
            /* FINISHED STATE */
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-yellow-400 border-3 border-slate-900 rounded-3xl mx-auto flex items-center justify-center font-black text-slate-900 shadow-[4px_4px_0_0_#0f172a]">
                <Award className="w-8 h-8 text-slate-900" />
              </div>

              <div>
                <span className="bg-slate-900 text-yellow-300 text-xs font-black px-3 py-1 rounded-full border border-yellow-300 uppercase">
                  CHECK COMPLETE
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-2">
                  Knowledge Check Mastery: {Math.round((correctAnswersCount / knowledgeCheck.questions.length) * 100)}%
                </h3>
                <p className="text-xs font-bold text-slate-700 max-w-md mx-auto mt-1">
                  You answered {correctAnswersCount} out of {knowledgeCheck.questions.length} terminology questions correctly!
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleRestart}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-900 font-black text-xs px-4 py-2.5 rounded-xl border-2 border-slate-900 flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Try Again</span>
                </button>

                <button
                  onClick={() => {
                    comicSound.playClick();
                    onClose();
                  }}
                  className="bg-emerald-400 hover:bg-emerald-300 text-slate-900 font-black text-xs sm:text-sm px-6 py-2.5 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0_0_#0f172a] flex items-center gap-2"
                >
                  <span>Return to Module</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
