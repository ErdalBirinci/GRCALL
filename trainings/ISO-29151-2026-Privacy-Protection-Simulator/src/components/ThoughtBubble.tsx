import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cloud, Brain, Sparkles, MessageSquareDashed } from 'lucide-react';
import { CharacterId } from '../types';
import { RichComicText } from './RichComicText';

interface ThoughtBubbleProps {
  character: CharacterId;
  monologue: string;
  isVisible: boolean;
  position?: 'top' | 'right' | 'left' | 'bottom';
  className?: string;
}

export const ThoughtBubble: React.FC<ThoughtBubbleProps> = ({
  character,
  monologue,
  isVisible,
  position = 'top',
  className = '',
}) => {
  const characterNames: Record<CharacterId, { name: string; tagBg: string }> = {
    lexi: { name: 'Agent Lexi', tagBg: 'bg-purple-900 text-yellow-300' },
    bytes: { name: 'Bytes AI', tagBg: 'bg-cyan-700 text-white' },
    shadowbyte: { name: 'Dr. Shadowbyte', tagBg: 'bg-gray-800 text-purple-300' },
    buzz: { name: 'CMO Buzz', tagBg: 'bg-orange-600 text-white' },
    thorne: { name: 'Auditor Thorne', tagBg: 'bg-emerald-800 text-white' },
  };

  const meta = characterNames[character] || characterNames.lexi;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 10 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
          className={`absolute z-40 pointer-events-none ${
            position === 'top'
              ? 'bottom-full mb-3 left-1/2 -translate-x-1/2'
              : position === 'right'
              ? 'left-full ml-3 top-1/2 -translate-y-1/2'
              : position === 'left'
              ? 'right-full mr-3 top-1/2 -translate-y-1/2'
              : 'top-full mt-3 left-1/2 -translate-x-1/2'
          } ${className}`}
        >
          {/* Main Scalloped Comic Thought Cloud */}
          <div className="bg-sky-50 border-3 border-black rounded-3xl p-3.5 shadow-[5px_5px_0px_0px_#000] max-w-xs sm:max-w-sm w-64 sm:w-72 relative">
            {/* Thought Cloud Header Tag */}
            <div className="flex items-center justify-between gap-1.5 border-b border-black/15 pb-1.5 mb-2">
              <div className="flex items-center gap-1">
                <span className="text-base animate-bounce">💭</span>
                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border border-black ${meta.tagBg}`}>
                  {meta.name}'s Inner Thought
                </span>
              </div>
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            </div>

            {/* Monologue Text */}
            <p className="text-xs font-black text-gray-900 leading-snug italic">
              "<RichComicText text={monologue} />"
            </p>

            {/* Thought Trail Dots (° o O) */}
            <div className="absolute -bottom-3 left-6 flex flex-col items-center gap-0.5">
              <div className="w-3 h-3 rounded-full bg-sky-50 border-2 border-black shadow-[1px_1px_0px_0px_#000]" />
              <div className="w-2 h-2 rounded-full bg-sky-50 border-2 border-black shadow-[1px_1px_0px_0px_#000] -translate-x-1" />
              <div className="w-1.5 h-1.5 rounded-full bg-sky-50 border border-black -translate-x-2" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
