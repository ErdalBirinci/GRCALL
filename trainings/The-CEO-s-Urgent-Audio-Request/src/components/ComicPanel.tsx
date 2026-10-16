import React from 'react';
import { Character } from '../types';
import { User, ShieldAlert, Cpu, PhoneCall, Briefcase, FileText, Ghost } from 'lucide-react';
import { motion } from 'motion/react';

interface ComicPanelProps {
  children: React.ReactNode;
  character: Character;
  isSystem?: boolean;
  isUrgent?: boolean;
}

export function ComicPanel({ children, character, isSystem, isUrgent }: ComicPanelProps) {
  let bgColor = 'bg-white';
  let Icon = User;
  let avatarColor = 'bg-gray-200';
  let borderColor = 'border-black';
  
  if (isSystem) { bgColor = 'bg-blue-50'; Icon = Cpu; avatarColor = 'bg-blue-300'; }
  else if (character.includes('CEO')) { bgColor = 'bg-red-50'; Icon = PhoneCall; avatarColor = 'bg-red-300'; }
  else if (character.includes('You')) { bgColor = 'bg-yellow-50'; Icon = Briefcase; avatarColor = 'bg-yellow-300'; }
  else if (character.includes('Security') || character.includes('CISO') || character.includes('Helpdesk')) { bgColor = 'bg-green-50'; Icon = ShieldAlert; avatarColor = 'bg-green-300'; }
  else if (character.includes('Attacker')) { bgColor = 'bg-fuchsia-50'; Icon = Ghost; avatarColor = 'bg-fuchsia-400'; borderColor = 'border-fuchsia-900'; }
  else if (character.includes('Bank') || character.includes('CFO')) { bgColor = 'bg-orange-50'; Icon = Briefcase; avatarColor = 'bg-orange-300'; }
  else if (character.includes('Narrator')) { bgColor = 'bg-gray-100'; Icon = FileText; avatarColor = 'bg-gray-300'; }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className={`relative w-full max-w-2xl mx-auto border-4 ${borderColor} rounded-xl p-8 comic-shadow-lg ${bgColor} mb-12 transition-all duration-300 ${isUrgent ? 'animate-shake ring-4 ring-red-500 ring-offset-4 diagonal-stripes-danger' : 'diagonal-stripes'}`}
    >
      {/* Character Avatar & Label */}
      <div className="absolute -top-8 -left-4 md:-left-8 flex items-center gap-2 transform -rotate-3 z-20">
        <div className={`w-16 h-16 rounded-full border-4 ${borderColor} ${avatarColor} flex items-center justify-center comic-shadow`}>
           <Icon size={32} className="text-black" />
        </div>
        <div className={`bg-black text-white px-4 py-1 font-display text-xl tracking-wider rounded-lg border-2 ${borderColor} comic-shadow-sm`}>
          {character}
        </div>
      </div>
      
      {/* Content */}
      <div className="mt-4">
        {children}
      </div>
    </motion.div>
  );
}
