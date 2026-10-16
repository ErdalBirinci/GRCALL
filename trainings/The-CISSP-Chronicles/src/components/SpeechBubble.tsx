import React from 'react';
import { motion } from 'motion/react';

export function SpeechBubble({ text, pointer = 'left' }: { text: string, pointer?: 'left' | 'right' }) {
  return (
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="relative bg-white border-4 border-black p-4 rounded-2xl comic-shadow-sm mb-8 z-10"
    >
      <p className="text-lg font-bold leading-relaxed">{text}</p>
      
      {/* Speech bubble tail */}
      {pointer === 'left' && (
        <div className="absolute -bottom-6 left-8 w-6 h-6 bg-white border-b-4 border-l-4 border-black transform -rotate-45" />
      )}
      {pointer === 'right' && (
        <div className="absolute -bottom-6 right-8 w-6 h-6 bg-white border-b-4 border-r-4 border-black transform rotate-45" />
      )}
    </motion.div>
  );
}
