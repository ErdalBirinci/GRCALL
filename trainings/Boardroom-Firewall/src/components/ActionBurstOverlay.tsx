import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ActionBurstOverlayProps {
  show: boolean;
  text?: string;
  variant?: 'threat' | 'pow' | 'crash' | 'boom' | 'warning';
  position?: 'top-right' | 'center' | 'top-center' | 'inline';
  onComplete?: () => void;
}

export const ActionBurstOverlay: React.FC<ActionBurstOverlayProps> = ({
  show,
  text,
  variant = 'threat',
  position = 'top-right',
}) => {
  const defaultText =
    text ||
    (variant === 'threat'
      ? 'THREAT!'
      : variant === 'crash'
      ? 'CRASH!'
      : variant === 'pow'
      ? 'POW!'
      : variant === 'boom'
      ? 'BOOM!'
      : 'ALERT!');

  const bgGradient =
    variant === 'threat' || variant === 'crash'
      ? 'from-rose-500 via-red-500 to-amber-500'
      : variant === 'pow'
      ? 'from-yellow-400 via-amber-400 to-orange-500'
      : 'from-cyan-400 via-blue-500 to-indigo-500';

  const positionClasses =
    position === 'center'
      ? 'fixed inset-0 flex items-center justify-center z-50 pointer-events-none'
      : position === 'top-center'
      ? 'absolute -top-10 left-1/2 -translate-x-1/2 z-40 pointer-events-none'
      : position === 'top-right'
      ? 'absolute -top-6 -right-4 z-40 pointer-events-none'
      : 'relative z-10 pointer-events-none';

  return (
    <AnimatePresence>
      {show && (
        <div className={positionClasses}>
          <motion.div
            initial={{ scale: 0, rotate: -25, opacity: 0 }}
            animate={{
              scale: [0, 1.35, 0.95, 1.1, 1],
              rotate: [-25, 12, -6, 8, 5],
              opacity: 1,
            }}
            exit={{ scale: 0, rotate: 30, opacity: 0 }}
            transition={{ duration: 0.45, ease: 'backOut' }}
            className="relative flex items-center justify-center p-4 filter drop-shadow-[6px_6px_0px_#000]"
          >
            {/* Comic Starburst SVG Background */}
            <svg
              className="absolute w-44 h-44 md:w-56 md:h-56 text-yellow-300 animate-pulse"
              viewBox="0 0 200 200"
              fill="currentColor"
            >
              <path
                d="M100 0 L122 52 L178 18 L152 72 L200 100 L152 128 L178 182 L122 148 L100 200 L78 148 L22 182 L48 128 L0 100 L48 72 L22 18 L78 52 Z"
                className="fill-yellow-300 stroke-black stroke-[6]"
              />
            </svg>

            {/* Inner Red/Orange Accent Burst */}
            <svg
              className="absolute w-36 h-36 md:w-44 md:h-44 text-rose-500 transform -rotate-12"
              viewBox="0 0 200 200"
              fill="currentColor"
            >
              <path
                d="M100 0 L122 52 L178 18 L152 72 L200 100 L152 128 L178 182 L122 148 L100 200 L78 148 L22 182 L48 128 L0 100 L48 72 L22 18 L78 52 Z"
                className="fill-rose-500 stroke-black stroke-[5]"
              />
            </svg>

            {/* Sound Burst Typography */}
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
              }}
              transition={{ repeat: Infinity, duration: 0.8, ease: 'easeInOut' }}
              className={`relative z-10 font-black font-bangers text-3xl md:text-5xl tracking-widest text-white uppercase px-4 py-1 text-center bg-gradient-to-r ${bgGradient} border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_#000] -rotate-3`}
            >
              <span className="hero-text-stroke text-yellow-300 block transform -rotate-2 scale-105">
                {defaultText}
              </span>
            </motion.div>

            {/* Action Speed Lines / Particles */}
            <span className="absolute -top-3 -left-3 text-2xl font-black font-bangers text-black select-none">
              💥
            </span>
            <span className="absolute -bottom-2 -right-3 text-2xl font-black font-bangers text-black select-none">
              ⚡
            </span>
            <span className="absolute -top-4 -right-2 text-xl font-black font-bangers text-black select-none">
              ✨
            </span>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
