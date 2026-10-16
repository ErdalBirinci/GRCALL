import React from 'react';
import { motion } from 'motion/react';
import { CHARACTERS } from '../data/tprmScenarios';
import { DialogueLine } from '../types';

interface ComicPanelProps {
  dialogue?: DialogueLine;
  title?: string;
  badge?: string;
  badgeBg?: string;
  children?: React.ReactNode;
  accentBorder?: string;
  className?: string;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({
  dialogue,
  title,
  badge,
  badgeBg = 'bg-rose-500 text-white',
  children,
  className = '',
}) => {
  const char = dialogue ? CHARACTERS[dialogue.characterId] : null;
  const hasBadge = !!(badge || dialogue?.badgeText);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`relative bg-amber-50/80 rounded-2xl border-4 border-black p-4 sm:p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] overflow-visible ${
        hasBadge ? 'mt-4 pt-6 sm:pt-7' : ''
      } ${className}`}
      style={{
        backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.08) 1.5px, transparent 1.5px)',
        backgroundSize: '12px 12px',
      }}
    >
      {/* Top Action Badge (e.g. OBJECTION!, CRITICAL FINDING!) */}
      {hasBadge && (
        <div className="absolute -top-3.5 left-6 z-20 pointer-events-none">
          <span className={`px-3 py-1 font-black text-xs sm:text-sm uppercase tracking-wider rounded-lg border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] inline-flex items-center gap-1.5 transform -rotate-2 whitespace-nowrap ${badgeBg}`}>
            <span>💥</span>
            <span>{badge || dialogue?.badgeText}</span>
          </span>
        </div>
      )}

      {/* Header Title if present */}
      {title && (
        <div className="mb-4 pb-2 border-b-2 border-black/20 flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base md:text-lg font-black uppercase text-black tracking-tight flex items-center gap-2 flex-wrap leading-snug">
            <span className="w-3 h-3 bg-yellow-400 rounded-full border border-black inline-block shrink-0"></span>
            <span className="break-words">{title}</span>
          </h3>
        </div>
      )}

      {/* Dialogue Area with Character Avatar & Speech Bubble */}
      {dialogue && char && (
        <div className="flex flex-col sm:flex-row items-start gap-4 my-2">
          
          {/* Character Avatar Box */}
          <div className="flex sm:flex-col items-center gap-2 shrink-0">
            <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-3 border-black flex items-center justify-center text-2xl sm:text-3xl shadow-[3px_3px_0_0_rgba(0,0,0,1)] ${char.avatarBg}`}>
              {char.avatarIcon}
            </div>
            <div className="text-left sm:text-center">
              <div className="text-xs font-black uppercase text-black leading-tight">
                {char.name}
              </div>
              <div className="text-[10px] font-bold text-zinc-600">
                {char.role}
              </div>
            </div>
          </div>

          {/* Comic Speech Bubble */}
          <div className="relative flex-1 bg-white border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
            
            {/* Speech Bubble Tail (Triangle pointing to avatar) */}
            <div className="hidden sm:block absolute -left-3 top-5 w-0 h-0 border-t-8 border-t-transparent border-r-12 border-r-black border-b-8 border-b-transparent">
              <div className="absolute left-1 -top-2 w-0 h-0 border-t-8 border-t-transparent border-r-12 border-r-white border-b-8 border-b-transparent"></div>
            </div>

            {/* Expression Indicator */}
            <div className="flex items-center justify-between mb-1.5 border-b border-zinc-100 pb-1">
              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase border border-black ${char.badgeColor}`}>
                {char.name.split(' ')[0]}
              </span>
              {dialogue.expression && (
                <span className="text-[10px] font-mono font-bold uppercase text-zinc-500 bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-300">
                  [{dialogue.expression}]
                </span>
              )}
            </div>

            <p className="text-sm sm:text-base font-bold text-black leading-relaxed font-sans">
              "{dialogue.text}"
            </p>
          </div>
        </div>
      )}

      {/* Main Content Children */}
      {children && <div className="mt-3">{children}</div>}
    </motion.div>
  );
};
