import React, { useState } from 'react';
import { GLOSSARY } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, X } from 'lucide-react';

interface GlossaryTextProps {
  text: string;
  speed?: 'fast' | 'normal' | 'instant';
}

export function GlossaryText({ text, speed = 'instant' }: GlossaryTextProps) {
  const [activeTerm, setActiveTerm] = useState<string | null>(null);

  // Simple tokenization to find glossary terms
  const words = text.split(/(\s+)/);
  const terms = GLOSSARY.map(g => g.term);

  const termDef = GLOSSARY.find(g => g.term === activeTerm);
  
  const staggerDelay = speed === 'fast' ? 0.02 : speed === 'normal' ? 0.06 : 0;
  const isAnimated = speed !== 'instant';

  const containerVariants = {
    hidden: { opacity: isAnimated ? 0 : 1 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: staggerDelay } 
    }
  };
  
  const childVariants = {
    hidden: { opacity: isAnimated ? 0 : 1 },
    visible: { opacity: 1 }
  };

  return (
    <>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {words.map((word, i) => {
          const cleanWord = word.replace(/[.,!?]/g, '');
          const isTerm = terms.includes(cleanWord);
          
          if (isTerm) {
            return (
              <motion.span key={i} variants={childVariants}>
                <button 
                  className="font-bold text-blue-600 underline decoration-wavy decoration-blue-400 hover:bg-blue-100 px-1 rounded transition-colors"
                  onClick={() => setActiveTerm(cleanWord)}
                >
                  {cleanWord}
                </button>
                {word.replace(cleanWord, '')}
              </motion.span>
            );
          }
          return <motion.span key={i} variants={childVariants}>{word}</motion.span>;
        })}
      </motion.span>

      <AnimatePresence>
        {activeTerm && termDef && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white border-4 border-black p-6 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-sm w-full relative"
            >
              <button 
                onClick={() => setActiveTerm(null)}
                className="absolute -top-4 -right-4 w-10 h-10 bg-red-400 border-4 border-black rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-red-300"
              >
                <X size={20} strokeWidth={3} />
              </button>
              
              <div className="flex items-center gap-2 mb-4 text-blue-600">
                <BookOpen size={24} />
                <h3 className="font-bangers text-3xl tracking-wide">{termDef.term}</h3>
              </div>
              <p className="font-medium text-lg leading-relaxed font-comic">
                {termDef.definition}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
