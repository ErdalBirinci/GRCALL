import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface SpeechBubbleProps {
  text: string;
  isThought?: boolean;
}

export function SpeechBubble({ text, isThought }: SpeechBubbleProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    setDisplayedText('');
    setIsTyping(true);
    let i = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(intervalId);
        setIsTyping(false);
      }
    }, 15);

    return () => clearInterval(intervalId);
  }, [text]);

  const handleSkip = () => {
    if (isTyping) {
      setDisplayedText(text);
      setIsTyping(false);
    }
  };

  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", bounce: 0.4 }}
      className="relative mb-8 cursor-pointer" 
      onClick={handleSkip}
    >
      <div className={`
        relative z-10 p-5 border-4 border-black bg-white
        ${isThought ? 'rounded-3xl' : 'rounded-xl'}
        text-xl font-sans font-bold text-gray-900 comic-shadow
      `}>
        {displayedText}
        {isTyping && <span className="inline-block w-2 h-5 bg-black ml-1 animate-pulse" />}
      </div>
      {/* Tail */}
      {!isThought && (
        <div className="absolute -bottom-4 left-10 w-6 h-6 bg-white border-b-4 border-r-4 border-black transform rotate-45 z-0" />
      )}
      {isThought && (
        <>
          <div className="absolute -bottom-5 left-10 w-5 h-5 bg-white border-4 border-black rounded-full z-0" />
          <div className="absolute -bottom-10 left-12 w-3 h-3 bg-white border-4 border-black rounded-full z-0" />
        </>
      )}
    </motion.div>
  );
}
