import { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { Quiz } from '../types';
import { useSound } from '../hooks/useSound';

export function QuizPanel({ 
  quiz, 
  onComplete 
}: { 
  quiz: Quiz; 
  onComplete: (earnedXp: number) => void 
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const { playSuccess, playError, playBlip } = useSound();

  const handleSelect = useCallback((idx: number) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    if (idx === quiz.correct) {
      playSuccess();
    } else {
      playError();
    }
  }, [showResult, quiz.correct, playSuccess, playError]);

  const handleContinue = useCallback(() => {
    playBlip();
    onComplete(selected === quiz.correct ? 50 : 10);
  }, [onComplete, selected, quiz.correct, playBlip]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showResult) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleContinue();
        }
        return;
      }
      
      const keyMap: Record<string, number> = { 'a': 0, 'b': 1, 'c': 2, 'd': 3, '1': 0, '2': 1, '3': 2, '4': 3 };
      const optionIdx = keyMap[e.key.toLowerCase()];
      if (optionIdx !== undefined && optionIdx < quiz.options.length) {
        handleSelect(optionIdx);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showResult, quiz.options.length, handleSelect, handleContinue]);

  return (
    <motion.div 
      initial={{ opacity: 0, rotate: -2 }}
      animate={{ opacity: 1, rotate: 0 }}
      className="comic-panel bg-[#FFD93D] w-full max-w-4xl mx-auto"
    >
      <div className="bg-white p-6 comic-border mb-6">
        <h2 className="text-3xl text-[#FF6B6B] mb-2 uppercase">Knowledge Check!</h2>
        <p className="text-2xl font-bold font-comic">{quiz.question}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quiz.options.map((opt, idx) => {
          let btnClass = "bg-white text-left font-comic text-xl comic-border comic-shadow p-4 hover:bg-gray-100 transition-colors";
          
          if (showResult) {
            if (idx === quiz.correct) btnClass = "bg-[#4ECDC4] text-left font-comic text-xl comic-border comic-shadow p-4";
            else if (idx === selected) btnClass = "bg-[#FF6B6B] text-left font-comic text-xl comic-border comic-shadow p-4";
            else btnClass = "bg-gray-200 text-left font-comic text-xl comic-border comic-shadow p-4 opacity-50";
          }

          return (
            <button 
              key={idx}
              onClick={() => handleSelect(idx)}
              className={btnClass}
              disabled={showResult}
            >
              <span className="font-bangers mr-2">{String.fromCharCode(65 + idx)}.</span>
              {opt}
            </button>
          );
        })}
      </div>

      {showResult && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 bg-white comic-border p-4"
        >
          <h3 className={`text-3xl font-bangers ${selected === quiz.correct ? 'text-[#4ECDC4]' : 'text-[#FF6B6B]'}`}>
            {selected === quiz.correct ? 'BOOM! CORRECT!' : 'ZAP! INCORRECT!'}
          </h3>
          <p className="text-xl font-bold mt-2">{quiz.explanation}</p>
          
          <div className="mt-4 flex justify-end">
             <button onClick={handleContinue} className="comic-button">
              {selected === quiz.correct ? 'Continue' : 'I Understand'}
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
