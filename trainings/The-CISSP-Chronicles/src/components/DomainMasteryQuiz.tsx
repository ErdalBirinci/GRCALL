import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Domain, Concept } from '../types';
import { ComicButton } from './ComicButton';
import { Trophy, AlertTriangle, ShieldCheck } from 'lucide-react';

interface MasteryQuestion {
  concept: Concept;
  options: string[];
}

interface DomainMasteryQuizProps {
  domain: Domain;
  onComplete: (passed: boolean) => void;
}

export function DomainMasteryQuiz({ domain, onComplete }: DomainMasteryQuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);

  const questions = useMemo<MasteryQuestion[]>(() => {
    const shuffledConcepts = [...domain.concepts].sort(() => Math.random() - 0.5);
    const selectedConcepts = shuffledConcepts.slice(0, Math.min(5, shuffledConcepts.length));
    
    return selectedConcepts.map(target => {
      const distractors: string[] = [];
      const available = [...domain.concepts].filter(c => c.term !== target.term);
      
      while (distractors.length < 3 && available.length > 0) {
        const idx = Math.floor(Math.random() * available.length);
        distractors.push(available[idx].def);
        available.splice(idx, 1);
      }
      
      return {
        concept: target,
        options: [target.def, ...distractors].sort(() => Math.random() - 0.5)
      };
    });
  }, [domain]);

  const handleSelect = (selectedDef: string) => {
    if (feedback) return;

    setSelectedOpt(selectedDef);
    const isCorrect = selectedDef === questions[currentIndex].concept.def;

    if (isCorrect) {
      setFeedback('correct');
      setScore(s => s + 1);
    } else {
      setFeedback('incorrect');
    }

    setTimeout(() => {
      setFeedback(null);
      setSelectedOpt(null);
      
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(i => i + 1);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const handleComplete = () => {
    // Arbitrary pass threshold: 4 out of 5 for mastery (or 80%)
    const passed = score >= Math.ceil(questions.length * 0.8);
    onComplete(passed);
  };

  if (showResult) {
    const passed = score >= Math.ceil(questions.length * 0.8);
    return (
      <div className="w-full max-w-2xl mx-auto text-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`bg-white border-8 border-black rounded-3xl p-8 comic-shadow mb-8 relative ${passed ? 'border-green-500' : 'border-red-500'}`}
        >
          <div className="flex justify-center mb-6">
            {passed ? (
              <Trophy className="w-24 h-24 text-yellow-400 fill-yellow-200" />
            ) : (
              <AlertTriangle className="w-24 h-24 text-red-500 fill-red-200" />
            )}
          </div>
          
          <h2 className="font-bangers text-4xl mb-4 uppercase">
            {passed ? 'MASTERY ACHIEVED!' : 'MASTERY FAILED!'}
          </h2>
          
          <p className="text-2xl font-bold font-sans mb-8">
            Score: {score} / {questions.length}
          </p>

          <p className="text-lg font-sans font-medium text-slate-700 mb-8">
            {passed 
              ? "You've proven your grasp of the core architecture. You have earned your badge!"
              : "You need an 80% or higher to prove your mastery. Review the concepts and try again!"}
          </p>
          
          <ComicButton onClick={handleComplete} variant={passed ? 'success' : 'danger'}>
            {passed ? 'CLAIM BADGE & CONTINUE' : 'RETURN TO BRIEFING'}
          </ComicButton>
        </motion.div>
      </div>
    );
  }

  const currentQ = questions[currentIndex];

  if (!currentQ) return null;

  return (
    <div className="w-full max-w-2xl mx-auto text-center">
      <div className="flex items-center justify-center gap-3 mb-6">
        <ShieldCheck className="w-10 h-10 text-fuchsia-400" />
        <h2 className="text-4xl font-bangers uppercase action-text text-white text-fuchsia-400">
          MASTERY QUIZ
        </h2>
      </div>
      
      <div className="bg-white border-8 border-black rounded-3xl p-8 comic-shadow mb-8 relative">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black text-white font-bangers text-2xl px-6 py-2 rounded-xl border-4 border-fuchsia-400 z-10 comic-shadow-sm">
          QUESTION {currentIndex + 1} OF {questions.length}
        </div>
        
        <h3 className="font-bangers text-3xl mb-2 text-fuchsia-600 mt-4">Identify the concept:</h3>
        <div className="text-4xl font-bangers text-black mb-8 underline decoration-wavy decoration-fuchsia-400 leading-tight">
          {currentQ.concept.term}
        </div>
        
        <div className="flex flex-col gap-4">
          {currentQ.options.map((opt, idx) => {
            let btnClass = "text-left text-lg font-bold p-4 normal-case font-sans";
            let variant: 'primary' | 'success' | 'danger' | 'secondary' = 'primary';
            
            if (feedback) {
              if (opt === currentQ.concept.def) {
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
              <div className="text-8xl font-bangers text-green-500 action-text rotate-[-10deg]">SPOT ON!</div>
            </motion.div>
          )}
          {feedback === 'incorrect' && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
            >
              <div className="text-8xl font-bangers text-red-500 action-text rotate-[10deg]">DENIED!</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
