import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, Timer } from 'lucide-react';
import { cn } from '../lib/utils';
import { playSound } from '../lib/gameUtils';

interface QuizViewProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  combo: number;
  onAnswer: (isCorrect: boolean, timeElapsed: number) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ question, questionNumber, totalQuestions, combo, onAnswer }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    if (selectedAnswer !== null) return;
    
    if (timeLeft <= 0) {
      handleTimeOut();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
      setTimeElapsed(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, selectedAnswer]);

  const handleTimeOut = () => {
    setSelectedAnswer(-1); // -1 means timeout
    setShowExplanation(true);
    playSound('incorrect');
  };

  const handleSelect = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    setShowExplanation(true);
    playSound('click'); // Click sound for selecting answer handled in parent mostly, but we can do it here too if needed, or let parent handle the actual result sound
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;
    onAnswer(selectedAnswer === question.correctAnswer, timeElapsed);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setTimeLeft(30);
    setTimeElapsed(0);
  };

  const isCorrect = selectedAnswer === question.correctAnswer;
  const isTimeOut = selectedAnswer === -1;

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <div className="bg-red-600 text-white font-bangers text-3xl comic-border px-6 py-2 transform -rotate-2">
          QUESTION {questionNumber} / {totalQuestions}
        </div>
        <div className={cn(
          "bg-white font-bangers text-3xl comic-border px-6 py-2 flex items-center gap-2",
          timeLeft <= 10 ? "text-red-600 animate-pulse" : "text-black"
        )}>
          <Timer className="w-8 h-8" />
          <span>{timeLeft}s</span>
        </div>
      </div>

      <motion.div
        key={question.id}
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="comic-border bg-white p-8 mb-8"
      >
        <h2 className="text-3xl font-bangers mb-8 leading-tight">
          {question.question}
        </h2>

        <div className="space-y-4">
          {question.options.map((option, index) => {
            let bgColor = "bg-gray-100 hover:bg-gray-200";
            if (selectedAnswer !== null) {
              if (index === question.correctAnswer) bgColor = "bg-green-400";
              else if (index === selectedAnswer) bgColor = "bg-red-400";
              else bgColor = "bg-gray-100 opacity-50";
            }

            return (
              <button
                key={index}
                disabled={selectedAnswer !== null}
                onClick={() => handleSelect(index)}
                className={cn(
                  "w-full text-left p-4 comic-border text-xl font-bold transition-colors",
                  bgColor
                )}
              >
                <div className="flex items-center gap-4">
                  <span className="bg-black text-white px-3 py-1 rounded font-bangers text-xl">
                    {['A', 'B', 'C', 'D'][index]}
                  </span>
                  {option}
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>

      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={cn(
              "comic-border p-6 mb-8 text-xl font-bold",
              isCorrect ? "bg-green-100" : "bg-red-100"
            )}
          >
            <div className="flex items-start gap-4">
              {isCorrect ? (
                <CheckCircle2 className="w-12 h-12 text-green-600 shrink-0" />
              ) : (
                <XCircle className="w-12 h-12 text-red-600 shrink-0" />
              )}
              <div>
                <h4 className={cn("font-bangers text-3xl mb-2 flex items-center gap-4", isCorrect ? "text-green-700" : "text-red-700")}>
                  <span>{isTimeOut ? "TIME'S UP!" : isCorrect ? "CORRECT!" : "WRONG!"}</span>
                  {isCorrect && (
                    <span className="bg-green-600 text-white px-3 py-1 text-xl rounded transform rotate-3">
                      +{100 * (combo + 1)} PTS
                      {combo > 0 && ` (x${combo + 1} COMBO!)`}
                    </span>
                  )}
                </h4>
                <p>{question.explanation}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {showExplanation && (
        <div className="flex justify-end">
          <button onClick={handleNext} className="comic-btn text-2xl py-3 px-8">
            Continue &rarr;
          </button>
        </div>
      )}
    </div>
  );
};
