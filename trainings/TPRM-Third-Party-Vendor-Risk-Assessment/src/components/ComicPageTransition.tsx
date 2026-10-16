import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { playComicSound } from '../utils/audio';

interface ComicPageTransitionProps {
  moduleKey: string;
  audioEnabled: boolean;
  children: React.ReactNode;
}

const COMIC_ACTION_WORDS: Record<string, { word: string; bg: string; text: string }> = {
  module1: { word: 'KAPOW!', bg: 'bg-yellow-400', text: 'text-black' },
  module2: { word: 'BAM!', bg: 'bg-rose-500', text: 'text-white' },
  module3: { word: 'WHAM!', bg: 'bg-purple-600', text: 'text-yellow-300' },
  module4: { word: 'BOOM!', bg: 'bg-emerald-500', text: 'text-black' },
  module5: { word: 'ZAP!', bg: 'bg-blue-600', text: 'text-white' },
  reportCard: { word: 'VICTORY!', bg: 'bg-yellow-300', text: 'text-black' },
  sandbox: { word: 'LAB MODE!', bg: 'bg-cyan-400', text: 'text-black' },
};

export const ComicPageTransition: React.FC<ComicPageTransitionProps> = ({
  moduleKey,
  audioEnabled,
  children,
}) => {
  const [showKapow, setShowKapow] = useState<boolean>(true);

  useEffect(() => {
    setShowKapow(true);
    playComicSound('page', audioEnabled);

    const timer = setTimeout(() => {
      setShowKapow(false);
    }, 750);

    return () => clearTimeout(timer);
  }, [moduleKey, audioEnabled]);

  const actionInfo = COMIC_ACTION_WORDS[moduleKey] || {
    word: 'SWOOSH!',
    bg: 'bg-yellow-400',
    text: 'text-black',
  };

  return (
    <div className="relative min-h-[500px] perspective-1000">
      
      {/* "KAPOW!" Burst Overlay */}
      <AnimatePresence>
        {showKapow && (
          <motion.div
            key={`kapow-${moduleKey}`}
            initial={{ scale: 0, opacity: 0, rotate: -15 }}
            animate={{ scale: [0, 1.35, 1], opacity: 1, rotate: [-15, 8, -4] }}
            exit={{ scale: 1.2, opacity: 0, rotate: 12 }}
            transition={{ duration: 0.45, ease: 'backOut' }}
            className="pointer-events-none fixed top-24 left-1/2 -translate-x-1/2 z-40"
          >
            <div className="relative flex items-center justify-center">
              {/* Starburst backdrop shape */}
              <div
                className={`px-8 py-4 ${actionInfo.bg} ${actionInfo.text} font-black text-3xl sm:text-4xl uppercase tracking-widest border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] rounded-3xl transform -rotate-3 border-dashed`}
                style={{
                  clipPath:
                    'polygon(0% 15%, 12% 0%, 85% 5%, 100% 20%, 95% 80%, 80% 100%, 15% 95%, 0% 75%)',
                }}
              >
                <div className="flex items-center gap-2 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
                  <span>⚡</span>
                  <span>{actionInfo.word}</span>
                  <span>⚡</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Module Content Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={moduleKey}
          initial={{ opacity: 0, scale: 0.95, rotateY: -10, y: 15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, rotateY: 10, y: -15 }}
          transition={{
            duration: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full transform-gpu"
        >
          {children}
        </motion.div>
      </AnimatePresence>

    </div>
  );
};
