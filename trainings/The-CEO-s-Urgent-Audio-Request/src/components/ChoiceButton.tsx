import React from 'react';
import { motion } from 'motion/react';

interface ChoiceButtonProps {
  text: string;
  onClick: () => void;
  index: number;
}

export function ChoiceButton({ text, onClick, index }: ChoiceButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, rotate: -1 }}
      whileTap={{ scale: 0.98, x: 2, y: 2 }}
      onClick={onClick}
      className="
        group relative w-full text-left p-4 pl-16 mb-4 rounded-xl border-4 border-black bg-white
        font-bold text-gray-900 comic-shadow
        transition-colors duration-150 overflow-hidden hover:bg-yellow-100
      "
    >
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-black border-r-4 border-black flex items-center justify-center text-white font-display text-2xl group-hover:bg-yellow-400 group-hover:text-black transition-colors">
        {index + 1}
      </div>
      <span className="text-lg font-sans font-bold leading-tight inline-block">{text}</span>
    </motion.button>
  );
}
