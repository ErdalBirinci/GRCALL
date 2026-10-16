import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Character, Dialogue } from '../types';
import { Bot, User, ShieldAlert, Cpu } from 'lucide-react';
import { useSound } from '../hooks/useSound';

export function ComicPanel({ 
  dialogue, 
  onNext 
}: { 
  dialogue: Dialogue; 
  onNext: () => void 
}) {
  const { playBlip } = useSound();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        playBlip();
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNext, playBlip]);

  const handleNextClick = () => {
    playBlip();
    onNext();
  };

  const getAvatar = (character: Character) => {
    switch (character) {
      case 'Commander Ada': return <ShieldAlert className="w-12 h-12 text-black" fill="#FFD93D" strokeWidth={2} />;
      case 'Rookie': return <User className="w-12 h-12 text-black" fill="#4ECDC4" strokeWidth={2} />;
      case 'Hacker X': return <Bot className="w-12 h-12 text-black" fill="#FF6B6B" strokeWidth={2} />;
      case 'System': return <Cpu className="w-12 h-12 text-black" fill="#gray" strokeWidth={2} />;
    }
  };

  const getBgColor = (character: Character) => {
    switch (character) {
      case 'Commander Ada': return 'bg-[#FFE66D]';
      case 'Rookie': return 'bg-[#4ECDC4]';
      case 'Hacker X': return 'bg-[#FF6B6B]';
      case 'System': return 'bg-gray-200';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      className={`comic-panel flex flex-col md:flex-row gap-6 items-center w-full max-w-4xl mx-auto ${getBgColor(dialogue.character)}`}
    >
      <div className="flex flex-col items-center min-w-[120px]">
        <div className="bg-white p-3 rounded-full comic-border comic-shadow mb-2">
          {getAvatar(dialogue.character)}
        </div>
        <span className="font-bangers text-xl tracking-wider text-center">{dialogue.character}</span>
      </div>

      <div className="flex-1 relative">
        <div className="speech-bubble">
          {dialogue.text}
        </div>
      </div>

      <div className="mt-4 md:mt-0 flex justify-end w-full md:w-auto">
        <button onClick={handleNextClick} className="comic-button">
          Next 
        </button>
      </div>
    </motion.div>
  );
}
