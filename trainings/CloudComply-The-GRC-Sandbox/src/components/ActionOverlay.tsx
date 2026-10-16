import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ActionOverlayProps {
  text: string;
  isVisible: boolean;
  onComplete: () => void;
  color?: 'yellow' | 'pink' | 'cyan' | 'red';
}

export const ActionOverlay: React.FC<ActionOverlayProps> = ({ 
  text, 
  isVisible, 
  onComplete,
  color = 'yellow' 
}) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onComplete();
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onComplete]);

  const getColorClasses = () => {
    switch (color) {
      case 'pink': return 'bg-pink-400 text-white';
      case 'cyan': return 'bg-cyan-400 text-white';
      case 'red': return 'bg-rose-500 text-white';
      case 'yellow':
      default: return 'bg-yellow-400 text-black';
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
          <motion.div
            initial={{ scale: 0, rotate: -20, opacity: 0 }}
            animate={{ 
              scale: [0, 1.5, 1], 
              rotate: [-20, 10, -5],
              opacity: 1 
            }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 10, duration: 0.5 }}
            className="relative"
          >
            {/* Burst background */}
            <svg viewBox="0 0 100 100" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 -z-10">
              <path 
                d="M50 0 L60 30 L100 20 L70 50 L100 80 L60 70 L50 100 L40 70 L0 80 L30 50 L0 20 L40 30 Z" 
                fill={color === 'yellow' ? '#fde047' : color === 'pink' ? '#f472b6' : color === 'cyan' ? '#22d3ee' : '#f43f5e'}
                stroke="#000"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            <div className="bg-white border-8 border-black p-4 px-8 rounded-full shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <span className={`font-display text-5xl md:text-7xl font-extrabold uppercase tracking-wider ${getColorClasses()} bg-clip-text text-transparent`} style={{ WebkitTextStroke: '2px black' }}>
                {text}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
