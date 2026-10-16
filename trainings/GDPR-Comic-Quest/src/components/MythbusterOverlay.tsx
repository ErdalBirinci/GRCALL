import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap } from 'lucide-react';

interface Myth {
  statement: string;
  isMyth: boolean;
  explanation: string;
}

interface MythbusterOverlayProps {
  isOpen: boolean;
  myth: Myth | null;
  onClose: () => void;
}

export const MythbusterOverlay: React.FC<MythbusterOverlayProps> = ({ isOpen, myth, onClose }) => {
  const [answered, setAnswered] = useState<boolean | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  // Reset state when a new myth opens
  React.useEffect(() => {
    if (isOpen) {
      setAnswered(null);
      setIsCorrect(null);
    }
  }, [isOpen]);

  if (!myth) return null;

  const handleAnswer = (guessIsMyth: boolean) => {
    setAnswered(true);
    setIsCorrect(guessIsMyth === myth.isMyth);
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[250] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-[#FFF100] comic-border-lg p-8 max-w-2xl w-full relative"
          >
            <button
              onClick={handleClose}
              className="absolute -top-4 -right-4 bg-red-500 text-white p-2 comic-border hover:bg-red-600 hover:scale-110 transition-all z-10"
            >
              <X size={24} />
            </button>

            <div className="flex items-center justify-center gap-3 mb-6 bg-black text-white p-4 comic-border transform -rotate-2 shadow-lg">
              <Zap size={32} className="text-[#FF6600]" />
              <h2 className="impact-text text-3xl md:text-4xl uppercase tracking-wider">Mythbuster!</h2>
              <Zap size={32} className="text-[#FF6600]" />
            </div>

            <div className="bg-white p-6 comic-border mb-6">
              <p className="font-sans font-bold text-2xl text-center text-black leading-tight">
                "{myth.statement}"
              </p>
            </div>

            {!answered ? (
              <div className="flex flex-col md:flex-row gap-4">
                <button
                  onClick={() => handleAnswer(false)}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white comic-border p-4 impact-text text-2xl uppercase transition-transform hover:scale-105"
                >
                  FACT
                </button>
                <button
                  onClick={() => handleAnswer(true)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white comic-border p-4 impact-text text-2xl uppercase transition-transform hover:scale-105"
                >
                  MYTH
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className={`comic-border p-6 ${isCorrect ? 'bg-green-100' : 'bg-red-100'}`}
              >
                <h3 className={`impact-text text-3xl mb-2 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                  {isCorrect ? 'CORRECT!' : 'BUSTED!'}
                </h3>
                <p className="font-sans font-bold text-lg mb-4 text-black">
                  This statement is a <span className="uppercase text-[#FF6600] font-black">{myth.isMyth ? 'MYTH' : 'FACT'}</span>.
                </p>
                <p className="font-sans text-gray-800 leading-relaxed mb-6">
                  {myth.explanation}
                </p>
                <button
                  onClick={handleClose}
                  className="w-full bg-black text-white hover:bg-[#FF6600] comic-border p-3 impact-text text-xl transition-colors"
                >
                  CONTINUE
                </button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
