import React from 'react';
import { CharacterMood } from '../types';
import { motion } from 'motion/react';

interface CharacterAvatarProps {
  name: string;
  department: string;
  avatarColor: string;
  mood: CharacterMood;
  size?: 'sm' | 'md' | 'lg';
  previewMood?: CharacterMood | null;
  reactionCaption?: string | null;
}

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  name,
  department,
  avatarColor,
  mood,
  size = 'md',
  previewMood,
  reactionCaption
}) => {
  const activeMood = previewMood || mood;

  const sizeClasses = {
    sm: 'w-16 h-16 text-xs',
    md: 'w-24 h-24 text-sm',
    lg: 'w-32 h-32 text-base'
  }[size];

  // Map mood to rich comic emotion badges and sound words
  const moodConfig = {
    angry: {
      label: 'ANGRY!',
      sound: 'GRRR!',
      badge: '🔥 ANGRY',
      border: 'border-red-600 bg-red-100 text-red-900',
      popBg: 'bg-red-600 text-yellow-300',
      icons: ['💢', '🔥', '⚡']
    },
    stressed: {
      label: 'SWEATING!',
      sound: 'SWEAT!',
      badge: '💦 SWEATING',
      border: 'border-amber-500 bg-amber-100 text-amber-900',
      popBg: 'bg-amber-500 text-black',
      icons: ['💦', '😰', '💧']
    },
    smug: {
      label: 'SMUG',
      sound: 'HEH!',
      badge: '😏 SMUG',
      border: 'border-purple-600 bg-purple-100 text-purple-900',
      popBg: 'bg-purple-600 text-white',
      icons: ['😏', '✨', '💼']
    },
    skeptical: {
      label: 'SKEPTICAL',
      sound: 'HMMPF!',
      badge: '🧐 SKEPTICAL',
      border: 'border-blue-600 bg-blue-100 text-blue-900',
      popBg: 'bg-blue-600 text-white',
      icons: ['🧐', '❓', '🔎']
    },
    relieved: {
      label: 'RELIEVED',
      sound: 'PHEW!',
      badge: '😮‍💨 RELIEVED',
      border: 'border-emerald-600 bg-emerald-100 text-emerald-900',
      popBg: 'bg-emerald-500 text-black',
      icons: ['😮‍💨', '✨', '🟢']
    },
    triumphant: {
      label: 'PLEASED!',
      sound: 'YESS!',
      badge: '🏆 TRIUMPHANT',
      border: 'border-yellow-500 bg-yellow-100 text-yellow-900',
      popBg: 'bg-yellow-400 text-black',
      icons: ['✨', '🏆', '🎉']
    },
    neutral: {
      label: 'FOCUSED',
      sound: 'AHEM!',
      badge: '💬 FOCUSED',
      border: 'border-zinc-800 bg-zinc-100 text-zinc-900',
      popBg: 'bg-zinc-800 text-white',
      icons: ['💬', '📊', '🔍']
    },
    stern: {
      label: 'HARDLINE',
      sound: 'HALT!',
      badge: '⚖️ STERN',
      border: 'border-cyan-600 bg-cyan-100 text-cyan-900',
      popBg: 'bg-cyan-600 text-white',
      icons: ['⚖️', '🛑', '🛡️']
    },
    thoughtful: {
      label: 'THINKING',
      sound: 'AHA!',
      badge: '💡 THINKING',
      border: 'border-indigo-600 bg-indigo-100 text-indigo-900',
      popBg: 'bg-indigo-600 text-white',
      icons: ['💡', '💭', '🧩']
    }
  }[activeMood] || {
    label: 'FOCUSED',
    sound: 'AHEM!',
    badge: '💬 FOCUSED',
    border: 'border-zinc-800 bg-zinc-100 text-zinc-900',
    popBg: 'bg-zinc-800 text-white',
    icons: ['💬']
  };

  const getInitials = (n: string) => {
    return n
      .split(' ')
      .map((part) => part[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <div className="flex flex-col items-center select-none relative group">
      {/* Dynamic Comic Emotion Bubble floating above avatar head */}
      <motion.div
        key={activeMood + (reactionCaption || '')}
        initial={{ scale: 0.6, y: 10, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        className="absolute -top-11 z-20 flex flex-col items-center pointer-events-none"
      >
        <div
          className={`px-2.5 py-1 font-black text-[10px] md:text-xs uppercase border-2 border-black shadow-[3px_3px_0px_#000] flex items-center gap-1.5 transform ${
            activeMood === 'angry' || activeMood === 'stressed' ? '-rotate-3 animate-bounce' : 'rotate-2'
          } ${moodConfig.popBg}`}
        >
          <span className="text-sm">{moodConfig.icons[0]}</span>
          <span>{reactionCaption || moodConfig.sound}</span>
          {moodConfig.icons[1] && <span className="text-xs">{moodConfig.icons[1]}</span>}
        </div>
        {/* Pointer Triangle for speech bubble */}
        <div className="w-0 h-0 border-l-6 border-l-transparent border-r-6 border-r-transparent border-t-6 border-t-black -mt-[1px]" />
      </motion.div>

      {/* Main Avatar Box */}
      <div
        className={`relative ${sizeClasses} rounded-2xl border-4 border-black shadow-[5px_5px_0px_#000000] flex items-center justify-center font-black text-2xl transition-all transform hover:scale-105 overflow-hidden mt-3`}
        style={{ backgroundColor: avatarColor }}
      >
        {/* Halftone Dot Overlay Effect */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:6px_6px]" />

        {/* Vector Character Silhouette Initials */}
        <div className="relative z-10 flex flex-col items-center justify-center text-black font-black drop-shadow-[2px_2px_0px_#ffffff]">
          <span className="tracking-tighter text-3xl font-extrabold">{getInitials(name)}</span>
        </div>

        {/* Dynamic Comic Emotion FX Icons inside frame */}
        {activeMood === 'angry' && (
          <div className="absolute top-1.5 left-1 right-1 flex justify-between px-1 pointer-events-none">
            <span className="text-red-800 font-black text-sm animate-pulse">💢</span>
            <span className="text-red-800 font-black text-sm animate-bounce">⚡</span>
          </div>
        )}

        {activeMood === 'stressed' && (
          <div className="absolute top-1 right-1 pointer-events-none flex flex-col gap-1">
            <span className="text-cyan-800 font-black text-xs animate-ping">💧</span>
            <span className="text-cyan-700 font-black text-xs">💦</span>
          </div>
        )}

        {activeMood === 'triumphant' && (
          <div className="absolute top-1 left-1 right-1 flex justify-between pointer-events-none">
            <span className="text-yellow-300 font-black text-xs animate-spin">✨</span>
            <span className="text-yellow-300 font-black text-xs">🌟</span>
          </div>
        )}

        {activeMood === 'relieved' && (
          <div className="absolute top-1 right-1 text-xs text-emerald-800 font-black pointer-events-none">
            😮‍💨
          </div>
        )}

        {activeMood === 'thoughtful' && (
          <div className="absolute top-1 left-1 text-xs text-indigo-900 font-black pointer-events-none animate-pulse">
            💡
          </div>
        )}
      </div>

      {/* Name, Dept & Emotion Badge */}
      <div className="mt-2 text-center max-w-[150px]">
        <div className="font-extrabold text-xs tracking-wide uppercase text-black bg-yellow-300 border-2 border-black px-2 py-0.5 rounded shadow-[2px_2px_0px_#000] truncate">
          {name}
        </div>
        <div className="text-[10px] font-bold text-zinc-700 truncate mt-0.5">{department}</div>
        <div
          className={`mt-1 inline-block text-[9px] font-black uppercase px-2 py-0.5 border-2 border-black rounded-full shadow-[1px_1px_0px_#000] ${moodConfig.border}`}
        >
          {previewMood ? `PREVIEW: ${moodConfig.badge}` : moodConfig.badge}
        </div>
      </div>
    </div>
  );
};
