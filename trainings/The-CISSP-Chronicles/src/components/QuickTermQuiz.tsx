import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Domain, Concept } from '../types';
import { ComicButton } from './ComicButton';

interface QuickTermQuizProps {
  domain: Domain;
  onReturn: () => void;
}

export function QuickTermQuiz({ domain, onReturn }: QuickTermQuizProps) {
  const [currentConcept, setCurrentConcept] = useState<Concept | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [streak, setStreak] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);

  const generateQuestion = useCallback(() => {
    if (domain.concepts.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * domain.concepts.length);
    const target = domain.concepts[randomIndex];
    
    const distractors: string[] = [];
    const available = [...domain.concepts];
    available.splice(randomIndex, 1);
    
    while (distractors.length < 3 && available.length > 0) {
      const idx = Math.floor(Math.random() * available.length);
      distractors.push(available[idx].def);
      available.splice(idx, 1);
    }
    
    const allOptions = [target.def, ...distractors].sort(() => Math.random() - 0.5);
    
    setCurrentConcept(target);
    setOptions(allOptions);
    setFeedback(null);
    setSelectedOpt(null);
  }, [domain]);

  useEffect(() => {
    generateQuestion();
  }, [generateQuestion]);

  const handleSelect = (selectedDef: string) => {
    if (feedback) return;

    setSelectedOpt(selectedDef);

    if (selectedDef === currentConcept?.def) {
      setFeedback('correct');
      setStreak(s => s + 1);
      setTimeout(generateQuestion, 1500);
    } else {
      setFeedback('incorrect');
      setStreak(0);
      setTimeout(() => {
        setFeedback(null);
        setSelectedOpt(null);
      }, 2000);
    }
  };

  if (!currentConcept) return null;

  return (
    <div className="w-full max-w-2xl mx-auto text-center">
      <h2 className="text-4xl font-bangers mb-6 uppercase action-text text-white">TERM QUIZ: {domain.title}</h2>
      
      <div className="bg-white border-8 border-black rounded-3xl p-8 comic-shadow mb-8 relative">
        {streak > 0 && (
          <div className="absolute -top-4 -right-4 bg-orange-400 text-white font-bangers text-xl px-4 py-1 border-4 border-black rounded-xl rotate-[5deg] animate-bounce z-10">
            STREAK: {streak}🔥
          </div>
        )}
        
        <h3 className="font-bangers text-3xl mb-2 text-cyan-600">Match the definition to:</h3>
        <div className="text-5xl font-bangers text-black mb-8 underline decoration-wavy decoration-yellow-400 leading-tight">
          {currentConcept.term}
        </div>
        
        <div className="flex flex-col gap-4">
          {options.map((opt, idx) => {
            let btnClass = "text-left text-lg font-bold p-4 normal-case font-sans";
            let variant: 'primary' | 'success' | 'danger' | 'secondary' = 'primary';
            
            if (feedback) {
              if (opt === currentConcept.def) {
                variant = 'success';
              } else if (opt === selectedOpt) {
                variant = 'danger';
              }
            }
            
            return (
              <ComicButton 
                key={idx} 
                onClick={() => handleSelect(opt)}
                variant={variant}
                className={btnClass}
                disabled={feedback !== null}
              >
                {opt}
              </ComicButton>
            );
          })}
        </div>
        
        <AnimatePresence>
          {feedback === 'correct' && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
            >
              <div className="text-8xl font-bangers text-green-500 action-text rotate-[-10deg]">CORRECT!</div>
            </motion.div>
          )}
          {feedback === 'incorrect' && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
            >
              <div className="text-8xl font-bangers text-red-500 action-text rotate-[10deg]">ZAP!</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <ComicButton onClick={onReturn} variant="secondary">
        BACK TO BRIEFING
      </ComicButton>
    </div>
  );
}
