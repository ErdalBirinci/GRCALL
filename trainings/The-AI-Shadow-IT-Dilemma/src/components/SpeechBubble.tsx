import React from 'react';
import { motion } from 'motion/react';
import { User, ShieldAlert, Cpu, Gavel, Smile, Angry } from 'lucide-react';
import { CHARACTERS } from '../data';
import { GlossaryText } from './GlossaryText';
import { Mood } from '../types';

interface SpeechBubbleProps {
  characterId: string;
  text: string;
  isHighTension?: boolean;
  mood?: Mood;
  textSpeed?: 'fast' | 'normal' | 'instant';
}

export function SpeechBubble({ characterId, text, isHighTension, mood = 'neutral', textSpeed = 'instant' }: SpeechBubbleProps) {
  const character = CHARACTERS[characterId] || { name: 'Unknown', role: 'Unknown', color: 'bg-gray-400' };
  
  let Icon = User;
  if (mood === 'happy') {
    Icon = Smile;
  } else if (mood === 'angry') {
    Icon = Angry;
  } else {
    // Default based on character if neutral
    if (characterId === 'sarah') Icon = User;
    if (characterId === 'dave') Icon = Cpu;
    if (characterId === 'ceo') Icon = ShieldAlert;
    if (characterId === 'legal') Icon = Gavel;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, x: -20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      className={`flex gap-4 sm:gap-6 mb-8 items-start relative ${isHighTension ? 'z-10' : ''}`}
    >
      {isHighTension && (
        <div className="absolute -inset-4 bg-red-500/20 rounded-3xl blur-xl -z-10 animate-pulse"></div>
      )}
      
      <motion.div 
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        className="flex flex-col items-center gap-2 shrink-0 relative"
      >
        {isHighTension && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-yellow-400/80 comic-burst-shape -z-10 animate-spin" style={{ animationDuration: '4s' }}></div>
        )}
        <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full border-4 border-black flex items-center justify-center ${character.color} shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative z-10 bg-white bg-opacity-90`}>
          <Icon size={32} className="text-black" />
        </div>
        <div className="text-center bg-white border-2 border-black px-2 py-1 rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] relative z-10">
          <p className="font-bangers text-black tracking-wider text-sm sm:text-base leading-none">{character.name}</p>
        </div>
      </motion.div>
      
      <div className={`relative bg-white border-4 border-black p-4 sm:p-6 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex-1 ${isHighTension ? 'border-red-500 shadow-[8px_8px_0px_0px_rgba(239,68,68,1)]' : ''} ${mood === 'angry' ? 'border-dashed border-red-600' : ''}`}>
        {/* Tail */}
        <div className={`absolute top-6 -left-4 w-4 h-4 border-b-4 border-l-4 border-black bg-white transform rotate-45 z-10 ${isHighTension || mood === 'angry' ? 'border-red-500' : ''}`}></div>
        <p className="text-lg sm:text-xl font-medium leading-relaxed text-black">
          <GlossaryText text={text} speed={textSpeed} />
        </p>
      </div>
    </motion.div>
  );
}
