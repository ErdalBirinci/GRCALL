import { useMemo } from 'react';
import { TargetAndTransition, Transition } from 'motion/react';
import { CisoDialogue } from '../data/cisoDialogue';

export interface CisoAnimationConfig {
  initial: TargetAndTransition;
  animate: TargetAndTransition;
  transition: Transition;
  bubbleClassNames: string;
  badgeEmoji: string;
  soundEffect: 'pop' | 'alarm' | 'click' | 'success' | 'fanfare';
}

/**
 * Custom hook to dynamically generate Framer Motion animation properties,
 * styling accents, and audio triggers based on the CISO's sentiment / mood.
 */
export function useCisoAnimation(mood: CisoDialogue['mood']): CisoAnimationConfig {
  return useMemo(() => {
    switch (mood) {
      case 'alarmed':
        return {
          initial: { scale: 0.85, opacity: 0, x: -10, rotate: -3 },
          animate: {
            scale: [0.85, 1.05, 0.98, 1.02, 1],
            x: [0, -12, 12, -8, 8, -4, 4, 0],
            rotate: [0, -4, 4, -2, 2, 0],
            opacity: 1,
          },
          transition: {
            duration: 0.55,
            ease: 'easeOut',
          },
          bubbleClassNames: 'border-rose-600 shadow-[6px_6px_0_0_rgba(225,29,72,1)] bg-rose-50/90',
          badgeEmoji: '🚨 ALARMED SHAKE',
          soundEffect: 'alarm',
        };

      case 'snarky':
        return {
          initial: { scale: 0.8, opacity: 0, y: -20, rotate: -6 },
          animate: {
            scale: [0.8, 1.06, 0.97, 1],
            y: [-20, 6, -2, 0],
            rotate: [-6, 4, -2, 0],
            opacity: 1,
          },
          transition: {
            duration: 0.45,
            ease: 'backOut',
          },
          bubbleClassNames: 'border-amber-500 shadow-[6px_6px_0_0_rgba(245,158,11,1)] bg-amber-50/90',
          badgeEmoji: '😼 SNARKY WOBBLE',
          soundEffect: 'click',
        };

      case 'impressed':
        return {
          initial: { scale: 0.5, opacity: 0, y: 30, rotate: 4 },
          animate: {
            scale: [0.5, 1.1, 0.95, 1],
            y: [30, -8, 0],
            rotate: [4, -2, 0],
            opacity: 1,
          },
          transition: {
            type: 'spring',
            stiffness: 450,
            damping: 16,
          },
          bubbleClassNames: 'border-emerald-600 shadow-[6px_6px_0_0_rgba(5,150,105,1)] bg-emerald-50/90',
          badgeEmoji: '⭐ IMPRESSED SPRING',
          soundEffect: 'fanfare',
        };

      case 'tactical':
        return {
          initial: { x: -50, opacity: 0, scale: 0.92 },
          animate: {
            x: 0,
            opacity: 1,
            scale: 1,
          },
          transition: {
            duration: 0.38,
            ease: [0.16, 1, 0.3, 1], // Sharp tactical cubic-bezier
          },
          bubbleClassNames: 'border-purple-600 shadow-[6px_6px_0_0_rgba(147,51,234,1)] bg-purple-50/90',
          badgeEmoji: '🎯 TACTICAL SLIDE',
          soundEffect: 'pop',
        };

      case 'neutral':
      default:
        return {
          initial: { y: -15, opacity: 0, scale: 0.98 },
          animate: {
            y: 0,
            opacity: 1,
            scale: 1,
          },
          transition: {
            duration: 0.3,
            ease: 'easeOut',
          },
          bubbleClassNames: 'border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] bg-white',
          badgeEmoji: '🛡️ DIRECTIVE FADE',
          soundEffect: 'pop',
        };
    }
  }, [mood]);
}
