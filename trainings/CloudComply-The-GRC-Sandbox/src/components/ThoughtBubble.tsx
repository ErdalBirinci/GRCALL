import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ThoughtBubbleProps {
  text: string;
  isVisible: boolean;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

export const ThoughtBubble: React.FC<ThoughtBubbleProps> = ({ 
  text, 
  isVisible, 
  position = 'top',
  className = ''
}) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: position === 'top' ? 10 : position === 'bottom' ? -10 : 0 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: position === 'top' ? 10 : position === 'bottom' ? -10 : 0 }}
          className={`absolute z-50 pointer-events-none ${
            position === 'top' ? 'bottom-full mb-8 left-1/2 -translate-x-1/2' :
            position === 'bottom' ? 'top-full mt-8 left-1/2 -translate-x-1/2' :
            position === 'left' ? 'right-full mr-8 top-1/2 -translate-y-1/2' :
            'left-full ml-8 top-1/2 -translate-y-1/2'
          } ${className}`}
        >
          <div className="relative">
            {/* Main bubble */}
            <div className="bg-white border-4 border-black rounded-[2rem] p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-48 text-center font-sans font-bold text-sm leading-tight">
              {text}
            </div>
            
            {/* Medium circle */}
            <div className={`absolute bg-white border-[3px] border-black rounded-full w-5 h-5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
              position === 'top' ? '-bottom-4 left-[20%]' :
              position === 'bottom' ? '-top-4 right-[20%]' :
              position === 'left' ? '-right-4 bottom-[20%]' :
              '-left-4 top-[20%]'
            }`} />
            
            {/* Small circle */}
            <div className={`absolute bg-white border-2 border-black rounded-full w-3 h-3 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${
              position === 'top' ? '-bottom-8 left-[10%]' :
              position === 'bottom' ? '-top-8 right-[10%]' :
              position === 'left' ? '-right-8 bottom-[10%]' :
              '-left-8 top-[10%]'
            }`} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
