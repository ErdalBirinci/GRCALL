import React from 'react';
import { X, Award, Shield, Zap, Target, Database, CheckCircle2 } from 'lucide-react';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPhase: number;
  score: number;
  focus: number;
}

const BADGES = [
  { id: 1, title: 'Foundational Mapper', description: 'Mapped core ISO 27028 attributes.', icon: Target, color: 'bg-comic-cyan' },
  { id: 2, title: 'Control Tagger', description: 'Assigned attributes to raw controls.', icon: CheckCircle2, color: 'bg-comic-green' },
  { id: 3, title: 'Bridge Builder', description: 'Connected ISO concepts to NIST CSF.', icon: Shield, color: 'bg-comic-blue' },
  { id: 4, title: 'Stake Whisperer', description: 'Built custom views for the CISO.', icon: Award, color: 'bg-comic-pink' },
  { id: 5, title: 'Database Auditor', description: 'Fixed logical errors in the database.', icon: Database, color: 'bg-comic-yellow' },
];

export default function ProfileModal({ isOpen, onClose, currentPhase, score, focus }: ProfileModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white border-8 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] rounded-2xl p-8 max-w-3xl w-full relative transform -rotate-1">
        <button 
          onClick={onClose}
          className="absolute -top-6 -right-6 w-12 h-12 bg-comic-red border-4 border-black rounded-full flex items-center justify-center text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-110 transition-transform z-10"
        >
          <X size={24} strokeWidth={4} />
        </button>

        <h2 className="text-4xl md:text-5xl font-display text-black uppercase tracking-wider mb-6 border-b-8 border-black pb-4 text-center transform rotate-1">
          Architect Profile
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="flex flex-col items-center bg-comic-yellow border-4 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-2">
            <span className="text-sm font-display uppercase tracking-widest text-black">Current Phase</span>
            <span className="text-4xl font-bold font-sans text-black">{Math.min(currentPhase, 5)} / 5</span>
          </div>
          <div className="flex flex-col items-center bg-comic-cyan border-4 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform rotate-2">
            <span className="text-sm font-display uppercase tracking-widest text-black">Total Score</span>
            <span className="text-4xl font-bold font-sans text-black">{score.toLocaleString()}</span>
          </div>
          <div className="flex flex-col items-center bg-comic-pink border-4 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-1">
            <span className="text-sm font-display uppercase tracking-widest text-black">Focus Level</span>
            <span className="text-4xl font-bold font-sans text-black">{focus}%</span>
          </div>
        </div>

        <div className="bg-white border-4 border-black p-6 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="text-3xl font-display text-black uppercase tracking-wider mb-6 text-center">Achievement Badges</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {BADGES.map((badge) => {
              const isEarned = currentPhase > badge.id;
              const Icon = badge.icon;
              
              return (
                <div 
                  key={badge.id}
                  className={`flex flex-col items-center text-center p-3 border-4 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-2 ${isEarned ? badge.color : 'bg-gray-200 grayscale opacity-70'}`}
                  title={isEarned ? badge.description : 'Locked'}
                >
                  <div className={`w-14 h-14 rounded-full border-4 border-black flex items-center justify-center mb-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-white`}>
                    <Icon size={28} className={isEarned ? 'text-black' : 'text-gray-500'} strokeWidth={isEarned ? 3 : 2} />
                  </div>
                  <span className="text-xs font-display uppercase tracking-widest text-black leading-tight">
                    {badge.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
