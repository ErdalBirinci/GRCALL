import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { HighlightedText } from './HighlightedText';

interface RiskAlertOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  feedback: string;
}

export const RiskAlertOverlay: React.FC<RiskAlertOverlayProps> = ({ isOpen, onClose, feedback }) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -50 }}
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[300] pointer-events-none"
        >
          <div className="bg-red-600 text-white comic-border-lg p-6 shadow-2xl flex flex-col items-center max-w-lg text-center transform -rotate-2">
            <div className="flex items-center gap-3 mb-4 border-b-4 border-white pb-2 w-full justify-center">
              <AlertTriangle size={40} className="text-[#FFF100] animate-pulse" />
              <h2 className="impact-text text-3xl tracking-widest uppercase">COMPLIANCE VIOLATION</h2>
              <AlertTriangle size={40} className="text-[#FFF100] animate-pulse" />
            </div>
            <p className="font-sans font-bold text-xl leading-relaxed">
              <HighlightedText text={feedback} onHover={() => {}} />
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
