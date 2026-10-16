import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QuizQuestion } from '../types';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';

interface QuizModuleProps {
  questions: QuizQuestion[];
  onComplete: () => void;
  onAnswerSubmit?: (isCorrect: boolean) => void;
}

export const QuizModule: React.FC<QuizModuleProps> = ({ questions, onComplete, onAnswerSubmit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const question = questions[currentIndex];
  const isCorrect = selectedAnswer === question.correctAnswerIndex;

  const handleSelect = (index: number) => {
    if (showExplanation) return; // Prevent changing answer
    const correct = index === question.correctAnswerIndex;
    setSelectedAnswer(index);
    setShowExplanation(true);
    if (onAnswerSubmit) {
      onAnswerSubmit(correct);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      onComplete();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-3xl mx-auto comic-border-lg bg-white p-8 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 bg-[#FF6600] text-white px-4 py-1 impact-text text-sm z-10">KNOWLEDGE CHECK</div>
      
      <div className="mb-8 mt-4">
        <h3 className="impact-text text-3xl mb-2 text-black">TEST YOUR MIGHT!</h3>
        <p className="font-sans font-bold text-xl text-black bg-[#FFFBEB] p-6 comic-border">
          {question.question}
        </p>
      </div>

      <div className="space-y-4">
        {question.options.map((option, index) => {
          let btnClass = "bg-white hover:bg-[#FFF100]";
          if (showExplanation) {
            if (index === question.correctAnswerIndex) {
              btnClass = "bg-green-500 text-white";
            } else if (index === selectedAnswer && !isCorrect) {
              btnClass = "bg-red-500 text-white";
            }
          }

          const letter = String.fromCharCode(65 + index); // A, B, C, D...

          return (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={showExplanation}
              className={`w-full border-4 border-black p-4 text-left group flex items-center gap-4 transition-colors ${btnClass}`}
            >
              <div className={`w-8 h-8 rounded-full border-2 border-black flex items-center justify-center font-black shrink-0 ${showExplanation && (index === question.correctAnswerIndex || index === selectedAnswer) ? 'bg-black text-white border-white' : 'group-hover:bg-[#FF6600] bg-white text-black'}`}>
                {letter}
              </div>
              <span className="font-bold text-lg">
                {option}
              </span>
              {showExplanation && index === question.correctAnswerIndex && <CheckCircle2 className="text-white flex-shrink-0 ml-auto" size={28} />}
              {showExplanation && index === selectedAnswer && !isCorrect && <XCircle className="text-white flex-shrink-0 ml-auto" size={28} />}
            </button>
          );
        })}
      </div>

      {showExplanation && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-8 p-6 comic-border ${isCorrect ? 'bg-green-100' : 'bg-red-100'}`}
        >
          <h4 className="impact-text text-3xl mb-2 text-black">{isCorrect ? 'SUCCESS!' : 'INCORRECT!'}</h4>
          <p className="font-sans font-bold text-black">{question.explanation}</p>
          
          <button
            onClick={handleNext}
            className="mt-6 w-full py-4 bg-black hover:bg-[#FF6600] text-white comic-border impact-text text-2xl tracking-widest flex items-center justify-center gap-2 transition-colors"
          >
            {currentIndex < questions.length - 1 ? 'NEXT QUESTION' : 'COMPLETE CHAPTER'}
            <ArrowRight size={24} />
          </button>
        </motion.div>
      )}
    </motion.div>
  );
};
