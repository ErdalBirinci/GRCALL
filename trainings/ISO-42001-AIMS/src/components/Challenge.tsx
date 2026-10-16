import React, { useState } from 'react';
import { Challenge as ChallengeType } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { playSound } from '../utils/audio';

interface ChallengeProps {
  challenge: ChallengeType;
  onComplete: () => void;
  onScoreChange: (change: number) => void;
}

export const Challenge: React.FC<ChallengeProps> = ({ challenge, onComplete, onScoreChange }) => {
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const selectedChoice = challenge.choices.find(c => c.id === selectedChoiceId);

  const handleSubmit = () => {
    if (!selectedChoiceId) return;
    setHasSubmitted(true);
    
    if (selectedChoice?.isCorrect) {
      playSound('success');
      // If they got it on the first try, don't penalize. If it's a retry, we already penalized.
    } else {
      playSound('error');
      // Penalize for wrong answer, but only once per attempt
      onScoreChange(-10);
      setAttempts(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (selectedChoice?.isCorrect) {
      playSound('click');
      onComplete();
    } else {
      playSound('click');
      // Reset to try again
      setHasSubmitted(false);
      setSelectedChoiceId(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col my-auto relative"
    >
      <div className="absolute -top-5 left-8 bg-red-600 text-white border-4 border-black px-4 py-2 transform -rotate-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h2 className="font-black text-xl italic uppercase tracking-tighter">CRITICAL DECISION</h2>
      </div>

      <div className="bg-yellow-400 border-4 border-black p-6 mb-8 mt-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="font-black uppercase text-lg italic leading-tight">{challenge.question}</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
        {challenge.choices.map((choice, idx) => {
          const isSelected = selectedChoiceId === choice.id;
          const showSuccess = hasSubmitted && isSelected && choice.isCorrect;
          const showError = hasSubmitted && isSelected && !choice.isCorrect;

          let bgClass = 'bg-cyan-100 hover:bg-cyan-200';
          if (isSelected) bgClass = 'bg-yellow-400';
          if (showSuccess) bgClass = 'bg-green-400';
          if (showError) bgClass = 'bg-red-400';

          return (
            <button
              key={choice.id}
              disabled={hasSubmitted}
              onClick={() => setSelectedChoiceId(choice.id)}
              className={`group relative border-4 border-black p-4 text-left transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-start ${bgClass} ${hasSubmitted ? 'cursor-default' : 'cursor-pointer hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}`}
            >
              <div className="font-black text-sm uppercase mb-2">Option {String.fromCharCode(65 + idx)}</div>
              <p className="text-[12px] font-bold italic leading-tight flex-1">{choice.text}</p>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {hasSubmitted && selectedChoice && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-8 p-4 border-4 border-black flex items-start gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${selectedChoice.isCorrect ? 'bg-green-400' : 'bg-red-400'}`}
          >
            {selectedChoice.isCorrect ? <CheckCircle size={32} className="text-black shrink-0" /> : <AlertCircle size={32} className="text-black shrink-0" />}
            <div>
              <div className="bg-black text-white text-[10px] font-bold uppercase px-2 py-1 inline-block mb-1">
                {selectedChoice.isCorrect ? 'SYSTEM UPDATE: SUCCESS' : 'SYSTEM UPDATE: FAILURE'}
              </div>
              <p className="text-sm font-bold italic">{selectedChoice.feedback}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8 flex justify-end">
        {!hasSubmitted ? (
          <button
            onClick={handleSubmit}
            disabled={!selectedChoiceId}
            className={`font-black uppercase text-sm px-8 py-3 border-4 border-black transition-all ${selectedChoiceId ? 'bg-black text-white cursor-pointer shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1' : 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]'}`}
          >
            Execute Command
          </button>
        ) : (
          <button
            onClick={handleNext}
            className={`font-black uppercase text-sm px-8 py-3 border-4 border-black text-black cursor-pointer shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all ${selectedChoice?.isCorrect ? 'bg-green-500' : 'bg-yellow-400'}`}
          >
            {selectedChoice?.isCorrect ? 'PROCEED' : 'RETRY PROTOCOL'}
          </button>
        )}
      </div>
    </motion.div>
  );
};
