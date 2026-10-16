import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, X } from 'lucide-react';
import { Celebration } from './Celebration';

interface ToastProps {
  message: string;
  subMessage?: string;
  isVisible: boolean;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, subMessage, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <>
        {(message.includes('Badge') || message.includes('Hero') || message.includes('SECRET')) && <Celebration />}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-4 bg-purple-600 text-white p-4 pr-12 border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
          role="alert"
        >
          <div className="bg-white text-purple-600 p-2 border-2 border-black rounded-full">
            <Award size={32} strokeWidth={2.5} />
          </div>
          <div>
            <h4 className="font-black text-lg uppercase tracking-wider">{message}</h4>
            {subMessage && <p className="text-sm font-bold">{subMessage}</p>}
          </div>
          <button 
            onClick={onClose}
            className="absolute top-2 right-2 p-1 hover:bg-purple-700 transition-colors border-2 border-transparent hover:border-black"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
