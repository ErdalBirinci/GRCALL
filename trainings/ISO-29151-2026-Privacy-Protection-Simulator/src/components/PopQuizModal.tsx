import React, { useState } from 'react';
import {
  X,
  HelpCircle,
  Zap,
  CheckCircle2,
  XCircle,
  Award,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { POP_QUIZ_QUESTIONS, PopQuizQuestion } from '../data/popQuizData';
import { CharacterAvatar } from './CharacterAvatar';
import { soundManager } from '../utils/audioUtils';

interface PopQuizModalProps {
  onClose: () => void;
  onAddXp?: (xpAmount: number) => void;
  questionIndexOverride?: number;
}

export const PopQuizModal: React.FC<PopQuizModalProps> = ({
  onClose,
  onAddXp,
  questionIndexOverride,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(() => {
    if (questionIndexOverride !== undefined) return questionIndexOverride;
    // Pick a random question index
    return Math.floor(Math.random() * POP_QUIZ_QUESTIONS.length);
  });

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [answeredCount, setAnsweredCount] = useState<number>(() => {
    const saved = localStorage.getItem('iso29151_popquiz_count');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [correctCount, setCorrectCount] = useState<number>(() => {
    const saved = localStorage.getItem('iso29151_popquiz_correct');
    return saved ? parseInt(saved, 10) : 0;
  });

  const question: PopQuizQuestion = POP_QUIZ_QUESTIONS[currentQuestionIndex];

  const handleSelectOption = (index: number) => {
    if (isSubmitted) return;
    soundManager.playPop();
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null || isSubmitted) return;

    setIsSubmitted(true);
    const isCorrect = selectedOption === question.correctOptionIndex;

    const newAnswered = answeredCount + 1;
    const newCorrect = isCorrect ? correctCount + 1 : correctCount;

    setAnsweredCount(newAnswered);
    setCorrectCount(newCorrect);

    localStorage.setItem('iso29151_popquiz_count', newAnswered.toString());
    localStorage.setItem('iso29151_popquiz_correct', newCorrect.toString());

    if (isCorrect) {
      soundManager.playSuccess();
      if (onAddXp) {
        onAddXp(question.xpReward);
      }
    } else {
      soundManager.playAlert();
    }
  };

  const handleNextQuestion = () => {
    soundManager.playSwoosh();
    setSelectedOption(null);
    setIsSubmitted(false);
    setCurrentQuestionIndex((prev) => (prev + 1) % POP_QUIZ_QUESTIONS.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white border-4 border-black rounded-3xl max-w-2xl w-full flex flex-col shadow-[12px_12px_0px_0px_#EAB308] overflow-hidden my-auto">
        {/* Header Banner */}
        <div className="bg-yellow-400 text-black p-4 sm:p-5 border-b-4 border-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-300 p-2.5 rounded-2xl border-2 border-black -skew-x-6 shadow-[2px_2px_0px_0px_#FFF]">
              <Zap className="w-6 h-6 fill-yellow-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-black text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
                  ACTIVE RECALL POP QUIZ
                </span>
                <span className="bg-purple-900 text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                  +{question.xpReward} XP REWARD
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-black mt-0.5">
                KNOWLEDGE CHECKPOINT!
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="bg-white hover:bg-gray-100 p-2 rounded-full border-2 border-black text-black cursor-pointer shadow-[2px_2px_0px_0px_#000] transition-transform hover:scale-105"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stats strip */}
        <div className="bg-purple-900 text-yellow-300 border-b-3 border-black px-5 py-2 flex items-center justify-between gap-4 text-xs font-black">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-yellow-300" />
            <span>ISO 29151 Active Mastery Check</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-yellow-300 text-black px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
              Answered: {answeredCount}
            </span>
            <span className="bg-cyan-300 text-black px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
              Accuracy: {answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 100}%
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5 bg-amber-50/60">
          {/* Host Character Dialogue */}
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <CharacterAvatar
                character={question.characterHost}
                emotion={isSubmitted ? (selectedOption === question.correctOptionIndex ? 'happy' : 'shocked') : 'thinking'}
                size="md"
              />
            </div>

            <div className="bg-white p-4 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000] flex-1 relative">
              <span className="bg-purple-900 text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase absolute -top-3 left-4">
                {question.isoClause}
              </span>
              <p className="text-sm font-black text-black pt-1 leading-snug">
                "{question.question}"
              </p>
            </div>
          </div>

          {/* Options Grid */}
          <div className="space-y-2.5">
            {question.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              let optionStyle = 'bg-white hover:bg-yellow-100 text-black border-black shadow-[3px_3px_0px_0px_#000]';

              if (isSubmitted) {
                if (idx === question.correctOptionIndex) {
                  optionStyle = 'bg-emerald-300 text-black border-black shadow-[4px_4px_0px_0px_#000] ring-2 ring-emerald-950';
                } else if (isSelected && idx !== question.correctOptionIndex) {
                  optionStyle = 'bg-rose-300 text-black border-black shadow-[4px_4px_0px_0px_#000] ring-2 ring-rose-950';
                } else {
                  optionStyle = 'bg-gray-100 text-gray-500 border-gray-400 opacity-60';
                }
              } else if (isSelected) {
                optionStyle = 'bg-yellow-300 text-black border-black shadow-[4px_4px_0px_0px_#000] scale-[1.01]';
              }

              return (
                <button
                  key={idx}
                  disabled={isSubmitted}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-3.5 rounded-2xl border-3 font-extrabold text-xs transition-all cursor-pointer flex items-center gap-3 ${optionStyle}`}
                >
                  <span className="w-7 h-7 rounded-xl bg-black text-yellow-300 font-black flex items-center justify-center border border-black text-xs flex-shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1">{option}</span>
                  {isSubmitted && idx === question.correctOptionIndex && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-950 flex-shrink-0" />
                  )}
                  {isSubmitted && isSelected && idx !== question.correctOptionIndex && (
                    <XCircle className="w-5 h-5 text-rose-950 flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box on Submit */}
          {isSubmitted && (
            <div
              className={`p-4 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000] space-y-2 animate-in fade-in zoom-in duration-200 ${
                selectedOption === question.correctOptionIndex
                  ? 'bg-emerald-100 text-emerald-950'
                  : 'bg-rose-100 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-2 font-black text-xs uppercase">
                {selectedOption === question.correctOptionIndex ? (
                  <>
                    <Sparkles className="w-4 h-4 text-emerald-800" />
                    <span>CORRECT! +{question.xpReward} XP EARNED!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-800" />
                    <span>INCORRECT - REVIEW ISO 29151 CLAUSE EXPLANATION</span>
                  </>
                )}
              </div>
              <p className="text-xs font-bold leading-relaxed">{question.explanation}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              onClick={() => {
                soundManager.playPop();
                onClose();
              }}
              className="bg-gray-200 hover:bg-gray-300 text-black font-black text-xs px-4 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] cursor-pointer"
            >
              Resume Lesson
            </button>

            {!isSubmitted ? (
              <button
                disabled={selectedOption === null}
                onClick={handleSubmit}
                className={`font-black text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] flex items-center gap-2 cursor-pointer transition-transform ${
                  selectedOption !== null
                    ? 'bg-yellow-400 hover:bg-yellow-500 text-black hover:scale-105'
                    : 'bg-gray-300 text-gray-500 border-gray-400 cursor-not-allowed'
                }`}
              >
                <span>SUBMIT ANSWER</span>
                <Zap className="w-4 h-4 fill-current" />
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="bg-purple-900 hover:bg-purple-950 text-yellow-300 font-black text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
              >
                <span>NEXT POP QUIZ</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
